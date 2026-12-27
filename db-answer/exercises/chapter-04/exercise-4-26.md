---
title: 习题 4.26　完整性约束与授权约束的区别
short_title: 4.26 完整性约束与授权约束的区别
---

[第 4 章题目目录](../chapter-04.md)

## 题目

解释完整性约束（integrity constraints）与授权约束（authorization constraints）之间的区别。

::::{dropdown} 查看参考答案与解析

两者的核心目标与防护对象不同：

- **完整性约束（Integrity Constraints）**：
  - **目的**：确保**合法授权用户**对数据库所做的修改不会破坏数据的一致性与正确性，即防范对数据库的**意外损坏**（accidental damage）或非法数据写入。
  - **常见示例**：域约束（如 `NOT NULL`、`CHECK`）、主码与唯一性约束（`PRIMARY KEY`、`UNIQUE`）、参照完整性约束（`FOREIGN KEY`）以及断言（`ASSERTION`）。

- **授权约束（Authorization Constraints）**：
  - **目的**：防范**未授权用户**对数据库的非法访问或篡改（安全控制），决定“谁可以对哪些数据库对象执行什么操作”。
  - **常见示例**：读权限（`SELECT`）、插入权限（`INSERT`）、更新权限（`UPDATE`）、删除权限（`DELETE`）、参照权限（`REFERENCES`）以及基于角色（`ROLE`）和视图（`VIEW`）的访问控制。

::::

**来源**　社区解答（`dsc-answers`）
