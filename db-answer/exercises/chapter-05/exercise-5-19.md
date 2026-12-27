---
title: 习题 5.19　使用触发器实现外键 ON DELETE CASCADE
short_title: 5.19 使用触发器实现外键 ON DELETE CASCADE
---

[第 5 章题目目录](../chapter-05.md)

## 题目

假设有两个关系 $r$ 和 $s$，其中 $r$ 的外键 $B$ 参照 $s$ 的主码 $A$。请描述如何利用触发器机制来实现当从 $s$ 中删除一条元组时的 `ON DELETE CASCADE`（级联删除）选项。

::::{dropdown} 查看参考答案与解析

当从被参照关系 $s$ 中删除一条元组（记为 `orow`）时，通过触发器自动从参照关系 $r$ 中删除所有满足 `r.B = orow.A` 的元组，从而维持参照完整性。

### SQL 触发器实现

```sql
CREATE TRIGGER cascade_delete_s
AFTER DELETE ON s
REFERENCING OLD ROW AS orow
FOR EACH ROW
DELETE FROM r
WHERE r.B = orow.A;
```

**执行时机说明**：
- 如果外键约束被定义为延迟检查（`DEFERRABLE INITIALLY DEFERRED`），或者参照完整性本身就是由触发器维护的，则使用 `AFTER DELETE` 触发器即可在事务提交前完成级联删除。
- 如果数据库在执行 `DELETE FROM s` 的同时立即检查外键约束（即非延迟外键），则需改用 **`BEFORE DELETE ON s`** 触发器，先删除 $r$ 中引用该行的子元组，再允许删除 $s$ 中的父元组，否则外键约束会在 `AFTER DELETE` 触发之前就报错中止。

::::

**来源**　社区解答（`dsc-answers`）
