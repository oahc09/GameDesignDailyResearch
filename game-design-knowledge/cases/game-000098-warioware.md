---
id: game-000098
title: "WarioWare, Inc."
aliases: ["瓦里奥制造（中文通行译名）", "WarioWare", "Made in Wario（日文）"]
genres: [action, hybrid]
subgenre_tags: []
platforms: [gba, 多平台（GameCube/DS/Wii/3DS/Switch）]
release_year: 2003
creators: ["Nintendo R&D1（导演 Hirofumi Matsuoka；设计 Ko Takeuchi/Goro Abe/Ryutaro Takahashi；Wario 选用口径 Yoshio Sakamoto）"]
core_loop: "5 秒微游戏 → 速度递增/限时缩短 → 四命 → Boss 关不限时 → 210+ 微游戏 × 九主题舞台 → 微游戏无教程/无上下文（标题+图即全部信息）"
mechanic_ids: [mechanic-000100]
pattern_ids: [pattern-000016]
quality_score: 4.73
confidence: verified
verification_status: source_reviewed
original_url: null
play_url: null
repository_url: null
sources:
  - url: "https://en.wikipedia.org/wiki/WarioWare,_Inc."
    title: "WarioWare, Inc. - Wikipedia"
    publisher_or_author: "Wikipedia contributors"
    published_at: null
    accessed_at: "2026-11-21"
    source_type: encyclopedia
    evidence_level: "B"
    supports_claims: ["2003-03-21 日本 GBA 发行（欧 05-23/北美 05-26/澳 06-06）", "Nintendo R&D1/导演 Matsuoka/设计 Takeuchi/Abe/Takahashi（纠误：非 Sakamoto 制作）", "玩法全项（210+ 微游戏×九舞台/速度递增时限缩短/四命/Boss 关不限时可回命/解锁 Dr. Mario 和 Sheriff 变体/双人竞技）", "格式创新（源自 Mario Artist: Polygon Studio 64DD 的 Sound Bomber 模式；创意通过导演桌上的便利贴收集——包括团队外成员；微游戏由各程序员独立编码=风格各异；'太猥琐或太日本'的被砍；Wario 选用口径 Sakamoto '他总是在做蠢事'）", "MC 89（GameSpy 95/Game Informer 7.5）", "奖项（GameSpot Editor's Choice/GBA 月度游戏/2004 Edinburgh Edge Award）", "续作谱系（Twisted! 陀螺仪/Touched! DS 触摸/Smooth Moves Wii/D.I.Y. 制作器/Gold 2018/Get It Together 2021/Move It!）", "Edge 百佳 #40；EGM Greatest 200 #138"]
created_at: "2026-11-21"
updated_at: "2026-11-21"
---

# WarioWare, Inc.（game-000098）

## 核心体验
把"游戏"拆到最小单位——5 秒微游戏：标题一闪、操作一按、结束。**没有教程、没有上下文、没有存档**——纯直觉理解。210+ 微游戏 × 速度递增 = 设计者的"游戏语言词典"。

## 规则与状态转移（含最简伪代码）
- 状态：`(微游戏计数, 速度等级, 生命 4, 当前微游戏类型)`；输入：`{GBA 按键（大多数微游戏只用一两个键）}`。

```text
微游戏:  5 秒内完成（标题一闪 → 操作 → 成功/失败）
速度:   循环递增 → 时限缩短 → 认知负荷上升
生命:   4 条；Boss 关不限时可回命
```

## 输入与输出
- 输入：GBA 按键（微游戏各自定义含义——同一按钮在不同微游戏语义不同）。
- 输出：微游戏的即时反馈（成功/失败）、速度升级、Boss 关。

## 难度与学习曲线
难度=**直觉理解速度**：标题+画面即全部信息——玩家必须在 5 秒内理解"要做什么"并执行。微游戏由各程序员独立编码（Wikipedia：风格各异）= 设计多样性的制度化。

## 关联机制与模式
- 机制：mechanic-000100（5 秒微游戏格式与速度递增）
- 模式：pattern-000016（微游戏格式——"把游戏拆到最小"的设计方法论）
- 起源：Mario Artist: Polygon Studio 64DD 的 Sound Bomber 模式（Wikipedia）——64DD 失败硬件中回收的创意（原型管道变体）。
- 对照：与 game-000098 自身对照——微游戏的"无教程/无上下文"与 pattern-000016 零文本教学呼应但极端化（连标题都只有 3-4 个字）。

## 设计权衡
- 优点：微游戏格式把"游戏"拆到最小可玩单位——设计方法论即内容（210 个微游戏=210 次创意实验）；速度递增的节奏控制；MC 89 + Edge 奖；各程序员独立编码=风格多样性的制度化。
- 缺陷：微游戏质量不均（各程序员水平差异——Wikipedia 口径：风格各异既是优点也是缺点）；5 秒的限制使叙事/探索不可能。
- 反例：与 game-000029（Portal 6 小时教学）对照——同为教学设计，WarioWare 把教学压缩到标题+画面、Portal 扩展到 6 小时三拍；教学设计的时长光谱两端。
- 适用场景：聚会游戏；游戏设计教育（微游戏=最小设计练习）。

## 可复现的最小版本与算法
微游戏计时器+速度递增+生命系统+微游戏库即可复现核心框架；微游戏本身为内容层。

## 证据对照
| 关键事实 | 证据 |
|---|---|
| 2003-03-21 日本 GBA 发行 | Wikipedia |
| 210+ 微游戏×九舞台/速度递增/四命/Boss | Wikipedia |
| Sound Bomber 起源/便利贴收集/各程序员独立编码 | Wikipedia |
| MC 89/Edge Award/Gamespot Editor's Choice | Wikipedia |

## 推断与未知
- **未知**：确切销量（~2.8M 口径未在 Wikipedia 载——不采信）；每微游戏的开发时间。
- **推断（分析而非事实）**：微游戏格式是"设计教育"的隐形工具——每个微游戏都是一个独立的设计练习（分析）。便利贴收集（含团队外成员）是"创意民主化"的早期实践（分析）。

## 创新延伸（可验证假设素材）
1. 微游戏设计教育：学生做 5 秒微游戏的创意质量 vs 传统关卡设计的创意质量。
2. 速度递增的认知负荷曲线研究。
