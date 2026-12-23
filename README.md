# 多智能体协作

我做过两次很简单的试验。第一次，两周的任务用了同一个标题，第二周读到了第一周的报告。第二次，一份法律草稿把分析结论写反了，引注一个没变，质检也就放行了。

现在我把这两个问题分开看。**长期助手要跟得上事情的变化，专业复核要说得清每句话的依据。**

## [Superagent · 为什么我停掉了一个插件，却更看好这个方向](notes/superagent.md)

一件事交出去几天，最怕旧材料还在起作用，又没人说清楚哪一步等着我。结合 DeepSeek 的研究原型和一次同名工单实验，谈谈我希望助手什么时候继续做、什么时候停下来问。

## [legal-agent · 法律复核 Skill](https://github.com/xiaobuqiao710-cmd/legal-agent)

把检索、分析、写作和质检收进一个可复用的技能。从委托问题逐项查到草稿，再从成稿逐句回到原文。

| 同一份初稿 | 原型质检 | Skill 的离线检查 |
| --- | --- | --- |
| 未改动 | 通过 | 所给字段一致 |
| 少写一节 | 打回，补齐后通过 | 标出漏掉的争点 |
| 保留引注，否定原有结论 | 通过 | 标出结论变化，交回复核 |

[查看复现步骤](experiments/README.md) · [打开技能说明](https://github.com/xiaobuqiao710-cmd/legal-agent/blob/main/skills/legal-agent/SKILL.md)

## 使用手记

- [Personal Agent · dot、Muse 与 Grok Bot](notes/personal-agent.md) · 用一场几次变更的读书会，观察助手能否保留有效安排、放下过期信息。
- [DSH Go 蜂巢、Orca 与 DS Bot](notes/multi-agent-collaboration.md) · 我什么时候分工，什么时候只留一个主执行者。
- [现成工具做到了哪一步](notes/assessment.md) · 和 DeepSeek 原型、Claude Code、Codex、LangGraph 的功能对照。
