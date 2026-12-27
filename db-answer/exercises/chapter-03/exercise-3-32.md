---
title: 习题 3.32　查询从未给过 A 但给过其他非空成绩的教师
short_title: 3.32 查询从未给过 A 但给过其他非空成绩的教师
---

[第 3 章题目目录](../chapter-03.md)

## 题目

改写上一题（习题 3.31）的查询，但同时确保结果中仅包含**至少在某门课程中给过一个其他非空（non-null）成绩**的教师。

::::{dropdown} 查看参考答案与解析

使用 `NOT EXISTS` 与 `EXISTS` 组合（对 `NULL` 完全安全）：

```sql
SELECT i.ID, i.name
FROM instructor AS i
WHERE NOT EXISTS (
    SELECT *
    FROM teaches INNER JOIN takes
         ON teaches.course_id = takes.course_id
        AND teaches.sec_id = takes.sec_id
        AND teaches.semester = takes.semester
        AND teaches.year = takes.year
    WHERE teaches.ID = i.ID
      AND takes.grade = 'A'
)
AND EXISTS (
    SELECT *
    FROM teaches INNER JOIN takes
         ON teaches.course_id = takes.course_id
        AND teaches.sec_id = takes.sec_id
        AND teaches.semester = takes.semester
        AND teaches.year = takes.year
    WHERE teaches.ID = i.ID
      AND takes.grade IS NOT NULL
);
```

解析：
1. 第一个条件 `NOT EXISTS (... AND takes.grade = 'A')` 确保该教师从未给过 `'A'`；
2. 第二个条件 `EXISTS (... AND takes.grade IS NOT NULL)` 确保该教师至少给过一个非空成绩（结合第一个条件，该非空成绩必然不是 `'A'`）；
3. 即使该教师所授课程中同时包含部分 `grade IS NULL` 的选课记录（例如给出过 `'B'` 和 `NULL`），上述查询也能正确将其纳入结果。

:::{note} 答案复核与订正
社区解答（`dsc-answers`）沿用了习题 3.31 中存在缺陷的 `'A' NOT IN (SELECT takes.grade ...)`（未加 `AND takes.grade IS NOT NULL`）。如果一位教师给过 `'B'` 且同时存在尚未打分的 `NULL` 成绩记录，他完全满足题意，却会因 `'A' NOT IN ('B', NULL)` 求值为 `UNKNOWN` 而被社区解答错误排除。订正版本改用 `NOT EXISTS` 与 `EXISTS` 彻底修复了该 `NULL` 逻辑漏洞。
:::

::::

**来源**　社区解答（`dsc-answers`）
