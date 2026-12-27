---
title: 习题 4.17　不用子查询与集合运算重写 EXCEPT 查询
short_title: 4.17 不用子查询与集合运算重写 EXCEPT 查询
---

[第 4 章题目目录](../chapter-04.md)

## 题目

在不使用子查询也不使用集合运算的前提下，用 SQL 表达如下查询：

```sql
SELECT ID
FROM student
EXCEPT
SELECT s_id
FROM advisor
WHERE i_id IS NOT NULL;
```

::::{dropdown} 查看参考答案与解析

原查询的语义是：找出所有**没有导师**的学生 `ID`（即在 `advisor` 关系中没有对应记录，或者虽有记录但 `i_id` 为 `NULL` 的学生）。

在大学数据库模式中，`advisor(s_id, i_id)` 的主码是 `s_id`（每位学生至多有一条导师记录），因此可用左外连接等价重写为：

```sql
SELECT s.ID
FROM student AS s LEFT OUTER JOIN advisor AS a
     ON s.ID = a.s_id
WHERE a.i_id IS NULL;
```

**解析**：
- 若某学生在 `advisor` 中没有任何记录，左外连接后 `a.s_id` 和 `a.i_id` 均为 `NULL`，满足 `a.i_id IS NULL`；
- 若某学生在 `advisor` 中有记录但 `a.i_id IS NULL`，同样满足 `a.i_id IS NULL`；
- （注：写成 `WHERE a.i_id IS NULL OR a.s_id IS NULL` 亦等价，其中 `a.s_id IS NULL` 是冗余条件。）

::::

**来源**　社区解答（`dsc-answers`）
