---
id: game-000093
title: "EXAPUNKS"
aliases: ["Exapunks（中文社区通称）", "EXAPUNKS"]
genres: [puzzle, hybrid]
subgenre_tags: []
platforms: [pc]
release_year: 2018
creators: ["Zachtronics（设计 Zach Barth；编剧 Matthew Burns——TIS-100 叙事作者回归）"]
core_loop: "编写 EXA 代理程序（移动/取放文件/网络通信的小型并发程序）→ 多个 EXA 在网络中协作窃取数据/破解 ATM/入侵 Moss 的身体 → 按【循环数/代码行数/活动量】排行 → Trash World News 虚构杂志做手册 → Redshift 掌机玩迷你编程游戏"
mechanic_ids: [mechanic-000094]
pattern_ids: [pattern-000014, pattern-000032]
quality_score: 4.68
confidence: verified
verification_status: source_reviewed
original_url: null
play_url: null
repository_url: null
sources:
  - url: "https://en.wikipedia.org/wiki/EXAPUNKS"
    title: "EXAPUNKS - Wikipedia"
    publisher_or_author: "Wikipedia contributors"
    published_at: null
    accessed_at: "2026-11-21"
    source_type: encyclopedia
    evidence_level: "B"
    supports_claims: ["2018-07-18 公布→EA 2018-08-09（提前于计划 08-21）→正式 2018-10-22（纠误：非 2019-08-12）", "Zachtronics/Barth 设计/Burns 编剧（TIS-100 叙事作者回归）", "设定（alternate 1997：'the phage' 疾病把身体计算机化；Moss 需 $700/天药物；任务来自 AI EMBER-2）", "玩法全项（EXA 代理：少量简单操作码实现移动/数据处理/网络消息/文件寄存器交互；有限内存→多 EXA 高度协调合作；EXA 可自我复制；任务含数据窃取/数据库破解/ATM 攻击/入侵自己身体/劫持电视广播；解法经 100 组场景测试并按 cycles-code size-movement/kill commands 计分；直方图与好友记分板排行）", "文档（虚构 zine 'Trash World News'——数字/可打印/可购实体）", "迷你游戏：Redshift 掌机编程游戏+免费独立播放器；纸牌与消除游戏解锁", "RPS 评其'accurate portrayal of the decade'；Gerstmann 'awesome'", "内容纠误：页面未载 2019-08-12 日期/十周年联动/TEC redshift/dumpster diving 细节/具体指令名"]
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

# EXAPUNKS（game-000093）

## 核心体验
Zachtronics 编程谜题的第四作：EXA 是小型并发程序——**多个 EXA 在同一网络中同时执行**，通过文件寄存器与网络消息协调。相比 TIS-100 的节点网络与 Opus 的机械臂，EXA 的并发是**代理级**（每个 EXA 独立四处移动）。

## 规则与状态转移（含最简伪代码）
- 状态：`(网络拓扑, 多 EXA（各自指令集/寄存器/文件）, 文件与主机, 排行)`；输入：`{编辑 EXA 代码}`。

```text
EXA:   小型代理程序——移动/链接/取放文件/读写寄存器
并发:  多 EXA 同时执行（协调：网络消息/寄存器共享）
复制:  EXA 可自我复制（REPL 指令——代理繁殖）
测试:  100 组场景 → cycles/code size/movement-kill 三轴计分
文档:  虚构 zine 'Trash World News'（数字/打印/实体）做手册
```

## 输入与输出
- 输入：EXA 代码编辑（运行期零输入）。
- 输出：多 EXA 并发演出、直方图排行、Trash World News zine。

## 难度与学习曲线
难度=**代理级并发协调**（多 EXA 各自执行但需同步——比 TIS 的节点网络更高阶的分布式思维）；"有限内存 → 多代理协作"是并发谜题的结构性升级（分析口径，机制事实来自 Wikipedia）。

## 关联机制与模式
- 机制：mechanic-000094（多 EXA 并发代理与自我复制）
- 模式：pattern-000014（直方图排行——确定性社区的三轴计数器延续）、pattern-000032（编程谜题语言——EXA 是"代理式"语言，与 TIS 节点/HRM 视觉盒/Shenzhen 电路构成语言谱）
- 谱系：Zachtronics 第四作（TIS-100→Shenzhen→EXAPUNKS——Wikipedia 导航口径）；Burns 回归（TIS-100 叙事作者）。
- 虚构 zine 'Trash World News' 的实体印刷版可购——**虚构文档的实体化**是叙事与手册的融合极点（对照 Shenzhen 手册，分析口径）。

## 设计权衡
- 优点：代理级并发的教学（比节点网络更接近现代分布式直觉）；zine 实体化的叙事-手册融合；100 组场景测试的严谨验收（Wikipedia）；直方图排行的社区公平（非绝对排名——分位数可视化）。
- 缺陷：并发调试门槛（多 EXA 同步）；主题（入侵他人身体）的接受度（分析口径）。
- 反例：与 game-000090（TIS 节点网格）对照——同为并发编程谜题，TIS 的节点固定在网格上、EXA 自由移动于网络拓扑；并发谜题的"位置自由度"演化。
- 适用场景：分布式系统教学；并发编程入门。

## 可复现的最小版本与算法
EXA 解释器+网络拓扑+寄存器/文件模型+100 场景测试即可复现核心循环。

## 证据对照
| 关键事实 | 证据 |
|---|---|
| EA 2018-08-09→正式 2018-10-22（纠误：非 2019-08-12） | Wikipedia |
| 玩法全项（EXA 并发/自我复制/100 场景测试/直方图排行） | Wikipedia |
| Trash World News zine（数字/打印/实体） | Wikipedia |
| Burns 编剧回归（TIS-100 作者） | Wikipedia |

## 推断与未知
- **未知**：EXA 指令集全表（Wikipedia 未列具体名）；100 场景的生成逻辑。
- **推断（分析而非事实）**：EXA 自我复制（REPL）把并发编程从"预写 N 个代理"变成"运行时繁殖"——并发编程的元层升级（分析）。
- 直方图排行（非绝对排名）是对三轴排行的公平化改良——分位数可视化让"我的解在人群中的位置"一目了然（分析）。

## 创新延伸（可验证假设素材）
1. 直方图排行 vs 绝对排名的社区公平感对照（接 hypothesis-000036 的排行研究）。
2. zine 实体化的传播效应（数字 vs 印刷版的社区收集行为对照）。
