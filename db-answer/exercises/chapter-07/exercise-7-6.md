---
title: 习题 7.6　计算函数依赖集闭包与候选码
short_title: 7.6 计算函数依赖集闭包与候选码
---

[第 7 章题目目录](../chapter-07.md)

## 题目

计算关系模式 $R = (A, B, C, D, E)$ 上如下函数依赖集 $F$ 的闭包 $F^+$：

$$
\begin{aligned}
A &\to BC \\
CD &\to E \\
B &\to D \\
E &\to A
\end{aligned}
$$

并列出 $R$ 的所有候选码（candidate keys）。

::::{dropdown} 查看参考答案与解析

*说明*：逐一穷举 $F^+$ 中的全部函数依赖并不现实，采用简明记法准确刻画 $F^+$ 的全部成员（特别是所有非平凡依赖）即可。

**1. 推导关键函数依赖**

- 由 $A \to BC$，根据分解律得 $A \to B$ 与 $A \to C$。
- 由 $A \to B$ 和 $B \to D$，根据传递律得 $A \to D$。
- 由 $A \to C$ 和 $A \to D$，根据合并律得 $A \to CD$；再结合 $CD \to E$，由传递律得 $A \to E$。
- 由自反律 $A \to A$ 及上述结果，根据合并律得：
  $$
  A \to ABCDE
  $$
- 由 $E \to A$ 与 $A \to ABCDE$，根据传递律得：
  $$
  E \to ABCDE
  $$
- 由 $CD \to E$ 与 $E \to ABCDE$，根据传递律得：
  $$
  CD \to ABCDE
  $$
- 由 $B \to D$ 增广 $C$ 得 $BC \to CD$，结合 $CD \to ABCDE$，由传递律得：
  $$
  BC \to ABCDE
  $$

**2. 刻画 $F^+$**

上述推导表明，$A$、$E$、$BC$、$CD$ 均为 $R$ 的超码，因此任何左部包含 $A$、$E$、$BC$ 或 $CD$ 的函数依赖都属于 $F^+$。

对于不包含上述任一集合的非空属性子集，仅有 $B$、$C$、$D$、$BD$ 四个，它们的属性集闭包分别为：
- $B^+ = \{B, D\}$
- $C^+ = \{C\}$
- $D^+ = \{D\}$
- $(BD)^+ = \{B, D\}$

用 $*$ 表示 $R$ 的任意属性子集，$\alpha$ 表示 $\{A, B, C, D, E\}$ 的任意子集，则 $F^+$ 包含：
- 非超码左部产生的依赖：$B \to B$、$B \to D$、$B \to BD$、$C \to C$、$D \to D$、$BD \to B$、$BD \to D$、$BD \to BD$（以及空集左部仅有的平凡依赖 $\emptyset \to \emptyset$）；
- 超码左部产生的全部依赖：$A* \to \alpha$、$BC* \to \alpha$、$CD* \to \alpha$、$E* \to \alpha$。

**3. 候选码**

$A$、$E$、$BC$、$CD$ 均为超码，且 $B^+ = \{B, D\} \neq R$、$C^+ = \{C\} \neq R$、$D^+ = \{D\} \neq R$，故它们的任何真子集都不是超码；其余任何超码都必然包含这四者之一。

因此，$R$ 的所有候选码为：

$$
A, \quad E, \quad BC, \quad CD
$$

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
