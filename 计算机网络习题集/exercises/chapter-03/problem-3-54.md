---
title: 习题 P54　乘性增（MIMD）TCP 的丢包率公式与恢复时间不变性
short_title: P54 乘性增（MIMD）TCP 的丢包率公式与恢复时间不变性
---

[返回第 3 章习题目录](problems.md)

## 题目

考虑修改 TCP 的拥塞控制算法：不使用加性增，而使用乘性增。无论何时某 TCP 收到一个合法的 ACK，就将其窗口长度增加一个小正数 $a$（$0 < a < 1$）。求出丢包率 $L$ 和最大拥塞窗口 $W$ 之间的函数关系。论证：对于这种修正的 TCP，无论 TCP 的平均吞吐量如何，一条 TCP 连接将其拥塞窗口长度从 $W/2$ 增加到 $W$，总是需要相同的时间。

::::{dropdown} 查看参考答案与解析

### 1. 乘性增的窗口增长规律

每收到 1 个有效 ACK，窗口增加 $a$；在一个 RTT 内发送并确认约 `cwnd` 个报文段，因此每经过 1 个 RTT，窗口从 `cwnd` 增长为：

$$\text{cwnd}_{\text{next}} = \text{cwnd} + a \cdot \text{cwnd} = (1 + a)\,\text{cwnd}$$

即每个 RTT 窗口按固定因子 $(1 + a)$ 呈**指数（乘性）增长**。

### 2. 窗口从 $W/2$ 增至 $W$ 所需时间（与吞吐量无关）

设窗口从 $\dfrac{W}{2}$ 增长到 $W$ 需要 $k$ 个 RTT，则有：

$$\frac{W}{2}(1 + a)^k = W \implies (1 + a)^k = 2 \implies k = \log_{1+a} 2 = \frac{\ln 2}{\ln(1 + a)}$$

因此，窗口从 $\dfrac{W}{2}$ 恢复到 $W$ 所需的时间为：

$$T = k \cdot \mathrm{RTT} = \mathbf{\left(\log_{1+a} 2\right) \cdot \mathrm{RTT}}$$

可见，$T$ 仅取决于常数 $a$ 和 $\mathrm{RTT}$，**完全不依赖于最大窗口 $W$ 或 TCP 的平均吞吐量**！无论链路是 10 Mbps 还是 10 Gbps，恢复耗时恒定不变（这正是 Scalable TCP 的核心思想）。

### 3. 丢包率 $L$ 与最大窗口 $W$ 之间的函数关系

在一个周期（从 $W/2$ 到 $W$，共 $k+1$ 轮）内总共发送的报文段数 $S$ 为等比数列之和：

$$S = \frac{W}{2} + \frac{W}{2}(1+a) + \frac{W}{2}(1+a)^2 + \dots + \frac{W}{2}(1+a)^k = \frac{W}{2} \cdot \frac{(1+a)^{k+1} - 1}{(1+a) - 1}$$

将 $(1 + a)^k = 2$ 代入上式：

$$S = \frac{W}{2} \cdot \frac{2(1+a) - 1}{a} = \frac{W(2a + 1)}{2a}$$

由于每个周期末尾仅丢失 1 个报文段，故丢包率 $L$ 与最大窗口 $W$ 的函数关系为：

$$L = \frac{1}{S} = \mathbf{\frac{2a}{W(2a + 1)}}$$

（注：由此可见 $W \propto 1/L$，因而该修正 TCP 的平均吞吐量 $B \propto \dfrac{\mathrm{MSS}}{\mathrm{RTT} \cdot L}$，而非经典 AIMD 的 $\propto \dfrac{1}{\sqrt{L}}$。）

::::

**来源**　中文翻译第 8 版第 195 页 · 英文第 9 版第 259 页 · 官方 8e 解答第 66 页
