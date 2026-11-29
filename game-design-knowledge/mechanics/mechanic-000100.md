---
id: mechanic-000100
name: "microgame_5sec_speedup（5 秒微游戏格式与速度递增）"
aliases: ["微游戏", "microgames"]
category: session_structure
inputs: ["GBA 按键（各微游戏语义不同——同一按钮在不同游戏中含义不同）"]
state_variables: ["微游戏计数", "速度等级", "生命 4", "当前微游戏类型"]
preconditions: ["每个微游戏 5 秒内完成", "标题+画面=全部信息（无教程）", "微游戏由不同程序员独立编码"]
transition_rules: ["微游戏标题一闪 → 操作 → 成功/失败 → 下一个", "循环完成 → 速度升级（时限缩短）", "四命；失败三次 → 结束", "Boss 关不限时可回命", "210+ 微游戏×九主题舞台"]
feedback: ["微游戏的即时反馈（成功/失败演出）", "速度升级提示", "Boss 关演出"]
parameters: ["微游戏时长 5 秒", "速度递增曲线", "生命 4", "微游戏库 210+", "各程序员独立编码（风格多样性）"]
failure_modes: ["直觉理解失败（5 秒内看不懂标题）", "微游戏质量不均（程序员水平差异）", "速度过快导致不可玩"]
related_case_ids: [game-000098]
related_mechanic_ids: []
confidence: verified
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

把"游戏"拆到最小可玩单位的格式创新（Wikipedia：210+ 微游戏/源自 64DD Sound Bomber/便利贴收集创意/各程序员独立编码=风格多样性制度化）。微游戏无教程/无上下文——标题+画面即全部信息。速度递增把"直觉理解速度"作为唯一技能轴（分析口径）。对照 pattern-000016 零文本教学：WarioWare 极端化（连标题都只有 3-4 字）。
