---
title: 习题 P32　TCP RTT 估计的指数加权移动平均（EWMA）递推展开
short_title: P32 TCP RTT 估计的指数加权移动平均（EWMA）递推展开
---

[返回第 3 章习题目录](problems.md)

## 题目

考虑 TCP 估计 RTT 的过程。假设 $\alpha = 0.1$。令 $\text{SampleRTT}_1$ 为最新样本 RTT，令 $\text{SampleRTT}_2$ 为下一个最新样本 RTT，等等。

a. 对于一个给定的 TCP 连接，假定 4 个确认报文相继到达，带有 4 个对应的 RTT 值：$\text{SampleRTT}_4$、$\text{SampleRTT}_3$、$\text{SampleRTT}_2$ 和 $\text{SampleRTT}_1$（按时间从早到晚顺序到达，且初始估计值取首个样本 $\text{SampleRTT}_4$）。根据这 4 个样本 RTT 表示 `EstimatedRTT`。
b. 将你得到的公式一般化到 $n$ 个 RTT 样本的情况。
c. 对于在 (b) 中得到的公式，令 $n$ 趋于无穷。试说明为什么这个平均过程被称为指数移动平均（EWMA）。

::::{dropdown} 查看参考答案与解析

记第 $k$ 次更新后的估计值为 $\text{EstimatedRTT}^{(k)}$，初始条件为收到最早样本后 $\text{EstimatedRTT}^{(1)} = \text{SampleRTT}_n$。

### a. 4 个样本时的表达式（$\alpha = 0.1$，$1 - \alpha = 0.9$）

逐步代入递推式 $\text{EstimatedRTT} \leftarrow (1 - \alpha)\,\text{EstimatedRTT} + \alpha\,\text{SampleRTT}$：
- 收到 $\text{SampleRTT}_4$ 后：$\text{EstimatedRTT}^{(1)} = \text{SampleRTT}_4$
- 收到 $\text{SampleRTT}_3$ 后：$\text{EstimatedRTT}^{(2)} = 0.9\,\text{SampleRTT}_4 + 0.1\,\text{SampleRTT}_3$
- 收到 $\text{SampleRTT}_2$ 后：$\text{EstimatedRTT}^{(3)} = 0.9^2\,\text{SampleRTT}_4 + 0.1 \times 0.9\,\text{SampleRTT}_3 + 0.1\,\text{SampleRTT}_2$
- 收到 $\text{SampleRTT}_1$ 后：

$$\text{EstimatedRTT} = 0.1\,\text{SampleRTT}_1 + 0.1(0.9)\,\text{SampleRTT}_2 + 0.1(0.9)^2\,\text{SampleRTT}_3 + (0.9)^3\,\text{SampleRTT}_4$$

### b. 一般化到 $n$ 个样本

对于 $n$ 个样本（$\text{SampleRTT}_1$ 最新，$\text{SampleRTT}_n$ 最早）：

$$\text{EstimatedRTT} = \alpha \sum_{j=1}^{n-1} (1 - \alpha)^{j-1}\,\text{SampleRTT}_j + (1 - \alpha)^{n-1}\,\text{SampleRTT}_n$$

代入 $\alpha = 0.1$ 即：

$$\text{EstimatedRTT} = 0.1 \sum_{j=1}^{n-1} 0.9^{j-1}\,\text{SampleRTT}_j + 0.9^{n-1}\,\text{SampleRTT}_n$$

### c. 当 $n \to \infty$ 时的极限与“指数移动平均”的含义

由于 $0 < 1 - \alpha < 1$，当 $n \to \infty$ 时边界项 $(1 - \alpha)^{n-1}\,\text{SampleRTT}_n \to 0$，公式化为无穷级数：

$$\text{EstimatedRTT} = \alpha \sum_{j=1}^{\infty} (1 - \alpha)^{j-1}\,\text{SampleRTT}_j = 0.1 \sum_{j=1}^{\infty} 0.9^{j-1}\,\text{SampleRTT}_j$$

其中所有权重之和为 $\alpha \sum_{j=1}^{\infty}(1-\alpha)^{j-1} = \dfrac{\alpha}{1-(1-\alpha)} = 1$（构成加权平均），且每个历史样本 $\text{SampleRTT}_j$ 所占的权重 $\alpha(1-\alpha)^{j-1}$ 随时间推移（$j$ 增大）呈**指数级衰减**（最新的样本权重最大，越早的样本权重越小）。因此该平滑算法被称为**指数加权移动平均（EWMA）**。

::::

**来源**　中文翻译第 8 版第 193 页 · 英文第 9 版第 254–255 页 · 官方 8e 解答第 55 页
