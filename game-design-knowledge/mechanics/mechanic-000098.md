---
id: mechanic-000098
name: "icon_timing_freestyle（图标节拍时序与 Cool freestyle）"
aliases: ["图标节拍", "icon timing rap"]
category: input_pattern
inputs: ["按图标对应的按钮（时序精度判定）"]
state_variables: ["U Rappin' 计量（Awful/Bad/Good/Cool）", "图标队列", "当前教师关"]
preconditions: ["教师说唱音频与图标序列同步", "判定窗公开（按时/早/晚）"]
transition_rules: ["图标到达判定线 → 按对应按钮", "持续 Good → 保持；持续 Bad/Awful → 关卡失败", "Good 时即兴脱离图标 → 系统评估节奏质量 → 可升入 Cool", "Cool 模式：无图标 → 纯 freestyle → 大分"]
feedback: ["U Rappin' 计量表", "图标命中/脱离演出", "freestyle 阶段无判定图标——纯节奏评估"]
parameters: ["判定窗宽度", "图标生成密度", "Cool 评估算法（节奏质量）", "六阶段 BPM"]
failure_modes: ["判定窗过窄导致 Cool 不可达", "freestyle 评估算法的公平性争议", "1996 硬件的音频同步延迟"]
related_case_ids: [game-000096]
related_mechanic_ids: []
confidence: verified
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

节奏游戏的品类模板（Wikipedia：'首个真正的节奏游戏'并'设定了基本模板'——Bemani/Guitar Hero/Rock Band/Just Dance 谱系）。图标节拍是输入=音乐=判定=反馈的四位一体；Cool 模式 freestyle 把节奏游戏从模仿升级为即兴——爵士路径（分析口径）。
