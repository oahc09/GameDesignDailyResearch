---
id: mechanic-000095
name: "visual_flow_programming_office（可视化流编程——办公室隐喻）"
aliases: ["指令盒编程", "HRM visual programming"]
category: input_pattern
inputs: ["拖拽指令盒进程序网格"]
state_variables: ["程序网格", "小人手值（寄存器）", "地板格（内存）", "inbox/outbox 传送带"]
preconditions: ["指令集有限且可视化（inbox/outbox/copy/add/sub/jump）", "随机输入多组测试"]
transition_rules: ["程序顺序执行 + 条件跳转", "小人手值 = 寄存器；地板格 = 内存", "随机输入全过 → 过关", "size/speed 双优化互斥挑战"]
feedback: ["小人执行动画（程序运行具象化）", "错误高亮", "双挑战排行"]
parameters: ["约 40 关=40 年任期", "指令集", "随机测试组数", "size/speed 互斥设计"]
failure_modes: ["高级概念教学不足（Destructoid 口径）", "隐喻的抽象上限", "size/speed 互斥使双满分不可兼得"]
related_case_ids: [game-000091]
related_mechanic_ids: []
confidence: verified
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

汇编语言的办公室隐喻（零代码知识门槛——Gabler 口径：办公室设定使汇编概念易造现实类比）。size/speed 互斥是编程优化的真实结构（空间-时间权衡）。批评口径（Destructoid）指出隐喻能降门槛但不能替代显式教学——可视化隐喻的天然上限。
