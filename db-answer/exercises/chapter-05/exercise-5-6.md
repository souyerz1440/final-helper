---
title: 习题 5.6　使用触发器增量维护物化视图 branch_cust
short_title: 5.6 使用触发器增量维护物化视图 branch_cust
---

[第 5 章题目目录](../chapter-05.md)

## 题目

考虑图 5.21 所示的银行数据库模式：

![](../assets/ch05/Figure_5.21.png)

定义视图 `branch_cust` 如下：

```sql
CREATE VIEW branch_cust AS
SELECT branch_name, customer_name
FROM depositor, account
WHERE depositor.account_number = account.account_number;
```

假设该视图是**物化视图**（materialized view），即视图结果被计算并存储下来。请编写触发器以**维护**该视图，使其在对 `depositor` 或 `account` 执行**插入**操作时保持最新。本题不要求处理删除或更新操作；为简化起见，也不要求消除重复元组。

::::{dropdown} 查看参考答案与解析

当向 `depositor` 插入一条新元组时，需要将其与 `account` 中同账号的元组连接并插入 `branch_cust`；同理，当向 `account` 插入一条新元组时，需要将其与 `depositor` 中同账号的元组连接并插入 `branch_cust`。

### 行级触发器写法（`FOR EACH ROW`）

```sql
CREATE TRIGGER insert_into_branch_cust_via_depositor
AFTER INSERT ON depositor
REFERENCING NEW ROW AS inserted
FOR EACH ROW
INSERT INTO branch_cust
    SELECT branch_name, inserted.customer_name
    FROM account
    WHERE inserted.account_number = account.account_number;

CREATE TRIGGER insert_into_branch_cust_via_account
AFTER INSERT ON account
REFERENCING NEW ROW AS inserted
FOR EACH ROW
INSERT INTO branch_cust
    SELECT inserted.branch_name, customer_name
    FROM depositor
    WHERE depositor.account_number = inserted.account_number;
```

### 等价的语句级触发器写法（`FOR EACH STATEMENT`）

如果使用语句级触发器，则必须使用 `REFERENCING NEW TABLE AS inserted`（而非 `NEW ROW`），并在 `FROM` 子句中引用过渡表 `inserted`：

```sql
CREATE TRIGGER insert_into_branch_cust_via_account_stmt
AFTER INSERT ON account
REFERENCING NEW TABLE AS inserted
FOR EACH STATEMENT
INSERT INTO branch_cust
    SELECT inserted.branch_name, depositor.customer_name
    FROM depositor, inserted
    WHERE depositor.account_number = inserted.account_number;
```

:::{note} 答案复核与订正
原官方解答（`5.pdf` 图 5.22）与社区解答（`dsc-answers`）在第二个触发器 `insert_into_branch_cust_via_account` 中混用了 `REFERENCING NEW ROW AS inserted` 与 `FOR EACH STATEMENT`！在 SQL 标准中，`NEW ROW`（行级过渡变量）只能与 `FOR EACH ROW` 配合使用；若使用 `FOR EACH STATEMENT`，则必须改用 `REFERENCING NEW TABLE AS inserted` 并在 `FROM` 子句中连接 `inserted`。上述解答已将两者明确修正并分别给出正确写法。
:::

::::

**来源**　第 7 版官方练习题解答（`5.pdf`）与社区解答（`dsc-answers`）
