---
title: 习题 3.27　查询至少重修过三门不同课程的学生
short_title: 3.27 查询至少重修过三门不同课程的学生
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出至少重修过三门不同课程（每门课程至少重修一次，即至少修过两次）的学生的 `ID`。

::::{dropdown} 查看参考答案与解析

```sql
WITH retaken_courses(ID, course_id) AS (
    SELECT ID, course_id
    FROM takes
    GROUP BY ID, course_id
    HAVING COUNT(*) >= 2
)
SELECT ID
FROM retaken_courses
GROUP BY ID
HAVING COUNT(*) >= 3;
```

解析：
1. CTE `retaken_courses` 按 `(ID, course_id)` 分组并筛选 `COUNT(*) >= 2`，得到所有“学生-被重修的课程”不重复对；
2. 外层查询按 `ID` 分组并筛选 `COUNT(*) >= 3`，即可找出重修过的不同课程数不少于 3 门的学生 `ID`。

::::

**来源**　社区解答（`dsc-answers`）
