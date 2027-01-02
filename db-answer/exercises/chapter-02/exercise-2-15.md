---
title: 习题 2.15　银行数据库的关系代数查询（贷款与存款）
short_title: 2.15 银行数据库的关系代数查询（贷款与存款）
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

请用关系代数写出以下各查询的表达式：

![图 2.18 银行数据库](../assets/ch02/Figure_2.18.png)

a. 查找贷款金额大于 \$10000 的每一笔贷款的贷款号（`loan_number`）。

b. 查找拥有余额大于 \$6000 账户的每位储户的 `ID`。

c. 查找在 `"Uptown"` 支行拥有余额大于 \$6000 账户的每位储户的 `ID`。

::::{dropdown} 查看参考答案与解析

a. 贷款金额大于 \$10000 的贷款号：

$$\Pi_{\text{loan\_number}}(\sigma_{\text{amount}>10000}(\text{loan}))$$

b. 拥有余额大于 \$6000 账户的储户 `ID`：

$$\Pi_{\text{ID}}(\text{depositor} \bowtie_{\text{depositor.account\_number}=\text{account.account\_number}} (\sigma_{\text{balance}>6000}(\text{account})))$$

（也可简写为自然连接形式 $\Pi_{\text{ID}}(\text{depositor} \bowtie \sigma_{\text{balance}>6000}(\text{account}))$。）

c. 在 `"Uptown"` 支行拥有余额大于 \$6000 账户的储户 `ID`：

$$\Pi_{\text{ID}}(\text{depositor} \bowtie_{\text{depositor.account\_number}=\text{account.account\_number}} (\sigma_{\text{balance}>6000 \land \text{branch\_name}=\text{'Uptown'}}(\text{account})))$$

（也可简写为自然连接形式 $\Pi_{\text{ID}}(\text{depositor} \bowtie \sigma_{\text{balance}>6000 \land \text{branch\_name}=\text{'Uptown'}}(\text{account}))$。）

::::

**来源**　社区解答（`dsc-answers`）
