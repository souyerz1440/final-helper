---
title: 习题 3.10　雇员数据库更新操作与执行顺序问题
short_title: 3.10 雇员数据库更新操作与执行顺序问题
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.19 的雇员数据库，请用 SQL 写出以下更新操作的表达式：

![图 3.19 雇员数据库](../assets/ch03/Figure_3.19.png)

a. 修改数据库，使 `ID` 为 `'12345'` 的雇员现在居住在 `"Newtown"`。

b. 为 `"First Bank Corporation"` 的每位经理（manager）加薪 10%，除非加薪后的工资会超过 \$100,000；若会超过 \$100,000，则只加薪 3%。

::::{dropdown} 查看参考答案与解析

**a.** 修改雇员 `'12345'` 的居住城市为 `"Newtown"`：

```sql
UPDATE employee
SET city = 'Newtown'
WHERE ID = '12345';
```

**b.** 为 `"First Bank Corporation"` 的每位经理按条件加薪：

最安全、最推荐的写法是使用单个 `UPDATE` 语句配合 `CASE` 表达式，避免多条 `UPDATE` 语句的执行顺序依赖问题：

```sql
UPDATE works
SET salary = salary * (
    CASE
        WHEN salary * 1.1 > 100000 THEN 1.03
        ELSE 1.1
    END
)
WHERE ID IN (SELECT manager_id FROM manages)
  AND company_name = 'First Bank Corporation';
```

如果拆分为两条 `UPDATE` 语句，则**必须**先执行加薪 3% 的语句，再执行加薪 10% 的语句：

```sql
UPDATE works
SET salary = salary * 1.03
WHERE ID IN (SELECT manager_id FROM manages)
  AND salary * 1.1 > 100000
  AND company_name = 'First Bank Corporation';

UPDATE works
SET salary = salary * 1.1
WHERE ID IN (SELECT manager_id FROM manages)
  AND salary * 1.1 <= 100000
  AND company_name = 'First Bank Corporation';
```

**顺序依赖分析**：如果颠倒上述两条语句的执行顺序，假设某经理原工资为 90,000，先执行第二条语句加薪 10% 后变为 99,000，此时 $99000 \times 1.1 = 108900 > 100000$，紧接着执行第一条语句时他会被**二次加薪** 3%！而使用 `CASE` 表达式在单次扫描中一次性计算新工资，彻底消除了此类隐患。

:::{note} 答案复核与订正
官方解答（`3.pdf`）与社区解答（`dsc-answers`）在 `UPDATE` 中写作 `UPDATE works T SET T.salary = T.salary * ...`。在标准 SQL（ISO SQL）以及 PostgreSQL、SQLite、Oracle 等主流 DBMS 中，`SET` 子句左侧的目标列名**不允许**带表别名限定（例如 `SET T.salary = ...` 会报语法错误）。订正版本已去掉 `SET` 左侧的表别名限定，改为标准可移植的 `UPDATE works SET salary = ...`。
:::

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
