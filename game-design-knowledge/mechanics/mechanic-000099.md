---
id: mechanic-000099
name: "dialogue_tone_no_consequence（对话语气不改结局——控制幻觉即设计）"
aliases: ["语气对话", "dialogue as mood"]
category: input_pattern
inputs: ["对讲机对话选项（语气不同：幽默/严肃/沉默）"]
state_variables: ["Henry 与 Delilah 的关系质感", "章节进度", "对话历史"]
preconditions: ["结局线性（选择不改事件走向）", "对话选项有可辨的语气差异"]
transition_rules: ["触发对话 → 玩家选语气 → Delilah 回应（回应预制但语气感知由累积选择决定）", "章节推进不因选择改变", "沉默也是选项"]
feedback: ["Delilah 语音回应（Cissy Jones BAFTA 表演奖）", "Olly Moss 风格环境", "章节跳跃"]
parameters: ["对话选项集", "Delilah 预制回应库", "章节结构", "语气分类（幽默/严肃/冷漠/亲密）"]
failure_modes: ["illusion of control 争议（Webb/Törzsök 分析口径）", "结局线性与选择自由的张力", "对话量与叙事节奏的平衡"]
related_case_ids: [game-000097]
related_mechanic_ids: []
confidence: verified
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

对话语气不改结局是 Firewatch 的核心设计决定（对照 game-000059 Hades 的死亡推进叙事）：选择不改变"发生什么"，只改变"你感觉如何"——把选择系统从事件层移到情感层。Vanaman/Rodkin 从 Telltale 的"选择改结局"承诺转向"选择改关系"的成熟设计观（Wikipedia 口径：受 BioShock Atlas 与 Walking Dead 对话启发）。分析者 Webb/Törzsök 讨论 'illusion of control'——控制幻觉本身是设计意图而非缺陷。
