---
title: 习题 4.22　用 CASE 表达式实现 COALESCE 函数
short_title: 4.22 用 CASE 表达式实现 COALESCE 函数
---

[第 4 章题目目录](../chapter-04.md)

## 题目

展示如何使用 `CASE` 结构（construct）来表达 `COALESCE` 函数。

::::{dropdown} 查看参考答案与解析

`COALESCE(d1, d2, ..., dn)` 返回参数列表中**第一个不为 `NULL` 的值**；如果所有参数均为 `NULL`，则返回 `NULL`。

对于包含 `COALESCE` 的表达式：

```sql
COALESCE(d1, d2, ..., dn)
```

可以用标准 SQL 的搜索式 `CASE` 表达式完全等价地表示为：

```sql
CASE
    WHEN d1 IS NOT NULL THEN d1
    WHEN d2 IS NOT NULL THEN d2
    ...
    WHEN dn IS NOT NULL THEN dn
    ELSE NULL
END
```

（注：在 `CASE` 表达式中，若省略 `ELSE NULL`，默认也会返回 `NULL`；同时两者都采用短路求值逻辑，按顺序返回第一个非空分支的结果。）

:::{note} 答案复核与订正
原社区解答（`dsc-answers`）在 `COALESCE` 示例的最后一个参数 `dn` 后多写了一个逗号（`dn,`），属于 SQL 语法笔误，上述解答已修正。
:::

::::

**来源**　社区解答（`dsc-answers`）
