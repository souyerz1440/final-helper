---
title: 习题 4.1　多表自然连接的语义错误
short_title: 4.1 多表自然连接的语义错误
---

[第 4 章题目目录](../chapter-04.md)

## 题目

考虑下面这条 SQL 查询，其目的是找出 2017 年春季学期（Spring 2017）所讲授的所有课程名称以及对应授课教师的姓名：

```sql
SELECT name, title
FROM instructor NATURAL JOIN teaches NATURAL JOIN section NATURAL JOIN course
WHERE semester = 'Spring' AND year = 2017;
```

这条查询有什么问题？

::::{dropdown} 查看参考答案与解析

虽然这条查询在**语法上是正确的**，但它并**不能计算出预期的结果**。

原因在于 `dept_name` 同时是关系 `instructor` 和关系 `course` 的属性。在执行自然连接（`NATURAL JOIN`）时，系统会自动将所有同名属性做等值匹配，因此这里无意中引入了 `instructor.dept_name = course.dept_name` 的条件。结果导致：**只有当教师讲授本系开设的课程时，才会被包含在结果中**；跨系授课的记录都会被错误地过滤掉。

正确的写法应避免对 `instructor` 和 `course` 直接使用自然连接，例如使用 `JOIN ... USING` 或 `JOIN ... ON` 明确指定连接条件（同时注意到 `semester` 和 `year` 已存在于 `teaches` 中，也不必再连接 `section`）：

```sql
SELECT name, title
FROM (instructor NATURAL JOIN teaches) JOIN course USING (course_id)
WHERE semester = 'Spring' AND year = 2017;
```

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
