---
title: 习题 7.26　举反例证明错误的函数依赖推理规则
short_title: 7.26 举反例证明错误的函数依赖推理规则
---

[第 7 章题目目录](../chapter-07.md)

## 题目

考虑如下拟议的函数依赖推理规则：若 $\alpha \to \beta$ 且 $\gamma \to \beta$，则 $\alpha \to \gamma$。请构造一个满足 $\alpha \to \beta$ 和 $\gamma \to \beta$ 但不满足 $\alpha \to \gamma$ 的关系实例 $r$，从而证明该规则**不正确（not sound）**。

::::{dropdown} 查看参考答案与解析

构造如下关系实例 $r(\alpha, \gamma, \beta)$：

| $\alpha$ | $\gamma$ | $\beta$ |
| :-: | :-: | :-: |
| 1 | 6 | 7 |
| 2 | 3 | 5 |
| 2 | 4 | 5 |

**验证**：
- **$\alpha \to \beta$ 成立**：$\alpha = 1$ 对应唯一的 $\beta = 7$；$\alpha = 2$ 在第 2、3 行中均对应 $\beta = 5$。
- **$\gamma \to \beta$ 成立**：三个元组的 $\gamma$ 值互不相同（分别为 $6, 3, 4$），故 $\gamma \to \beta$ 显然成立。
- **$\alpha \to \gamma$ 不成立**：第 2 行与第 3 行的 $\alpha$ 值相同（均为 $2$），但 $\gamma$ 值不同（分别为 $3$ 和 $4$）。

由此反例证明该规则不正确。

::::

**来源**　社区解答（`dsc-answers`）
