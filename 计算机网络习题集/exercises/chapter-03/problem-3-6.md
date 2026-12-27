---
title: 习题 P6　错误 rdt2.1 接收方导致收发双方死锁分析
short_title: P6 错误 rdt2.1 接收方导致收发双方死锁分析
---

[返回第 3 章习题目录](problems.md)

## 题目

考虑我们改正协议 `rdt2.1` 的动机。试说明如图 3-60 所示的接收方（该接收方在等待某序号时，若收到受损分组**或收到非期望序号的重复分组**，均回复 `NAK`）与如图 3-11 所示的 `rdt2.1` 发送方运行时，接收方可能会引起发送方和接收方进入死锁状态，即双方都在等待不可能发生的事件。

:::{note} 图号对应说明
中文翻译第 8 版中该错误接收方为**图 3-60**，英文第 9 版中对应 **Figure 3.58**；`rdt2.1` 发送方均为**图 3-11**。
:::

::::{dropdown} 查看参考答案与解析

下面构造一个会导致双方永久死锁（或活锁无法前进）的典型场景：

1. **初始状态**：发送方处于 `Wait for call 1 from above`，接收方处于 `Wait for 1 from below`。
2. **发送 pkt1**：发送方收到上层数据，发送序号为 `1` 的分组 `pkt1`，并转入 `Wait for ACK or NAK 1` 状态。
3. **接收方正确收到 pkt1，但 ACK 损坏**：接收方完好收到 `pkt1`，提取并交付数据，回送 `ACK`，并**转入 `Wait for 0 from below` 状态**。然而，该 `ACK` 在返回信道中发生比特损坏。
4. **发送方重传 pkt1**：`rdt2.1` 发送方收到受损的 `ACK`，按照图 3-11 规则，它重传 `pkt1` 并继续停留在 `Wait for ACK or NAK 1`。
5. **陷入死循环/死锁**：此时接收方已处于 `Wait for 0 from below`。它收到重传的 `pkt1`（满足 `has_seq1(rcvpkt)`），按照图 3-60 的错误逻辑，它**回复 `NAK`** 并继续停留在 `Wait for 0 from below`。
6. 发送方收到 `NAK` 后只能继续重传 `pkt1`，接收方收到 `pkt1` 后又继续回复 `NAK`……如此往复：发送方永远在等针对 `pkt1` 的 `ACK`，而接收方永远在等 `pkt0`，双方永远无法向前推进。

```mermaid
sequenceDiagram
    participant S as rdt2.1 发送方
    participant R as 错误接收方（图 3-60）
    Note over S: Wait for call 1
    Note over R: Wait for 1 from below
    S->>R: pkt1（正常到达）
    Note over R: 交付数据，转入 Wait for 0
    R--xS: ACK（信道损坏）
    Note over S: 收到受损响应，重传 pkt1
    S->>R: pkt1（重复到达）
    Note over R: 正在等 0，见 seq=1 回 NAK
    R->>S: NAK
    Note over S,R: 之后永久循环：发 pkt1 -> 回 NAK，无法推进
```

因此，正确的 `rdt2.1` 接收方在收到**失序/重复的完好分组**时必须回复 **`ACK`**（告知发送方该分组此前已收到），而不是 `NAK`。

::::

**来源**　中文翻译第 8 版第 190 页 · 英文第 9 版第 249 页 · 官方 8e 解答第 41 页
