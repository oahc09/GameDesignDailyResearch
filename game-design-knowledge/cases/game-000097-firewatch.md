---
id: game-000097
title: "Firewatch"
aliases: ["看火人（中文通行译名）", "Firewatch"]
genres": [puzzle, hybrid]
subgenre_tags": []
platforms": [pc, ps4, xbox_one, nintendo_switch]
release_year": 2016
creators": ["Campo Santo（首作；创意主导 Sean Vanaman & Jake Rodkin（The Walking Dead 前 Telltale）；主设计 Nels Anderson；美术 Olly Moss；音乐 Chris Remo；11 人）"]
core_loop: "步行穿越怀俄明森林 → 对讲机与 Delilah 对话（选语气不改结局）→ 环境叙事与物品触发 → 每日章节推进 → 隔离与信任主题"
mechanic_ids": [mechanic-000099]
pattern_ids": []
quality_score": 4.58
confidence": verified
verification_status": source_reviewed
original_url": null
play_url": null
repository_url": null
sources:
  - url": "https://en.wikipedia.org/wiki/Firewatch"
    title": "Firewatch - Wikipedia"
    publisher_or_author": "Wikipedia contributors"
    published_at": null
    accessed_at": "2026-11-21"
    source_type": encyclopedia
    evidence_level": "B"
    supports_claims": ["2016-02-09 PC/PS4（Xbox 2016-09-21/Switch 2018-12-17）", "Campo Santo 首作（Vanaman/Rodkin 前 Telltale/The Walking Dead；Anderson 主设计；Moss 美术；Remo 音乐；11 人）", "玩法全项（第一人称步行模拟：怀俄明 Shoshone 森林 1989 火瞭望员 Henry 与主管 Delilah 对讲机对话——选择语气/沉默；选择不改结局；分析者 Webb/Törzsök 讨论 'illusion of control'；无战斗）", "设计（Olly Moss 一幅画起步——新海报时代国家公园风格；Yosemite 实地调研；对讲机受 BioShock Atlas 与 The Walking Dead 对话启发；孤立主题）", "MC 81 (PC)/76 (PS4)/85 (Xbox)/87 (Switch)", "奖项（Unity Awards 最佳 3D 视觉/金摇杆最佳独立/GDCA 最佳叙事+最佳首作/BAFTA 首作+表演者 Cissy Jones/Polygon 年度）", "销量（首月 50 万/一年百万/2018 年 250 万+）", "批评：技术问题（尤其 PS4）与结局分歧", "设计哲学：从一幅 Olly Moss 画开始；Yosemite 实地调研；对话系统受 BioShock Atlas 与 The Walking Dead 启发"]
created_at": "2026-11-21"
updated_at": "2026-11-21"
---

# Firewatch（game-000097）

## 核心体验
对话语气即玩法：你与 Delilah 的对讲机对话不能改变结局——但能改变你们**关系的质感**（幽默/严肃/冷漠/亲密）。选择不改叙事而是改"感受"，这是 dialogue-as-mood 的范式。

## 规则与状态转移（含最简伪代码）
- 状态：`(位置, 对话选项, Delilah 关系状态, 日章节进度)`；输入：`{移动, 对讲机选项}`。

```text
对话:  触发点 → 选项列表（语气不同：幽默/严肃/沉默）→ Delilah 回应
结局:  选择不改结局（线性故事）——但关系质感由累积选择决定
章节:  日为单位推进（每天结束触发时间跳跃）
```

## 输入与输出
- 输入：步行+对讲机选项（无战斗/解谜极简）。
- 输出：Olly Moss 风格环境、Delilah 语音回应、章节跳跃演出。

## 难度与学习曲线
零传统难度——"难度"是**对话语气的一致性**（你选择做什么样的 Henry）。分析者 Webb/Törzsök 讨论 'illusion of control'（Wikipedia）——玩家以为在改结局，实际在改"自己是谁"。

## 关联机制与模式
- 机制：mechanic-000099（对话语气不改结局——控制幻觉即设计）
- 对照：与 game-000059（Hades 死亡叙事化）对照——同为叙事系统，Hades 让死亡推进叙事、Firewatch 让对话选择塑造关系但结局线性；叙事系统的"分支深度"谱两端。
- 影响：对讲机系统受 BioShock Atlas 与 The Walking Dead 启发（Wikipedia）。

## 设计权衡
- 优点：对话即玩法（语气选择的关系质感）；Olly Moss 一幅画起步的视觉统一；GDCA 最佳叙事+首作+BAFTA 表演者（Cissy Jones）。
- 缺陷：结局分歧（批评口径）；技术问题（PS4 口径）；选择不改结局的争议（illusion of control）。
- 反例：与 game-000059（Hades）对照——Hades 的选择改变后续可用 Boons（机制后果）、Firewatch 的选择改变语气（叙事后果）；选择系统"影响什么"的分岔。
- 适用场景：叙事驱动步行模拟；对话语气设计。

## 可复现的最小版本与算法
步行移动+对话选项状态机+章节推进即可复现骨架；叙事内容为人工层。

## 证据对照
| 关键事实 | 证据 |
|---|---|
| 2016-02-09 发行（纠误：非 09-09） | Wikipedia |
| 玩法全项（对讲机对话/选择不改结局/无战斗） | Wikipedia |
| illusion of control 分析口径 | Wikipedia（Webb/Törzsök 分析者） |
| 奖项与销量（50 万首月/250 万 2018） | Wikipedia |

## 推断与未知
- **未知**：对话选项的完整分支图；Delilah 回应的预制录制量。
- **推断（分析而非事实）**：语气不改结局是对 Telltale 式"选择改结局"承诺的反思——Vanaman/Rodkin 从 Walking Dead 经验转向"选择改关系而非结局"的成熟设计观（分析）。
- 选择不改结局但改关系，实质是把"选择的后果"从事件层移到情感层——后者更真实（分析）。

## 创新延伸（可验证假设素材）
1. 见 hypothesis-000040：对话语气 vs 后果的玩家感知差异。
2. 语气一致性测量（玩家选择的语气风格是否保持一致——人格一致性实验）。
