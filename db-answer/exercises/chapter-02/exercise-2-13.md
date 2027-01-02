---
title: 习题 2.13　银行数据库的模式图
short_title: 2.13 银行数据库的模式图
---

[第 2 章题目目录](../chapter-02.md)

## 题目

为图 2.18 中的银行数据库构造模式图（schema diagram）。

- `branch(branch_name, branch_city, assets)`
- `customer(ID, customer_name, customer_street, customer_city)`
- `loan(loan_number, branch_name, amount)`
- `borrower(ID, loan_number)`
- `account(account_number, branch_name, balance)`
- `depositor(ID, account_number)`

![图 2.18 银行数据库](../assets/ch02/Figure_2.18.png)

::::{dropdown} 查看参考答案与解析

图 2.18 银行数据库的模式图如下所示（带下划线的属性为主码，有向箭头从外码属性指向被参照关系的主码属性）：

![银行数据库模式图](../assets/ch02/schema_diagram_2_13.png)

**模式图要点核对**：
- `branch`：主码 `branch_name`。
- `customer`：主码 `ID`。
- `loan`：主码 `loan_number`；外码 `branch_name` $\to$ `branch.branch_name`。
- `account`：主码 `account_number`；外码 `branch_name` $\to$ `branch.branch_name`。
- `borrower`：主码 `(ID, loan_number)`；外码 `ID` $\to$ `customer.ID`，`loan_number` $\to$ `loan.loan_number`。
- `depositor`：主码 `(ID, account_number)`；外码 `ID` $\to$ `customer.ID`，`account_number` $\to$ `account.account_number`。

::::

**来源**　社区解答（`dsc-answers`）
