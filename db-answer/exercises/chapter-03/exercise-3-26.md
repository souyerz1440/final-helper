---
title: 习题 3.26　查询至少重修两次课程的学生与课程
short_title: 3.26 查询至少重修两次课程的学生与课程
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，用 SQL 完成以下查询：对每位至少重修某门课程两次（即至少修过该课程三次）的学生，显示其课程编号（`course_id`）和学生学号（`ID`）。请按课程编号排序显示结果，且不要显示重复行。

::::{dropdown} 查看参考答案与解析

```sql
SELECT course_id, ID
FROM takes
GROUP BY course_id, ID
HAVING COUNT(*) >= 3
ORDER BY course_id ASC;
```

说明：按 `(course_id, ID)` 分组既统计了每个学生在每门课程上的选修次数（`HAVING COUNT(*) >= 3`），又自然保证了输出的 `(course_id, ID)` 对不含重复行。

::::

**来源**　社区解答（`dsc-answers`）
