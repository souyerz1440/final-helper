---
title: 习题 P20　双发送方到单接收方严格交替交付的可靠停等协议设计
short_title: P20 双发送方到单接收方严格交替交付的可靠停等协议设计
---

[返回第 3 章习题目录](problems.md)

## 题目

考虑一种主机 A 和主机 B 要向主机 C 发送报文的情况。主机 A 和 C 通过一条报文能够丢失和损坏（但不重排序）的信道相连接。主机 B 和 C 由另一条（与连接 A 和 C 的信道独立）具有相同性质的信道连接。在主机 C 上的运输层，在向上层交付来自主机 A 和 B 的报文时应当交替进行（即它应当首先交付来自 A 的分组中的数据，然后是来自 B 的分组中的数据，等等）。设计一个类似于停等协议的差错控制协议，以可靠地向 C 传输来自 A 和 B 的分组，同时以前面描述的方式在 C 处交替地交付。给出 A 和 C 的 FSM 描述。（提示：B 的 FSM 大体上应当与 A 的相同。）同时，给出所使用的报文格式的描述。

::::{dropdown} 查看参考答案与解析

### 1. 报文格式设计

- **数据分组（A → C 或 B → C）**：`(sender_id, seq, data, checksum)`，其中 `sender_id ∈ {A, B}`，`seq ∈ {0, 1}`；
- **确认分组（C → A 或 C → B）**：`(ACK, seq, checksum)`，经由对应信道分别发回 A 或 B。

### 2. 发送方 A（及 B）的 FSM

**发送方 A 和发送方 B 的 FSM 与标准 `rdt3.0` 发送方完全相同**（教材图 3-15），各自独立使用 1 比特序号 `0/1` 和超时重传机制。只要 C 尚未轮到交付某发送方的数据而不返回 ACK，该发送方就会在超时后自动重传，直到轮到它并收到 C 的 ACK 为止。

### 3. 接收方 C 的 FSM（4 个状态严格循环）

由于 C 需要按 **A0 → B0 → A1 → B1 → A0 …** 的严格顺序交付数据，C 共有 4 个状态（初始状态为 `Wait for 0 from A`）：

```mermaid
stateDiagram-v2
    [*] --> WA0: 初始状态
    WA0: "Wait for 0 from A"
    WB0: "Wait for 0 from B"
    WA1: "Wait for 1 from A"
    WB1: "Wait for 1 from B"

    WA0 --> WB0: "from_A && notcorrupt && seq0 / deliver, send ACK(A,0)"
    WB0 --> WA1: "from_B && notcorrupt && seq0 / deliver, send ACK(B,0)"
    WA1 --> WB1: "from_A && notcorrupt && seq1 / deliver, send ACK(A,1)"
    WB1 --> WA0: "from_B && notcorrupt && seq1 / deliver, send ACK(B,1)"
```

各状态的自转换规则如下（保证另一方在未轮到时被忽略等待超时，而当前方的受损包/旧重复包触发重发旧 ACK）：
- 在 **`Wait for 0 from A`**：
  - 收到来自 B 的任何分组 → 忽略（$\Lambda$，让 B 超时等待下一轮）；
  - 收到来自 A 的受损分组或 `seq1` → 向 A 重发 `ACK 1`。
- 在 **`Wait for 0 from B`**：
  - 收到来自 A 的任何分组 → 忽略（若为重复的 A0，也可向 A 重发 `ACK 0` 以防 A 的 ACK 丢失）；
  - 收到来自 B 的受损分组或 `seq1` → 向 B 重发 `ACK 1`。
- 在 **`Wait for 1 from A`** 与 **`Wait for 1 from B`** 状态中规则完全对称。

::::

**来源**　中文翻译第 8 版第 191 页 · 英文第 9 版第 252 页 · 官方 8e 解答第 49–50 页
