---
id: game-000091
title: "Human Resource Machine"
aliases: ["人力资源机器（中文通行译名）", "HRM"]
genres: [puzzle, hybrid]
subgenre_tags: []
platforms: [pc, ios, android, wii_u, nintendo_switch]
release_year: 2015
creators: ["Tomorrow Corporation（设计/美术 Kyle Gabler & Kyle Gray；程序 Allan Blomquist；World of Goo/Little Inferno 团队；iOS 与 Experimental Gameplay Group 联合发行）"]
core_loop: "把指令盒拖入程序网格 → 小人按指令在两条传送带与地板格间搬运 → 随机输入测试 → 按【指令数/执行步数】可选优化挑战 → 约 40 关=40 年任期 → 剧情线：城市被取代工人的机器人攻击"
mechanic_ids: [mechanic-000095]
pattern_ids: [pattern-000014, pattern-000032]
quality_score: 4.58
confidence: verified
verification_status: source_reviewed
original_url: null
play_url: null
repository_url: null
sources:
  - url: "https://en.wikipedia.org/wiki/Human_Resource_Machine"
    title: "Human Resource Machine - Wikipedia"
    publisher_or_author: "Wikipedia contributors"
    published_at: null
    accessed_at: "2026-11-21"
    source_type: encyclopedia
    evidence_level: "B"
    supports_claims: ["2015-10-15 PC/OS X（纠误：iOS 为 2016-06-01）；Wii U 2015-10-29/Linux 2016-03-30/Android 2016-12-01/Switch 2017-03", "Tomorrow Corporation（Gabler & Gray 设计/美术、Blomquist 程序）；Gabler 口径：把 gamification 应用于新原则——World of Goo 应用于 Hooke 定律、Little Inferno 应用于时间价值、本作应用于计算", "玩法全项（可视化编程：拖拽指令盒/inbox-outbox/copy/add-subtract/jump/后续内存地址/小人双手=寄存器/地板格=内存/约 40 关每关一'年'/可调速运行+步进调试/随机输入测试/解后显示指令数与执行时间+可选 size/speed 优化挑战（有时互斥）/过场：机器人攻击取代工人的城市）", "MC 86 (iOS)/78 (PC)/77 (Switch)/72 (Wii U)", "评价（Praise：把汇编蒸馏成可理解的可视隐喻——Boing Boing 'style avoids scaring off new players'；批评：Destructoid Dale——高级概念解释不足，'既不承诺教新手也不挑战专家'；PC Gamer：想要更多进阶教学、故事未充分利用）", "续作 7 Billion Humans（2018-08-23：多工人并行——同一可视化理念）"]
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

# Human Resource Machine（game-000091）

## 核心体验
把汇编语言蒸馏成办公室隐喻：小人双手=寄存器、地板格=内存、指令盒=操作码——**零代码知识的玩家也能"写程序"**。约 40 关=40 年任期，size/speed 双优化挑战互斥（进阶内容）。

## 规则与状态转移（含最简伪代码）
- 状态：`(程序网格, 小人手值（寄存器）, 地板格（内存）, inbox/outbox 传送带)`；输入：`{拖拽指令盒进程序}`。

```text
指令:  inbox（取件）/outbox（交件）/copyfrom/copyto/add/sub/jump/jz/jnz…
执行:  程序顺序执行 + 条件跳转 → 小人在两传送带间移动
测试:  随机输入多组 → 全过才算完成
优化:  size（指令数）与 speed（步数）双挑战——互斥设计（Wikipedia 口径）
```

## 输入与输出
- 输入：拖拽指令盒（可视化编程——无文本代码）。
- 输出：小人执行动画（程序运行的具象化）、错误高亮、双挑战排行。

## 难度与学习曲线
难度=抽象概念的可视化映射（内存/寄存器/循环的具象化——Gabler：办公室设定使汇编概念易造现实类比，Wikipedia）。批评口径（Destructoid Dale）指出高级概念教学不足——可视化隐喻的天然上限：**隐喻能降低进入门槛，但不能替代显式教学**（对照 pattern-000016 零文本教学谱）。

## 关联机制与模式
- 机制：mechanic-000095（可视化指令盒编程）
- 模式：pattern-000014（双挑战优化）、pattern-000032（编程谜题语言——HRM 是"面向非程序员"的极端）
- 对照：与 game-000090（TIS-100 类汇编文本）对照——同一目标（教汇编思维）的两种语言：可视化隐喻 vs 真实汇编文本；受众分层的两支（pattern-000032）。
- 谱系：World of Goo（Hooke 定律）→ Little Inferno（时间价值）→ HRM（计算）→ 7 Billion Humans（并行）——Tomorrow Corporation 的"每作应用一个原理"方法论（Gabler 口径，Wikipedia）。

## 设计权衡
- 优点：零代码门槛的编程教学（Boing Boing：风格不吓退新玩家）；size/speed 互斥优化的深度；办公室隐喻的文化批评层（机器人取代工人=自动化焦虑，与玩法同构——分析口径）。
- 缺陷：高级概念教学不足（Destructoid 口径）；PC/MC 分差（78 vs iOS 86——平台受众差异）。
- 反例：与 game-000090（TIS-100）对照——HRM 用隐喻降低门槛、TIS 用真实汇编提高真实度；**教编程的两条路线的分岔点**。
- 适用场景：编程教学游戏；可视化隐喻设计。

## 可复现的最小版本与算法
指令盒解释器+传送带/地板状态+随机测试即可复现核心循环（无文本代码——纯视觉编程）。

## 证据对照
| 关键事实 | 证据 |
|---|---|
| 2015-10-15 PC/OS X（纠误：iOS 2016-06-01） | Wikipedia |
| 玩法全项（指令盒/小人=寄存器/地板=内存/双挑战互斥） | Wikipedia |
| Gabler 的 gamification 方法论口径 | Wikipedia |
| Destructoid 教学批评口径 | Wikipedia |
| 7 Billion Humans 续作（2018 多工人并行） | Wikipedia |

## 推断与未知
- **未知**：销量（页面未载）；40 关的完整指令引入顺序。
- **推断（分析而非事实）**：size/speed 互斥是编程优化的真实结构（空间-时间权衡）——互斥设计使双挑战各自有意义（分析）。
- 办公室隐喻的自动化焦虑（机器人攻击）与玩法（人=执行器）同构——主题即机制（分析）。

## 创新延伸（可验证假设素材）
1. 见 hypothesis-000039：HRM vs TIS-100 的编程思维迁移对照（隐喻 vs 真实语法的受众分层实证）。
2. 7 Billion Humans 的并行扩展研究（单工人→多工人的教学断层）。
