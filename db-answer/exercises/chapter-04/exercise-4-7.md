---
title: 习题 4.7　雇员数据库的 SQL DDL 与参照完整性定义
short_title: 4.7 雇员数据库的 SQL DDL 与参照完整性定义
---

[第 4 章题目目录](../chapter-04.md)

## 题目

考虑图 4.12 所示的雇员数据库模式：

- `employee(ID, person_name, street, city)`（主码：`ID`）
- `works(ID, company_name, salary)`（主码：`ID`）
- `company(company_name, city)`（主码：`company_name`）
- `manages(ID, manager_id)`（主码：`ID`）

给出该数据库的 SQL DDL 定义。识别应当成立的参照完整性约束（referential-integrity constraints），并将其包含在 DDL 定义中。

![图 4.12 雇员数据库](../assets/ch04/Figure_4.12.png)

::::{dropdown} 查看参考答案与解析

### 参照完整性约束分析

1. `works.ID` 参照 `employee(ID)`：每条任职记录必须对应一名存在的雇员。
2. `works.company_name` 参照 `company(company_name)`：任职的公司必须在 `company` 表中存在。
3. `manages.ID` 参照 `employee(ID)`：被管理的雇员必须在 `employee` 表中存在。
4. `manages.manager_id` 参照 `employee(ID)`：经理本身也必须是雇员（可允许为 `NULL`，以表示没有上级经理的最高管理者）。

### SQL DDL 定义

```sql
CREATE TABLE employee (
    ID          NUMERIC(6, 0),
    person_name VARCHAR(50) NOT NULL,
    street      VARCHAR(50),
    city        VARCHAR(50),
    PRIMARY KEY (ID)
);

CREATE TABLE company (
    company_name VARCHAR(50),
    city         VARCHAR(50),
    PRIMARY KEY (company_name)
);

CREATE TABLE works (
    ID           NUMERIC(6, 0),
    company_name VARCHAR(50),
    salary       NUMERIC(10, 2),
    PRIMARY KEY (ID),
    FOREIGN KEY (ID) REFERENCES employee(ID),
    FOREIGN KEY (company_name) REFERENCES company(company_name)
);

CREATE TABLE manages (
    ID         NUMERIC(6, 0),
    manager_id NUMERIC(6, 0),
    PRIMARY KEY (ID),
    FOREIGN KEY (ID) REFERENCES employee(ID),
    FOREIGN KEY (manager_id) REFERENCES employee(ID)
);
```

*注：具体的数据类型（如 `INTEGER` vs `NUMERIC(6, 0)`、`VARCHAR` vs `CHAR`）以及非主码属性是否声明 `NOT NULL` 均可根据实际业务需求合理选择。*

:::{note} 答案复核与订正
原官方解答（`4.pdf` 图 4.101）存在两处疏漏：
1. 将 `works` 表定义在 `company` 表之前，但 `works` 中包含指向 `company` 的外键，按顺序执行会因 `company` 尚未创建而报错；应先创建 `company` 再创建 `works`。
2. `manages` 表中属性名存在拼写笔误 `manager_iid`，应为 `manager_id`。
上述 DDL 均已修正。
:::

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
