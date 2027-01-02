---
title: 习题 2.6　雇员数据库的关系代数查询（基础）
short_title: 2.6 雇员数据库的关系代数查询（基础）
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑图 2.17 中的雇员数据库：

- `employee(ID, person_name, street, city)`
- `works(ID, company_name, salary)`
- `company(company_name, city)`

请用关系代数（relational algebra）写出以下各查询的表达式：

![图 2.17 雇员数据库](../assets/ch02/Figure_2.17.png)

a. 查找居住在城市 `"Miami"` 的每位雇员的姓名。

b. 查找薪水大于 \$100000 的每位雇员的姓名。

c. 查找居住在 `"Miami"` 且薪水大于 \$100000 的每位雇员的姓名。

::::{dropdown} 查看参考答案与解析

a. 居住在 `"Miami"` 的雇员姓名：

$$\Pi_{\text{person\_name}}(\sigma_{\text{city}=\text{'Miami'}}(\text{employee}))$$

b. 薪水大于 \$100000 的雇员姓名：

$$\Pi_{\text{person\_name}}(\sigma_{\text{salary}>100000}(\text{employee} \bowtie \text{works}))$$

（说明：`employee` 与 `works` 唯一的同名属性是 `ID`，因此自然连接 $\bowtie$ 按 `employee.ID = works.ID` 进行连接；等价地也可将选择下推写为 $\Pi_{\text{person\_name}}(\text{employee} \bowtie \sigma_{\text{salary}>100000}(\text{works}))$。）

c. 居住在 `"Miami"` 且薪水大于 \$100000 的雇员姓名：

$$\Pi_{\text{person\_name}}(\sigma_{\text{city}=\text{'Miami'} \land \text{salary}>100000}(\text{employee} \bowtie \text{works}))$$

（等价的下推写法：$\Pi_{\text{person\_name}}(\sigma_{\text{city}=\text{'Miami'}}(\text{employee}) \bowtie \sigma_{\text{salary}>100000}(\text{works}))$。）

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
