# 引用没变，结论反了，复核能发现吗？

[返回总项目](../README.md) · [对照脚本](probes.mjs) · [法律复核 Skill](https://github.com/xiaobuqiao710-cmd/legal-agent)

## 把同一份初稿交给两套检查

使用旧工作流内置的 `CASE-001`。保留检索结果和分析原文，只干预写作返回的第一版。脚本在自动修订前保存初稿副本，避免拿第二版来比较。

| 操作 | 原型自动质检全过程 | Skill 脚本只查第一版 |
| --- | --- | --- |
| 无改动 | `pass` | 无字段差异 |
| 首轮删掉第一节 | `revise → pass` | `MISSING_SECTION` |
| 在首节原结论前加「以下判断不成立」，保留原编号和引注 | `pass` | `CONCLUSION_CHANGED` |

旧质检核对章节与材料编号。新检查多做了一件很小的事，把已记录的分析结论和草稿结论逐字对照。**它发现了改动，改动是否合理还要看原文。** 同义改写也会报差异。两版同时犯错，单靠对照就会漏掉。

## 两版共同写错时怎么办？

在另一道虚构练习里，协议把复查期限起点写成「收到异议」，底稿和成稿却都写成了「收货」。材料只有买方内部邮件，也没有说明费用归属。按 Skill 的复核步骤重新读第六条，才能指出起算点变化、对外通知证据缺失和费用问题未决。这次是封闭文本试读，没有外查真实案件。

## 复现

用 Node.js 18 或更高版本。子模块只取法律项目，下载后可离线运行。

```sh
git clone --recurse-submodules https://github.com/xiaobuqiao710-cmd/multi-agent-collaboration.git
cd multi-agent-collaboration
node experiments/probes.mjs
node --test projects/legal-agent/test/skill.test.mjs
node projects/legal-agent/test/run.mjs
```

实测 Node.js 22.14.0。三个变体用来复现特定行为，不据此推算法律判断准确率。此前的[工单模拟及原始脚本](https://github.com/xiaobuqiao710-cmd/multi-agent-collaboration/tree/1b5f353ae4a805780ed73d02757b022b48e2e01c/experiments)留在历史版本，相关思考移至 [Superagent 手记](../notes/superagent.md)。
