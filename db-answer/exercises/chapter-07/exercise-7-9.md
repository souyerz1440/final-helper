---
title: 习题 7.9　用 SQL 查询与断言检验和强制函数依赖
short_title: 7.9 用 SQL 查询与断言检验和强制函数依赖
---

[第 7 章题目目录](../chapter-07.md)

## 题目

给定关系模式 $R(A, B, C)$ 及其上的关系 $r$，编写一条 SQL 查询来检验函数依赖 $B \to C$ 在关系 $r$ 上是否成立。再编写一条 SQL 断言（assertion）以强制执行该函数依赖。假设关系中不存在空值（null）。（尽管属于 SQL 标准，但目前尚无主流数据库实现支持此类断言。）

::::{dropdown} 查看参考答案与解析

**1. 检验函数依赖 $B \to C$ 的 SQL 查询**

```sql
SELECT B
FROM r
GROUP BY B
HAVING COUNT(DISTINCT C) > 1;
```

该查询结果**非空**当且仅当存在某个 $B$ 值对应了超过一个不同的 $C$ 值，即当且仅当函数依赖 $B \to C$ 在 $r$ 上**不成立**；查询结果为空则说明 $B \to C$ 成立。

**2. 强制执行函数依赖 $B \to C$ 的 SQL 断言**

```sql
CREATE ASSERTION b_to_c CHECK (
    NOT EXISTS (
        SELECT B
        FROM r
        GROUP BY B
        HAVING COUNT(DISTINCT C) > 1
    )
);
```

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
