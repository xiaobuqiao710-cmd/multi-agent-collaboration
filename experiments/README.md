# 一份没写的报告，一段写反的结论

[返回总项目](../README.md) · [实验脚本](probes.mjs)

我先跑了两个项目自己的检查。Mark One 的看板契约检查通过，legal-agent 的测试是 52 项通过、0 项失败。接下来只改一个条件，看系统的判断会不会跟着变。

## 01 · 没有报告，工单能否交回？

给两张不同标题的工单同一句要求「在工单目录写 report.md」。第一张写入一个文件，第二张保持文件缺失，两张都回报 `ready` 并填入相同的文件名。

| 条件 | 观察结果 |
| --- | --- |
| 有文件 | 工单为 `ready` |
| 无文件，读取确认返回 `ENOENT` | 工单也为 `ready` |
| 给第一张工单追加修改要求 | 看板为 `active`，目录中上次回报仍为 `ready` |
| 同一路由连续派两张标题为「周报」的工单 | 两次返回相同的工单号和目录，第一份计划的位置现在写着第二周 |

最后一项来自第一次做实验时的意外。起初我给两组用了同一个标题，结果第二组居然读到了第一组的文件。于是我把两组改成不同标题，把同名另列为测试。

[派单逻辑](https://github.com/xiaobuqiao710-cmd/mark-one/blob/abdc171594f857d48e865e8f60f920ee955c2fd1/index.js#L265-L300)先写计划再请求宿主创建会话。[回报逻辑](https://github.com/xiaobuqiao710-cmd/mark-one/blob/abdc171594f857d48e865e8f60f920ee955c2fd1/index.js#L339-L359)接收执行者给出的文件名。[唤醒工单](https://github.com/xiaobuqiao710-cmd/mark-one/blob/abdc171594f857d48e865e8f60f920ee955c2fd1/index.js#L410-L422)后，当前状态与上次回报可以同时成立。接手的人只读回报文件就可能看错。

**我会先做的检查**是给每次交付一个独立版本，按任务要求核对该版本的必交文件。空文件、沿用上周的文件和缺文件分开记录。只靠文件存在也无法证明报告可用。

**实验范围**。调用插件实际注册的工具，使用临时目录，模拟会话创建、解析和消息投递。没有启动 DSH、加载历史记录或运行定时巡检。模拟宿主允许同名会话请求，真实宿主如何处理第二次请求仍待验证。

## 02 · 写反了，质检会退回吗？

取 legal-agent 内置的 `CASE-001`。复用原有检索、分析、写作和质检函数，只在写作返回后改动草稿。

| 唯一改动 | 质检记录 | 写作次数 |
| --- | --- | ---: |
| 无 | `pass` | 1 |
| 只在第一稿删掉首节 | `revise → pass` | 2 |
| 在首节的结论前加「以下判断不成立」，保留分析原文和引用 | `pass` | 1 |

[质检函数](https://github.com/xiaobuqiao710-cmd/legal-agent/blob/e7243d0bc4fd4e3612c50b2cf9665b9ca73039bd/agents/index.mjs#L366-L466)会查章节和引用集合。上面的否定没有改变两者。这个样例证明的是**上下游意思发生冲突仍能通过**，无需先认定原来的法律分析正确。

在这种固定模板里，逐字比较结论就能发现那次改动。下一组更值得试的样本是语义相同的改写、删掉前提、调换责任主体，以及分析与草稿一致但都用错材料。前者能测误报，后三者能测漏报。

## 本地复现

在总仓库根目录执行。若克隆时未取回子模块，先运行 `git submodule update --init`。实测 Node.js 22.14.0，无需安装 npm 依赖。

```sh
node projects/mark-one/scripts/check-client.mjs
node projects/legal-agent/test/run.mjs
node experiments/probes.mjs
```

脚本断言的是两个固定版本的**实际表现**，包括漏检。复现成功说明观察一致。没有使用在线模型、真实账户或案件材料，没有测量工具间的准确率、耗时或费用。

[Mark One 快照](https://github.com/xiaobuqiao710-cmd/mark-one/tree/abdc171594f857d48e865e8f60f920ee955c2fd1) · [legal-agent 快照](https://github.com/xiaobuqiao710-cmd/legal-agent/tree/e7243d0bc4fd4e3612c50b2cf9665b9ca73039bd)
