---
title: 习题 7.30　属性闭包、超码证明、正则覆盖、3NF 与 BCNF 分解综合
short_title: 7.30 属性闭包、超码证明、正则覆盖、3NF 与 BCNF 分解综合
---

[第 7 章题目目录](../chapter-07.md)

## 题目

考虑关系模式 $R = (A, B, C, D, E, G)$ 上的函数依赖集 $F$：

$$
\begin{aligned}
A &\to BCD \\
BC &\to DE \\
B &\to D \\
D &\to A
\end{aligned}
$$

a. 计算 $B^+$。

b. 使用 Armstrong 公理证明 $AG$ 是一个超码。

c. 计算该函数依赖集 $F$ 的一个正则覆盖，并说明每一步的推导依据。

d. 基于正则覆盖给出该模式的一个 3NF 分解。

e. 使用原始函数依赖集 $F$ 给出该模式的一个 BCNF 分解。

::::{dropdown} 查看参考答案与解析

### a. 计算 $B^+$

1. 初始：$\{B\}$；
2. 由 $B \to D$：$\{B, D\}$；
3. 由 $D \to A$：$\{A, B, D\}$；
4. 由 $A \to BCD$：$\{A, B, C, D\}$；
5. 由 $BC \to DE$：$\{A, B, C, D, E\}$。

因此：

$$
B^+ = \{A, B, C, D, E\}
$$

### b. 使用 Armstrong 公理证明 $AG$ 是超码

仅使用 Armstrong 三条基本公理（自反律、增广律、传递律）推导 $AG \to ABCDEG$：

1. $A \to BCD$ （已知）
2. $BCD \to BC$ （自反律，因 $BC \subseteq BCD$）
3. $A \to BC$ （对 1、2 应用传递律）
4. $BC \to DE$ （已知）
5. $A \to DE$ （对 3、4 应用传递律）
6. $A \to ABC$ （对 3 应用增广律，两侧增广 $A$，利用 $AA = A$）
7. $ABC \to BCDE$ （对 5 应用增广律，两侧增广 $BC$）
8. $A \to BCDE$ （对 6、7 应用传递律）
9. $AG \to ABCDEG$ （对 8 应用增广律，两侧增广 $AG$，利用 $A \cdot AG = AG$）

因为 $AG \to ABCDEG = R$，所以 $AG$ 是 $R$ 的一个超码。

### c. 计算正则覆盖 $F_c$

从 $F_c = \{A \to BCD,\; BC \to DE,\; B \to D,\; D \to A\}$ 出发，逐步检测并消除无关属性：

1. **检验 $A \to BCD$ 右部中的 $D$**：
   去掉 $D$ 得 $F' = \{A \to BC,\; BC \to DE,\; B \to D,\; D \to A\}$。在 $F'$ 下计算 $A^+$：由 $A \to BC$ 和 $B \to D$ 可得 $D \in A^+$，因此 $D$ 是无关属性，删去得：
   $$
   F_c = \{A \to BC,\; BC \to DE,\; B \to D,\; D \to A\}
   $$
2. **检验 $BC \to DE$ 右部中的 $D$**：
   去掉 $D$ 后，由 $B \to D$ 可知 $D \in (BC)^+$，因此 $D$ 是无关属性，删去得：
   $$
   F_c = \{A \to BC,\; BC \to E,\; B \to D,\; D \to A\}
   $$
3. **检验 $BC \to E$ 左部中的 $C$**：
   在当前 $F_c$ 下计算 $B^+$：由 $B \to D$、$D \to A$、$A \to BC$、$BC \to E$ 可得 $B^+ = \{A, B, C, D, E\} \ni E$！因此 **$C$ 是 $BC \to E$ 左部的无关属性**，删去 $C$ 得：
   $$
   F_c = \{A \to BC,\; B \to E,\; B \to D,\; D \to A\}
   $$
4. **合并相同左部**：
   将 $B \to E$ 与 $B \to D$ 合并为 $B \to DE$，得：
   $$
   F_c = \{A \to BC,\; B \to DE,\; D \to A\}
   $$
5. **检验是否还有无关属性**：
   - 在 $A \to BC$ 中：删去 $B$ 后 $A^+ = \{A, C\}$ 不含 $B$；删去 $C$ 后 $A^+ = \{A, B, D, E\}$ 不含 $C$。均非无关。
   - 在 $B \to DE$ 中：删去 $D$ 后 $B^+ = \{B, E\}$ 不含 $D$；删去 $E$ 后 $B^+ = \{A, B, C, D\}$ 不含 $E$。均非无关。
   - 在 $D \to A$ 中：删去 $A$ 后 $D^+ = \{D\}$ 不含 $A$。非无关。

