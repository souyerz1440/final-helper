---
title: 习题 2.2　违反外码约束的插入与删除示例
short_title: 2.2 违反外码约束的插入与删除示例
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑从 `instructor` 关系的 `dept_name` 属性到 `department` 关系的外码约束（foreign-key constraint）。请分别给出对这些关系进行插入（insert）和删除（delete）操作从而导致违反该外码约束的示例。

::::{dropdown} 查看参考答案与解析

1. **导致违反外码约束的插入示例**：
   向 `instructor` 表中插入元组：
   ```text
   (10111, 'Ostrom', 'Economics', 110000)
   ```
   若 `department` 表中不存在 `dept_name = 'Economics'` 的系元组，则该插入操作违反了 `instructor.dept_name` 参照 `department.dept_name` 的外码约束。

2. **导致违反外码约束的删除示例**：
   从 `department` 表中删除元组：
   ```text
   ('Biology', 'Watson', 90000)
   ```
   只要 `instructor` 表中仍存在至少一个 `dept_name = 'Biology'` 的教师元组（例如图 2.1 中的 `Crick`），删除该系元组就会产生悬空引用，从而违反外码约束。（注：若 `student` 等其他表也有指向 `department` 的外码且存在 `'Biology'` 系元组，同样会违反相应的外码约束。）

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
