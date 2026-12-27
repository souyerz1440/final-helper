---
title: 习题 3.34　统计每个课程段的选课人数
short_title: 3.34 统计每个课程段的选课人数
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出每个课程段的选课人数。结果列应按 `"course_id, sec_id, year, semester, num"` 的顺序出现。不需要输出选课人数为 0 的课程段。

::::{dropdown} 查看参考答案与解析

```sql
SELECT course_id, sec_id, year, semester, COUNT(DISTINCT ID) AS num
FROM takes
GROUP BY course_id, sec_id, year, semester;
```

说明：因为题目不要求输出选课人数为 0 的课程段，直接对 `takes` 表按 `(course_id, sec_id, year, semester)` 分组统计即可。由于 `(ID, course_id, sec_id, semester, year)` 是 `takes` 的主码，`COUNT(DISTINCT ID)` 与 `COUNT(ID)` 或 `COUNT(*)` 等价。

::::

**来源**　社区解答（`dsc-answers`）
