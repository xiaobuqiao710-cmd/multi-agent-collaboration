// Compare the original QC and the Skill on the same drafts, offline.
import assert from 'node:assert/strict'
import { review } from '../projects/legal-agent/skills/legal-agent/scripts/review.mjs'
import { createRetriever, createAnalyst, createWriter, createQc } from '../projects/legal-agent/agents/index.mjs'
import { createOrchestrator } from '../projects/legal-agent/lib/orchestrator.mjs'
import { CASES } from '../projects/legal-agent/cases/index.mjs'
import { CORPUS } from '../projects/legal-agent/lib/corpus.mjs'

async function legalProbe() {
  console.log('legal-agent | 语料条目', CORPUS.length)
  for (const change of ['原稿', '首轮漏掉首节', '首节结论反向']) {
    const write = createWriter()
    let calls = 0
    let firstDraft
    const writer = async input => {
      const draft = await write(input)
      calls++
      if (change === '首轮漏掉首节' && calls === 1) draft.sections.shift()
      if (change === '首节结论反向') {
        const first = draft.sections[0]
        const conclusion = input.analysis.issues.find(i => i.id === first.issueId).conclusion
        assert.ok(first.body.includes('【结论】' + conclusion))
        first.body = first.body.replace('【结论】' + conclusion, '【结论】以下判断不成立：' + conclusion)
      }
      if (calls === 1) firstDraft = structuredClone(draft)
      return draft
    }
    const result = await createOrchestrator({
      retriever: createRetriever(), analyst: createAnalyst(), writer, qc: createQc()
    }).run(CASES[0])
    const decisions = result.transcript.filter(e => e.stage === 'qc').map(e => e.message.verdict)
    const check = review({ retrieval: result.retrieval, analysis: result.analysis, draft: firstDraft })
    const flags = check.findings.map(f => f.code)
    const expected = { 原稿: [], 首轮漏掉首节: ['MISSING_SECTION'], 首节结论反向: ['CONCLUSION_CHANGED'] }
    assert.deepEqual(flags, expected[change])
    console.log(change, '| 旧质检', decisions.join(' → '), '| Skill 首稿', flags.join(', ') || '字段一致')
    assert.deepEqual(decisions, change === '首轮漏掉首节' ? ['revise', 'pass'] : ['pass'])
    assert.equal(result.status, 'passed')
  }
}

await legalProbe()
