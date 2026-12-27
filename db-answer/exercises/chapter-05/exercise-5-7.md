---
title: 习题 5.7　删除账户时清理无剩余账户储户的触发器
short_title: 5.7 删除账户时清理无剩余账户储户的触发器
---

[第 5 章题目目录](../chapter-05.md)

## 题目

考虑图 5.21 所示的银行数据库模式：

![](../assets/ch05/Figure_5.21.png)

编写一个 SQL 触发器以执行以下动作：当从 `account` 表**删除**（`DELETE`）一个账户时，对于该账户的每一位拥有者（customer），检查其是否还拥有其他剩余账户；如果没有，则将该客户从 `depositor` 关系中删除。

::::{dropdown} 查看参考答案与解析

```sql
CREATE TRIGGER check_delete_trigger
AFTER DELETE ON account
REFERENCING OLD ROW AS orow
FOR EACH ROW
BEGIN
    DELETE FROM depositor
    WHERE depositor.account_number = orow.account_number
      AND depositor.customer_name NOT IN (
          SELECT customer_name
          FROM depositor
          WHERE account_number <> orow.account_number
      );
END;
```

**说明**：
- 子查询 `SELECT customer_name FROM depositor WHERE account_number <> orow.account_number` 找出所有仍然拥有其他账户的客户（由于 `depositor.customer_name` 是主码的一部分，必不为 `NULL`，使用 `NOT IN` 是安全的）。
- 加上 `depositor.account_number = orow.account_number` 可确保仅针对被删除账户的拥有者执行删除操作，避免误删其他无关记录。（注：在实际银行数据库中，通常 `depositor.account_number` 会设置 `ON DELETE CASCADE` 自动删除该账户对应的所有 `depositor` 记录；本题假设未自动级联删除，仅按题目字面要求在触发器中判断并删除无剩余账户的储户记录。）

:::{note} 答案复核与订正
1. 原官方解答（`5.pdf`）将触发器命名为 `check-delete-trigger`，SQL 标识符不允许包含连字符 `-`，应改为下划线 `check_delete_trigger`（社区解答已修正）。
2. 原官方解答与社区解答在语句末尾均多写了一个没有对应 `BEGIN` 的孤立 `END`，属于语法错误，本文已补全 `BEGIN ... END;`。
3. 原解答的 `DELETE FROM depositor WHERE customer_name NOT IN (...)` 未限定 `account_number = orow.account_number`，本文已补上限定条件以使语义更加严密。
:::

::::

**来源**　第 7 版官方练习题解答（`5.pdf`）与社区解答（`dsc-answers`）
