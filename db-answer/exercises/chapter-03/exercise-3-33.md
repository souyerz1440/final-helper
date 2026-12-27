---
title: 习题 3.33　查询在下午开设过课程段的计算机系课程
short_title: 3.33 查询在下午开设过课程段的计算机系课程
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出 `Comp. Sci.` 系中至少有一个课程段包含下午课时（即结束时间在 12:00 或 12:00 之后）的每门课程的课程编号（`course_id`）和课程名称（`title`）。（如果有重复行，应当去重。）

::::{dropdown} 查看参考答案与解析

```sql
SELECT c.course_id, c.title
FROM course AS c
WHERE c.dept_name = 'Comp. Sci.'
  AND EXISTS (
      SELECT *
      FROM section AS s
      WHERE s.course_id = c.course_id
        AND s.time_slot_id IN (
            SELECT time_slot_id
            FROM time_slot
            WHERE end_hr >= 12
        )
  );
```

说明：
1. 在大学模式中，`time_slot(time_slot_id, day, start_hr, start_min, end_hr, end_min)` 采用 24 小时制记录时间，因此 `end_hr >= 12` 精确对应“结束时间在 12:00 或 12:00 之后”。
2. 由于 `course_id` 是 `course` 表的主码，在 `course` 表上使用 `EXISTS` 筛选自然不会产生重复元组（若改用多表连接，则需在 `SELECT` 后加 `DISTINCT`）。

::::

**来源**　社区解答（`dsc-answers`）
