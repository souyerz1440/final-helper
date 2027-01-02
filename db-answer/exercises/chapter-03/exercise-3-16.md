---
title: 习题 3.16　雇员数据库自连接、均值比较与最小工资总额
short_title: 3.16 雇员数据库自连接、均值比较与最小工资总额
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.19 的雇员数据库（下划线标示主码），请用 SQL 写出以下各查询的表达式：

![图 3.19 雇员数据库](../assets/ch03/Figure_3.19.png)

a. 找出居住城市与所工作公司所在城市相同的每位雇员的 `ID` 和姓名。

b. 找出与其经理住在同一城市且同一街道的每位雇员的 `ID` 和姓名。

c. 找出工资高于所在公司全部雇员平均工资的每位雇员的 `ID` 和姓名。

d. 找出工资总额（payroll）最小的公司。

::::{dropdown} 查看参考答案与解析

**a.** 找出居住城市与所工作公司所在城市相同的雇员 `ID` 和姓名：

```sql
SELECT employee.ID, employee.person_name
FROM employee
     INNER JOIN works ON employee.ID = works.ID
     INNER JOIN company ON works.company_name = company.company_name
WHERE employee.city = company.city;
```

**b.** 找出与其经理住在同一城市且同一街道的雇员 `ID` 和姓名：

```sql
SELECT E.ID, E.person_name
FROM employee AS E
     INNER JOIN manages ON E.ID = manages.ID
     INNER JOIN employee AS M ON manages.manager_id = M.ID
WHERE E.street = M.street
  AND E.city = M.city;
```

**c.** 找出工资高于所在公司全体雇员平均工资的雇员 `ID` 和姓名：

```sql
WITH company_avg(company_name, avg_salary) AS (
    SELECT company_name, AVG(salary)
    FROM works
    GROUP BY company_name
)
SELECT E.ID, E.person_name
FROM employee AS E
     INNER JOIN works AS W ON E.ID = W.ID
     INNER JOIN company_avg AS CA ON W.company_name = CA.company_name
WHERE W.salary > CA.avg_salary;
```

**d.** 找出工资总额最小的公司（支持并列最小）：

方法一（`HAVING` + `<= ALL`）：

```sql
SELECT company_name
FROM works
GROUP BY company_name
HAVING SUM(salary) <= ALL (
    SELECT SUM(salary)
    FROM works
    GROUP BY company_name
);
```

方法二（使用 `WITH` 子句）：

```sql
WITH company_payroll(company_name, total_payroll) AS (
    SELECT company_name, SUM(salary)
    FROM works
    GROUP BY company_name
)
SELECT company_name
FROM company_payroll
WHERE total_payroll = (SELECT MIN(total_payroll) FROM company_payroll);
```

:::{note} 答案复核与订正
社区解答（`dsc-answers`）在 (d) 中使用了 `ORDER BY total_payroll ASC LIMIT 1`：
1. `LIMIT` 不是标准 SQL 语法（仅在 MySQL、PostgreSQL、SQLite 等特定系统中支持）；
2. 更严重的是，`LIMIT 1` 在**多家公司并列工资总额最小**时只会随机返回其中一家，遗漏其余并列公司。

订正版本改用标准 SQL 的 `<= ALL` 或 `WITH` + `MIN(...)`，既完全符合标准又正确处理并列情况。
:::

::::

**来源**　社区解答（`dsc-answers`）
