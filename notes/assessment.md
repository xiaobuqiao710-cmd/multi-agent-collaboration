# 我还要继续做多智能体框架吗？

[返回总项目](../README.md) · 2026 年 12 月

**我会停下通用编排这条线。** 如果今天从零开始，要让几个会话分工干活，我会先用现成工具。让我愿意再打开自己这两个仓库的，是两件具体的事。上周的文件混进了本周的工单，我怎么知道？引文都能找到，写出来的话却变了意思，谁能发现？

## 先把已经有人做好的部分划掉

| 参照 | 官方资料能确认什么 | 对我这两个项目的影响 |
| --- | --- | --- |
| [DeepSeek 的 DSH 研究原型](https://github.com/deepseek-ai/dsh-superagent-prototype#readme) | 针对单个 GitHub 仓库，按工作项分配会话和目录，有面板供人介入 | 我之前做过的工单插件直接参考了这个设计。现在更关心授权、接手和交付复核 |
| [Claude Code Agent Teams](https://code.claude.com/docs/en/agent-teams) | 队友能共享任务列表、直接通信 | 一张多人任务板本身很难成为换工具的理由 |
| [Codex 子智能体](https://learn.chatgpt.com/docs/agent-configuration/subagents) | 并行分派独立任务，汇总结果 | 为了让第二个会话读一遍代码，自己养一套调度器的成本太高 |
| [LangGraph 持久化](https://docs.langchain.com/oss/python/langgraph/persistence) | 用检查点保存工作流状态，支持中断、人工介入和恢复 | 写下工作进度只是起点。我更在意接手的人能否辨认哪份材料仍有效 |

这是按功能做的文档对照，没有给工具排热度或性能名次。[Google Research 的受控研究](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/)也指出，可并行任务和强顺序依赖任务的结果不同。检索、分析、写作、质检前后相依，拆成四个角色本身不能证明能省时间。

## 留下一套法律复核方法

通用工单插件已停止维护。我把值得保留的部分写进了 [Superagent 手记](superagent.md)。

法律项目改成了 [legal-agent Skill](https://github.com/xiaobuqiao710-cmd/legal-agent)。[同稿对照](../experiments/README.md)里，旧质检漏掉的结论反转现在会触发提示。逐字比较只能找出变化，要判断一句话能不能从材料推出，还得查原文。

下一轮先做一份小题集。每段都给原材料、分析、草稿和人工标记的出错位置，先藏起答案。用同一份输入比较三种做法。

1. **只跑规则**，核对材料编号、遗漏章节、固定字段变化。
2. **单个执行者加规则**，允许对照原文自查一次。
3. **同样的规则加独立复核**，复核者先看原材料和草稿，独立标出问题、依据和修改意见，再对照原分析。

按同一批稿件记录漏掉的关键错误、误报、人工核对分钟数和实际账单。缓存读写、输入和输出分列。只有独立复核能稳定多发现关键错误，且人工核对时间没有被误报吃掉，才保留这个席位。否则就把它收成一套本地检查工具和公开例题。

## 还有一个更日常的问题

一次任务拆给谁做，和一件事能不能托付几天，是两个问题。前一个我已经有不少工具可选，后一个我想从 [dot、Muse 和 Grok Bot](personal-agent.md) 继续观察。
