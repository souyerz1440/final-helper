---
title: 习题 4.2　外连接与标量子查询的 SQL 编写
short_title: 4.2 外连接与标量子查询的 SQL 编写
---

[第 4 章题目目录](../chapter-04.md)

## 题目

用 SQL 编写以下查询：

a. 显示所有教师的列表，给出每位教师的 `ID` 以及其所讲授课程段（section）的数量。确保未讲授任何课程段的教师所对应的数量显示为 `0`。要求使用**外连接**（outer join），且**不使用子查询**。

b. 重写 (a) 中的查询，要求使用**标量子查询**（scalar subquery），且**不使用外连接**。

c. 显示 2018 年春季学期（Spring 2018）开设的所有课程段列表，并给出讲授该课程段的每位教师的 `ID` 和 `name`。如果某个课程段有多位教师讲授，该课程段应在结果中出现与教师人数相同的次数；如果某个课程段没有任何教师讲授，也应出现在结果中，且教师姓名显示为 `"-"`。

d. 显示所有系（department）的列表以及每个系的教师总数，要求**不使用子查询**。确保没有教师的系也出现在结果中，且教师总数显示为 `0`。

::::{dropdown} 查看参考答案与解析

### (a) 使用外连接统计每位教师授课段数

```sql
SELECT ID, COUNT(sec_id) AS Number_of_sections
FROM instructor NATURAL LEFT OUTER JOIN teaches
GROUP BY ID;
```

**解析**：这里不能使用 `COUNT(*)`，因为对于未讲授任何课程段的教师，左外连接仍会生成一条由 `NULL` 填充的元组，`COUNT(*)` 会将其计为 `1` 而非 `0`。`COUNT(sec_id)`（或 `teaches` 中任何未出现在 `instructor` 中的属性）会忽略 `NULL` 值，从而对未授课的教师正确返回 `0`。

### (b) 使用标量子查询统计每位教师授课段数

```sql
SELECT ID,
       (SELECT COUNT(*)
        FROM teaches AS T
        WHERE T.ID = I.ID) AS Number_of_sections
FROM instructor AS I;
```

### (c) 2018 年春季学期所有课程段及授课教师

使用标准 SQL 的 `COALESCE` 函数：

```sql
SELECT course_id, sec_id, ID, COALESCE(name, '-') AS name
FROM (section NATURAL LEFT OUTER JOIN teaches)
     NATURAL LEFT OUTER JOIN instructor
WHERE semester = 'Spring' AND year = 2018;
```

在支持 `DECODE` 函数的系统（如 Oracle）中，也可以将 `COALESCE(name, '-')` 写为 `DECODE(name, NULL, '-', name)`。

**解析**：`section` 与 `teaches` 的公共属性是 `(course_id, sec_id, semester, year)`，而 `(section NATURAL LEFT OUTER JOIN teaches)` 与 `instructor` 的公共属性仅有 `ID`（`section` 和 `teaches` 中均不含 `dept_name`），因此此处连续使用自然左外连接不会产生 `dept_name` 冲突。

### (d) 统计各系教师总数（含无教师的系）

```sql
SELECT dept_name, COUNT(ID) AS num_instructors
FROM department NATURAL LEFT OUTER JOIN instructor
GROUP BY dept_name;
```

:::{note} 答案复核与订正
原官方解答（`4.pdf`）与社区解答（`dsc-answers`）在 (b) 小题中将列别名 `AS Number_of_sections` 写在了标量子查询括号内部：`(SELECT COUNT(*) AS Number_of_sections FROM teaches T WHERE T.id = I.id)`。在标准 SQL 及主流数据库（PostgreSQL、MySQL、Oracle 等）中，标量子查询内部的别名不会作为外层结果集的列名，应将 `AS Number_of_sections` 移至标量子查询的右括号之外。上述解答已作订正。
:::

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
