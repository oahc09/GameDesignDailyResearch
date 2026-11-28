---
id: mechanic-000097
name: "exa_concurrent_agents（多 EXA 并发代理与自我复制）"
aliases: ["EXA 代理", "concurrent agents"]
category: state_transition
inputs: ["EXA 代码编辑（运行期零输入）"]
state_variables: ["网络拓扑", "多 EXA（各自指令集/寄存器/文件）", "文件与主机", "排行"]
preconditions: ["EXA 为小型代理程序（移动/取放/网络通信）", "有限内存 → 多 EXA 协调"]
transition_rules: ["多 EXA 同时执行（协调：网络消息/寄存器共享）", "EXA 可自我复制（代理繁殖）", "100 组场景测试 → cycles/code size/movement 三轴计分", "直方图排行（非绝对排名）"]
feedback: ["多 EXA 并发演出", "直方图排行", "Trash World News zine"]
parameters: ["EXA 指令集", "内存限制", "网络拓扑", "100 测试场景", "直方图分位数"]
failure_modes: ["多 EXA 同步的并发调试门槛", "EXA 繁殖的不可预测行为", "主题入侵的接受度"]
related_case_ids": [game-000093]
related_mechanic_ids": []
confidence": verified
created_at": "2026-11-21"
updated_at": "2026-11-21"
---

代理级并发的编程谜题（EXA 可自我复制——并发编程的元层升级，分析口径）；直方图排行是三轴排行的公平化改良（分位数可视化）。虚构 zine 'Trash World News' 的实体印刷版可购——叙事与手册的融合极点（对照 Shenzhen 手册）。TIS→Shenzhen→EXAPUNKS：Zachtronics 编程谜题的语言演化（节点→电路→代理）。
