---
title: 习题 4.3　不使用外连接运算符重写外连接
short_title: 4.3 不使用外连接运算符重写外连接
---

[第 4 章题目目录](../chapter-04.md)

## 题目

在 SQL 中，外连接表达式可以不使用 SQL 的 `OUTER JOIN` 运算来计算。为说明这一事实，请展示如何在不使用外连接表达式的情况下重写以下每条 SQL 查询：

a.
```sql
SELECT * FROM student NATURAL LEFT OUTER JOIN takes;
```

b.
```sql
SELECT * FROM student NATURAL FULL OUTER JOIN takes;
```

::::{dropdown} 查看参考答案与解析

回想大学数据库模式中：
- `student(ID, name, dept_name, tot_cred)`（4 个属性）
- `takes(ID, course_id, sec_id, semester, year, grade)`（6 个属性）

两者的公共属性仅为 `ID`，因此自然连接结果包含 9 个属性，顺序为 `(ID, name, dept_name, tot_cred, course_id, sec_id, semester, year, grade)`。

### (a) 重写 `NATURAL LEFT OUTER JOIN`

```sql
SELECT * FROM student NATURAL JOIN takes
UNION
SELECT ID, name, dept_name, tot_cred, NULL, NULL, NULL, NULL, NULL
FROM student AS S1
WHERE NOT EXISTS (
    SELECT ID
    FROM takes AS T1
    WHERE T1.ID = S1.ID
);
```

也可以用 `WHERE ID NOT IN (SELECT ID FROM takes)` 替代 `NOT EXISTS`（由于 `takes.ID` 是主键的一部分、不为 `NULL`，此处使用 `NOT IN` 是安全的）。

### (b) 重写 `NATURAL FULL OUTER JOIN`

```sql
(SELECT * FROM student NATURAL JOIN takes)
UNION
(SELECT ID, name, dept_name, tot_cred, NULL, NULL, NULL, NULL, NULL
 FROM student AS S1
 WHERE NOT EXISTS (
     SELECT ID
     FROM takes AS T1
     WHERE T1.ID = S1.ID
 ))
UNION
(SELECT ID, NULL, NULL, NULL, course_id, sec_id, semester, year, grade
 FROM takes AS T1
 WHERE NOT EXISTS (
     SELECT ID
     FROM student AS S1
     WHERE T1.ID = S1.ID
 ));
```

**说明**：上述两个关系中由于 `student.ID` 和 `takes(ID, course_id, sec_id, semester, year)` 均为主键，不会产生重复元组，因此使用 `UNION` 与 `UNION ALL` 结果一致；在一般允许重复元组（多重集语义）的关系上，为严格等价于外连接应使用 `UNION ALL`。

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
