---
title: 习题 6.8　主码与外码约束对多对一基数的强制性
short_title: 6.8 主码与外码约束对多对一基数的强制性
---

[第 6 章题目目录](../chapter-06.md)

## 题目

考虑由多对一联系集 `sec_course` 生成的关系模式 `sec_course`。在该关系上创建的主码（primary key）和外码（foreign key）约束能否强制执行多对一基数约束（many-to-one cardinality constraint）？请解释原因。

::::{dropdown} 查看参考答案与解析

**可以**强制执行多对一基数约束，但**不能**强制执行全部参与约束。

具体分析如下：

1. **为什么能强制多对一基数约束**：
   - 在大学模式中，`section` 的主码为 `(course_id, sec_id, semester, year)`（若作为独立关系表生成 `sec_course`，其主码同样由“多”端实体 `section` 的主码构成），而 `course_id` 是 `sec_course` 中参照 `course(course_id)` 的外码。
   - 由于 `section` 的主码同时也是 `sec_course` 的主码，一个特定的教学班（`section`）在 `sec_course` 关系中**至多只能出现一次**，因此它至多只能对应一门课程（`course`）；而一门课程的 `course_id` 可以在多条元组中出现（对应多个教学班）。这就严格保证了从 `section` 到 `course` 的**多对一**基数约束。

2. **局限性（无法强制全部参与）**：
   - 这些主码和外码约束不能强制执行**全部参与（total participation）** 约束，因为某门课程（`course`）或某个教学班（`section`）仍有可能完全不出现在 `sec_course` 关系中。（注：在大学模式中，`section` 是弱实体集，实际转换时会直接将 `sec_course` 合并进 `section` 表，此时 `course_id` 作为主码的一部分自动为 `NOT NULL`，从而保证了 `section` 的全部参与。）

::::

**来源**　第 7 版官方练习题解答（`6.pdf`）与社区解答（`dsc-answers`）
