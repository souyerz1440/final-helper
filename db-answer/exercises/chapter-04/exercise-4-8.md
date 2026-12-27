---
title: 习题 4.8　教师上课教室冲突的查询与断言
short_title: 4.8 教师上课教室冲突的查询与断言
---

[第 4 章题目目录](../chapter-04.md)

## 题目

如 4.4.8 节所述，我们期望约束“一位教师不能在同一学期的同一时间段内在两个不同的教室讲授课程段”成立。

a. 编写一条 SQL 查询，返回所有违反该约束的 `(instructor, section)` 组合。

b. 编写一条 SQL 断言（assertion）来强制执行该约束（如 4.4.8 节所述，虽然断言是 SQL 标准的一部分，但当前一代数据库系统通常不支持此类断言）。

::::{dropdown} 查看参考答案与解析

（假设不同的 `time_slot_id` 对应的时间段互不重叠。）

### (a) 返回违反约束的所有 `(instructor, section)` 组合

为严格按题意返回违反约束的每一对 `(instructor, section)`（即具体的教师与冲突的课程段），可使用 `EXISTS` 子查询判断是否存在另一门由同一教师在同一学期、同一时间段讲授但位于不同教室的课程段：

```sql
SELECT DISTINCT I.ID, I.name, S1.course_id, S1.sec_id, S1.semester, S1.year
FROM instructor AS I
     JOIN teaches AS T1 ON I.ID = T1.ID
     JOIN section AS S1
       ON T1.course_id = S1.course_id
      AND T1.sec_id    = S1.sec_id
      AND T1.semester  = S1.semester
      AND T1.year      = S1.year
WHERE EXISTS (
    SELECT 1
    FROM teaches AS T2
         JOIN section AS S2
           ON T2.course_id = S2.course_id
          AND T2.sec_id    = S2.sec_id
          AND T2.semester  = S2.semester
          AND T2.year      = S2.year
    WHERE T2.ID = T1.ID
      AND S2.semester = S1.semester
      AND S2.year = S1.year
      AND S2.time_slot_id = S1.time_slot_id
      AND (S2.building <> S1.building OR S2.room_number <> S1.room_number)
);
```

如果只需要找出发生教室冲突的 `(教师, 学期, 学年, 时间段)` 组合，也可以用分组聚合写法（注意 `DISTINCT` 不可省略，以允许同一教师在同一时间段、**同一教室**合班讲授两个不同的课程段）：

```sql
SELECT ID, name, semester, year, time_slot_id,
       COUNT(DISTINCT (building, room_number)) AS num_rooms
FROM instructor NATURAL JOIN teaches NATURAL JOIN section
GROUP BY ID, name, semester, year, time_slot_id
HAVING COUNT(DISTINCT (building, room_number)) > 1;
```

### (b) 强制执行该约束的 SQL 断言

```sql
CREATE ASSERTION instructor_room_conflict CHECK (
    NOT EXISTS (
        SELECT ID, semester, year, time_slot_id
        FROM teaches NATURAL JOIN section
        GROUP BY ID, semester, year, time_slot_id
        HAVING COUNT(DISTINCT (building, room_number)) > 1
    )
);
```

（若追求对所有 SQL 方言的兼容性而不使用 `COUNT(DISTINCT (a, b))` 复合写法，可将 `NOT EXISTS` 内部替换为 (a) 小题中的自连接/相关子查询形式。）

:::{note} 答案复核与订正
原官方解答（`4.pdf`）与社区解答（`dsc-answers`）存在多处严重错误，此处已全部订正：
1. **错误地按 `sec_id` 分组（`4.pdf`）**：`4.pdf` 写为 `GROUP BY (ID, name, sec_id, semester, year, time_slot_id)`。将 `sec_id` 放入 `GROUP BY` 会把同一教师在同一时间段讲授的不同课程段分到不同组中，导致组内教室数恒为 1，几乎永远检测不到跨课程段的教室冲突（社区解答已移除 `sec_id`）。
2. **`HAVING` 子句遗漏 `DISTINCT`（`4.pdf`）**：`4.pdf` 尽管在文字解析中强调需要 `DISTINCT`，但在 `HAVING COUNT(building, room_number) > 1` 中漏写了 `DISTINCT`（社区解答已补上）。
3. **未返回 `(instructor, section)` 组合（`4.pdf` 与 `dsc-answers`）**：原分组查询只返回了 `(ID, name, semester, year, time_slot_id)`，并未列出具体的课程段 `(course_id, sec_id)`。本文在 (a) 中补全了返回 `(instructor, section)` 组合的精确写法。
4. **`CREATE ASSERTION` 语法缺失断言名称与括号（`4.pdf` 与 `dsc-answers`）**：原解答写为 `CREATE ASSERTION CHECK NOT EXISTS (...)`，缺少标准 SQL 必需的断言名称（如 `instructor_room_conflict`）以及 `CHECK (...)` 外层括号。
:::

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
