---
title: 习题 5.15　编写 SQL 函数 avg_salary 并比较公司平均薪资
short_title: 5.15 编写 SQL 函数 avg_salary 并比较公司平均薪资
---

[第 5 章题目目录](../chapter-05.md)

## 题目

考虑包含以下两个关系的雇员数据库（主码带下划线）：

- `employee(`<u>`employee_name`</u>`, street, city)`
- `works(`<u>`employee_name`</u>`, company_name, salary)`

编写一个 SQL 函数 `avg_salary`，它以公司名称为参数并返回该公司雇员的平均薪资。然后，使用该函数编写一条 SQL 查询语句，找出雇员平均薪资高于 `"First Bank"` 平均薪资的所有公司。

::::{dropdown} 查看参考答案与解析

### 1. 定义 SQL 函数 `avg_salary`

```sql
CREATE FUNCTION avg_salary(cname VARCHAR(50))
RETURNS REAL
BEGIN
    DECLARE retval REAL;
    SELECT AVG(salary) INTO retval
    FROM works
    WHERE works.company_name = cname;
    RETURN retval;
END;
```

### 2. 使用 `avg_salary` 编写查询

```sql
SELECT DISTINCT company_name
FROM works
WHERE avg_salary(company_name) > avg_salary('First Bank');
```

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）中的函数定义存在两处严重错误，会导致该函数完全失效：
1. **遗漏 `INTO retval`**：原代码写为 `SELECT AVG(salary) FROM works ...; RETURN retval;`，并未将查询结果赋值给局部变量 `retval`，导致函数永远返回 `NULL`！
2. **参数名与列名冲突**：原代码将形参命名为 `company_name`，与表 `works` 的列 `company_name` 同名。在 SQL 作用域规则中，`WHERE works.company_name = company_name` 里的未限定 `company_name` 会优先解析为表的列 `works.company_name`，导致条件退化为恒真（只要非空），从而算出全表所有公司的平均薪资而非指定公司的平均薪资！
上述解答已将参数更名为 `cname` 并补全 `INTO retval`。
:::

::::

**来源**　社区解答（`dsc-answers`）
