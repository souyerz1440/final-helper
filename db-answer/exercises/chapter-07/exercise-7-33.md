---
title: 习题 7.33　3NF 分解算法完整推导（一）
short_title: 7.33 3NF 分解算法完整推导（一）
---

[第 7 章题目目录](../chapter-07.md)

## 题目

考虑关系模式 $R = (A, B, C, D, E, G)$ 与函数依赖集 $F$：

$$
\begin{aligned}
AB &\to CD \\
ADE &\to GDE \\
B &\to GC \\
G &\to DE
\end{aligned}
$$

使用 3NF 分解算法生成 $R$ 的一个 3NF 分解，并展示完整的推导过程：

a. 列出所有候选码。

b. 计算 $F$ 的一个正则覆盖，并说明每一步的操作。

c. 给出算法的其余步骤及说明。

d. 写出最终分解结果。

::::{dropdown} 查看参考答案与解析

### a. 所有候选码

观察 $F$ 中所有函数依赖的右部，出现的属性集合为 $\{C, D, E, G\}$，而 **$A$ 和 $B$ 从未出现在任何函数依赖的右部**。

因此，任意能够推出全属性集 $R$ 的超码都必须包含 $\{A, B\}$。计算 $(AB)^+$：
- 初始：$\{A, B\}$；
- 由 $B \to GC$：$\{A, B, C, G\}$；
- 由 $G \to DE$：$\{A, B, C, D, E, G\} = R$。

因为 $AB$ 本身已经是超码，且任何超码都必须包含 $AB$，所以 **$AB$ 是 $R$ 唯一的候选码**。

### b. 计算正则覆盖 $F_c$

从 $F_c = \{AB \to CD,\; ADE \to GDE,\; B \to GC,\; G \to DE\}$ 开始（各依赖左部已互不相同）：

1. **在 $AB \to CD$ 中检验右部 $C$**：
   由 $B \to GC$ 可得 $B \to C$，从而 $AB \to C$，故 $C$ 是无关属性。删去 $C$ 得：
   $$
   F_c = \{AB \to D,\; ADE \to GDE,\; B \to GC,\; G \to DE\}
   $$
2. **在 $AB \to D$ 中检验右部 $D$**：
   由 $B \to GC$ 和 $G \to DE$ 可得 $B \to D$，从而 $AB \to D$，故 $D$ 是无关属性。删去 $D$ 后该依赖右部为空，整条依赖删除，得：
   $$
   F_c = \{ADE \to GDE,\; B \to GC,\; G \to DE\}
   $$
3. **在 $ADE \to GDE$ 中检验右部 $D$ 和 $E$**：
   $D, E$ 均已出现在左部 $ADE$ 中（由自反律直接蕴涵），依次删去 $D$ 和 $E$，得：
   $$
   F_c = \{ADE \to G,\; B \to GC,\; G \to DE\}
   $$
4. **检验剩余依赖是否还有无关属性**：
   - 在 $ADE \to G$ 中：$(DE)^+ = \{D, E\} \not\ni G$，$(AE)^+ = \{A, E\} \not\ni G$，$(AD)^+ = \{A, D\} \not\ni G$，故左部 $A, D, E$ 均非无关；删去 $ADE \to G$ 后 $(ADE)^+ = \{A, D, E\} \not\ni G$，故右部 $G$ 非无关。
   - 在 $B \to GC$ 中：删去 $G$ 后 $B^+ = \{B, C\} \not\ni G$；删去 $C$ 后 $B^+ = \{B, G, D, E\} \not\ni C$。均非无关。
   - 在 $G \to DE$ 中：删去 $D$ 后 $G^+ = \{G, E\} \not\ni D$；删去 $E$ 后 $G^+ = \{G, D\} \not\ni E$。均非无关。

因此，正则覆盖为：

$$
F_c = \{ADE \to G,\; B \to GC,\; G \to DE\}
$$

### c. 3NF 分解算法的其余步骤

1. 为 $F_c$ 中的每条函数依赖创建子模式：
   - 由 $ADE \to G$ 得 $R_1 = (A, D, E, G)$
   - 由 $B \to GC$ 得 $R_2 = (B, C, G)$
   - 由 $G \to DE$ 得 $R_3 = (D, E, G)$
2. 检查是否包含候选码：唯一候选码为 $AB$，上述 $R_1, R_2, R_3$ 均不包含 $AB$，故添加子模式 $R_4 = (A, B)$。
3. 去除被其他子模式包含的冗余模式：由于 $R_3 = (D, E, G) \subseteq R_1 = (A, D, E, G)$，删去 $R_3$。

### d. 最终分解

$$
\{(A, D, E, G),\; (B, C, G),\; (A, B)\}
$$

::::

**来源**　社区解答（`dsc-answers`）
