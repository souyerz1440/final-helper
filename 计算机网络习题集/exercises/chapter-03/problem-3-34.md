---
title: 习题 P34　TCP 变量 SendBase 与 LastByteRcvd 的不等式关系
short_title: P34 TCP 变量 SendBase 与 LastByteRcvd 的不等式关系
---

[返回第 3 章习题目录](problems.md)

## 题目

3.5.4 节中的变量 `SendBase` 和 3.5.5 节中的变量 `LastByteRcvd` 之间有什么关系？

::::{dropdown} 查看参考答案与解析

关系为：

$$\mathbf{\text{SendBase} - 1 \le \text{LastByteRcvd}}$$

### 解析

- 在任意时刻 $t$，发送方的 `SendBase` 是最早未被确认的字节序号，因此 `SendBase - 1` 是**发送方已经确知**被接收方正确且按序接收的最后一个字节的序号。
- 而接收方的 `LastByteRcvd` 是**接收方实际上已经收到**（并存入接收缓存）的最后一个字节的序号。
- 由于接收方发出的确认报文段（ACK）在网络中传输需要时间（可能仍有 ACK 在途），或者接收方已经收到了失序的高序号字节，接收方实际收到的最大字节号一定不会小于发送方已确知被收到的字节号。因此恒有：
  $$\text{SendBase} - 1 \le \text{LastByteRcvd}$$

::::

**来源**　中文翻译第 8 版第 193 页 · 英文第 9 版第 255 页 · 官方 8e 解答第 56 页
