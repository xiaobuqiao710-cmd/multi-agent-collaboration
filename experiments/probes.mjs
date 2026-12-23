// Reproduce the behavior of the two pinned revisions. No model, network or DSH process.
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../projects/mark-one/index.js'
import { createRetriever, createAnalyst, createWriter, createQc } from '../projects/legal-agent/agents/index.mjs'
import { createOrchestrator } from '../projects/legal-agent/lib/orchestrator.mjs'
import { CASES } from '../projects/legal-agent/cases/index.mjs'
import { CORPUS } from '../projects/legal-agent/lib/corpus.mjs'

async function ticketProbe() {
  const stateDir = await mkdtemp(join(tmpdir(), 'mark-one-probe-'))
  const tools = new Map()
  const session = id => ({ agent: { session: { id }, followup: async () => {} } })
  // Fresh directory. Skip host lifecycle (loading old state, UI, timers).
  apply({
    tools: { register: tool => tools.set(tool.name, tool.execute) },
    effect() {}, on() {}, get() {},
    sessionController: { create: async ({ sessionId }) => ({ sessionId }), resolveAgent: session }
  }, { stateDir, watchdogMinutes: 0 })
  const dispatch = tools.get('mark1_dispatch')
  const report = tools.get('mark1_report')
  const status = tools.get('mark1_status')
  for (const exists of [true, false]) {
    const { ticket, sessionId, directory } = await dispatch(
      { title: exists ? '对照组' : '缺件组', brief: '在工单目录写 report.md' }, session('mark1-router'))
    const file = join(directory, 'report.md')
    if (exists) await writeFile(file, 'synthetic result')
    await report({ state: 'ready', summary: '完成', files: ['report.md'] }, session(sessionId))
    const row = async () => (await status()).tickets.find(t => t.ticket === ticket)
    if (!exists) await assert.rejects(readFile(file), { code: 'ENOENT' })
    else assert.equal(await readFile(file, 'utf8'), 'synthetic result')
    const before = await row()
    console.log('Mark One | report.md', exists ? '有' : '无', '|', before.state)
    assert.equal(before.state, 'ready')
    if (exists) {
      await tools.get('mark1_wake_ticket')({ ticket, message: '修订报告' })
      const disk = JSON.parse(await readFile(join(directory, 'mark1-status.json'), 'utf8'))
      const after = await row()
      console.log('Mark One | 唤醒后看板 / 上次落盘回报 |', after.state, '/', disk.state)
      assert.equal(after.state, 'active')
      assert.equal(disk.state, 'ready')
    }
  }
  const repeat = brief => dispatch({ title: '周报', brief }, session('mark1-router'))
  const a = await repeat('第一周')
  const b = await repeat('第二周')
  assert.equal(a.ticket, b.ticket)
  assert.equal(a.directory, b.directory)
  assert.match(await readFile(join(a.directory, 'plan.md'), 'utf8'), /第二周/)
  console.log('Mark One | 同一路由同名两次 | 同一目录，计划更新为第二周')
}

async function legalProbe() {
  console.log('legal-agent | 语料条目', CORPUS.length)
  for (const change of ['原稿', '首轮漏掉首节', '首节结论反向']) {
    const write = createWriter()
    let calls = 0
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
      return draft
    }
    const result = await createOrchestrator({
      retriever: createRetriever(), analyst: createAnalyst(), writer, qc: createQc()
    }).run(CASES[0])
    const decisions = result.transcript.filter(e => e.stage === 'qc').map(e => e.message.verdict)
    console.log('legal-agent |', change, '|', decisions.join(' → '), '| 写作次数', calls)
    assert.deepEqual(decisions, change === '首轮漏掉首节' ? ['revise', 'pass'] : ['pass'])
    assert.equal(result.status, 'passed')
  }
}

await ticketProbe()
await legalProbe()
