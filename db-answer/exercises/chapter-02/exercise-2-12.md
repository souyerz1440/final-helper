---
title: 习题 2.12　银行数据库的主码与外码设计
short_title: 2.12 银行数据库的主码与外码设计
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑图 2.18 中的银行数据库：

- `branch(branch_name, branch_city, assets)`
- `customer(ID, customer_name, customer_street, customer_city)`
- `loan(loan_number, branch_name, amount)`
- `borrower(ID, loan_number)`
- `account(account_number, branch_name, balance)`
- `depositor(ID, account_number)`

假设支行名和客户名可以唯一标识支行和客户，但一笔贷款或一个账户可以关联到不止一名客户。

![图 2.18 银行数据库](../assets/ch02/Figure_2.18.png)

a. 合适的主码是什么？

b. 基于你所选择的主码，指出合适的外码。

::::{dropdown} 查看参考答案与解析

### a. 合适的主码（Primary Keys）

| 关系名 | 主码 | 说明 |
| :--- | :--- | :--- |
| `branch` | `branch_name` | 支行名唯一标识每个支行 |
| `customer` | `ID` | 图 2.18 中采用 `ID` 作为主码（在题设“客户名唯一”的条件下，`customer_name` 也是候选码，但 `borrower` 与 `depositor` 均以 `ID` 关联客户，因此选择 `ID` 为主码） |
| `loan` | `loan_number` | 贷款号唯一标识每笔贷款 |
| `borrower` | `(ID, loan_number)` | 一笔贷款可有多名借款人，一名客户也可有多笔贷款，属于多对多联系 |
| `account` | `account_number` | 账号唯一标识每个账户 |
| `depositor` | `(ID, account_number)` | 一个账户可有多名储户，一名客户也可拥有多个账户，属于多对多联系 |

### b. 合适的外码（Foreign Keys）

| 关系名 | 外码及参照目标 |
| :--- | :--- |
| `branch` | 无外码 |
| `customer` | 无外码 |
| `loan` | `branch_name` 参照 `branch(branch_name)` |
| `borrower` | `ID` 参照 `customer(ID)`；`loan_number` 参照 `loan(loan_number)` |
| `account` | `branch_name` 参照 `branch(branch_name)` |
| `depositor` | `ID` 参照 `customer(ID)`；`account_number` 参照 `account(account_number)` |

::::

**来源**　社区解答（`dsc-answers`）
