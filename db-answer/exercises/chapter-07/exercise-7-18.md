---
title: 习题 7.18　基于传递依赖的 3NF 定义与原定义的等价性
short_title: 7.18 基于传递依赖的 3NF 定义与原定义的等价性
---

[第 7 章题目目录](../chapter-07.md)

## 题目

称出现在至少一个候选码中的属性为**主属性（prime attribute）**。设 $\alpha$ 和 $\beta$ 为属性集，满足 $\alpha \to \beta$ 成立但 $\beta \to \alpha$ 不成立；设 $A$ 是一个既不在 $\alpha$ 中也不在 $\beta$ 中的属性，且 $\beta \to A$ 成立。我们称 $A$ **传递依赖于（transitively dependent on）** $\alpha$。

可以将 3NF 的定义重新表述如下：关系模式 $R$ 关于函数依赖集 $F$ 属于 3NF，当且仅当 $R$ 中不存在对 $R$ 的某个候选码传递依赖的非主属性 $A$。证明该新定义与教材中 3NF 的原始定义等价。

::::{dropdown} 查看参考答案与解析

回顾教材中 3NF 的原始定义：对 $F^+$ 中所有形如 $\alpha \to \beta$ 的函数依赖，至少满足以下条件之一：
1. $\alpha \to \beta$ 是平凡的（即 $\beta \subseteq \alpha$）；
2. $\alpha$ 是 $R$ 的超码；
3. $\beta - \alpha$ 中的每个属性 $A$ 都包含在 $R$ 的某个候选码中（即都是主属性）。

下面双向证明两个定义的等价性：

**1. 原始定义 $\implies$ 新定义（反证法）**

假设 $R$ 满足教材的原始 3NF 定义，但违反新定义：即存在非主属性 $A \in R$ 传递依赖于 $R$ 的某个候选码 $\alpha$。根据传递依赖的定义，存在 $\beta \subseteq R$ 使得：
- $\alpha \to \beta$ 成立，但 $\beta \to \alpha$ 不成立；
- $\beta \to A$ 成立，且 $A \notin \alpha$，$A \notin \beta$。

考察函数依赖 $\beta \to A \in F^+$：
- 因 $A \notin \beta$，故 $\beta \to A$ 是非平凡的（不满足条件 1）；
- 因 $\beta \to \alpha$ 不成立且 $\alpha$ 是候选码，故 $\beta$ 不是 $R$ 的超码（不满足条件 2）；
- 因 $A$ 是非主属性，故 $A$ 不属于任何候选码（不满足条件 3）。

这说明 $\beta \to A$ 违反了原始 3NF 定义，矛盾。因此 $R$ 满足新定义。

**2. 新定义 $\implies$ 原始定义（逆否命题）**

假设 $R$ 不满足原始 3NF 定义，则存在 $\alpha \to \beta \in F^+$ 同时违反三个条件：
- $\alpha \to \beta$ 是非平凡的；
- $\alpha$ 不是 $R$ 的超码；
- 存在某个属性 $A \in \beta - \alpha$ 是非主属性。

由此可知 $A$ 是非主属性，且由分解律有 $\alpha \to A$，且 $A \notin \alpha$。任取 $R$ 的一个候选码 $\gamma$：
- 因 $\gamma$ 是候选码，故 $\gamma \to \alpha$ 成立；
- 因 $\alpha$ 不是超码，故 $\alpha \to \gamma$ 不成立；
- 因 $A$ 是非主属性，故 $A \notin \gamma$；且已知 $A \notin \alpha$；
- 又 $\alpha \to A$ 成立。

根据传递依赖的定义，非主属性 $A$ 传递依赖于候选码 $\gamma$，从而 $R$ 不满足新定义。

综合两方面，两个 3NF 定义完全等价。证毕。

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
