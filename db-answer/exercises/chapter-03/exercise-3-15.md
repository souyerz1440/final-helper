---
title: 习题 3.15　银行数据库全称量词与聚合查询
short_title: 3.15 银行数据库全称量词与聚合查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.18 的银行数据库（下划线标示主码），为该关系数据库构造以下 SQL 查询：

![图 3.18 银行数据库](../assets/ch03/Figure_3.18.png)

a. 找出在位于 `"Brooklyn"` 的**每一家**支行都开有存款账户的每位客户。

b. 找出银行中所有贷款金额（`amount`）的总和。

c. 找出资产（`assets`）大于位于 `"Brooklyn"` 的**至少一家**支行的资产的所有支行名称。

::::{dropdown} 查看参考答案与解析

**a.** 找出在 `"Brooklyn"` 的每一家支行都开有账户的客户：

```sql
WITH brooklyn_branches(branch_name) AS (
    SELECT branch_name
    FROM branch
    WHERE branch_city = 'Brooklyn'
)
SELECT c.ID, c.customer_name
FROM customer AS c
WHERE NOT EXISTS (
    (SELECT branch_name FROM brooklyn_branches)
    EXCEPT
    (SELECT account.branch_name
     FROM account INNER JOIN depositor
          ON account.account_number = depositor.account_number
     WHERE depositor.ID = c.ID)
);
```

说明：本题通过双重否定（`NOT EXISTS` + `EXCEPT`）实现关系除法语义——“不存在某家位于 Brooklyn 的支行，不在该客户开户的支行集合中”。

**b.** 找出银行中所有贷款金额的总和：

```sql
SELECT SUM(amount) AS total_loan_amount
FROM loan;
```

**c.** 找出资产大于 `"Brooklyn"` 至少一家支行资产的支行名称：

```sql
SELECT branch_name
FROM branch
WHERE assets > SOME (
    SELECT assets
    FROM branch
    WHERE branch_city = 'Brooklyn'
);
```

说明：`> SOME`（等价于 `> ANY`）表示“大于子查询结果集合中的至少一个值”；在不存在 `NULL` 的前提下，也可以等价写为 `assets > (SELECT MIN(assets) FROM branch WHERE branch_city = 'Brooklyn')`。

::::

**来源**　社区解答（`dsc-answers`）
