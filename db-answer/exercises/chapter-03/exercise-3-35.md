---
title: 习题 3.35　查询选课人数最多的课程段
short_title: 3.35 查询选课人数最多的课程段
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出选课人数最多的课程段（可能有多个并列）。结果列应按 `"courseid, secid, year, semester, num"` 的顺序出现。（使用 `WITH` 构造可能会比较方便。）

::::{dropdown} 查看参考答案与解析

```sql
WITH section_enrollment(courseid, secid, year, semester, num) AS (
    SELECT course_id, sec_id, year, semester, COUNT(DISTINCT ID)
    FROM takes
    GROUP BY course_id, sec_id, year, semester
)
SELECT courseid, secid, year, semester, num
FROM section_enrollment
WHERE num = (SELECT MAX(num) FROM section_enrollment);
```

说明：该写法通过 `WITH` 定义各课程段选课人数视图 `section_enrollment`，再筛选出 `num` 等于最大值的全部课程段，能够正确处理多个课程段并列最多的情况，且输出列名与顺序严格符合题目要求。

::::

**来源**　社区解答（`dsc-answers`）
