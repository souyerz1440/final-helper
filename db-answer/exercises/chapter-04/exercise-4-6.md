---
title: 习题 4.6　处理空成绩的 GPA 视图定义
short_title: 4.6 处理空成绩的 GPA 视图定义
---

[第 4 章题目目录](../chapter-04.md)

## 题目

基于习题 3.2 中的查询，展示如何定义视图 `student_grades(ID, GPA)` 以给出每位学生的平均绩点（grade-point average）。回想我们使用关系 `grade_points(grade, points)` 来获取字母等级对应的数值绩点。请确保你的视图定义能够正确处理 `takes` 关系中 `grade` 属性为 `NULL` 的情况。

::::{dropdown} 查看参考答案与解析

### 设计要点

1. **忽略 `grade` 为 `NULL` 的课程**：未出成绩的课程既不应计入总学分（`credit_sum`），也不应计入总学分绩点（`credit_points`）。
2. **避免除以零**：对于尚未选修任何课程、或所选课程成绩全部为 `NULL` 的学生，`credit_sum = 0`，此时不能做除以 `0` 的运算，而应返回 `NULL`。
3. **包含未选课的学生**：需保留在 `student` 中存在但在 `takes` 中没有记录的学生，其 `GPA` 为 `NULL`。

### 标准 SQL 参考实现（使用 `CASE`）

```sql
CREATE VIEW student_grades(ID, GPA) AS
SELECT ID,
       CASE
           WHEN credit_sum = 0 THEN NULL
           ELSE credit_points / credit_sum
       END
FROM (
    (SELECT ID,
            SUM(CASE WHEN grade IS NULL THEN 0 ELSE credits END) AS credit_sum,
            SUM(CASE WHEN grade IS NULL THEN 0 ELSE credits * points END) AS credit_points
     FROM (takes NATURAL JOIN course) NATURAL LEFT OUTER JOIN grade_points
     GROUP BY ID)
    UNION
    (SELECT ID, NULL, NULL
     FROM student
     WHERE ID NOT IN (SELECT ID FROM takes))
) AS student_totals;
```

> 使用 `NULLIF` 与外连接的更简洁等价写法：
> ```sql
> CREATE VIEW student_grades(ID, GPA) AS
> SELECT s.ID,
>        SUM(CASE WHEN t.grade IS NULL THEN 0 ELSE c.credits * g.points END)
>        / NULLIF(SUM(CASE WHEN t.grade IS NULL THEN 0 ELSE c.credits END), 0)
> FROM student AS s
>      LEFT OUTER JOIN (takes AS t NATURAL JOIN course AS c) ON s.ID = t.ID
>      LEFT OUTER JOIN grade_points AS g ON t.grade = g.grade
> GROUP BY s.ID;
> ```

在支持 `DECODE` 函数的系统（如 Oracle）中，也可使用 `DECODE(grade, NULL, 0, credits)` 和 `DECODE(credit_sum, 0, NULL, credit_sum)` 替代 `CASE` 表达式。

:::{note} 答案复核与订正
原官方解答（`4.pdf`）在 `FROM ((SELECT ...) UNION ...)` 的派生表（子查询）后省略了表别名；在标准 SQL 及 PostgreSQL、MySQL 等多数数据库中，派生表必须显式指定别名（如 `AS student_totals`），否则会报语法错误。上述解答已补全派生表别名，并补充了使用标准 `NULLIF` 与 `LEFT OUTER JOIN` 的简洁写法。
:::

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
