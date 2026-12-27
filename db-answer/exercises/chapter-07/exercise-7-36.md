---
title: 习题 7.36　证明任意二元关系模式必属于 BCNF
short_title: 7.36 证明任意二元关系模式必属于 BCNF
---

[第 7 章题目目录](../chapter-07.md)

## 题目

证明：无论给定的函数依赖集 $F$ 是什么，任何恰好包含两个属性的关系模式都必定属于 BCNF。

::::{dropdown} 查看参考答案与解析

设关系模式 $R = (A, B)$，$F$ 是 $R$ 上成立的任意函数依赖集（按常规约定，函数依赖的左部 $\alpha$ 为 $R$ 的非空子集）。

用反证法证明 $R$ 属于 BCNF。假设 $R$ 不属于 BCNF，则 $F^+$ 中必存在一条**非平凡**函数依赖 $\alpha \to \beta$，且 $\alpha$ **不是** $R$ 的超码。

因为 $\alpha, \beta \subseteq \{A, B\}$ 且 $\alpha \neq \emptyset$，$\alpha$ 只有三种可能取值：$\{A\}$、$\{B\}$、$\{A, B\}$。逐一讨论：

1. **情形 1：$\alpha = \{A\}$**
   - 若 $\beta \subseteq \{A\}$（即 $\beta = \emptyset$ 或 $\beta = \{A\}$），则 $\alpha \to \beta$ 是平凡依赖，与非平凡假设矛盾；
   - 若 $\beta = \{B\}$ 或 $\beta = \{A, B\}$，则由 $A \to B$ 及自反律 $A \to A$、合并律可得 $A \to AB = R$，即 $\alpha = \{A\}$ 是 $R$ 的超码，与假设矛盾。

2. **情形 2：$\alpha = \{B\}$**
   - 与情形 1 完全对称：若 $\beta \subseteq \{B\}$ 则依赖平凡；若 $A \in \beta$ 则 $B \to AB = R$，即 $\alpha = \{B\}$ 是 $R$ 的超码，均与假设矛盾。

3. **情形 3：$\alpha = \{A, B\}$**
   - $\{A, B\} = R$ 显然本身就是 $R$ 的超码，与假设矛盾。

所有情形均导出矛盾，因此任何二元关系模式必定属于 BCNF。证毕。

::::

**来源**　社区解答（`dsc-answers`）
