---
title: 习题 7.1　证明模式分解的无损性
short_title: 7.1 证明模式分解的无损性
---

[第 7 章题目目录](../chapter-07.md)

## 题目

假设我们将关系模式 $R = (A, B, C, D, E)$ 分解为：

$$
R_1 = (A, B, C), \quad R_2 = (A, D, E)
$$

证明：如果以下函数依赖集 $F$ 成立，则该分解是一个无损分解（lossless decomposition）：

$$
\begin{aligned}
A &\to BC \\
CD &\to E \\
B &\to D \\
E &\to A
\end{aligned}
$$

::::{dropdown} 查看参考答案与解析

对于关系模式 $R$ 的二元分解 $\{R_1, R_2\}$，其为无损分解的充分条件是：

$$
R_1 \cap R_2 \to R_1 \quad \text{或} \quad R_1 \cap R_2 \to R_2
$$

至少有一个在 $F^+$ 中成立。

本题中 $R_1 = (A, B, C)$，$R_2 = (A, D, E)$，它们的交集为：

$$
R_1 \cap R_2 = \{A\}
$$

计算 $A$ 在 $F$ 下的属性集闭包 $A^+$（亦可见习题 7.6）：

1. 初始：$\text{result} = \{A\}$；
2. 由 $A \to BC$，得 $\text{result} = \{A, B, C\}$；
3. 由 $B \to D$，得 $\text{result} = \{A, B, C, D\}$；
4. 由 $CD \to E$，得 $\text{result} = \{A, B, C, D, E\} = R$。

因此 $A$ 是 $R$ 的候选码（超码），从而 $A \to R_1$（同时 $A \to R_2$ 也成立）属于 $F^+$。即 $R_1 \cap R_2 \to R_1 \in F^+$，故该分解是无损分解。

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
