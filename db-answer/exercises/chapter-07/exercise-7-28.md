---
title: 习题 7.28　计算属性集闭包 $B^+$
short_title: 7.28 计算属性集闭包 B+
---

[第 7 章题目目录](../chapter-07.md)

## 题目

利用习题 7.6 中的函数依赖集 $F = \{A \to BC,\; CD \to E,\; B \to D,\; E \to A\}$，计算属性集闭包 $B^+$。

::::{dropdown} 查看参考答案与解析

使用教材图 7.8 的属性集闭包算法：

1. 初始化 $\text{result} = \{B\}$。
2. 扫描 $F$ 中的函数依赖：
   - $A \to BC$：$A \not\subseteq \{B\}$，跳过；
   - $CD \to E$：$CD \not\subseteq \{B\}$，跳过；
   - $B \to D$：$B \subseteq \{B\}$，将 $D$ 加入 $\text{result}$，得 $\text{result} = \{B, D\}$；
   - $E \to A$：$E \not\subseteq \{B, D\}$，跳过。
3. 再次扫描 $F$，没有任何左部包含于 $\{B, D\}$ 且能新增右部属性的依赖，算法终止。

因此：

$$
B^+ = \{B, D\}
$$

::::

**来源**　社区解答（`dsc-answers`）
