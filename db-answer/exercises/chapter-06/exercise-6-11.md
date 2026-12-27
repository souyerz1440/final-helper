---
title: 习题 6.11　多对多及一对多“一”端全部参与约束的实现
short_title: 6.11 多对多及一对多“一”端全部参与约束的实现
---

[第 6 章题目目录](../chapter-06.md)

## 题目

在 SQL 中，外码约束只能参照被参照关系的主码属性，或使用 `UNIQUE` 约束声明为超码的其他属性。因此，无法仅通过在由联系集创建的关系上使用主码（`PRIMARY KEY`）、外码（`FOREIGN KEY`）和 `NOT NULL` 约束，来强制执行多对多联系集上的全部参与约束（或一对多联系集“一”端上的全部参与约束）。

a. 解释原因。

b. 说明如何使用复杂的 `CHECK` 约束或断言（`ASSERTION`，参见第 4.4.8 节）来强制执行全部参与约束。（遗憾的是，目前主流数据库系统均尚未广泛支持这些特性。）

::::{dropdown} 查看参考答案与解析

### (a) 原因分析

1. **多对多联系集的情况**：
   - 多对多联系集 $R$ 必须表示为一个独立的关系模式，不能与任何一方参与实体集（如 $E_1$ 或 $E_2$）合并。
   - 若要强制实体集 $E_1$ 全部参与 $R$，需要确保 $E_1$ 中出现的每一个主码值也至少在 $R$ 中出现一次（即 $E_1$ 参照 $R$）。
   - 然而，在多对多联系关系 $R$ 中，对应于 $E_1$ 主码的属性**不是唯一的**（同一实体可参与多个联系元组），因此它既不是 $R$ 的主码，也不是 `UNIQUE` 超码。由于 SQL 规定外码只能参照被参照表的 `PRIMARY KEY` 或 `UNIQUE` 属性，我们无法在 $E_1$ 上建立指向 $R$ 的外码约束。

2. **一对多（或多对一）联系集“一”端的情况**：
   - 设 $R$ 是从 $A$（“多”端）到 $B$（“一”端）的多对一联系，即使将 $R$ 合并入 $A$ 中，属性 $b$（参照 $B$ 主码的外码）在 $A$ 中依然**不是唯一的**（多个 $A$ 实体可以对应同一个 $B$ 实体）。
   - 出于与上述完全相同的原因，无法在“一”端关系 $B$ 上建立参照 $A(b)$ 的外码约束，也就无法仅靠 `PRIMARY KEY`、`FOREIGN KEY` 和 `NOT NULL` 来保证 $B$ 中的每个主码值都在 $A$ 中出现。

### (b) 使用复杂 `CHECK` 约束或 `ASSERTION` 强制全部参与

设联系 $R$ 是从实体 $A$（主码 $a$）到实体 $B$（主码 $b$）的多对一联系，且 $R$ 已合并到 $A$ 中（$A$ 含外码 $b$ 参照 $B(b)$）。

1. **使用带子查询的 `CHECK` 约束（官方思路）**：
   在“一”端关系 $B$ 上添加如下延迟检查约束：

```sql
ALTER TABLE B
ADD CONSTRAINT total_part CHECK (b IN (SELECT b FROM A)) DEFERRABLE;

SET CONSTRAINTS total_part DEFERRED;
```

   **为什么必须设置为延迟检查（`DEFERRED`）？**
   - 如果约束在每条语句执行后立即检查：当先向 $B$ 插入新元组 $b_0$ 时，$A$ 中尚无 $b_0$，会违反 `total_part`；而若先向 $A$ 插入引用 $b_0$ 的元组，又会因 $B$ 中尚无 $b_0$ 而违反外码约束，陷入死锁。
   - 将约束设为 `DEFERRED` 后，约束推迟到**事务提交（`COMMIT`）时**才检查，从而允许在同一个事务中先后向 $B$ 和 $A$ 插入相关元组。

2. **使用全局断言 `CREATE ASSERTION`（更完备的标准 SQL 写法）**：
   对于一对多“一”端（$B$ 全部参与 $R$，已合并入 $A$）：

```sql
CREATE ASSERTION total_part_B CHECK (
    NOT EXISTS (
        SELECT b FROM B
        WHERE b NOT IN (SELECT b FROM A WHERE b IS NOT NULL)
    )
);
```

   对于多对多联系 $R$（实体 $E_1$ 主码为 $e_1$，要求 $E_1$ 全部参与 $R$）：

```sql
CREATE ASSERTION total_part_E1 CHECK (
    NOT EXISTS (
        SELECT e1 FROM E1
        WHERE e1 NOT IN (SELECT e1 FROM R)
    )
);
```

   同样，在插入新实体及其关联联系的事务中，需配合延迟约束检查（`DEFERRABLE INITIALLY DEFERRED`）使用。

:::{note} 答案复核与订正
官方 `6.pdf` 与社区解答在 (b) 中仅给出了表级 `CHECK` 约束 `CONSTRAINT total_part CHECK (b IN (SELECT b FROM A))`（作用于表 `B`）。需要补充指出：在 SQL 标准中，表级 `CHECK` 约束仅在**表 `B` 自身发生插入或更新**时触发检查；如果后续从表 `A` 中**删除**或**更新**了引用某个 $b$ 的最后一条元组，表 `B` 上的 `CHECK` 约束并不会自动触发，从而可能遗漏违约！因此，真正严密的方案应使用跨表全局断言 **`CREATE ASSERTION`**（如上所示），同时覆盖对 `B` 的插入/更新以及对 `A` 的删除/更新；且在子查询中加上 `WHERE b IS NOT NULL` 可避免 `NOT IN` 遇 `NULL` 时恒为 `UNKNOWN` 的经典 SQL 陷阱。
:::

::::

**来源**　第 7 版官方练习题解答（`6.pdf`）与社区解答（`dsc-answers`）
