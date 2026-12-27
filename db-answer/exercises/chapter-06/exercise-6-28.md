---
title: 习题 6.28　全部与部分特化约束的区别
short_title: 6.28 全部与部分特化约束的区别
---

[第 6 章题目目录](../chapter-06.md)

## 题目

解释**全部约束（total constraint）** 与**部分约束（partial constraint）** 之间的区别。

::::{dropdown} 查看参考答案与解析

在概化/特化（generalization/specialization）结构中（又称完备性约束 / completeness constraint），全部约束和部分约束规定了**高层实体集中的每一个实体是否都必须至少属于某一个低层实体集**：

1. **全部特化/概化约束（Total Specialization / Generalization Constraint）**：
   - 要求高层实体集中的**每一个实体都必须至少属于一个**低层实体集（不允许存在只属于高层而不属于任何低层的实体）。
   - **示例**：在大学模式中，若 `employee` 特化为 `instructor`（教师）和 `secretary`（秘书）且学校不存在其他类型的雇员，则该特化为全部约束；又如习题 6.23 中的 `location` 全部特化为 `truck`、`plane`、`airport`、`warehouse`。

2. **部分特化/概化约束（Partial Specialization / Generalization Constraint）**：
   - 允许高层实体集中的**某些实体不属于任何一个**低层实体集（在 E-R 模型中，部分特化通常是默认情况）。
   - **示例**：在大学模式中，`person` 特化为 `employee` 和 `student`，但数据库中也可能记录了既不是在校学生也不是教职工的校友或访客，因此 `person` 的特化是部分约束。

*补充说明*：在 E-R 模型的**联系集（relationship set）** 中，也有类似术语——**全部参与（total participation）** 表示实体集中的每个实体都至少参与该联系集中的一个联系（用双线表示），而**部分参与（partial participation）** 表示实体集中只有部分实体可能参与该联系（用单线表示）。

::::

**来源**　社区解答（`dsc-answers`）