因此，正则覆盖为：

$$
F_c = \{A \to BC,\; B \to DE,\; D \to A\}
$$

### d. 基于正则覆盖的 3NF 分解

1. 为 $F_c$ 中每条依赖建立子模式：
   - $R_1 = (A, B, C)$
   - $R_2 = (B, D, E)$
   - $R_3 = (D, A)$
2. 检查是否包含候选码：由于属性 $G$ 未出现在任何依赖右部，且 $(AG)^+ = (BG)^+ = (DG)^+ = R$，故 $R$ 的候选码为 $AG$、$BG$、$DG$。上述三个子模式均不含 $G$，因此都不包含候选码。任选一个候选码加入，例如 $R_4 = (A, G)$。
3. 四个子模式之间无包含关系，故最终 3NF 分解为：

$$
\{(A, B, C),\; (B, D, E),\; (D, A),\; (A, G)\}
$$

### e. BCNF 分解

从 $R = (A, B, C, D, E, G)$ 出发，使用原始依赖集 $F$ 按 BCNF 分解算法逐步分解：

- **方案一（最简 3 表分解）**：
  1. $A \to BCD$ 违反 BCNF（$A^+ = ABCDE \neq R$），分解为 $R_1 = (A, B, C, D)$ 和 $R_2 = (A, E, G)$。
  2. 检查 $R_1 = (A, B, C, D)$：$A^+ \cap R_1 = B^+ \cap R_1 = D^+ \cap R_1 = R_1$（$A, B, D$ 均是 $R_1$ 的超码），而 $C^+ \cap R_1 = \{C\}$（无非平凡依赖），故 $R_1$ 已满足 BCNF！
  3. 检查 $R_2 = (A, E, G)$：$A \to E \in F^+$ 非平凡，且 $A^+ \cap R_2 = \{A, E\} \neq R_2$，违反 BCNF。用 $A \to E$ 将 $R_2$ 分解为 $R_{21} = (A, E)$ 和 $R_{22} = (A, G)$，两者均只有 2 个属性，自动满足 BCNF。
  - 得到 BCNF 分解：
    $$
    \{(A, B, C, D),\; (A, E),\; (A, G)\}
    $$

- **方案二（先按 $B \to D$ 分解）**：
  1. 用 $B \to D$ 分解为 $(B, D)$ 和 $(A, B, C, E, G)$；
  2. 在 $(A, B, C, E, G)$ 中用 $A \to BC$ 分解为 $(A, B, C)$ 和 $(A, E, G)$；
  3. 在 $(A, E, G)$ 中用 $A \to E$ 分解为 $(A, E)$ 和 $(A, G)$。
  - 得到另一种合法的 BCNF 分解：
    $$
    \{(A, B, C),\; (B, D),\; (A, E),\; (A, G)\}
    $$

:::{note} 答案复核与订正
`dsc-answers` 原解答存在三处问题，上文均已订正：
1. **(b) 问**：原解答对 $A \to BCDE$ 使用增广律时写为仅增广 $G$ 却得出 $AG \to ABCDEG$（增广 $G$ 只能得到 $AG \to BCDEG$，需增广 $AG$ 才能在右部保留 $A$）。
2. **(c) 问**：原解答求得的 $\{A \to BC,\; BC \to E,\; B \to D,\; D \to A\}$ **不是**正则覆盖，因为遗漏了 $BC \to E$ 左部中的 $C$ 是无关属性（由 $B \to D \to A \to BC$ 可推得 $B \to C$，从而 $B^+ = \{A, B, C, D, E\} \ni E$）。删除 $C$ 并合并 $B \to D$ 与 $B \to E$ 后，正确正则覆盖为 $\{A \to BC,\; B \to DE,\; D \to A\}$。
3. **(d) 问**：由于 (c) 问的错误，原解答给出了 5 个子模式的 3NF 分解；基于正确正则覆盖的 3NF 分解只需 4 个子模式 $\{(A,B,C),\; (B,D,E),\; (D,A),\; (A,G)\}$。
:::

::::

**来源**　社区解答（`dsc-answers`）
