---
title: 习题 6.27　不相交与重叠特化约束的区别
short_title: 6.27 不相交与重叠特化约束的区别
---

[第 6 章题目目录](../chapter-06.md)

## 题目

解释**不相交约束（disjoint constraint）** 与**重叠约束（overlapping constraint）** 之间的区别。

::::{dropdown} 查看参考答案与解析

在概化/特化（generalization/specialization）结构中，不相交约束和重叠约束规定了**一个高层实体最多可以属于多少个低层实体集**：

1. **不相交特化约束（Disjoint Specialization Constraint）**：
   - 要求一个高层实体集中的每个实体**至多只能属于一个**低层特化实体集（即各个低层实体集两两互不相交）。
   - **示例**：在银行系统中，`account` 特化为 `checking_account`（支票账户）和 `savings_account`（储蓄账户），一个账户不能同时既是支票账户又是储蓄账户；又如机动车 `vehicle` 特化为 `motorcycle`、`passenger_car`、`van`、`bus`。

2. **重叠特化约束（Overlapping Specialization Constraint）**：
   - 允许一个高层实体集中的同一个实体**同时属于多个**低层特化实体集（即低层实体集之间可以有交集）。在 E-R 模型中，重叠特化通常是默认情况（除非显式标注为 `disjoint`）。
   - **示例**：在大学模式中，`person` 特化为 `employee`（雇员）和 `student`（学生），一名在读研究生同时担任助教时，就既属于 `student` 又属于 `employee`；又如习题 6.21 中，同一部 `video` 可以同时以蓝光光盘和可下载视频两种形式提供。

::::

**来源**　社区解答（`dsc-answers`）
