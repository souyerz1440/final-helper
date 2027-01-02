---
title: 习题 3.9　雇员数据库复杂查询
short_title: 3.9 雇员数据库复杂查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.19 的雇员数据库（下划线标示主码）：

- `employee` ($\underline{\text{ID}}$, `person_name`, `street`, `city`)
- `works` ($\underline{\text{ID}}$, `company_name`, `salary`)
- `company` ($\underline{\text{company\_name}}$, `city`)
- `manages` ($\underline{\text{ID}}$, `manager_id`)

请用 SQL 写出以下各查询的表达式：

![图 3.19 雇员数据库](../assets/ch03/Figure_3.19.png)

a. 找出所有为 `"First Bank Corporation"` 工作的雇员的 `ID`、姓名和居住城市。

b. 找出所有为 `"First Bank Corporation"` 工作且工资超过 \$10,000 的雇员的 `ID`、姓名和居住城市。

c. 找出所有不为 `"First Bank Corporation"` 工作的雇员的 `ID`。

d. 找出所有工资高于 `"Small Bank Corporation"` 中**每一位**雇员工资的雇员 `ID`。

e. 假设一家公司可以位于多个城市。找出位于 `"Small Bank Corporation"` 所在**每一个**城市的所有公司名称。

f. 找出雇员人数最多的公司名称（若存在并列最多的公司，全部列出）。

g. 找出雇员平均工资高于 `"First Bank Corporation"` 雇员平均工资的所有公司名称。

::::{dropdown} 查看参考答案与解析

**a.** 找出为 `"First Bank Corporation"` 工作的雇员的 `ID`、姓名和居住城市：

```sql
SELECT e.ID, e.person_name, e.city
FROM employee AS e, works AS w
WHERE w.company_name = 'First Bank Corporation'
  AND w.ID = e.ID;
```

**b.** 找出为 `"First Bank Corporation"` 工作且工资超过 10000 的雇员的 `ID`、姓名和居住城市：

方法一（`IN` 子查询）：

```sql
SELECT ID, person_name, city
FROM employee
WHERE ID IN (
    SELECT ID
    FROM works
    WHERE company_name = 'First Bank Corporation'
      AND salary > 10000
);
```

方法二（连接查询）：

```sql
SELECT e.ID, e.person_name, e.city
FROM employee AS e, works AS w
WHERE w.company_name = 'First Bank Corporation'
  AND w.ID = e.ID
  AND w.salary > 10000;
```

**c.** 找出不为 `"First Bank Corporation"` 工作的雇员 `ID`：

如果所有雇员都在 `works` 表中有记录，可写为：

```sql
SELECT ID
FROM works
WHERE company_name <> 'First Bank Corporation';
```

但更严谨的做法是考虑到某些雇员可能出现在 `employee` 表中却未出现在 `works` 表中（即目前待业），此时应使用 `NOT IN`（`works.ID` 为主码，非空，因此 `NOT IN` 安全）：

```sql
SELECT ID
FROM employee
WHERE ID NOT IN (
    SELECT ID
    FROM works
    WHERE company_name = 'First Bank Corporation'
);
```

**d.** 找出工资高于 `"Small Bank Corporation"` 每位雇员工资的雇员 `ID`：

```sql
SELECT ID
FROM works
WHERE salary > ALL (
    SELECT salary
    FROM works
    WHERE company_name = 'Small Bank Corporation'
);
```

说明：因为 `ID` 是 `works` 的主码，每位雇员至多只为一家公司工作，不存在多份工资求和的问题。若 `salary` 允许为 `NULL`，应在子查询中增加 `AND salary IS NOT NULL`，否则 `> ALL` 遇到 `NULL` 时会求值为 `UNKNOWN` 而返回空集。

**e.** 找出位于 `"Small Bank Corporation"` 所在每一个城市的所有公司名称：

```sql
SELECT DISTINCT S.company_name
FROM company AS S
WHERE NOT EXISTS (
    (SELECT city
     FROM company
     WHERE company_name = 'Small Bank Corporation')
    EXCEPT
    (SELECT city
     FROM company AS T
     WHERE S.company_name = T.company_name)
);
```

说明：本题是典型的关系除法（全称量词）查询，通过“不存在某个 `Small Bank Corporation` 所在城市不在公司 `S` 所在城市集合中”来表达。由于题目假设公司可位于多个城市，同一 `company_name` 在 `company` 表中可能出现多行，因此必须加上 `DISTINCT` 去重。

**f.** 找出雇员人数最多的公司名称（含并列）：

```sql
SELECT company_name
FROM works
GROUP BY company_name
HAVING COUNT(DISTINCT ID) >= ALL (
    SELECT COUNT(DISTINCT ID)
    FROM works
    GROUP BY company_name
);
```

（注：由于 `ID` 是 `works` 的主码，`COUNT(DISTINCT ID)` 也可简写为 `COUNT(ID)` 或 `COUNT(*)`。）

**g.** 找出雇员平均工资高于 `"First Bank Corporation"` 雇员平均工资的公司名称：

```sql
SELECT company_name
FROM works
GROUP BY company_name
HAVING AVG(salary) > (
    SELECT AVG(salary)
    FROM works
    WHERE company_name = 'First Bank Corporation'
);
```

:::{note} 答案复核与订正
1. **在 (b) 中**：官方解答（`3.pdf`）使用了 `SELECT * FROM employee ...`，多输出了题目未要求的 `street` 列；社区解答（`dsc-answers`）写成了 `SELECT ID, name, city`，将属性名 `person_name` 误写为 `name`。已统一订正为 `SELECT ID, person_name, city`。
2. **在 (e) 中**：官方解答与社区解答均写作 `SELECT S.company_name FROM company AS S ...`，**遗漏了 `DISTINCT`**。由于题目明确假设“一家公司可以位于多个城市”，`company` 表中同一公司可能对应多条记录，不加 `DISTINCT` 会输出重复的公司名称。已订正为 `SELECT DISTINCT S.company_name`。
:::

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
