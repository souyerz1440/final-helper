---
title: 习题 4.16　用外连接查找从未选课的学生
short_title: 4.16 用外连接查找从未选课的学生
---

[第 4 章题目目录](../chapter-04.md)

## 题目

使用大学数据库模式，编写一条 SQL 查询，找出从未在大学选修过任何课程的每位学生的 `ID`。要求**不使用子查询**，也**不使用集合运算**（请使用外连接）。

::::{dropdown} 查看参考答案与解析

```sql
SELECT s.ID
FROM student AS s LEFT OUTER JOIN takes AS t
     ON s.ID = t.ID
WHERE t.ID IS NULL;
```

**解析**：
- 对 `student` 与 `takes` 按 `ID` 执行左外连接后，所有在 `takes` 中没有匹配记录的学生都会保留在结果中，且 `t.ID`（以及 `takes` 的所有其他属性）均为 `NULL`。
- 由于 `takes.ID` 是 `takes` 主码的一部分（必为非空），`t.ID IS NULL` 精确筛选出那些从未选修过任何课程的学生；且每个未选课的学生在左外连接结果中只出现一次，无需 `DISTINCT`。

::::

**来源**　社区解答（`dsc-answers`）
