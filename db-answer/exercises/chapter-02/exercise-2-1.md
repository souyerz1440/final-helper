---
title: 习题 2.1　雇员数据库的主码选择
short_title: 2.1 雇员数据库的主码选择
---

[第 2 章题目目录](../chapter-02.md)

## 题目

考虑图 2.17 中的雇员数据库（employee database）：

- `employee(ID, person_name, street, city)`
- `works(ID, company_name, salary)`
- `company(company_name, city)`

请为每个关系确定合适的主码（primary keys）。

![图 2.17 雇员数据库](../assets/ch02/Figure_2.17.png)

::::{dropdown} 查看参考答案与解析

各关系合适的主码（以下划线标出）如下：

- `employee`（<u>`ID`</u>, `person_name`, `street`, `city`）
- `works`（<u>`ID`</u>, `company_name`, `salary`）
- `company`（<u>`company_name`</u>, `city`）

**解析**：
- 在 `employee` 关系中，不同雇员可能同名（`person_name` 不一定唯一），因此使用 `ID` 作为主码。
- 在 `works` 关系中，若假设每名雇员最多在一家公司任职，则 `ID` 可唯一标识一条任职记录（作为主码）；若允许一名雇员同时在多家公司兼职，则主码应为联合主码 `(ID, company_name)`。图 2.17 采用的是前一种假设（仅对 `ID` 加下划线）。
- 在 `company` 关系中，假设公司名称唯一，故 `company_name` 为主码。

:::{note} 答案复核与订正
第 7 版官方练习题解答（`2.pdf`）和 `dsc-answers` 在本题答案中均沿用了第 6 版的旧模式，写成了 `employee(person_name, street, city)` 和 `works(person_name, company_name, salary)` 并以 `person_name` 作为主码——这与第 7 版同页下方图 2.17 中给出的 `employee(ID, person_name, street, city)` 和 `works(ID, company_name, salary)` 模式不一致。此处已按照第 7 版图 2.17 的实际模式订正为 `ID`。
:::

::::

**来源**　第 7 版官方练习题解答（`2.pdf`）与社区解答（`dsc-answers`）
