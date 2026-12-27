---
title: 习题 7.25　由函数依赖定义证明 Armstrong 公理的正确性
short_title: 7.25 由函数依赖定义证明 Armstrong 公理的正确性
---

[第 7 章题目目录](../chapter-07.md)

## 题目

利用函数依赖的定义，证明 Armstrong 三条公理（自反律、增广律、传递律）的正确性（soundness）。

::::{dropdown} 查看参考答案与解析

设 $r(R)$ 是模式 $R$ 上的任意合法关系实例。

### 1. 自反律（Reflexivity rule）

> 若 $\beta \subseteq \alpha \subseteq R$，则 $\alpha \to \beta$ 成立。

**证明**：任取 $t_1, t_2 \in r$，假设 $t_1[\alpha] = t_2[\alpha]$。对任意属性 $A \in \beta$，因 $\beta \subseteq \alpha$，故 $A \in \alpha$，从而 $t_1[A] = t_2[A]$。因此 $t_1[\beta] = t_2[\beta]$。由函数依赖的定义，$\alpha \to \beta$ 在 $r(R)$ 上成立。

### 2. 增广律（Augmentation rule）

> 若 $\alpha \to \beta$ 成立且 $\gamma \subseteq R$，则 $\gamma\alpha \to \gamma\beta$ 成立。

**证明**：设 $\alpha \to \beta$ 在 $r(R)$ 上成立。任取 $t_1, t_2 \in r$，假设 $t_1[\gamma\alpha] = t_2[\gamma\alpha]$。任取属性 $A \in \gamma\beta$：
- 若 $A \in \gamma$，因 $A \in \gamma\alpha$，直接有 $t_1[A] = t_2[A]$；
- 若 $A \in \beta$，由 $t_1[\gamma\alpha] = t_2[\gamma\alpha]$ 知 $t_1[\alpha] = t_2[\alpha]$，再由 $\alpha \to \beta$ 成立可得 $t_1[\beta] = t_2[\beta]$，从而 $t_1[A] = t_2[A]$。

因此对所有 $A \in \gamma\beta$ 均有 $t_1[A] = t_2[A]$，即 $t_1[\gamma\beta] = t_2[\gamma\beta]$。故 $\gamma\alpha \to \gamma\beta$ 成立。

### 3. 传递律（Transitivity rule）

> 若 $\alpha \to \beta$ 成立且 $\beta \to \gamma$ 成立，则 $\alpha \to \gamma$ 成立。

**证明**：设 $\alpha \to \beta$ 与 $\beta \to \gamma$ 在 $r(R)$ 上均成立。任取 $t_1, t_2 \in r$，假设 $t_1[\alpha] = t_2[\alpha]$：
- 由 $\alpha \to \beta$ 成立，得 $t_1[\beta] = t_2[\beta]$；
- 再由 $\beta \to \gamma$ 成立，得 $t_1[\gamma] = t_2[\gamma]$。

由函数依赖的定义，$\alpha \to \gamma$ 在 $r(R)$ 上成立。

综上，Armstrong 三条公理均正确（sound）。证毕。

::::

**来源**　社区解答（`dsc-answers`）
