---
title: 习题 7.3　用函数依赖表示一对一与多对一联系集
short_title: 7.3 用函数依赖表示一对一与多对一联系集
---

[第 7 章题目目录](../chapter-07.md)

## 题目

说明如何利用函数依赖表示以下约束：

- 实体集 `student` 与 `instructor` 之间存在**一对一（one-to-one）** 联系集。
- 实体集 `student` 与 `instructor` 之间存在**多对一（many-to-one）** 联系集。

::::{dropdown} 查看参考答案与解析

设 $Pk(r)$ 表示关系 $r$ 的主码属性（集）。在表示该联系集的关系模式中：

- **一对一联系集**：用如下两个函数依赖表示：

  $$
  Pk(\text{student}) \to Pk(\text{instructor}) \quad \text{且} \quad Pk(\text{instructor}) \to Pk(\text{student})
  $$

  含义是：任意两个具有相同学生主码值的元组，其教师主码值必定相同（一名学生至多对应一名教师）；同时，任意两个具有相同教师主码值的元组，其学生主码值必定相同（一名教师至多对应一名学生）。

- **多对一联系集**（从 `student` 到 `instructor` 的多对一）：用如下单个函数依赖表示：

  $$
  Pk(\text{student}) \to Pk(\text{instructor})
  $$

  含义是：同一个学生主码值只能唯一确定一个教师主码值，但多个不同的学生主码值可以对应同一个教师主码值。（若指从 `instructor` 到 `student` 的多对一，则相应表示为 $Pk(\text{instructor}) \to Pk(\text{student})$。）

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
