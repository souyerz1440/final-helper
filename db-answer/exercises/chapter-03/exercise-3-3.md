---
title: 习题 3.3　大学模式插入、删除与更新操作
short_title: 3.3 大学模式插入、删除与更新操作
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，用 SQL 编写以下插入（insert）、删除（delete）或更新（update）操作：

a. 将 `Comp. Sci.` 系每位教师的工资提高 10%。

b. 删除所有从未开设过的课程（即未在 `section` 关系中出现的课程）。

c. 将每位总学分（`tot_cred`）大于 100 的学生插入为同一院系的教师，工资为 \$10,000。

::::{dropdown} 查看参考答案与解析

**a.** 将 `Comp. Sci.` 系每位教师的工资提高 10%：

```sql
UPDATE instructor
SET salary = salary * 1.10
WHERE dept_name = 'Comp. Sci.';
```

**b.** 删除所有从未开设过的课程：

```sql
DELETE FROM course
WHERE course_id NOT IN (SELECT course_id FROM section);
```

说明：因为 `section.course_id` 是 `section` 主码的一部分，不可能为 `NULL`，所以使用 `NOT IN` 是安全的；也可以改写为更通用的 `NOT EXISTS` 形式：

```sql
DELETE FROM course
WHERE NOT EXISTS (
    SELECT *
    FROM section
    WHERE section.course_id = course.course_id
);
```

**c.** 将每位 `tot_cred > 100` 的学生插入为同一院系的教师，工资为 10000：

```sql
INSERT INTO instructor (ID, name, dept_name, salary)
SELECT ID, name, dept_name, 10000
FROM student
WHERE tot_cred > 100;
```

说明：如果实际运行的大学数据库模式在 `instructor` 表上定义了 `CHECK (salary > 29000)` 约束，或者某些学生的 `ID` 与现有教师的 `ID` 冲突，该插入语句会因违反约束而被数据库拒绝；但就题目要求而言，上述 SQL 为标准解答。

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
