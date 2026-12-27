---
title: 习题 3.6　大小写不敏感的子串匹配查询
short_title: 3.6 大小写不敏感的子串匹配查询
---

[第 3 章题目目录](../chapter-03.md)

## 题目

SQL 中的 `LIKE` 运算符在大多数数据库系统中是大小写敏感的，但可以使用字符串函数 `LOWER()` 来实现大小写不敏感（case-insensitive）的匹配。请编写一个 SQL 查询，找出所有院系名称中包含子串 `"sci"`（不区分大小写）的院系。

::::{dropdown} 查看参考答案与解析

```sql
SELECT dept_name
FROM department
WHERE LOWER(dept_name) LIKE '%sci%';
```

说明：`LOWER(dept_name)` 将院系名称全部转换为小写字母，再用模式 `'%sci%'` 进行模糊匹配，其中 `%` 表示任意长度（包括 0）的字符串。

::::

**来源**　第 7 版官方练习题解答（`3.pdf`）与社区解答（`dsc-answers`）
