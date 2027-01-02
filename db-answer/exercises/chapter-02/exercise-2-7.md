---
title: 习题 2.7　银行数据库的关系代数查询（基础）
short_title: 2.7 银行数据库的关系代数查询（基础）
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑图 2.18 中的银行数据库（bank database）：

- `branch(branch_name, branch_city, assets)`
- `customer(ID, customer_name, customer_street, customer_city)`
- `loan(loan_number, branch_name, amount)`
- `borrower(ID, loan_number)`
- `account(account_number, branch_name, balance)`
- `depositor(ID, account_number)`

请用关系代数写出以下各查询的表达式：

![图 2.18 银行数据库](../assets/ch02/Figure_2.18.png)

a. 查找位于 `"Chicago"` 的每个支行的名称。

b. 查找在 `"Downtown"` 支行有贷款的每位借款人的 `ID`。

::::{dropdown} 查看参考答案与解析

a. 位于 `"Chicago"` 的支行名称：

$$\Pi_{\text{branch\_name}}(\sigma_{\text{branch\_city}=\text{'Chicago'}}(\text{branch}))$$

b. 在 `"Downtown"` 支行有贷款的借款人 `ID`：

$$\Pi_{\text{ID}}(\sigma_{\text{branch\_name}=\text{'Downtown'}}(\text{borrower} \bowtie_{\text{borrower.loan\_number}=\text{loan.loan\_number}} \text{loan}))$$

（说明：`borrower` 与 `loan` 唯一的公共属性是 `loan_number`，因此也可简写为自然连接形式 $\Pi_{\text{ID}}(\text{borrower} \bowtie \sigma_{\text{branch\_name}=\text{'Downtown'}}(\text{loan}))$。）

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
