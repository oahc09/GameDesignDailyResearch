---
id: pattern-000032
name: "programming_puzzle_language_design（编程谜题语言设计谱系）"
aliases: ["编程谜题语言谱", "programming puzzle languages"]
related_case_ids: [game-000090, game-000091, game-000094, game-000095]
related_mechanic_ids: [mechanic-000094, mechanic-000095, mechanic-000096, mechanic-000097]
confidence: source_reviewed
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

## problem
编程谜题游戏的"编程语言"选择决定了受众（新手 vs 专家）、表达力（能解什么题）与教学效果（学到什么）。

## context
谜题的核心是"编写程序解决给定问题"；开发者可设计自定义语言（不必用真实语言）；受众的编程经验水平可分层。

## solution
按**抽象层级**设计语言谱：TIS-100 的类汇编（最低层——寄存器+跳转）→ Shenzhen I/O 的类嵌入式（硬件+汇编）→ HRM 的可视化指令盒（零代码知识的隐喻层）→ EXAPUNKS 的代理网络（并发层）。每层的语言复杂度即难度旋钮——语言的抽象层级决定受众与表达上限。

## tradeoffs
- 抽象层级越低越硬核（受众窄但深度大）；越高越易上手（受众广但天花板低）。
- 自定义语言的设计成本（每条指令需文档、测试与错误提示）。
- 真实语言（Lua/C）与虚构语言的取舍：真实语言有迁移价值但学习成本高。

## known_uses
- game-000090 TIS-100（类汇编节点网络——最低抽象）
- game-000091 Human Resource Machine（可视化指令盒——零门槛隐喻）
- game-000094 Shenzhen I/O（类嵌入式——硬件工程师视角）
- game-000095 EXAPUNKS（EXA 代理网络——并发层）

## counterexamples
- game-000052 SpaceChem：不使用"编程语言"而是"双 waldo 同步指令带"——更接近流程图/状态机而非代码；说明编程谜题的语言不必然是"代码形态"，也可以是"指令带+空间执行"的混合体。
