---
title: 习题 3.2　绩点与平均学分绩点（GPA）查询
short_title: 3.2 绩点与平均学分绩点（GPA）查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

假设给定一个关系 `grade_points(grade, points)`（其中 `grade` 为主码），它提供从 `takes` 关系中的字母等级成绩到数值分数的映射；例如，`"A"` 对应 4 分，`"A-"` 对应 3.7 分，`"B+"` 对应 3.3 分，`"B"` 对应 3 分，依此类推。学生在某一门课程段中获得的**绩点（grade points）** 定义为该课程的学分数（`credits`）乘以该学生所得成绩对应的数值分数（`points`）。

基于上述关系和大学数据库模式，用 SQL 编写以下各查询。为简化起见，先假设 `takes` 关系中没有 `grade` 为 `null` 的元组。

a. 找出 `ID` 为 `'12345'` 的学生在所有已修课程中获得的总绩点（total grade points）。

b. 找出上述学生的平均学分绩点（GPA），即总绩点除以相关课程的总学分。

c. 找出每个学生的 `ID` 和平均学分绩点（GPA）。

d. 现在重新考虑上述各问，假设部分成绩可能为 `null`。说明你前面的解答是否仍然有效；如果无效，请给出能够正确处理空值的版本。

::::{dropdown} 查看参考答案与解析

**a.** 找出 `ID` 为 `'12345'` 的学生的总绩点：

基础查询（假设该学生至少修过一门课程）：

```sql
SELECT SUM(course.credits * grade_points.points) AS total_points
FROM takes, course, grade_points
WHERE takes.grade = grade_points.grade
  AND takes.course_id = course.course_id
  AND takes.ID = '12345';
```

如果学生 `'12345'` 未修过任何课程，上述不带 `GROUP BY` 的 `SUM` 查询会返回一行 `NULL`（而非 `0`）。若希望未修课的学生返回 `0`（且学生不存在时返回空集），可以在第一分支加上 `GROUP BY takes.ID` 后再与 `UNION` 组合：

```sql
(SELECT SUM(course.credits * grade_points.points) AS total_points
 FROM takes, course, grade_points
 WHERE takes.grade = grade_points.grade
   AND takes.course_id = course.course_id
   AND takes.ID = '12345'
 GROUP BY takes.ID)
UNION
(SELECT 0 AS total_points
 FROM student
 WHERE ID = '12345'
   AND NOT EXISTS (SELECT * FROM takes WHERE ID = '12345'));
```

**b.** 找出学生 `'12345'` 的平均学分绩点（GPA）：

基础查询：

```sql
SELECT SUM(course.credits * grade_points.points) / SUM(course.credits) AS GPA
FROM takes, course, grade_points
WHERE takes.grade = grade_points.grade
  AND takes.course_id = course.course_id
  AND takes.ID = '12345';
```

对于未修过任何课程的学生，总学分为 0，强行相除会产生除零错误；此时唯一有意义的定义是令其 GPA 为 `NULL`。加上 `GROUP BY takes.ID` 并使用 `UNION` 处理未修课的情况：

```sql
(SELECT SUM(course.credits * grade_points.points) / SUM(course.credits) AS GPA
 FROM takes, course, grade_points
 WHERE takes.grade = grade_points.grade
   AND takes.course_id = course.course_id
   AND takes.ID = '12345'
 GROUP BY takes.ID)
UNION
(SELECT NULL AS GPA
 FROM student
 WHERE ID = '12345'
   AND NOT EXISTS (SELECT * FROM takes WHERE ID = '12345'));
```

**c.** 找出每个学生的 `ID` 和平均学分绩点（GPA）：

```sql
(SELECT takes.ID,
        SUM(course.credits * grade_points.points) / SUM(course.credits) AS GPA
 FROM takes, course, grade_points
 WHERE takes.grade = grade_points.grade
   AND takes.course_id = course.course_id
 GROUP BY takes.ID)
UNION
(SELECT student.ID, NULL AS GPA
 FROM student
 WHERE NOT EXISTS (SELECT * FROM takes WHERE takes.ID = student.ID));
```

（注：部分数据库系统对两个整数相除会执行整数除法，若 `points` 与 `credits` 均为整型，应写作 `SUM(course.credits * grade_points.points) * 1.0 / SUM(course.credits)`；一般 `points` 为小数类型如 `NUMERIC(2,1)`，因此直接相除即可得到小数结果。）

**d.** 当部分 `takes.grade` 可能为 `null` 时的分析与修订：

- 对于**至少有一门非空成绩**的学生：连接条件 `takes.grade = grade_points.grade` 会自动过滤掉 `grade` 为 `NULL` 的 `takes` 元组，从而同时剔除这些课程的学分与绩点，分子与分母保持一致，计算结果正确。
- 但是，对于**选修了课程但所有成绩均为 `NULL`** 的学生，前面 (a)、(b)、(c) 中使用 `UNION` 的版本会失效！因为该学生在 `takes` 表中存在记录，导致 `NOT EXISTS (SELECT * FROM takes WHERE ...)` 为假，而在第一个 `UNION` 分支中又因为 `takes.grade = grade_points.grade` 过滤掉了全部元组，结果该学生会从最终结果中**彻底丢失**。

要正确处理“所有成绩均为 `NULL`”的学生，只需在 `NOT EXISTS` 子查询中增加 `grade IS NOT NULL` 条件即可。以 (c) 为例，完整修订版本如下（(a)、(b) 同理）：

```sql
(SELECT takes.ID,
        SUM(course.credits * grade_points.points) / SUM(course.credits) AS GPA
 FROM takes, course, grade_points
 WHERE takes.grade = grade_points.grade
   AND takes.course_id = course.course_id
 GROUP BY takes.ID)
UNION
(SELECT student.ID, NULL AS GPA
 FROM student
 WHERE NOT EXISTS (
     SELECT *
     FROM takes
     WHERE takes.ID = student.ID AND takes.grade IS NOT NULL
 ));
```

:::{note} 答案复核与订正
官方解答（`3.pdf`）与社区解答（`dsc-answers`）存在两处隐藏的 SQL 逻辑缺陷：
1. **在 (a) 的 `UNION` 写法中缺少 `GROUP BY takes.ID`**：无 `GROUP BY` 的 `SELECT SUM(...)` 在输入为空集时不会返回 0 行，而是返回 **1 行 `NULL`**；再与 `SELECT 0 ...` 做 `UNION`，当学生 `'12345'` 未修课时将返回**两行（`NULL` 和 `0`）** 而非单个 `0`。在第一分支加上 `GROUP BY takes.ID` 后，空输入将返回 0 行，从而使 `UNION` 精确返回单个 `0`（(b) 中也做相同修正，避免不存在该学生时错误返回一行 `NULL`）。
2. **在 (d) 中遗漏了“选课但所有成绩均为 `NULL`”的边界情况**：原解答认为 `takes.grade = grade_points.grade` 已经能正确处理所有 `NULL` 成绩；但若某学生选了课且所有 `grade` 都是 `NULL`，原 `UNION` 中的 `NOT EXISTS (SELECT * FROM takes WHERE ...)` 为假，导致该学生被遗漏。在 `NOT EXISTS` 中补充 `AND takes.grade IS NOT NULL` 即可彻底解决。
:::

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
