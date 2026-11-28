---
id: mechanic-000096
name: "datasheet_circuit_assembly（手册驱动电路设计与类汇编）"
aliases: ["嵌入式电路谜题", "datasheet design"]
category: input_pattern
inputs: ["元器件选型/焊接/编程（三段式真实工作流）"]
state_variables: ["电路板（MCU+元器件+焊接线）", "客户规格书", "预算"]
preconditions: ["组件镜像真实电子（LED/电阻/二极管等）", "密集印刷手册替代游戏内教程"]
transition_rules: ["选件 → 焊接连线 → 类汇编编程驱动 MCU", "满足客户规格 → 收款 → 下一单（叙事角色推进）", "手册叙事编织其中"]
feedback: ["电路运行仿真", "客户反馈", "手册叙事碎片"]
parameters: ["组件模型表", "类汇编指令集", "客户规格书", "预算系统"]
failure_modes: ["真实电子知识前置门槛", "手册阅读负担", "抽象层级的选择（类汇编 vs 真实 C）"]
related_case_ids: [game-000094]
related_mechanic_ids: []
confidence: verified
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

手册替代教程的"信任玩家"极端设计（密集印刷手册含叙事，Wikipedia 口径）。类汇编而非真实 C：在真实度与可学性间取中——语言抽象层级即难度旋钮（分析口径）。对照 game-000091（HRM 隐喻路线）：受众分层续作的教科书案例（TIS 硬核→HRM 隐喻→Shenzhen 中间回归）。
