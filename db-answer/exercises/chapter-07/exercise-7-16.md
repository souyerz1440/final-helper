---
title: 习题 7.16　含候选码的保持依赖 3NF 分解必为无损分解
short_title: 7.16 含候选码的保持依赖 3NF 分解必为无损分解
---

[第 7 章题目目录](../chapter-07.md)

## 题目

证明：对于一个保持依赖的 3NF 分解，只要保证其中至少有一个子模式包含原模式的一个候选码，就能确保该分解是无损分解。（*提示*：证明将原关系投影到各分解模式后再做自然连接，所得结果中的元组数不可能多于原关系。）

::::{dropdown} 查看参考答案与解析

设 $F$ 是关系模式 $R$ 上成立的函数依赖集，$\sigma = \{R_1, R_2, \dots, R_n\}$ 是 $R$ 的一个保持依赖的 3NF 分解，设 $X$ 是 $R$ 的一个候选码（若 $\sigma$ 中已有某 $R_k$ 包含 $X$，则 $\Pi_X(r)$ 的自然连接不会增加新约束，下面直接将 $X$ 纳入连接来证明一般情形）。

任取 $R$ 的一个合法关系实例 $r$，令：

$$
j = \Pi_X(r) \bowtie \Pi_{R_1}(r) \bowtie \Pi_{R_2}(r) \bowtie \dots \bowtie \Pi_{R_n}(r)
$$

我们需要证明 $r = j$。

**核心引理**：若 $t_1, t_2 \in j$ 满足 $t_1[X] = t_2[X]$，则必有 $t_1 = t_2$。

**引理证明**：
令 $F' = F_1 \cup F_2 \cup \dots \cup F_n$，其中每个 $F_i$ 是 $F$ 在子模式 $R_i$ 上的限制。考虑使用教材图 7.8 中的算法计算 $X$ 在 $F'$ 下的属性集闭包，对算法中 `for` 循环的执行次数 $k$ 施数学归纳法：

- **基础情况（$k = 0$）**：算法初始化 $\text{result} = X$。由已知条件 $t_1[X] = t_2[X]$，显然有 $t_1[\text{result}] = t_2[\text{result}]$。
- **归纳步骤**：假设第 $k$ 次执行 `for` 循环结束时有 $t_1[\text{result}] = t_2[\text{result}]$。考虑第 $k+1$ 次迭代中检查的函数依赖 $\beta \to \gamma \in F'$，且满足 $\beta \subseteq \text{result}$。
  - 由 $\beta \subseteq \text{result}$ 及归纳假设，有 $t_1[\beta] = t_2[\beta]$；
  - 因为 $\beta \to \gamma \in F'$，必存在某个 $R_i \in \sigma$ 使得 $\beta \to \gamma \in F_i$（即 $\beta\gamma \subseteq R_i$ 且 $\beta \to \gamma$ 在合法实例 $r$ 上成立，从而也在 $\Pi_{R_i}(r)$ 上成立）；
  - 又因为 $t_1, t_2 \in j$，它们在 $R_i$ 上的投影 $t_1[R_i]$ 和 $t_2[R_i]$ 均属于 $\Pi_{R_i}(r)$，故由 $t_1[\beta] = t_2[\beta]$ 必得 $t_1[\gamma] = t_2[\gamma]$；
  - 将 $\gamma$ 并入 $\text{result}$ 后，仍有 $t_1[\text{result}] = t_2[\text{result}]$。

由于 $\sigma$ 是保持依赖的，$(F')^+ = F^+$；又因为 $X$ 是 $R$ 的候选码，算法终止时 $\text{result} = X^+ = R$。因此 $t_1[R] = t_2[R]$，即 $t_1 = t_2$。引理得证。

**完成证明**：
由上述引理可知，$j$ 中任意两个不同元组在 $X$ 上的取值必不相同，因此 $|\Pi_X(j)| = |j|$。

另一方面，由 $j$ 的定义可知 $\Pi_X(j) \subseteq \Pi_X(r)$；又由习题 7.12 知 $r \subseteq j$，故 $\Pi_X(r) \subseteq \Pi_X(j)$，从而 $\Pi_X(j) = \Pi_X(r)$。由于 $X$ 是 $R$ 的候选码，投影 $\Pi_X(r)$ 与 $r$ 的元组数相等，即 $|\Pi_X(r)| = |r|$。综合可得：

$$
|j| = |\Pi_X(j)| = |\Pi_X(r)| = |r|
$$

结合习题 7.12 的结论 $r \subseteq j$，有限集合满足 $r \subseteq j$ 且 $|j| = |r|$，必有 $r = j$。

最后，由于 $X$ 本身作为子模式显然满足 3NF（其中不存在非平凡函数依赖），因此 $\sigma \cup \{X\}$ 是一个无损且保持依赖的 3NF 分解。证毕。

:::{note} 答案复核与订正
`7.pdf` 与 `dsc-answers` 原解答中写作“$\Pi_X(j) = \Pi_X(r) = r$”，严格来说 $\Pi_X(r)$ 与 $r$ 的属性集不同（一个是 $X$，一个是 $R$），两者并非集合相等，而是**元组个数（基数）相等**，即 $|\Pi_X(j)| = |\Pi_X(r)| = |r|$。上文已作规范修正。
:::

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
