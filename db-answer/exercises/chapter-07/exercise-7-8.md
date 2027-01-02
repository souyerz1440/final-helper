---
title: 习题 7.8　线性时间属性集闭包算法的正确性与效率
short_title: 7.8 线性时间属性集闭包算法的正确性与效率
---

[第 7 章题目目录](../chapter-07.md)

## 题目

考虑图 7.18 中用于计算 $\alpha^+$ 的算法。证明该算法能够正确计算 $\alpha^+$，并且比教材第 7.4.2 节图 7.8 中的算法更高效。

![](../assets/ch07/Figure7.18.png)

![图 7.8 计算属性集闭包的算法](../assets/ch07/Figure_7.8.png)

::::{dropdown} 查看参考答案与解析

### 一、正确性证明

需要证明两方面：$\text{result} \subseteq \alpha^+$（可靠性）与 $\alpha^+ \subseteq \text{result}$（完备性）。

1. **可靠性（若 $A$ 被加入 $\text{result}$，则 $A \in \alpha^+$）**：
   - 对于任意 $A \in \alpha$，由自反律 $\alpha \to A$ 显然成立，因此初始调用 `addin(α)` 加入的属性都在 $\alpha^+$ 中。
   - 若某个 $A \notin \alpha$ 被加入 $\text{result}$，则必定是由于某条函数依赖 $\beta \to \gamma$（满足 $A \in \gamma$）的 `fdcount[i]` 减为 $0$ 而触发了 `addin(γ)`。由于每个属性至多只被加入 `result` 一次，且每加入一个属于 $\beta$ 的属性才使 `fdcount[i]` 减 $1$，`fdcount[i]` 变为 $0$ 意味着 $\beta$ 中的所有属性此前都已经进入 `result`。对 `addin` 的递归调用深度施归纳，可知 $\alpha \to \beta$ 成立；结合 $\beta \to \gamma$ 与 $A \in \gamma$，由传递律与分解律可得 $\alpha \to A$，即 $A \in \alpha^+$。

2. **完备性（若 $A \in \alpha^+$，则 $A$ 最终必被加入 $\text{result}$）**：
   - 首先观察：只要以参数 $\beta$ 调用 `addin(β)`，$\beta$ 中所有属性都会被加入 `result`；只要第 $i$ 条依赖 $\beta \to \gamma$ 的 `fdcount[i]` 降为 $0$，就会调用 `addin(γ)`，从而 $\gamma$ 中所有属性都会被加入 `result`。
   - 对利用 Armstrong 公理证明 $\alpha \to A$ 的步数 $n$ 施数学归纳法：
     - **基础情况**：若 $A \in \alpha$，因主程序首次调用 `addin(α)`，故 $A$ 必然进入 `result`。
     - **归纳假设**：假设所有可在 $n$ 步或更少步内证得的依赖 $\alpha \to B$ 都满足 $B \in \text{result}$。
     - **归纳步骤**：若 $\alpha \to A$ 在 $n+1$ 步证得，考虑第 $n+1$ 步所用公理（基于前 $n$ 步已证得的事实 $\alpha \to \beta$）：
       - 若最后一步是自反律或增广律，则 $A$ 在第 $n$ 步结束时已可推出，由归纳假设已在 `result` 中。
       - 若最后一步是传递律，即利用了某条给定的函数依赖 $\beta \to \gamma$（其中 $A \in \gamma$），由归纳假设知 $\beta \subseteq \text{result}$。当 $\beta$ 中最后一个属性加入 `result` 时，该依赖对应的 `fdcount` 必然降为 $0$，从而调用 `addin(γ)` 将 $A$ 加入 `result`。

综上，$\text{result} = \alpha^+$，算法正确。

### 二、效率分析

- **图 7.18 算法**：设 $S$ 为函数依赖集 $F$ 的总规模（即所有函数依赖左、右部属性个数之和）。主程序初始化 `fdcount` 与 `appears` 只需扫描所有函数依赖（若改为遍历每条依赖的左部属性并将 $i$ 加入 `appears[A]`，初始化时间为 $O(S)$）；数组 `appears` 的总表项数等于所有依赖左部属性总数，规模为 $O(S)$。在 `addin` 的执行过程中，每个属性 $A$ 至多进入 `if A ∉ result` 分支一次，因此 `appears[A]` 中的每个表项至多被访问一次，每条依赖的右部也至多触发一次 `addin(γ)`。因此，整个算法的时间复杂度与输入函数依赖集 $F$ 的规模呈**线性关系**，即 $O(S)$。
- **图 7.8 算法**：外层 `repeat ... until` 循环最多可能执行 $|F|$ 次，而每次循环都要重新扫描全部函数依赖，因此最坏时间复杂度是**二次的**（$O(|F| \cdot S)$ 或 $O(|F|^2)$）。

因此，图 7.18 中的算法显著更高效。

:::{note} 答案复核与订正
`7.pdf` 题干文字中将图号误印刷为“Figure 7.19”（实际图题为 Figure 7.18），且图 7.18 伪代码中 `if fdcount[i] := 0 then` 存在将比较符 `=` 误写为赋值符 `:=` 的印刷笔误。此外，图 7.18 伪代码初始化 `appears` 时外层按属性循环、内层按依赖循环，实际实现只需遍历每条依赖及其左部属性即可严格保证 $O(S)$ 线性初始化时间。
:::

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
