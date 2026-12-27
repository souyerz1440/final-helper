---
title: 习题 P33　带首部开销的三跳文件传输最优分段长度 S
short_title: P33 带首部开销的三跳文件传输最优分段长度 S
---

[返回第 1 章习题目录](problems.md)

## 题目

考虑从主机 A 到主机 B 发送一个 $F\text{ bit}$ 的大文件，A 和 B 之间有三段链路（和两台交换机），并且该链路不拥塞（即没有排队时延）。主机 A 将该文件分为每个长 $S\text{ bit}$ 的报文段，并为每个报文段增加一个 $80\text{ bit}$ 的首部，形成 $L = S + 80\text{ bit}$ 的分组。每条链路的传输速率为 $R\text{ bps}$。求出从 A 到 B 移动该文件时延最小的值 $S$。忽略传播时延。

::::{dropdown} 查看参考答案与解析

文件共被划分为 $P = \dfrac{F}{S}$ 个分组（假设 $F$ 可被 $S$ 整除），每个分组长度为 $L = S + 80$。

由 P2 的流水线公式（$N = 3$ 段链路，发送 $P = F/S$ 个长度为 $L = S + 80$ 的分组），总端到端时延为：

$$
d(S) = (N + P - 1)\frac{L}{R} = \left(\frac{F}{S} + 2\right)\frac{S + 80}{R} = \frac{1}{R}\left( F + \frac{80F}{S} + 2S + 160 \right)
$$

对 $S > 0$ 求导并令导数为 $0$（或直接应用均值不等式 $\dfrac{80F}{S} + 2S \ge 2\sqrt{160F}$）：

$$
\frac{\mathrm{d}d}{\mathrm{d}S} = \frac{1}{R}\left( -\frac{80F}{S^2} + 2 \right) = 0 \implies S^2 = 40F \implies S^* = \sqrt{40F}
$$

由于二阶导数 $\dfrac{\mathrm{d}^2 d}{\mathrm{d}S^2} = \dfrac{160F}{R S^3} > 0$，故当 **$S = \sqrt{40F}$ 比特**时，端到端传输总时延取得最小值。

::::

**来源**　中文翻译第 8 版第 50 页 · 英文第 9 版第 68 页 · 官方 8e 解答第 17–18 页
