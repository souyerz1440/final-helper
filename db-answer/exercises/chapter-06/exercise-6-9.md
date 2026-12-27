---
title: 习题 6.9　一对一联系 `advisor` 的额外约束
short_title: 6.9 一对一联系 `advisor` 的额外约束
---

[第 6 章题目目录](../chapter-06.md)

## 题目

假设联系集 `advisor` 是一对一（one-to-one）的。为了确保强制执行一对一基数约束，需要在关系 `advisor` 上添加哪些额外约束？

::::{dropdown} 查看参考答案与解析

对于独立的关系模式 `advisor(s_ID, i_ID)`：

- 仅将 `s_ID` 声明为主码，只能保证每位学生至多有一位导师（多对一）。
- 为了同时保证每位导师至多只能指导一名学生（从而实现**一对一**基数约束），除了将 `s_ID` 声明为 `advisor` 的主码（`PRIMARY KEY`）之外，还必须将 **`i_ID` 声明为 `advisor` 的候选码/超码**。
- 在 SQL 中，可以通过对 `i_ID` 添加 **`UNIQUE`**（以及 `NOT NULL`，因为联系表中的外码不应为空）约束来实现：

```sql
CREATE TABLE advisor (
    s_ID VARCHAR(5),
    i_ID VARCHAR(5) NOT NULL UNIQUE,
    PRIMARY KEY (s_ID),
    FOREIGN KEY (s_ID) REFERENCES student(ID),
    FOREIGN KEY (i_ID) REFERENCES instructor(ID)
);
```

（同理，若将 `i_ID` 选为主码，则需在 `s_ID` 上添加 `NOT NULL UNIQUE` 约束。）

::::

**来源**　第 7 版官方练习题解答（`6.pdf`）与社区解答（`dsc-answers`）
