---
title: 习题 2.8　雇员数据库的关系代数查询（集合差与极值）
short_title: 2.8 雇员数据库的关系代数查询（集合差与极值）
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑图 2.17 中的雇员数据库：

- `employee(ID, person_name, street, city)`
- `works(ID, company_name, salary)`
- `company(company_name, city)`

请用关系代数写出以下各查询的表达式：

![图 2.17 雇员数据库](../assets/ch02/Figure_2.17.png)

a. 查找**不在** `"BigBank"` 工作的每位雇员的 `ID` 和姓名。

b. 查找薪水**不少于数据库中每一位雇员**的每位雇员的 `ID` 和姓名（即薪水最高的雇员）。

::::{dropdown} 查看参考答案与解析

a. **不在 `"BigBank"` 工作的雇员**：

思路：先找出所有在 `"BigBank"` 工作的雇员，再用全体雇员集合减去这部分雇员（使用集合差 `-`）。这样做可以正确包含“当前未在任何公司任职（即不在 `works` 表中）”的雇员，同时也能正确排除“既在 BigBank 工作又在其他公司兼职”的雇员。

$$\Pi_{\text{ID}, \text{person\_name}}(\text{employee}) - \Pi_{\text{ID}, \text{person\_name}}(\text{employee} \bowtie_{\text{employee.ID}=\text{works.ID}} (\sigma_{\text{company\_name}=\text{'BigBank'}}(\text{works})))$$

（由于 `employee` 与 `works` 仅共有属性 `ID`，上述连接也可简写为自然连接 $\text{employee} \bowtie \sigma_{\text{company\_name}=\text{'BigBank'}}(\text{works})$。）

b. **薪水最高的雇员**：

思路：同样利用集合差，先构造包含雇员及其薪水的关系 $E \leftarrow \text{employee} \bowtie \text{works}$，再找出“存在其他雇员比其薪水更高”的雇员集合（需要通过重命名 $\rho$ 自连接 $E$ 两次），最后从有薪水记录的雇员集合 $\Pi_{\text{ID}, \text{person\_name}}(E)$ 中将其减去：

$$E \leftarrow \text{employee} \bowtie \text{works}$$

$$\Pi_{\text{ID}, \text{person\_name}}(E) - \Pi_{A.\text{ID}, A.\text{person\_name}}(\rho_A(E) \bowtie_{A.\text{salary} < B.\text{salary}} \rho_B(E))$$

（注：此处遵循图 2.17 中 `works` 以 `ID` 为主码的假设，即每名在职雇员至多有一条薪水记录。）

:::{note} 答案复核与订正
第 7 版官方解答（`2.pdf`）在 (b) 小题中给出了如下存在两处错误的表达式（`dsc-answers` 原文照搬并在文末注释中指出了第一处问题）：
$$\Pi_{\text{ID}, \text{person\_name}}(\text{employee}) - \Pi_{A.\text{ID}, A.\text{person\_name}}(\rho_A(\text{employee}) \bowtie_{A.\text{salary} < B.\text{salary}} \rho_B(\text{employee}))$$
1. **属性不存在错误**：`employee` 关系中并没有 `salary` 属性，`salary` 位于 `works` 关系中，因此必须先将 `employee` 与 `works` 连接得到 $E = \text{employee} \bowtie \text{works}$。
2. **无薪水雇员误判错误**：被减数若直接写 $\Pi_{\text{ID}, \text{person\_name}}(\text{employee})$，则未出现在 `works` 中的无业/无薪水记录雇员不会出现在减数中，反而会被错误地当作“薪水最高的雇员”输出。因此被减数也应改为 $\Pi_{\text{ID}, \text{person\_name}}(E)$。
:::

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
