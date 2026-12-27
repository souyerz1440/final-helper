---
title: 习题 7.24　为何称某些函数依赖为平凡函数依赖
short_title: 7.24 为何称某些函数依赖为平凡函数依赖
---

[第 7 章题目目录](../chapter-07.md)

## 题目

为什么某些函数依赖被称为**平凡函数依赖（trivial functional dependencies）**？

::::{dropdown} 查看参考答案与解析

设 $r(R)$ 为模式 $R$ 上的任意关系实例，$\alpha \subseteq R$ 且 $\beta \subseteq \alpha$。

无论关系 $r(R)$ 中的具体数据是什么，只要两个元组在属性集 $\alpha$ 上的取值相等（$t_1[\alpha] = t_2[\alpha]$），它们在 $\alpha$ 的任意子集 $\beta$ 上的取值必然相等（$t_1[\beta] = t_2[\beta]$）。也就是说，形如 $\alpha \to \beta$（其中 $\beta \subseteq \alpha$）的函数依赖在**所有**关系实例上都无条件自动成立。

这类函数依赖不包含关于具体应用领域或数据约束的任何实质性信息，因此被称为**平凡的（trivial）**。

::::

**来源**　社区解答（`dsc-answers`）
