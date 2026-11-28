---
id: game-000094
title: "Shenzhen I/O"
aliases: ["深圳 I/O（中文通行译名）", "SZIO"]
genres: [puzzle, hybrid]
subgenre_tags: []
platforms: [pc]
release_year: 2016
creators: ["Zachtronics（设计 Zach Barth；约六个月开发；TIS-100 精神续作；深圳设定源自 Barth 阅读 Andrew 'bunnie' Huang 的博客）"]
core_loop: "阅读产品手册 → 用 MCU 与元器件搭建电路（类汇编 XA 语言编程）→ 满足客户规格 → 预算内交付 → 密集印刷手册替代教程（叙事编织在手册中）"
mechanic_ids: [mechanic-000096]
pattern_ids: [pattern-000014, pattern-000032]
quality_score: 4.63
confidence: verified
verification_status: source_reviewed
original_url: null
play_url: null
repository_url: null
sources:
  - url: "https://en.wikipedia.org/wiki/Shenzhen_I/O"
    title: "Shenzhen I/O - Wikipedia"
    publisher_or_author: "Wikipedia contributors"
    published_at: null
    accessed_at: "2026-11-21"
    source_type: encyclopedia
    evidence_level: "B"
    supports_claims: ["2016-11-17 正式版（约六个月开发；2016-09 公布/10 月 EA）", "Zachtronics/Barth；TIS-100 精神续作；面向编程爱好者；深圳设定源自 bunnie Huang 博客", "玩法全项（角色扮演电子工程师赴深圳 fictional Longteng Electronics 工作；搭电路+类汇编编程满足客户需求；组件镜像简化真实电子；密集印刷手册替代教程、叙事编织其中；比 TIS-100 更友好 UI 与角色群）", "纠误：公司名 Shenzhen Longteng Electronics（非 Fastech）；语言口径为'类汇编'（Lua 仅用于玩家自制挑战工具——页面未载其他 Lua 细节）", "Solitaire 迷你游戏 2016-12-16 独立发行", "RPS 好评（Brendan Caldwell）；EA 期销售快于 TIS-100 且价格更高；IGF Excellence in Design 提名"]
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

# Shenzhen I/O（game-000094）

## 核心体验
把"电子工程师的日常工作"做成谜题：读真实风格的产品手册、用简化真实电子的组件搭电路、写类汇编驱动——**手册替代教程**是设计决定（密集印刷手册含叙事）。

## 规则与状态转移（含最简伪代码）
- 状态：`(电路板（MCU+元器件+焊接线）, 客户规格书, 预算)`；输入：`{选件/焊接/编程}`。

```text
电路:  MCU + LED/电阻/二极管等简化真实元器件 → 焊接连线
编程:  类汇编（近似真实嵌入式）驱动 MCU 行为
交付:  满足客户规格 → 收款 → 下一单（叙事角色推进）
手册:  密集印刷风格 PDF 替代游戏内教程（叙事编织其中）
```

## 输入与输出
- 输入：元器件选型/焊接/编程（三段式真实工作流）。
- 输出：电路运行仿真、客户反馈、手册叙事碎片。

## 难度与学习曲线
难度=**真实电子知识前置**（组件镜像真实电子——Wikipedia 口径）；手册替代教程的设计意味着"读文档"本身是玩法的一部分（与 pattern-000021 唯一解契约的验证精神同源：设计者信任玩家自读）。

## 关联机制与模式
- 机制：mechanic-000096（手册驱动电路设计与类汇编）
- 模式：pattern-000014（手册式无教程谱）、pattern-000032（编程谜题语言——嵌入式电子域）
- 谱系：TIS-100 精神续作（Wikipedia 明载）；比 TIS-100 更友好的 UI 与角色群（Wikipedia）——受众分层续作（对照 pattern-000017 难度重定位续作的"更友好变体"逻辑）。

## 设计权衡
- 优点：手册替代教程的真实工程体验（比 TIS-100 友好但仍硬核）；深圳设定与 bunnie Huang 博客的现实锚定；Solitaire 迷你游戏独立发行（迷你游戏自治谱系——对照 game-000037 生命墙）。
- 缺陷：真实电子知识的门槛（比 TIS-100 更高的前置知识要求，分析）；叙事编织在手册中增加阅读负担（分析）。
- 反例：与 game-000091（HRM 隐喻路线）对照——同作者谱系内，Shenzhen 选择真实、HRM 选择隐喻；**受众分层续作的教科书案例**（TIS 硬核→HRM 隐喻→Shenzhen 中间回归）。
- 适用场景：嵌入式工程谜题；手册即教程设计。

## 可复现的最小版本与算法
MCU 模拟器+元器件模型+规格判定即可复现核心循环；手册 PDF 为叙事层。

## 证据对照
| 关键事实 | 证据 |
|---|---|
| 2016-11-17 正式版（EA 2016-10）；约六个月开发 | Wikipedia |
| Longteng 公司名（纠误 Fastech）与 bunnie Huang 渊源 | Wikipedia |
| 玩法全项（类汇编/组件镜像真实电子/手册替代教程） | Wikipedia |
| EA 销售快于 TIS-100 且价更高/IGF 提名 | Wikipedia |

## 推断与未知
- **未知**：XA 语言的完整指令表；预算系统的数值细节。
- **推断（分析而非事实）**：手册替代教程是"信任玩家"的极端设计——Wikipedia 载其'密集印刷风格手册替代教程'且叙事编织其中；这是对 TIS-100 无手册批评（RPS 口径）的直接回应（分析）。
- 类汇编而非真实 C：在"真实度"与"可学性"间取中——语言抽象层级即难度旋钮（分析）。

## 创新延伸（可验证假设素材）
1. 手册阅读量与通关率对照（手册即教程的效果实证——接 TIS-100 的手册研究）。
2. XA 语言 vs 真实嵌入式（Arduino）的迁移研究。
