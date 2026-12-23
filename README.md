# 多智能体协作

**多一个 Agent，能帮我发现哪一个原本会漏掉的错误？**

做马克一号时，我关心任务离开原来的对话后，别人怎么接手。做法律检索时，我关心一篇写得很完整的意见书，有没有把材料的意思写反。把两个项目放在一起看，我发现它们有一个共同的盲点。

| 我故意做的改动 | 系统给出的结果 | 还得查什么 |
| --- | --- | --- |
| 工单列出 `report.md`，但没写这个文件 | Mark One 显示 `ready` | 文件在哪一版工单里，能否打开 |
| 法律初稿少写一节 | 质检要求重写，补齐后通过 | 缺漏能否稳定复现 |
| 保留章节和材料编号，否定第一节原有结论 | 质检直接通过 | 写作有没有改变分析的原意，分析有没有依据 |

这些是固定版本上的本地对照。第一项模拟宿主，后两项运行仓库里的规则程序。**[看实验和复现步骤](experiments/README.md)**

## 两个项目，各留一个问题

### [Mark One · 马克一号](https://github.com/xiaobuqiao710-cmd/mark-one)

暂停扩展通用编排功能。保留 DeepSeek Harness 插件、工单目录和看板。下一次需要改代码时，先试同名周报能否各自保留证据，换人接手后能否辨认最新交付。

### [legal-agent · 法律检索与复核](https://github.com/xiaobuqiao710-cmd/legal-agent)

继续做小范围实验。当前四个角色都是本地规则函数。把同一份草稿交给简单规则和独立复核者，比较谁能找出引用正确、论证失真的段落。规则已经能查出的错误，没必要每次再请模型读一遍。

## 使用手记

- [为什么暂停做通用框架](notes/assessment.md) · 和 DeepSeek 原型、Claude Code、Codex、LangGraph 对照，写下继续投入的条件。
- [蜂巢、工作树和常驻 Bot](notes/multi-agent-collaboration.md) · 什么时候用 DSH Go、Orca 和 DS Bot，什么时候留给一个人做。
- [Personal Agent 手记 · dot、Muse 与 Grok Bot](notes/personal-agent.md) · 今天说过的话，明天哪些应当记住？哪些已经失效？附一组能直接试的跨日任务。

## 取回两个项目

`projects/` 用 Git 子模块锁定本次实验的源码，原仓库各自保留提交历史。下方命令会连同代码一起取回。只读笔记可以直接点上面的链接。

```sh
git clone --recurse-submodules https://github.com/xiaobuqiao710-cmd/multi-agent-collaboration.git
cd multi-agent-collaboration
node experiments/probes.mjs
```

记录于 2026 年 12 月。法律示例只用于检查程序行为，不能作为办案依据。
