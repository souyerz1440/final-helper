---
title: 习题 3.13　保险数据库 SQL DDL 定义
short_title: 3.13 保险数据库 SQL DDL 定义
---

[第 3 章题目目录](../chapter-03.md)

## 题目

为图 3.17 中的保险数据库模式编写对应的 SQL DDL（数据定义语言）。对各属性的数据类型做出合理假设，并确保声明主码（primary key）和外码（foreign key）。

图 3.17 模式回顾：

- `person` ($\underline{\text{driver\_id}}$, `name`, `address`)
- `car` ($\underline{\text{license\_plate}}$, `model`, `year`)
- `accident` ($\underline{\text{report\_number}}$, `year`, `location`)
- `owns` ($\underline{\text{driver\_id}}$, $\underline{\text{license\_plate}}$)
- `participated` ($\underline{\text{report\_number}}$, $\underline{\text{license\_plate}}$, `driver_id`, `damage_amount`)

![图 3.17 保险数据库](../assets/ch03/Figure_3.17.png)

::::{dropdown} 查看参考答案与解析

```sql
CREATE TABLE person (
    driver_id VARCHAR(15),
    name      VARCHAR(30) NOT NULL,
    address   VARCHAR(100),
    PRIMARY KEY (driver_id)
);

CREATE TABLE car (
    license_plate VARCHAR(15),
    model         VARCHAR(30),
    year          NUMERIC(4, 0) CHECK (year > 1885 AND year < 2100),
    PRIMARY KEY (license_plate)
);

CREATE TABLE accident (
    report_number VARCHAR(15),
    year          NUMERIC(4, 0) CHECK (year > 1885 AND year < 2100),
    location      VARCHAR(50),
    PRIMARY KEY (report_number)
);

CREATE TABLE owns (
    driver_id     VARCHAR(15),
    license_plate VARCHAR(15),
    PRIMARY KEY (driver_id, license_plate),
    FOREIGN KEY (driver_id) REFERENCES person (driver_id)
        ON DELETE CASCADE,
    FOREIGN KEY (license_plate) REFERENCES car (license_plate)
        ON DELETE CASCADE
);

CREATE TABLE participated (
    report_number VARCHAR(15),
    license_plate VARCHAR(15),
    driver_id     VARCHAR(15),
    damage_amount NUMERIC(10, 2) CHECK (damage_amount >= 0),
    PRIMARY KEY (report_number, license_plate),
    FOREIGN KEY (report_number) REFERENCES accident (report_number),
    FOREIGN KEY (license_plate) REFERENCES car (license_plate),
    FOREIGN KEY (driver_id) REFERENCES person (driver_id)
);
```

:::{note} 答案复核与订正
社区解答（`dsc-answers`）在 `CREATE TABLE participated` 中**遗漏了 `driver_id` 参照 `person(driver_id)` 的外码约束**，且将车型 `model` 定义为过短的 `VARCHAR(7)`。订正版本已补全 `FOREIGN KEY (driver_id) REFERENCES person (driver_id)`，并放宽了字符串字段长度与添加了合理的 `damage_amount >= 0` 检查约束。
:::

::::

**来源**　社区解答（`dsc-answers`）
