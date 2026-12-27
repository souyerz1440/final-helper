---
title: 习题 4.14　追加 NATURAL JOIN section 不改变结果的原因
short_title: 4.14 追加 NATURAL JOIN section 不改变结果的原因
---

[第 4 章题目目录](../chapter-04.md)

## 题目

考虑如下查询：

```sql
SELECT course_id, semester, year, sec_id, AVG(tot_cred)
FROM takes NATURAL JOIN student
WHERE year = 2017
GROUP BY course_id, semester, year, sec_id
HAVING COUNT(ID) >= 2;
```

解释为什么在 `FROM` 子句末尾追加 `NATURAL JOIN section` 不会改变该查询的结果。

::::{dropdown} 查看参考答案与解析

在 `FROM` 子句末尾追加 `NATURAL JOIN section` 不会改变查询结果，由以下三个条件共同保证：

1. **公共属性恰为外键与主码**：`(takes NATURAL JOIN student)` 与 `section` 的公共属性集合恰好是 `(course_id, sec_id, semester, year)`，不存在其他同名属性冲突（`section` 的其余属性是 `building`、`room_number`、`time_slot_id`，在 `takes` 和 `student` 中均不出现）。
2. **每条元组恰好匹配一次（既不丢失也不增殖）**：
   - 在大学数据库模式中，`(course_id, sec_id, semester, year)` 是 `takes` 的外键，参照 `section` 的主码 `(course_id, sec_id, semester, year)`，且这四个属性是 `takes` 主码的一部分，因此均**不为 `NULL`**。
   - 由参照完整性约束保证，`takes NATURAL JOIN student` 中的每一条元组在 `section` 中**至少能匹配到一条**元组（不会丢失元组）；
   - 由 `section` 的主码唯一性保证，每一条元组在 `section` 中**至多只能匹配到一条**元组（不会使元组数倍增，从而不影响 `AVG(tot_cred)` 和 `COUNT(ID)` 的结果）。
3. **查询未引用 `section` 的额外属性**：`SELECT`、`WHERE`、`GROUP BY` 和 `HAVING` 子句均未引用 `section` 独有的属性。

因此，`NATURAL JOIN section` 与原连接结果是一一对应的，最终查询结果完全不变。

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）仅提及了外键约束保证每条 `takes` 元组在 `section` 中存在匹配项（即不丢失元组），但忽略了两个同样关键的条件：(1) `(course_id, sec_id, semester, year)` 是 `section` 的**主码**（确保至多匹配一条，不会导致元组重复从而扭曲 `COUNT` 与 `AVG`）；(2) `section` 与 `takes`/`student` 之间没有其他意外的同名属性冲突。上述解析已补全完整证明。
:::

::::

**来源**　社区解答（`dsc-answers`）
