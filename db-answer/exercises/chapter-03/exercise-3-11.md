---
title: 习题 3.11　大学模式嵌套子查询与分组聚合
short_title: 3.11 大学模式嵌套子查询与分组聚合
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，用 SQL 编写以下查询：

a. 找出至少选修过一门 `Comp. Sci.` 系课程的所有学生的 `ID` 和姓名；确保结果中没有重复项。

b. 找出从未选修过任何在 2017 年之前开设的课程的所有学生的 `ID` 和姓名。

c. 对每个院系，找出该院系教师的最高工资。可以假设每个院系至少有一名教师。

d. 在上一查询计算出的各院系最高工资中，找出所有院系里的最低值。

::::{dropdown} 查看参考答案与解析

**a.** 找出至少选修过一门 `Comp. Sci.` 系课程的学生 `ID` 和姓名（去重）：

```sql
SELECT DISTINCT student.ID, student.name
FROM student
     INNER JOIN takes ON student.ID = takes.ID
     INNER JOIN course ON takes.course_id = course.course_id
WHERE course.dept_name = 'Comp. Sci.';
```

说明：如果一个学生选修了多门计算机系课程，连接后会产生多条记录，因此需要 `DISTINCT` 去重（也可改用 `WHERE EXISTS (...)` 直接在 `student` 表上筛选，自然无重复）。

**b.** 找出从未选修过任何在 2017 年之前开设的课程的学生 `ID` 和姓名：

```sql
SELECT ID, name
FROM student AS S
WHERE NOT EXISTS (
    SELECT *
    FROM takes AS T
    WHERE T.year < 2017 AND T.ID = S.ID
);
```

说明：从未选修过任何课程的学生也满足“没有选修过 2017 年之前的课程”，`NOT EXISTS` 能正确包含这些学生。

**c.** 找出每个院系教师的最高工资：

```sql
SELECT dept_name, MAX(salary) AS max_salary
FROM instructor
GROUP BY dept_name;
```

**d.** 找出各院系最高工资中的最低值：

```sql
WITH dept_max_salary(dept_name, max_salary) AS (
    SELECT dept_name, MAX(salary)
    FROM instructor
    GROUP BY dept_name
)
SELECT MIN(max_salary) AS min_of_max_salary
FROM dept_max_salary;
```

::::

**来源**　社区解答（`dsc-answers`）
