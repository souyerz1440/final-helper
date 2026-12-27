---
title: 习题 5.5　使用触发器防止教师同一时间段冲突授课
short_title: 5.5 使用触发器防止教师同一时间段冲突授课
---

[第 5 章题目目录](../chapter-05.md)

## 题目

展示如何使用触发器（trigger）强制执行如下约束：“一位教师不能在同一学期的同一时间段内讲授两个不同的课程段”（请记住，对 `teaches` 关系的修改以及对 `section` 关系的修改都可能违反该约束）。

::::{dropdown} 查看参考答案与解析

需要考虑所有可能破坏该约束的修改操作：
1. **向 `teaches` 插入或更新元组**：为教师分配了一个新课程段，而该教师在同一学期（`semester, year`）的同一时间段（`time_slot_id`）内已经讲授了另一个不同的课程段。
2. **更新 `section` 的时间段（或学期/学年）**：修改了某课程段的 `time_slot_id`（或 `semester`/`year`），导致讲授该课程段的某位教师与他在同一学期的另一门课发生时间段冲突。（注：由于 `teaches` 存在参照 `section` 的外键，向 `section` **插入**新元组时 `teaches` 中尚无引用该课程段的记录，因此真正会引发冲突的是对 `section` 的 **`UPDATE`**。）

### 触发器 1：`teaches` 表上的插入/更新前触发器

```sql
CREATE TRIGGER oneteach_insert_update
BEFORE INSERT OR UPDATE ON teaches
REFERENCING NEW ROW AS nrow
FOR EACH ROW
WHEN (EXISTS (
    SELECT 1
    FROM teaches AS t NATURAL JOIN section AS s1
         JOIN section AS s2
           ON s2.course_id = nrow.course_id
          AND s2.sec_id    = nrow.sec_id
          AND s2.semester  = nrow.semester
          AND s2.year      = nrow.year
    WHERE t.ID = nrow.ID
      AND s1.semester = nrow.semester
      AND s1.year = nrow.year
      AND s1.time_slot_id = s2.time_slot_id
      AND NOT (t.course_id = nrow.course_id
               AND t.sec_id = nrow.sec_id
               AND t.semester = nrow.semester
               AND t.year = nrow.year)
))
BEGIN
    ROLLBACK;
END;
```

### 触发器 2：`section` 表上的更新前触发器

```sql
CREATE TRIGGER onesec_update
BEFORE UPDATE OF time_slot_id, semester, year ON section
REFERENCING NEW ROW AS nrow
FOR EACH ROW
WHEN (EXISTS (
    SELECT 1
    FROM teaches AS t1
         JOIN teaches AS t2 ON t1.ID = t2.ID
         JOIN section AS s2
           ON t2.course_id = s2.course_id
          AND t2.sec_id    = s2.sec_id
          AND t2.semester  = s2.semester
          AND t2.year      = s2.year
    WHERE t1.course_id = nrow.course_id
      AND t1.sec_id    = nrow.sec_id
      AND t1.semester  = nrow.semester
      AND t1.year      = nrow.year
      AND s2.semester  = nrow.semester
      AND s2.year      = nrow.year
      AND s2.time_slot_id = nrow.time_slot_id
      AND NOT (s2.course_id = nrow.course_id
               AND s2.sec_id = nrow.sec_id
               AND s2.semester = nrow.semester
               AND s2.year = nrow.year)
))
BEGIN
    ROLLBACK;
END;
```

*(注：上述触发器遵循教材第 5 章的 SQL 触发器写法，使用 `ROLLBACK` 中止违规操作；在标准 SQL/PSM 及多数现代 DBMS 如 PostgreSQL、MySQL 中，触发器内通常改用 `SIGNAL SQLSTATE '45000'` 或 `RAISE EXCEPTION` 抛出错误以回滚语句。)*

:::{note} 答案复核与订正
原官方解答（`5.pdf` 图 5.103）与社区解答（`dsc-answers`）存在多处严重逻辑错误，此处已全部订正：
1. **遗漏 `semester` 和 `year` 过滤条件**：原 `onesec` 和 `oneteach` 触发器在查询教师已占用的 `time_slot_id` 时均**没有限定 `semester = nrow.semester AND year = nrow.year`**，导致一名教师只要在某年某学期用过时间段 `A`，以后任何学年的任何学期都再也不能在时间段 `A` 授课！
2. **遗漏 `UPDATE` 触发事件**：原解答仅定义了 `BEFORE INSERT ON section` 和 `BEFORE INSERT ON teaches`，完全未处理 `UPDATE`。事实上，由于 `teaches` 参照 `section` 的外键，新插入 `section` 的课程段不可能已有授课教师，真正会导致 `section` 侧违反约束的是 `UPDATE ON section`（修改 `time_slot_id` 等）。
3. **更新时需排除自身元组**：若在 `UPDATE` 时不排除 `(course_id, sec_id, semester, year)` 自身，修改课程段的其他属性（如 `room_number`）或重新赋值相同时间段会与自身发生误判冲突。
:::

::::

**来源**　第 7 版官方练习题解答（`5.pdf`）与社区解答（`dsc-answers`）
