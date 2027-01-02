---
title: 习题 4.18　查找没有经理的雇员（外连接与非外连接）
short_title: 4.18 查找没有经理的雇员（外连接与非外连接）
---

[第 4 章题目目录](../chapter-04.md)

## 题目

针对图 4.12 所示的雇员数据库（`employee(ID, person_name, street, city)`、`manages(ID, manager_id)`，主码均为 `ID`），编写一条查询，找出所有**没有经理**的雇员的 `ID`。注意：雇员可能根本没有出现在 `manages` 关系中，或者其 `manager_id` 为 `NULL`。请先使用**外连接**编写该查询，然后再**完全不使用外连接**重写该查询。

![图 4.12 雇员数据库](../assets/ch04/Figure_4.12.png)

::::{dropdown} 查看参考答案与解析

由于 `manages` 的主码是 `ID`，每位雇员在 `manages` 中至多有一条记录。

### 写法一：使用外连接

```sql
SELECT e.ID
FROM employee AS e LEFT OUTER JOIN manages AS m
     ON e.ID = m.ID
WHERE m.manager_id IS NULL;
```

（若某雇员在 `manages` 中无对应记录，则 `m.ID` 和 `m.manager_id` 均为 `NULL`，故 `WHERE m.manager_id IS NULL` 同时覆盖了“未出现在 `manages` 中”和“`manager_id` 为 `NULL`”两种情况。）

### 写法二：不使用外连接

使用 `NOT IN`（由于 `manages.ID` 是主码、必不为 `NULL`，此处 `NOT IN` 不会受空值陷阱影响）：

```sql
SELECT ID
FROM employee
WHERE ID NOT IN (
    SELECT ID
    FROM manages
    WHERE manager_id IS NOT NULL
);
```

也可以使用 `NOT EXISTS` 或 `EXCEPT` 实现：

```sql
SELECT e.ID
FROM employee AS e
WHERE NOT EXISTS (
    SELECT 1
    FROM manages AS m
    WHERE m.ID = e.ID AND m.manager_id IS NOT NULL
);
```

::::

**来源**　社区解答（`dsc-answers`）
