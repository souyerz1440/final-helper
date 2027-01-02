---
title: 习题 3.8　银行数据库基本查询
short_title: 3.8 银行数据库基本查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.18 的银行数据库（下划线标示主码）：

- `branch` ($\underline{\text{branch\_name}}$, `branch_city`, `assets`)
- `customer` ($\underline{\text{ID}}$, `customer_name`, `customer_street`, `customer_city`)
- `loan` ($\underline{\text{loan\_number}}$, `branch_name`, `amount`)
- `borrower` ($\underline{\text{ID}}$, $\underline{\text{loan\_number}}$)
- `account` ($\underline{\text{account\_number}}$, `branch_name`, `balance`)
- `depositor` ($\underline{\text{ID}}$, $\underline{\text{account\_number}}$)

为该关系数据库构造以下 SQL 查询：

![图 3.18 银行数据库](../assets/ch03/Figure_3.18.png)

a. 找出银行中所有有存款账户但没有贷款的客户 `ID`。

b. 找出所有与客户 `'12345'` 住在同一条街道且在同一个城市的客户 `ID`。

c. 找出所有至少有一位住在 `"Harrison"` 的存款客户的支行名称（`branch_name`）。

::::{dropdown} 查看参考答案与解析

**a.** 找出有存款账户但没有贷款的客户 `ID`：

```sql
(SELECT ID FROM depositor)
EXCEPT
(SELECT ID FROM borrower);
```

说明：`EXCEPT` 运算默认自动去除重复元组。

**b.** 找出与客户 `'12345'` 住在同一街道且同一城市的客户 `ID`：

方法一（自连接）：

```sql
SELECT F.ID
FROM customer AS F, customer AS S
WHERE F.customer_street = S.customer_street
  AND F.customer_city = S.customer_city
  AND S.ID = '12345';
```

方法二（标量子查询）：

```sql
SELECT ID
FROM customer
WHERE customer_street = (SELECT customer_street FROM customer WHERE ID = '12345')
  AND customer_city = (SELECT customer_city FROM customer WHERE ID = '12345');
```

（注：上述查询包含客户 `'12345'` 本身；如果题意要求排除 `'12345'` 本人，可额外添加 `AND F.ID <> '12345'`。）

**c.** 找出至少有一位住在 `"Harrison"` 的存款客户的支行名称：

```sql
SELECT DISTINCT account.branch_name
FROM account, depositor, customer
WHERE customer.ID = depositor.ID
  AND depositor.account_number = account.account_number
  AND customer.customer_city = 'Harrison';
```

:::{note} 答案复核与订正
官方解答（`3.pdf`）与社区解答（`dsc-answers`）在 (b) 的自连接查询中将条件误写为 `AND S.customer_id = '12345'`。根据图 3.18 的模式定义，`customer` 表的主码属性名是 `ID` 而非 `customer_id`，已订正为 `AND S.ID = '12345'`。
:::

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
