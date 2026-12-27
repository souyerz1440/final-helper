---
title: 习题 4.13　视图上的权限控制与插入可见性
short_title: 4.13 视图上的权限控制与插入可见性
---

[第 4 章题目目录](../chapter-04.md)

## 题目

考虑一个定义仅引用了关系 $r$ 的视图 $v$：

- 如果用户被授予视图 $v$ 上的 `SELECT` 权限，该用户是否也需要拥有关系 $r$ 上的 `SELECT` 权限？为什么或为什么不？
- 如果用户被授予视图 $v$ 上的 `UPDATE` 权限，该用户是否也需要拥有关系 $r$ 上的 `UPDATE` 权限？为什么或为什么不？
- 给出一个在视图 $v$ 上执行 `INSERT` 操作的例子，使得新插入的元组 $t$ 在 `SELECT * FROM v` 的结果中不可见，并解释原因。

::::{dropdown} 查看参考答案与解析

### 1. 视图上的 `SELECT` 权限

**不需要**。用户只需被授予视图 $v$ 上的 `SELECT` 权限，而不需要直接拥有底层关系 $r$ 上的 `SELECT` 权限（但创建视图 $v$ 的**定义者/所有者**必须拥有 $r$ 上的 `SELECT` 权限）。这正是视图用于安全控制的核心目的：允许向用户仅暴露关系 $r$ 的一部分行或列。

### 2. 视图上的 `UPDATE` 权限

- **教材官方参考答案观点**：**需要**。通过视图 $v$ 发出的合法更新操作最终必须修改底层关系 $r$ 才能将更改存入数据库。
- **标准 SQL 与主流 DBMS 实际机制补充（见下方复核说明）**：在 SQL 标准及 PostgreSQL、Oracle、MySQL 等系统中，被授予视图 $v$ 上 `UPDATE` 权限的**普通用户本身不需要**直接拥有关系 $r$ 上的 `UPDATE` 权限，而是要求**视图创建者**拥有 $r$ 上的 `UPDATE` 权限（以定义者权限执行），从而实现仅允许用户更新 $r$ 中满足视图条件的部分数据。

### 3. 向视图插入一条在 `SELECT * FROM v` 中不可见的元组

当视图 $v$ 的定义包含 `WHERE` 过滤条件且**未指定 `WITH CHECK OPTION`** 时，向 $v$ 插入任意一条与 $v$ 模式兼容、但**不满足该 `WHERE` 条件**的元组 $t$，该元组会被写入底层关系 $r$，但在 `SELECT * FROM v` 中不可见。

**具体示例**（参见教材 4.2.4 节）：

```sql
CREATE VIEW history_instructors AS
SELECT *
FROM instructor
WHERE dept_name = 'History';

INSERT INTO history_instructors VALUES ('25566', 'Brown', 'Biology', 100000);
```

该插入操作会将 `('25566', 'Brown', 'Biology', 100000)` 插入 `instructor` 表，但由于 `dept_name = 'Biology' <> 'History'`，随后执行 `SELECT * FROM history_instructors` 时并不会看到这条新插入的元组。

:::{note} 答案复核与订正
对于第二个问题（“被授予视图 $v$ 的 `UPDATE` 权限的用户是否也需要 $r$ 的 `UPDATE` 权限”），原官方解答（`4.pdf`）给出的是“Yes. A valid update issued using view $v$ must update $r$ for the update to be stored in the database.”。需要特别指出，这一说法在严格的 SQL 标准（以及 PostgreSQL、Oracle、MySQL 等现代 DBMS）下并不准确：视图权限检查采用的是**定义者安全模型**（definer's rights）——要求**视图创建者**具备底层表 $r$ 的 `UPDATE` 权限（及相应的转授权限），而被授权访问视图 $v$ 的**最终用户不需要**直接具备 $r$ 的 `UPDATE` 权限；否则就无法通过视图限制用户只能更新表 $r$ 的特定行或特定列。
:::

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
