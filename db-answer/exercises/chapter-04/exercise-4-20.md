---
title: 习题 4.20　定义每年选修总学分的视图 tot_credits
short_title: 4.20 定义每年选修总学分的视图 tot_credits
---

[第 4 章题目目录](../chapter-04.md)

## 题目

展示如何定义视图 `tot_credits(year, num_credits)`，给出每一年所有学生选修课程的总学分数。

::::{dropdown} 查看参考答案与解析

```sql
CREATE VIEW tot_credits(year, num_credits) AS
SELECT year, SUM(credits)
FROM takes NATURAL JOIN course
GROUP BY year;
```

**解析**：`takes` 与 `course` 的唯一公共属性为 `course_id`，自然连接将每条选课记录与其对应课程的学分数 `credits` 关联，再按 `year` 分组求和即可得到每年选修的总学分数。

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）在 `CREATE VIEW` 定义内部加入了 `ORDER BY year ASC` 并加了外层括号。在标准 SQL 及部分数据库系统（如 SQL Server）中，视图表示无序的关系，**不允许在视图定义中使用 `ORDER BY`**（排序应在查询视图时指定）。上述解答已移除视图定义中的 `ORDER BY`。
:::

::::

**来源**　社区解答（`dsc-answers`）
