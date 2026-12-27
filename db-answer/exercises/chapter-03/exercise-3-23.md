---
title: 习题 3.23　不使用 WITH 子句改写嵌套聚合查询
short_title: 3.23 不使用 WITH 子句改写嵌套聚合查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑如下 SQL 查询：

```sql
WITH dept_total(dept_name, value) AS (
    SELECT dept_name, SUM(salary)
    FROM instructor
    GROUP BY dept_name
),
dept_total_avg(value) AS (
    SELECT AVG(value)
    FROM dept_total
)
SELECT dept_name
FROM dept_total, dept_total_avg
WHERE dept_total.value >= dept_total_avg.value;
```

请在不使用 `WITH` 构造的情况下改写该查询。

::::{dropdown} 查看参考答案与解析

**方法一（在 `FROM` 子句中直接内联派生表）：**

```sql
SELECT dept_total.dept_name
FROM (
    SELECT dept_name, SUM(salary) AS value
    FROM instructor
    GROUP BY dept_name
) AS dept_total,
(
    SELECT AVG(value) AS value
    FROM (
        SELECT dept_name, SUM(salary) AS value
        FROM instructor
        GROUP BY dept_name
    ) AS dt
) AS dept_total_avg
WHERE dept_total.value >= dept_total_avg.value;
```

**方法二（使用 `GROUP BY` + `HAVING` 配合标量子查询，更简洁）：**

```sql
SELECT dept_name
FROM instructor
GROUP BY dept_name
HAVING SUM(salary) >= (
    SELECT AVG(value)
    FROM (
        SELECT SUM(salary) AS value
        FROM instructor
        GROUP BY dept_name
    ) AS dept_total
);
```

说明：两种写法在语义上与原 `WITH` 查询完全等价（均可找出教师工资总额不低于各院系平均工资总额的院系），但如果不使用 `WITH`，定义院系工资总额的子查询在写法中必须重复出现两次。

::::

**来源**　社区解答（`dsc-answers`）
