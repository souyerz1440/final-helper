---
title: 习题 4.9　自参照外键的级联删除行为
short_title: 4.9 自参照外键的级联删除行为
---

[第 4 章题目目录](../chapter-04.md)

## 题目

SQL 允许外键依赖参照同一个关系自身，例如：

```sql
CREATE TABLE manager (
    employee_ID CHAR(20),
    manager_ID  CHAR(20),
    PRIMARY KEY (employee_ID),
    FOREIGN KEY (manager_ID) REFERENCES manager(employee_ID)
        ON DELETE CASCADE
);
```

这里 `employee_ID` 是表 `manager` 的主码，意味着每位雇员至多有一位经理。外键子句要求每位经理自身也必须是一名雇员。请准确解释当删除 `manager` 关系中的一条元组时会发生什么。

::::{dropdown} 查看参考答案与解析

当删除 `manager` 表中某位经理对应的元组时，**该经理麾下所有层级的下属雇员元组都会被一并级联删除**！

具体过程是分步递归触发的：
1. 初始删除操作移除该经理的元组。
2. 由于外键定义了 `ON DELETE CASCADE`，该删除会触发删除所有 `manager_ID` 等于该经理 `employee_ID` 的**直接下属**元组。
3. 这些直接下属的删除又会继续触发删除他们的下属（即**二级下属**）元组。
4. 此过程不断级联推进，直到该经理在组织层级树下的所有直接和间接下属元组全部被删除为止。

（注：如果原题 DDL 中 `PRIMARY KEY employee_ID` 缺少括号，标准 SQL 语法应写为 `PRIMARY KEY (employee_ID)`。）

::::

**来源**　第 7 版官方练习题解答（`4.pdf`）与社区解答（`dsc-answers`）
