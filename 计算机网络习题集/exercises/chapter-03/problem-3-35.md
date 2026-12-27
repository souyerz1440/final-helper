---
title: 习题 P35　TCP 变量 LastByteRcvd 与确认号 y 的不等式关系
short_title: P35 TCP 变量 LastByteRcvd 与确认号 y 的不等式关系
---

[返回第 3 章习题目录](problems.md)

## 题目

3.5.5 节中的变量 `LastByteRcvd` 和 3.5.4 节中的变量 $y$（收到的 ACK 确认号）之间有什么关系？

::::{dropdown} 查看参考答案与解析

关系为：

$$\mathbf{y - 1 \le \text{LastByteRcvd}}$$

### 解析

- 当发送方在时刻 $t$ 收到一个确认号为 $y$ 的 TCP 报文段时，由 TCP 的累积确认语义可知，接收方在发出该 ACK 时已经正确且按序接收了序号直至 $y - 1$ 的全部字节。
- 在该 ACK 经网络传回发送方的这段时间内，接收方可能又接收了更多新字节（或者该 ACK 本身是较早发出的迟到 ACK，满足 $y \le \text{SendBase}$），且 `LastByteRcvd` 只增不减。
- 因此在时刻 $t$ 必有：
  $$y - 1 \le \text{LastByteRcvd}$$

::::

**来源**　中文翻译第 8 版第 193 页 · 英文第 9 版第 255 页 · 官方 8e 解答第 56 页
