---
title: 习题 P9　数据与 ACK 受损时 rdt3.0 的运行轨迹图
short_title: P9 数据与 ACK 受损时 rdt3.0 的运行轨迹图
---

[返回第 3 章习题目录](problems.md)

## 题目

当数据分组和确认分组发生篡改（损坏）时，给出 `rdt3.0` 协议运行的轨迹。你画的轨迹应当类似于图 3-16 中所用的图。

::::{dropdown} 查看参考答案与解析

假定发送方初始处于 `Wait for call 0 from above`，接收方处于 `Wait for 0 from below`。下面分别给出**数据分组受损**与**确认分组（ACK）受损**时 `rdt3.0` 的运行轨迹：

### 情况 1：数据分组受损

```mermaid
sequenceDiagram
    participant S as 发送方
    participant R as 接收方
    S->>R: send pkt0（启动定时器）
    Note over R: 收到完好 pkt0，交付，发 ACK 0
    R->>S: ACK 0
    Note over S: 停止定时器，发送 pkt1（启动定时器）
    S--xR: send pkt1（信道中发生比特损坏）
    Note over R: 在 Wait for 1 收到受损包，回复 ACK 0
    R->>S: ACK 0
    Note over S: 在 Wait for ACK1 收到 ACK 0，忽略并继续等待超时
    Note over S: 超时！重传 pkt1（重启定时器）
    S->>R: resend pkt1（正常到达）
    Note over R: 收到完好 pkt1，交付，发 ACK 1
    R->>S: ACK 1
    Note over S: 停止定时器，发送 pkt0
```

### 情况 2：确认分组（ACK）受损

```mermaid
sequenceDiagram
    participant S as 发送方
    participant R as 接收方
    S->>R: send pkt0（启动定时器）
    Note over R: 收到完好 pkt0，交付，发 ACK 0
    R->>S: ACK 0
    Note over S: 停止定时器，发送 pkt1（启动定时器）
    S->>R: send pkt1（正常到达）
    Note over R: 收到完好 pkt1，交付，转入 Wait for 0，发 ACK 1
    R--xS: ACK 1（信道中发生比特损坏）
    Note over S: 收到受损 ACK，忽略并等待超时
    Note over S: 超时！重传 pkt1（重启定时器）
    S->>R: resend pkt1（重复到达）
    Note over R: 在 Wait for 0 收到重复 pkt1，丢弃不交付，重发 ACK 1
    R->>S: ACK 1
    Note over S: 停止定时器，转入 Wait for call 0，发送 pkt0
```

可见，在 `rdt3.0` 中，发送方对任何受损分组或错误编号的 ACK 均采取**忽略**策略，完全依靠**定时器超时**触发重传完成差错恢复。

::::

**来源**　中文翻译第 8 版第 190 页 · 英文第 9 版第 249 页 · 官方 8e 解答第 42–43 页
