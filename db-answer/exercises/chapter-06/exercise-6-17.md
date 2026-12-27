---
title: 习题 6.17　弱实体集与强实体集的区别
short_title: 6.17 弱实体集与强实体集的区别
---

[第 6 章题目目录](../chapter-06.md)

## 题目

解释**弱实体集（weak entity set）** 与**强实体集（strong entity set）** 之间的区别。

::::{dropdown} 查看参考答案与解析

1. **弱实体集（Weak Entity Set）**：
   - 其存在依赖于另一个实体集，后者称为它的**标识实体集（identifying entity set）** 或**属主实体集（owner entity set）**；两者之间的联系称为**标识性联系（identifying relationship）**（从弱实体集到标识实体集为多对一，且弱实体集必须全部参与）。
   - 弱实体集自身没有足够构成主码的属性，而是使用**分辨符（discriminator，又称部分码 / partial key）** 与标识实体集的**主码**组合起来，共同唯一标识弱实体集中的每个实体。
   - 例如，在大学模式中，`section` 是弱实体集，`course` 是其标识实体集，`section` 的分辨符为 `(sec_id, semester, year)`，其完整主码为 `(course_id, sec_id, semester, year)`。

2. **强实体集（Strong Entity Set）**：
   - 不依赖于其他实体集即可独立存在的实体集（即不是弱实体集的实体集）称为强实体集。
   - 强实体集仅凭自身的属性就能构成**主码（primary key）**，从而唯一标识其中的每一个实体（例如 `student`、`course`、`instructor`）。

（参见教材第 6.5.3 节。）

::::

**来源**　社区解答（`dsc-answers`）
