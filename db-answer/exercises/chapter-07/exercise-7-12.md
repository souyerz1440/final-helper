---
title: 习题 7.12　证明原关系是各投影自然连接的子集
short_title: 7.12 证明原关系是各投影自然连接的子集
---

[第 7 章题目目录](../chapter-07.md)

## 题目

设 $R_1, R_2, \dots, R_n$ 是关系模式 $U$ 的一个分解。设 $u(U)$ 是模式 $U$ 上的一个关系，且令 $r_i = \Pi_{R_i}(u)$（$1 \le i \le n$）。证明：

$$
u \subseteq r_1 \bowtie r_2 \bowtie \dots \bowtie r_n
$$

::::{dropdown} 查看参考答案与解析

任取 $u$ 中的一个元组 $t$。

由 $r_i = \Pi_{R_i}(u)$ 可知，对任意 $1 \le i \le n$，均有 $t[R_i] \in r_i$。因此，这些单元组集合的自然连接结果必然属于 $r_1 \bowtie r_2 \bowtie \dots \bowtie r_n$，即：

$$
\{t[R_1]\} \bowtie \{t[R_2]\} \bowtie \dots \bowtie \{t[R_n]\} \subseteq r_1 \bowtie r_2 \bowtie \dots \bowtie r_n
$$

根据自然连接的定义：

$$
\{t[R_1]\} \bowtie \{t[R_2]\} \bowtie \dots \bowtie \{t[R_n]\} = \Pi_U\bigl(\sigma_\theta(\{t[R_1]\} \times \{t[R_2]\} \times \dots \times \{t[R_n]\})\bigr)
$$

其中选择条件 $\theta$ 要求所有同名属性的取值相等：
1. 单个元组的笛卡尔积恰好产生一个元组；
2. 由于各个 $t[R_i]$ 都投影自同一个元组 $t$，它们在所有同名属性上的取值必然完全相等，因此该元组满足选择条件 $\theta$；
3. 由分解的定义知 $U = R_1 \cup R_2 \cup \dots \cup R_n$，投影运算 $\Pi_U$ 去除重复属性名后保留 $U$ 的全部属性，且各属性取值与 $t$ 完全一致。

因此，$\{t[R_1]\} \bowtie \{t[R_2]\} \bowtie \dots \bowtie \{t[R_n]\} = \{t\}$，从而 $t \in r_1 \bowtie r_2 \bowtie \dots \bowtie r_n$。

因为 $t$ 是 $u$ 中的任意元组，故：

$$
u \subseteq r_1 \bowtie r_2 \bowtie \dots \bowtie r_n
$$

证毕。

::::

**来源**　第 7 版官方练习题解答（`7.pdf`）与社区解答（`dsc-answers`）
