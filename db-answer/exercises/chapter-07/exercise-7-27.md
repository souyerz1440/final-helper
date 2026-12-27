---
title: 习题 7.27　用 Armstrong 公理证明分解律的正确性
short_title: 7.27 用 Armstrong 公理证明分解律的正确性
---

[第 7 章题目目录](../chapter-07.md)

## 题目

使用 Armstrong 公理证明**分解律（decomposition rule）** 的正确性。

::::{dropdown} 查看参考答案与解析

分解律表述为：若 $\alpha \to \beta\gamma$ 成立，则 $\alpha \to \beta$ 成立且 $\alpha \to \gamma$ 成立。

**证明**：
1. $\alpha \to \beta\gamma$ （已知）
2. 因 $\beta \subseteq \beta\gamma$ 且 $\gamma \subseteq \beta\gamma$，由**自反律**得：
   $$
   \beta\gamma \to \beta \quad \text{且} \quad \beta\gamma \to \gamma
   $$
3. 对第 1 步和第 2 步分别应用**传递律**，即得：
   $$
   \alpha \to \beta \quad \text{且} \quad \alpha \to \gamma
   $$

证毕。

::::

**来源**　社区解答（`dsc-answers`）
