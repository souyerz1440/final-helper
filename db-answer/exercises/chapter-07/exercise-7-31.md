---
title: 习题 7.31　从指定依赖出发的 BCNF 分解及保持依赖性判断
short_title: 7.31 从指定依赖出发的 BCNF 分解及保持依赖性判断
---

[第 7 章题目目录](../chapter-07.md)

## 题目

考虑关系模式 $R = (A, B, C, D, E, G)$ 与函数依赖集 $F$：

$$
\begin{aligned}
AB &\to CD \\
B &\to D \\
DE &\to B \\
DEG &\to AB \\
AC &\to DE
\end{aligned}
$$

$R$ 出于多种原因不属于 BCNF，其中之一源于函数依赖 $AB \to CD$。解释为什么 $AB \to CD$ 说明 $R$ 不属于 BCNF，然后从 $AB \to CD$ 开始使用 BCNF 分解算法生成 $R$ 的一个 BCNF 分解。完成后，判断你的分解结果是否保持依赖，并说明理由。

::::{dropdown} 查看参考答案与解析

### 1. 为什么 $AB \to CD$ 说明 $R$ 不属于 BCNF

- $AB \to CD$ 是**非平凡**函数依赖（因为 $\{C, D\} \not\subseteq \{A, B\}$）；
- 计算 $(AB)^+$：由 $AB \to CD$ 得 $\{A, B, C, D\}$，再由 $AC \to DE$ 得 $\{A, B, C, D, E\}$，无法推出 $G$，因此 $(AB)^+ = \{A, B, C, D, E\} \neq R$，即 $AB$ **不是 $R$ 的超码**。

因此 $AB \to CD$ 违反了 BCNF 条件，$R$ 不属于 BCNF。

### 2. 从 $AB \to CD$ 出发的 BCNF 分解

1. **第一步**：使用 $AB \to CD$ 将 $R = (A, B, C, D, E, G)$ 分解为：
   $$
   R_1 = (A, B, C, D), \quad R_2 = (A, B, E, G)
   $$

2. **检查并分解 $R_1 = (A, B, C, D)$**：
   - 在 $R_1$ 上，$B \to D$ 是非平凡的，且 $B^+ \cap R_1 = \{B, D\} \neq R_1$，$B$ 不是 $R_1$ 的超码。
   - 使用 $B \to D$ 将 $R_1$ 分解为：
     $$
     R_{11} = (B, D), \quad R_{12} = (A, B, C)
     $$
   - $R_{11} = (B, D)$ 仅含 2 个属性，满足 BCNF。
   - 检查 $R_{12} = (A, B, C)$：$A^+ \cap R_{12} = \{A\}$，$B^+ \cap R_{12} = \{B\}$，$C^+ \cap R_{12} = \{C\}$，$(BC)^+ \cap R_{12} = \{B, C\}$（无非平凡依赖）；$(AB)^+ \cap R_{12} = R_{12}$ 且 $(AC)^+ \cap R_{12} = R_{12}$（因 $AC \to DE \to B$），两者均为超码。故 $R_{12}$ 满足 BCNF。

3. **检查并分解 $R_2 = (A, B, E, G)$**：
   - 由 $(AB)^+ = \{A, B, C, D, E\}$ 可知 $AB \to E \in F^+$ 在 $R_2$ 上成立且非平凡，而 $(AB)^+ \cap R_2 = \{A, B, E\} \neq R_2$，$AB$ 不是 $R_2$ 的超码。
   - 使用 $AB \to E$ 将 $R_2$ 分解为：
     $$
     R_{21} = (A, B, E), \quad R_{22} = (A, B, G)
     $$
   - 检查 $R_{21} = (A, B, E)$：单属性闭包交 $R_{21}$ 均为自身；$(AE)^+ \cap R_{21} = \{A, E\}$；$(BE)^+ = \{B, D, E\}$，交 $R_{21}$ 为 $\{B, E\}$；$(AB)^+ \cap R_{21} = R_{21}$（超码）。故 $R_{21}$ 满足 BCNF。
   - 检查 $R_{22} = (A, B, G)$：无任何依赖可推导出 $G$，且 $R_{22}$ 上仅成立平凡依赖，故 $R_{22}$ 满足 BCNF。

综上，最终 BCNF 分解为：

$$
\{(A, B, G),\; (A, B, E),\; (A, B, C),\; (B, D)\}
$$

### 3. 保持依赖性判断

该分解**不是**保持依赖的。使用教材第 7.4.4 节的保持依赖检验算法测试 $DE \to B$：

1. 初始化 $\text{result} = \{D, E\}$。
2. 遍历各子模式 $R_i$，计算 $t = (\text{result} \cap R_i)^+ \cap R_i$ 并并入 $\text{result}$：
   - 对 $(A, B, G)$：$\text{result} \cap \{A, B, G\} = \emptyset \implies t = \emptyset$；
   - 对 $(A, B, E)$：$\text{result} \cap \{A, B, E\} = \{E\}$，$E^+ \cap \{A, B, E\} = \{E\}$；
   - 对 $(A, B, C)$：$\text{result} \cap \{A, B, C\} = \emptyset \implies t = \emptyset$；
   - 对 $(B, D)$：$\text{result} \cap \{B, D\} = \{D\}$，$D^+ \cap \{B, D\} = \{D\}$。
3. 本轮循环后 $\text{result}$ 未发生变化，算法终止，最终 $\text{result} = \{D, E\}$，不包含 $B$。

因此 $DE \to B \notin (F_1 \cup F_2 \cup F_3 \cup F_4)^+$（同理可证 $DEG \to AB$ 也未被保持），故该分解**不保持依赖**。

:::{note} 答案复核与订正
`dsc-answers` 原解答仅以“$DE \to B$ 不能仅用单个关系来检验”作为不保持依赖的理由，这一论证是**不严密的**——即使某条依赖未完全落在单个子模式中，它仍可能被各子模式上限制依赖的并集逻辑蕴涵。上文已改用第 7.4.4 节的算法给出了严格证明，并补充了完整的 BCNF 分解推导过程。
:::

::::

**来源**　社区解答（`dsc-answers`）
