---
title: 习题 3.17　雇员数据库批量加薪与删除操作
short_title: 3.17 雇员数据库批量加薪与删除操作
---

[第 3 章题目目录](../chapter-03.md)

## 题目

考虑图 3.19 的雇员数据库，请用 SQL 写出以下各操作的表达式：

![图 3.19 雇员数据库](../assets/ch03/Figure_3.19.png)

a. 给 `"First Bank Corporation"` 的所有雇员加薪 10%。

b. 给 `"First Bank Corporation"` 的所有经理加薪 10%。

c. 删除 `works` 关系中所有 `"Small Bank Corporation"` 雇员的元组。

::::{dropdown} 查看参考答案与解析

**a.** 给 `"First Bank Corporation"` 的所有雇员加薪 10%：

```sql
UPDATE works
SET salary = salary * 1.10
WHERE company_name = 'First Bank Corporation';
```

**b.** 给 `"First Bank Corporation"` 的所有经理加薪 10%：

```sql
UPDATE works
SET salary = salary * 1.10
WHERE company_name = 'First Bank Corporation'
  AND ID IN (SELECT manager_id FROM manages);
```

**c.** 删除 `works` 关系中所有 `"Small Bank Corporation"` 雇员的元组：

```sql
DELETE FROM works
WHERE company_name = 'Small Bank Corporation';
```

::::

**来源**　社区解答（`dsc-answers`）
