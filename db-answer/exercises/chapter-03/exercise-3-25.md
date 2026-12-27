---
title: 习题 3.25　查询预算高于哲学系的院系
short_title: 3.25 查询预算高于哲学系的院系
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出所有预算（`budget`）高于 `Philosophy` 系的院系名称，并按字母顺序排列输出。

::::{dropdown} 查看参考答案与解析

```sql
SELECT dept_name
FROM department
WHERE budget > (
    SELECT budget
    FROM department
    WHERE dept_name = 'Philosophy'
)
ORDER BY dept_name ASC;
```

说明：因为 `dept_name` 是 `department` 表的主码，子查询至多返回一个标量值，可直接用于 `>` 比较；`ORDER BY dept_name ASC` 按字典序升序排列。

::::

**来源**　社区解答（`dsc-answers`）
