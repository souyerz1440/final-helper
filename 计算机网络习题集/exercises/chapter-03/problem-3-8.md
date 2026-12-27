---
title: 习题 P8　绘制协议 rdt3.0 接收方的有限状态机（FSM）
short_title: P8 绘制协议 rdt3.0 接收方的有限状态机（FSM）
---

[返回第 3 章习题目录](problems.md)

## 题目

画出协议 `rdt3.0` 中接收方的 FSM。

::::{dropdown} 查看参考答案与解析

`rdt3.0` 发送方相比 `rdt2.2` 发送方仅增加了**超时重传定时器**以应对分组丢失。超时重传会在发送方到接收方的信道中引入**重复数据分组**，但 `rdt2.2` 的接收方本来就已经具备处理重复数据分组与损坏分组的能力（在 `rdt2.2` 中，若 ACK 损坏也会导致发送方重传旧数据分组）。

因此，**`rdt3.0` 的接收方 FSM 与 `rdt2.2` 的接收方 FSM 完全相同**：

```mermaid
stateDiagram-v2
    [*] --> Wait0: 初始状态
    Wait0: 等待来自下层的 0
    Wait1: 等待来自下层的 1

    Wait0 --> Wait1: "rdt_rcv(rcvpkt) && notcorrupt(rcvpkt) && has_seq0(rcvpkt) / extract & deliver; send ACK 0"
    Wait0 --> Wait0: "rdt_rcv(rcvpkt) && (corrupt(rcvpkt) || has_seq1(rcvpkt)) / send ACK 1"
    Wait1 --> Wait0: "rdt_rcv(rcvpkt) && notcorrupt(rcvpkt) && has_seq1(rcvpkt) / extract & deliver; send ACK 1"
    Wait1 --> Wait1: "rdt_rcv(rcvpkt) && (corrupt(rcvpkt) || has_seq0(rcvpkt)) / send ACK 0"
```

**核心动作说明**：
- 处于 `等待来自下层的 0` 时：
  - 若收到完好且序号为 `0` 的分组：提取并交付数据，构造并发送 `ACK 0`，转移到 `等待来自下层的 1`；
  - 若收到受损分组或序号为 `1` 的重复分组：重新发送 `ACK 1`，保持在 `等待来自下层的 0`。
- 处于 `等待来自下层的 1` 时逻辑对称（收完好 `1` 则交付并发 `ACK 1` 转回 `0`；收受损或重复 `0` 则重发 `ACK 0` 保持在 `1`）。

::::

**来源**　中文翻译第 8 版第 190 页 · 英文第 9 版第 249 页 · 官方 8e 解答第 42 页
