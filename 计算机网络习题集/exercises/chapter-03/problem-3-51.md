---
title: 习题 P51　证明窗口从 W/2 恢复至 W 的时间 T 是平均吞吐量的函数
short_title: P51 证明窗口从 W/2 恢复至 W 的时间 T 是平均吞吐量的函数
---

[返回第 3 章习题目录](problems.md)

## 题目

令 $T$（用 RTT 度量）表示一条 TCP 连接将拥塞窗口从 $W/2$ 增加到 $W$ 所需的时间间隔，其中 $W$ 是最大的拥塞窗口长度。论证 $T$ 是 TCP 平均吞吐量的函数。

::::{dropdown} 查看参考答案与解析

### 方法一：直接由宏观吞吐量关系推导（简洁版）

在 TCP 拥塞避免阶段，每经过 1 个 RTT 窗口增加 1 个报文段（1 MSS），因此窗口从 $\dfrac{W}{2}$ 增至 $W$ 所需的 RTT 轮数为：

$$T = \frac{W}{2}\quad (\text{单位：RTT})$$

另一方面，TCP 的平均吞吐量 $B$ 满足：

$$B = \frac{3}{4} \cdot \frac{W \cdot \mathrm{MSS}}{\mathrm{RTT}} \implies W = \frac{4}{3} \cdot \frac{B \cdot \mathrm{RTT}}{\mathrm{MSS}}$$

将其代入 $T = \dfrac{W}{2}$ 得：

$$T = \mathbf{\frac{2}{3} \cdot \frac{B \cdot \mathrm{RTT}}{\mathrm{MSS}}} \quad (\text{单位：RTT})$$

（若以秒为单位，则 $T_{\text{sec}} = T \cdot \mathrm{RTT} = \dfrac{2\,B \cdot \mathrm{RTT}^2}{3\,\mathrm{MSS}}$。）

### 方法二：由丢包率公式推导（官方解答手册口径）

由 TCP 吞吐量公式 $B = \dfrac{1.22\,\mathrm{MSS}}{\mathrm{RTT}\sqrt{L}}$ 解出丢包率 $L = \left(\dfrac{1.22\,\mathrm{MSS}}{B \cdot \mathrm{RTT}}\right)^2$。由于两次丢包之间平均发送 $\dfrac{1}{L}$ 个报文段，周期时长（秒）为：

$$T_{\text{sec}} = \frac{(1/L)\,\mathrm{MSS}}{B} = \frac{B \cdot \mathrm{RTT}^2}{1.22^2\,\mathrm{MSS}} \approx \frac{2}{3} \cdot \frac{B \cdot \mathrm{RTT}^2}{\mathrm{MSS}}$$

（因 $1.22^2 \approx 3/2$，两种推导完全一致！）

**结论**：在给定 MSS 和 RTT 的情况下，恢复时间 $T$ 与 TCP 平均吞吐量 $B$ 成**正比**（即 $T$ 是平均吞吐量 $B$ 的线性递增函数）——链路吞吐量越高，经典 TCP 丢包后的恢复时间就越漫长。

::::

**来源**　中文翻译第 8 版第 195 页 · 英文第 9 版第 258 页 · 官方 8e 解答第 61 页
