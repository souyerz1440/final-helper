---
title: 习题 P19　广播信道上单发送方到双接收方的可靠停等协议设计
short_title: P19 广播信道上单发送方到双接收方的可靠停等协议设计
---

[返回第 3 章习题目录](problems.md)

## 题目

考虑一种情况，主机 A 想同时向主机 B 和主机 C 发送分组。A 与 B 和 C 是经过广播信道连接的，即由 A 发送的分组通过该信道传送到 B 和 C。假设连接 A、B 和 C 的这个广播信道具有独立的报文丢失和损坏特性（例如，从 A 发出的报文可能被 B 正确接收，但没有被 C 正确接收）。设计一个类似于停等协议的差错控制协议，用于从 A 可靠地传输分组到 B 和 C。该协议使得 A 直到得知 B 和 C 已经正确接收到当前报文，才获取上层交付的新数据。给出 A 和 C 的 FSM 描述。（提示：B 的 FSM 大体上应当与 C 的相同。）同时，给出所使用的报文格式的描述。

::::{dropdown} 查看参考答案与解析

### 1. 报文格式设计

本协议是 `rdt3.0` 停等协议在“一对二”广播场景下的扩展，使用 **1 比特序号**（`0` / `1`）即可区分新分组与重复分组：
- **数据分组（A → B, C）**：`(seq, data, checksum)`，其中 `seq ∈ {0, 1}`；
- **确认分组（B → A 或 C → A）**：`(ACK, sender_id, seq, checksum)`，其中 `sender_id ∈ {B, C}` 用于让发送方 A 明确区分该 ACK 来自 B 还是来自 C。

### 2. 发送方 A 的 FSM 描述

对每个序号 $s \in \{0, 1\}$，发送方 A 具有 4 个状态（共 8 个状态，序号 0 与序号 1 完全对称）：

1. **`Wait for call s from above`**（初始状态为 $s=0$）：
   - 收到上层 `rdt_send(data)` → 构造 `sndpkt = make_pkt(s, data, checksum)`，广播 `udt_send(sndpkt)`，启动定时器 `start_timer`，转入 `Wait for ACK_B(s) & ACK_C(s)`；
   - 收到迟到的旧 ACK → 忽略。
2. **`Wait for ACK_B(s) & ACK_C(s)`**（尚未收到 B 也未收到 C 的确认）：
   - 收到完好的 `ACK(B, s)` → 转入 `Wait for ACK_C(s)`（定时器继续运行）；
   - 收到完好的 `ACK(C, s)` → 转入 `Wait for ACK_B(s)`（定时器继续运行）；
   - 收到受损包或错误序号 ACK → 忽略；
   - `timeout` → 重新广播 `udt_send(sndpkt)` 并 `start_timer`。
3. **`Wait for ACK_C(s)`**（已收到 B 的确认，仅等待 C）：
   - 收到完好的 `ACK(C, s)` → `stop_timer`，转入 `Wait for call (1-s) from above`；
   - 收到受损包或重复/错误 ACK → 忽略；
   - `timeout` → 重新广播 `udt_send(sndpkt)` 并 `start_timer`。
4. **`Wait for ACK_B(s)`**（已收到 C 的确认，仅等待 B）：
   - 收到完好的 `ACK(B, s)` → `stop_timer`，转入 `Wait for call (1-s) from above`；
   - 收到受损包或重复/错误 ACK → 忽略；
   - `timeout` → 重新广播 `udt_send(sndpkt)` 并 `start_timer`。

```mermaid
stateDiagram-v2
    [*] --> WCall0: 初始状态
    WCall0: Wait call 0
    WBoth0: Wait B0 & C0
    WC0: Wait C0
    WB0: Wait B0
    WCall1: Wait call 1（对称结构）

    WCall0 --> WBoth0: "rdt_send / broadcast pkt0, start_timer"
    WBoth0 --> WBoth0: "timeout / resend pkt0, start_timer"
    WBoth0 --> WC0: "rcvpkt == ACK(B,0)"
    WBoth0 --> WB0: "rcvpkt == ACK(C,0)"
    WC0 --> WC0: "timeout / resend pkt0, start_timer"
    WB0 --> WB0: "timeout / resend pkt0, start_timer"
    WC0 --> WCall1: "rcvpkt == ACK(C,0) / stop_timer"
    WB0 --> WCall1: "rcvpkt == ACK(B,0) / stop_timer"
```

### 3. 接收方 C（及 B）的 FSM 描述

接收方 C 与 `rdt3.0` 接收方完全类似，仅在回复的 ACK 中附带自身标识 `C`（B 则附带 `B`）：

- **`Wait for 0 from below`**（初始状态）：
  - 收到完好且 `has_seq0(rcvpkt)` → 提取并交付上层，发送 `make_pkt(ACK, C, 0, checksum)`，转入 `Wait for 1 from below`；
  - 收到受损包或 `has_seq1(rcvpkt)` → 发送 `make_pkt(ACK, C, 1, checksum)`，保持原状态。
- **`Wait for 1 from below`**：与上述状态对称（收完好 `seq=1` 交付并发 `ACK(C, 1)` 转回 `Wait for 0`；收受损或重复 `seq=0` 重发 `ACK(C, 0)`）。

::::

**来源**　中文翻译第 8 版第 191 页 · 英文第 9 版第 251–252 页 · 官方 8e 解答第 47–48 页
