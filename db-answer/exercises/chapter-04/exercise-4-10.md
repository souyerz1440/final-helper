---
title: 习题 4.10　用 ON 条件与 COALESCE 实现自然全外连接
short_title: 4.10 用 ON 条件与 COALESCE 实现自然全外连接
---

[第 4 章题目目录](../chapter-04.md)

## 题目

给定关系 `a(name, address, title)` 和 `b(name, address, salary)`，展示如何使用带 `ON` 条件的全外连接（`FULL OUTER JOIN`）而非 `NATURAL JOIN` 语法来表达 `a NATURAL FULL OUTER JOIN b`。这可以借助 `COALESCE` 运算来实现。请确保结果关系不包含两份 `name` 和 `address` 属性，并且即使 `a` 和 `b` 中某些元组的 `name` 或 `address` 属性为 `NULL`，该解法仍然是正确的。

::::{dropdown} 查看参考答案与解析

```sql
SELECT COALESCE(a.name, b.name) AS name,
       COALESCE(a.address, b.address) AS address,
       a.title,
       b.salary
FROM a FULL OUTER JOIN b
     ON a.name = b.name AND a.address = b.address;
```

### 正确性分析（含空值情形）

1. **匹配成功时**：`a.name = b.name AND a.address = b.address` 为真，意味着 `a.name`、`b.name`、`a.address`、`b.address` 均非 `NULL` 且分别相等，因此 `COALESCE(a.name, b.name)` 和 `COALESCE(a.address, b.address)` 返回公共的 `name` 和 `address`，结果仅包含一份 `name` 与 `address`。
2. **仅 `a` 中元组未匹配时**（包括 `a.name` 或 `a.address` 为 `NULL` 的情形）：在 SQL 中 `NULL = NULL` 的结果为 `UNKNOWN`，因此不会与 `b` 中任何元组匹配；在全外连接结果中，该行对应的 `b.name`、`b.address`、`b.salary` 全部为 `NULL`。此时 `COALESCE(a.name, NULL) = a.name`，`COALESCE(a.address, NULL) = a.address`（若原值为 `NULL`，仍保留为 `NULL`），与 `NATURAL FULL OUTER JOIN` 的行为完全一致。
3. **仅 `b` 中元组未匹配时**：对称地，`a` 侧属性全部为 `NULL`，`COALESCE` 保留 `b.name` 与 `b.address`（含 `NULL` 值）。

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
