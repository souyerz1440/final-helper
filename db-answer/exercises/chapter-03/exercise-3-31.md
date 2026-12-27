---
title: 习题 3.31　查询从未给过 A 等级成绩的教师
short_title: 3.31 查询从未给过 A 等级成绩的教师
---

[第 3 章题目目录](../chapter-03.md)

## 题目

使用大学数据库模式，编写一个 SQL 查询，找出在所讲授的任何课程中都从未给过 `'A'` 等级成绩的每位教师的 `ID` 和姓名。（从未讲授过任何课程的教师平凡地满足该条件。）

::::{dropdown} 查看参考答案与解析

最安全且推荐的写法是使用 `NOT EXISTS`：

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
);
```

如果使用 `NOT IN`，则**必须**在子查询中显式排除 `takes.grade IS NULL`：

```sql
SELECT i.ID, i.name
FROM instructor AS i
WHERE 'A' NOT IN (
    SELECT takes.grade
    FROM teaches INNER JOIN takes
         ON teaches.course_id = takes.course_id
        AND teaches.sec_id = takes.sec_id
        AND teaches.semester = takes.semester
        AND teaches.year = takes.year
    WHERE teaches.ID = i.ID
      AND takes.grade IS NOT NULL
);
```

注意两点常见陷阱：
1. **切勿对 `teaches` 和 `takes` 使用 `NATURAL JOIN`**！因为两张表都含有同名属性 `ID`（`teaches.ID` 是教师号，而 `takes.ID` 是学生学号），自然连接会把两者错误地等值连接。
2. **防范 `NOT IN` 的 `NULL` 陷阱**：若某位教师从未给过 `'A'`，但所授课程中有学生尚未出成绩（`takes.grade IS NULL`），则子查询结果包含 `NULL`；在 SQL 三值逻辑中，`'A' NOT IN ('B', NULL)` 求值为 `UNKNOWN` 而非 `TRUE`，会导致该教师被错误排除。使用 `NOT EXISTS` 或添加 `AND takes.grade IS NOT NULL` 可彻底避免该错误。

:::{note} 答案复核与订正
社区解答（`dsc-answers`）写作 `'A' NOT IN (SELECT takes.grade ... WHERE teaches.id = i.id)`，**未过滤 `takes.grade IS NULL`**。只要某位未给过 `'A'` 的教师所授课程中存在任何 `grade` 为 `NULL` 的选课记录，`'A' NOT IN (..., NULL)` 就会求值为 `UNKNOWN`，将该教师错误地漏掉。订正版本改用 `NULL` 安全的 `NOT EXISTS`（并给出修正后的 `NOT IN` 写法）。
:::

::::

**来源**　社区解答（`dsc-answers`）
