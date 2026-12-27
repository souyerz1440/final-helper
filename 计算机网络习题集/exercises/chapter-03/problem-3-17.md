---
title: 习题 P17　无差错双向信道上 A 与 B 严格交替发送数据的 FSM 设计
short_title: P17 无差错双向信道上 A 与 B 严格交替发送数据的 FSM 设计
---

[返回第 3 章习题目录](problems.md)

## 题目

考虑两个网络实体 A 和 B，它们由一条完善的双向信道所连接（即任何发送的报文将正确地收到；信道将不会损坏、丢失或重排序分组）。A 和 B 将以交互的方式彼此交付报文：首先 A 必须向 B 交付一个报文，B 然后必须向 A 交付一个报文，接下来 A 必须向 B 交付一个报文，等等。（如果一个实体处于它不试图向另一侧交付报文的状态，将存在一个来自上层的类似于 `rdt_send(data)` 调用的事件，它试图向下传送数据以向另一侧传输，来自上层的该调用能够直接忽略并调用 `rdt_unable_to_send(data)`，这通知较高层当前不能够发送数据。注意：做出这种简化的假设，使你不必担心缓存数据。）

为该协议画出 FSM 说明（一个 FSM 用于 A，一个 FSM 用于 B）。注意，不必担心这里的可靠性机制，该问题的要点在于创建反映这两个实体的同步行为的 FSM 说明。应当使用与图 3-9 中协议 `rdt1.0` 有相同含义的下列事件和操作：`rdt_send(data)`、`packet = make_pkt(data)`、`udt_send(packet)`、`rdt_rcv(packet)`、`extract(packet, data)`、`deliver_data(data)`。保证你的协议反映了 A 和 B 之间发送的严格交替。还要保证在你的 FSM 描述中指出 A 和 B 的初始状态。

::::{dropdown} 查看参考答案与解析

由于信道完全可靠且无需缓存，A 和 B 各自只需 **2 个状态** 即可实现严格的交替同步：
- **实体 A 的初始状态**：`Wait: send to B`（等待上层发送数据给 B）；
- **实体 B 的初始状态**：`Wait: receive from A`（等待从 A 接收数据）。

### 实体 A 的 FSM（初始状态：`Wait: send to B`）

```mermaid
stateDiagram-v2
    [*] --> SendToB: 初始状态
    SendToB: "Wait: send to B"
    RecvFromB: "Wait: receive from B"

    SendToB --> RecvFromB: "rdt_send(data) / packet=make_pkt(data); udt_send(packet)"
    RecvFromB --> SendToB: "rdt_rcv(packet) / extract(packet, data); deliver_data(data)"
    RecvFromB --> RecvFromB: "rdt_send(data) / rdt_unable_to_send(data)"
```

### 实体 B 的 FSM（初始状态：`Wait: receive from A`）

```mermaid
stateDiagram-v2
    [*] --> RecvFromA: 初始状态
    RecvFromA: "Wait: receive from A"
    SendToA: "Wait: send to A"

    RecvFromA --> SendToA: "rdt_rcv(packet) / extract(packet, data); deliver_data(data)"
    RecvFromA --> RecvFromA: "rdt_send(data) / rdt_unable_to_send(data)"
    SendToA --> RecvFromA: "rdt_send(data) / packet=make_pkt(data); udt_send(packet)"
```

**同步正确性说明**：
初始时仅 A 允许发送（B 处于接收态，若 B 上层调用 `rdt_send` 会被 `rdt_unable_to_send` 拒绝）；A 发送后进入等待接收态（拒绝上层再次发送），直至 B 收到 A 的报文、交付上层并转入发送态后，由 B 向 A 发送 1 个报文并转回等待接收态；A 收到后交付上层并重新回到发送态。如此保证严格的 A → B → A → B 交替交付。

::::

**来源**　中文翻译第 8 版第 191 页 · 英文第 9 版第 251 页 · 官方 8e 解答第 45 页
