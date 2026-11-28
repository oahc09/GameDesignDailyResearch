---
id: mechanic-000094
name: "assembly_node_network_programming（类汇编节点网络编程）"
aliases: ["TIS-100 编程", "assembly puzzle"]
category: input_pattern
inputs: ["指令带编辑（运行期零输入）"]
state_variables: ["4×3 节点网格（每节点 15 行指令/15 值堆栈）", "ACC/BAK 寄存器", "输入输出队列"]
preconditions: ["13 条公开指令+未公开指令（含 HCF）", "节点间只能传给相邻节点", "禁用节点迫使绕路"]
transition_rules: ["双 waldo/节点每循环同步执行一格指令", "输入数字经程序变换后匹配期望输出 → 过关", "原子碰撞 → 程序停摆", "排行：节点数/指令数/循环数三轴"]
feedback: ["节点间数据流动画", "步进调试", "隐藏叙事碎片（禁用节点内）"]
parameters: ["网格 4×3（12 节点）", "每节点 15 行指令", "指令集 13 条+HCF", "排行三轴", "禁用节点位置"]
failure_modes: ["并发编程门槛（节点间协调）", "15 行上限迫使拆分", "隐藏叙事太散"]
related_case_ids: [game-000090]
related_mechanic_ids: []
confidence: verified
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

受限指令集下的并发编程（Zachtronics programming puzzle 起点）：节点间只能传给相邻、15 行上限迫使问题拆分——分布式思维即学习曲线。RPS："survive its stiff challenge" 后 "ready to code"。手册即叙事（Burns 手册+禁用节点碎片）。与 SpaceChem 双 waldo 同谱系的节点网络实现。
