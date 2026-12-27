---
title: 习题 P38　丢包时刻发送速率是否等于 cwnd/RTT 与 ssthresh 设定
short_title: P38 丢包时刻发送速率是否等于 cwnd/RTT 与 ssthresh 设定
---

[返回第 3 章习题目录](problems.md)

## 题目

在图 3-52 的 TCP 描述中，阈值 `ssthresh` 的值在几个地方被设置为 `ssthresh = cwnd/2`，并且当出现一个丢包事件时，`ssthresh` 的值被设置为窗口长度的一半。当出现丢包事件时，发送方发送的速率必须大约等于 `cwnd` 个报文段每 RTT 吗？解释你的答案。如果你的回答是没有，你能提出一种不同的方式来进行 `ssthresh` 设置吗？

::::{dropdown} 查看参考答案与解析

本题存在两种不同层面的经典分析口径：

### 1. 标准简化模型视角（官方 8e 解答口径）

在教材 3.7 节的理想假设下（发送方总有足够数据可发送、且不受接收窗口 `rwnd` 限制），TCP 发送方每个 RTT 近似发送 `cwnd` 字节的数据，因此发送速率**总是大约等于 $\dfrac{\text{cwnd}}{\text{RTT}}$**（即 `cwnd` 个报文段每 RTT）。

### 2. 实际网络场景下的深入辨析（为何未必等于 $\text{cwnd}/\text{RTT}$）

在实际应用中，丢包发生时发送方的真实发送速率**未必**等于 $\text{cwnd}/\text{RTT}$，原因包括：
1. **受接收方流量控制限制**：若 `rwnd < cwnd`，实际在途数据量上限为 `min(cwnd, rwnd) = rwnd`，此时真实发送速率由 `rwnd / RTT` 决定，远小于 `cwnd / RTT`；
2. **应用层数据受限（application-limited）**：若应用进程产生数据的速率很慢，发送方实际发出的在途报文段数 `FlightSize` 远小于 `cwnd`。

**改进的 `ssthresh` 设置方式**（这正是现代 TCP 标准 **RFC 5681** 所采用的规范）：
在丢包发生时，不再简单取 `cwnd / 2`，而是依据当前真正在途的未确认数据量 **`FlightSize`**（实际发送速率对应的窗口）来设置：

$$\text{ssthresh} = \max\!\left(\frac{\text{FlightSize}}{2},\ 2\,\text{MSS}\right)$$

这样可以防止在 `cwnd` 虚高（但实际在途数据量很少）时，把 `ssthresh` 设置得过大而引发二次拥塞。

::::

**来源**　中文翻译第 8 版第 193 页 · 英文第 9 版第 255 页 · 官方 8e 解答第 57 页
