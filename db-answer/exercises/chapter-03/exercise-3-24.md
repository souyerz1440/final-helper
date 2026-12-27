---
title: 习题 3.24　查询特定院系导师指导的学生
short_title: 3.24 查询特定院系导师指导的学生
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出由 `Physics` 系教师担任导师（`advisor`）的所有 `Accounting` 系学生的姓名和 `ID`。

::::{dropdown} 查看参考答案与解析

```sql
SELECT s.name, s.ID
FROM student AS s
     INNER JOIN advisor AS a ON s.ID = a.s_id
     INNER JOIN instructor AS i ON a.i_id = i.ID
WHERE s.dept_name = 'Accounting'
  AND i.dept_name = 'Physics';
```

说明：在大学模式中，`advisor(s_id, i_id)` 的主码是 `s_id`（每位学生至多有一位导师），因此上述连接结果不会出现重复学生。

::::

**来源**　社区解答（`dsc-answers`）
