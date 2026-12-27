---
title: 习题 4.21　视图 tot_credits 不允许插入元组的原因
short_title: 4.21 视图 tot_credits 不允许插入元组的原因
---

[第 4 章题目目录](../chapter-04.md)

## 题目

对于习题 4.20（原第 7 版教材印刷误标为“习题 4.18”）中定义的视图 `tot_credits(year, num_credits)`，解释为什么数据库系统不允许通过该视图向数据库插入元组。

::::{dropdown} 查看参考答案与解析

数据库系统不允许通过视图 `tot_credits(year, num_credits)` 插入元组，因为该视图不满足 SQL 可更新视图（updatable view）的条件（参见教材 4.2.4 节），具体违反了以下全部三项规则：

1. **`FROM` 子句引用了多个关系**：`tot_credits` 的定义连接了 `takes` 和 `course` 两个表，而非单个关系。
2. **`SELECT` 子句包含聚合函数**：使用了 `SUM(credits)`。
3. **包含 `GROUP BY` 子句**：按 `year` 进行了分组聚合。

**语义原因**：假设尝试执行 `INSERT INTO tot_credits VALUES (2020, 12)`，数据库系统无法唯一且无歧义地决定应当向 `takes` 和 `course` 插入哪些学生、哪些课程、哪些课程段以及多少门课程，才能使 2020 年的总学分恰好为 12。因此，任何包含多表连接、聚合函数或分组的视图在 SQL 中都不可直接更新。

:::{note} 答案复核与订正
第 7 版教材原题将交叉引用误印为“Exercise 4.18”（沿用了第 6 版的题号；在第 7 版中该视图定义题顺延为 **Exercise 4.20**）。原社区解答（`dsc-answers`）仅标注了“4.18 中没有视图”而未作答。本文已指明教材题号勘误，并针对习题 4.20 的 `tot_credits` 视图给出了完整解答。
:::

::::

**来源**　社区解答（`dsc-answers`）
