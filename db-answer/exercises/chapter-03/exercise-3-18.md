---
title: 习题 3.18　雇员数据库 SQL DDL 定义
short_title: 3.18 雇员数据库 SQL DDL 定义
---

[第 3 章题目目录](../chapter-03.md)

## 题目

为图 3.19 的雇员数据库给出 SQL 模式定义（DDL）。为每个属性选择合适的域（数据类型），为每个关系模式选择合适的主码，并包含所有适当的外码约束。

图 3.19 模式回顾：

- `employee` ($\underline{\text{ID}}$, `person_name`, `street`, `city`)
- `works` ($\underline{\text{ID}}$, `company_name`, `salary`)
- `company` ($\underline{\text{company\_name}}$, `city`)
- `manages` ($\underline{\text{ID}}$, `manager_id`)

![图 3.19 雇员数据库](../assets/ch03/Figure_3.19.png)

::::{dropdown} 查看参考答案与解析

```sql
CREATE TABLE employee (
    ID          VARCHAR(10),
    person_name VARCHAR(40) NOT NULL,
    street      VARCHAR(50),
    city        VARCHAR(30),
    PRIMARY KEY (ID)
);

CREATE TABLE company (
    company_name VARCHAR(50),
    city         VARCHAR(30),
    PRIMARY KEY (company_name)
);

CREATE TABLE works (
    ID           VARCHAR(10),
    company_name VARCHAR(50),
    salary       NUMERIC(10, 2) CHECK (salary >= 0),
    PRIMARY KEY (ID),
    FOREIGN KEY (ID) REFERENCES employee (ID)
        ON DELETE CASCADE,
    FOREIGN KEY (company_name) REFERENCES company (company_name)
        ON DELETE CASCADE
);

CREATE TABLE manages (
    ID         VARCHAR(10),
    manager_id VARCHAR(10),
    PRIMARY KEY (ID),
    FOREIGN KEY (ID) REFERENCES employee (ID)
        ON DELETE CASCADE,
    FOREIGN KEY (manager_id) REFERENCES employee (ID)
        ON DELETE SET NULL
);
```

说明：当某个经理离职（从 `employee` 删除）时，`manages.manager_id` 设为 `ON DELETE SET NULL` 比级联删除下属记录更符合实际业务逻辑。

:::{note} 答案复核与订正
社区解答（`dsc-answers`）在 `works` 表中加入了 `CHECK (salary > 10000)` 约束。该下限属于无依据的任意限制，且与习题 3.9(b)（查询工资高于 10000 的雇员，暗示存在工资不超过 10000 的雇员）相矛盾。订正版本将其改为合理的非负约束 `CHECK (salary >= 0)`。
:::

::::

**来源**　社区解答（`dsc-answers`）
