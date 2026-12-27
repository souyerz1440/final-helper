---
title: 习题 4.19　多表自然全外连接中 title 为空的条件
short_title: 4.19 多表自然全外连接中 title 为空的条件
---

[第 4 章题目目录](../chapter-04.md)

## 题目

在什么情况下，如下查询的结果中会出现属性 `title` 为 `NULL` 的元组？

```sql
SELECT *
FROM student NATURAL FULL OUTER JOIN takes
     NATURAL FULL OUTER JOIN course;
```

::::{dropdown} 查看参考答案与解析

在以下任意一种情况下，结果中都会出现 `title` 为 `NULL` 的元组：

1. **课程本身的 `title` 为 `NULL`**：在大学数据库模式中，`course.title` 未声明为 `NOT NULL`，因此若某门课程的 `title` 属性本身为 `NULL`，无论该课程是否被选修，结果中对应的 `title` 都为 `NULL`。
2. **学生选修了非本系开设的课程**：`dept_name` 同时是 `student` 和 `course` 的属性。在计算 `(student NATURAL FULL OUTER JOIN takes) NATURAL FULL OUTER JOIN course` 时，公共属性为 `(course_id, dept_name)`。若学生选修了外系课程（`student.dept_name <> course.dept_name`），该选课元组无法与 `course` 中的任何元组匹配，全外连接会保留左表元组并将 `title` 和 `credits` 置为 `NULL`。
3. **存在从未选修过任何课程的学生**：在第一步 `student NATURAL FULL OUTER JOIN takes` 中，未选课学生的 `course_id` 为 `NULL`，在第二步自然全外连接中无法匹配任何 `course` 元组，从而产生 `title` 为 `NULL` 的结果元组。
4. **学生的 `dept_name` 为 `NULL`（或存在无对应 `student` 的 `takes` 元组）**：即使该学生选修了课程且 `course_id` 匹配，由于连接条件包含 `dept_name` 且 `NULL = course.dept_name` 为 `UNKNOWN`，仍无法与 `course` 匹配，导致 `title` 为 `NULL`。

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）仅列出了前两种情况（课程本身 `title` 为空、学生选修外系课程），遗漏了第 3 种非常常见的情况（**未选修任何课程的学生**，在 `student NATURAL FULL OUTER JOIN takes` 后 `course_id` 为 `NULL`，因而无法匹配 `course`）以及第 4 种情况（学生 `dept_name` 为 `NULL`）。上述解答已补充完整。
:::

::::

**来源**　社区解答（`dsc-answers`）
