---
title: 习题 4.15　用 INNER JOIN ... USING 重写自然连接
short_title: 4.15 用 INNER JOIN ... USING 重写自然连接
---

[第 4 章题目目录](../chapter-04.md)

## 题目

重写如下查询：

```sql
SELECT *
FROM section NATURAL JOIN classroom;
```

要求不使用自然连接（`NATURAL JOIN`），而是改用带有 `USING` 条件的内连接（`INNER JOIN ... USING`）。

::::{dropdown} 查看参考答案与解析

关系 `section(course_id, sec_id, semester, year, building, room_number, time_slot_id)` 与关系 `classroom(building, room_number, capacity)` 的公共属性为 `building` 和 `room_number`。因此可重写为：

```sql
SELECT *
FROM section INNER JOIN classroom USING (building, room_number);
```

在标准 SQL 中，使用 `USING (building, room_number)` 时的 `SELECT *` 与 `NATURAL JOIN` 一样，会将连接列合并为一份并置于结果前列，等价于显式列出各列：

```sql
SELECT building, room_number, course_id, sec_id, semester, year, time_slot_id, capacity
FROM section INNER JOIN classroom USING (building, room_number);
```

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）在显式列出属性时对 `USING` 连接列加了表别名限定：`SELECT c.building, c.room_number, ... FROM section INNER JOIN classroom c USING (building, room_number)`。在标准 SQL 及 Oracle 等数据库中，出现在 `USING` 子句中的列**不能**带表名或表别名限定符（Oracle 会报 `ORA-25154: column part of USING clause cannot have qualifier`），应直接写作未限定的 `building, room_number` 或使用 `SELECT *`。上述解答已作修正。
:::

::::

**来源**　社区解答（`dsc-answers`）
