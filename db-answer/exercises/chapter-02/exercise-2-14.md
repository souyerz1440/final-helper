---
title: 习题 2.14　雇员数据库的关系代数查询（连接与条件筛选）
short_title: 2.14 雇员数据库的关系代数查询（连接与条件筛选）
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑图 2.17 中的雇员数据库：

- `employee(ID, person_name, street, city)`
- `works(ID, company_name, salary)`
- `company(company_name, city)`

请用关系代数写出以下各查询的表达式：

![图 2.17 雇员数据库](../assets/ch02/Figure_2.17.png)

a. 查找在 `"BigBank"` 工作的每位雇员的 `ID` 和姓名。

b. 查找在 `"BigBank"` 工作的每位雇员的 `ID`、姓名和居住城市。

c. 查找在 `"BigBank"` 工作且薪水超过 \$10000 的每位雇员的 `ID`、姓名、街道地址和居住城市。

d. 查找该数据库中居住城市与其就职公司所在城市相同的每位雇员的 `ID` 和姓名。

::::{dropdown} 查看参考答案与解析

根据第 7 版图 2.17 的模式，`employee` 与 `works` 之间的公共属性为 `ID`，`works` 与 `company` 之间的公共属性为 `company_name`，`employee` 与 `company` 之间的公共属性为 `city`。

a. 在 `"BigBank"` 工作的雇员 `ID` 和姓名：

$$\Pi_{\text{ID}, \text{person\_name}}(\text{employee} \bowtie \sigma_{\text{company\_name}=\text{'BigBank'}}(\text{works}))$$

（等价的显式连接写法：$\Pi_{\text{employee.ID}, \text{person\_name}}(\text{employee} \bowtie_{\text{employee.ID}=\text{works.ID}} \sigma_{\text{company\_name}=\text{'BigBank'}}(\text{works}))$。）

b. 在 `"BigBank"` 工作的雇员 `ID`、姓名和居住城市：

$$\Pi_{\text{ID}, \text{person\_name}, \text{city}}(\text{employee} \bowtie \sigma_{\text{company\_name}=\text{'BigBank'}}(\text{works}))$$

c. 在 `"BigBank"` 工作且薪水超过 \$10000 的雇员 `ID`、姓名、街道地址和居住城市：

$$\Pi_{\text{ID}, \text{person\_name}, \text{street}, \text{city}}(\text{employee} \bowtie \sigma_{\text{company\_name}=\text{'BigBank'} \land \text{salary}>10000}(\text{works}))$$

d. 居住城市与就职公司所在城市相同的雇员 `ID` 和姓名：

- **写法一（自然连接）**：
  $$\Pi_{\text{ID}, \text{person\_name}}(\text{employee} \bowtie \text{works} \bowtie \text{company})$$
  （解析：`employee` $\bowtie$ `works` 按 `ID` 连接；结果再与 `company` 做自然连接时，会同时匹配两个公共属性 `company_name` 和 `city`，恰好要求雇员的 `city` 等于其就职公司的 `city`。）

- **写法二（显式 $\theta$-连接）**：
  $$\Pi_{\text{employee.ID}, \text{person\_name}}\big((\text{employee} \bowtie_{\text{employee.ID}=\text{works.ID}} \text{works}) \bowtie_{\text{works.company\_name}=\text{company.company\_name} \land \text{employee.city}=\text{company.city}} \text{company}\big)$$

:::{note} 答案复核与订正
`dsc-answers` 原解答存在以下错误，此处已全部修正：
1. **连接属性错误**：原解答将 `employee` 和 `works` 按 `employee.person_name = works.person_name` 连接。但按照第 7 版图 2.17，`works` 关系的模式为 `works(ID, company_name, salary)`，根本没有 `person_name` 属性，必须按 `ID`（`employee.ID = works.ID`）连接。
2. **语法笔误**：原解答 (d) 小题方法 1 末尾多了一个未匹配的右括号 `))`。
:::

::::

**来源**　社区解答（`dsc-answers`）
