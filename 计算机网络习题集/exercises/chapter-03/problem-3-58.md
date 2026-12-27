---
title: 习题 P58　TCP 慢启动取回 15S 对象在不同时延条件下的总耗时
short_title: P58 TCP 慢启动取回 15S 对象在不同时延条件下的总耗时
---

[返回第 3 章习题目录](problems.md)

## 题目

在这个习题中，我们考虑由 TCP 慢启动阶段引入的时延。考虑一个客户和一个 Web 服务器直接连接到速率 $R$ 的一条链路。假定该客户要取回一个对象，其长度正好等于 $15S$，其中 $S$ 是最大段长度（MSS）。客户和服务器之间的往返时间表示为 $\mathrm{RTT}$（假设为常数）。忽略协议首部，确定在下列情况下取回该对象的时间（包括 TCP 连接创建）：

a. $\dfrac{4S}{R} > \dfrac{S}{R} + \mathrm{RTT} > \dfrac{2S}{R}$
b. $\dfrac{S}{R} + \mathrm{RTT} > \dfrac{4S}{R}$
c. $\dfrac{S}{R} > \mathrm{RTT}$

::::{dropdown} 查看参考答案与解析

### 公共分析框架

1. **建连与发送 HTTP GET 请求**：
   - 第 1 个 $\mathrm{RTT}$：TCP 三次握手的前两步（SYN + SYNACK）；
   - 第 2 个 $\mathrm{RTT}$：客户发 ACK 捎带 HTTP GET 请求，到服务器开始发回第 1 个数据报文段，再到客户收到第 1 个报文段前，累计已耗时 **$2\,\mathrm{RTT}$**（其中从服务器发出第 1 段起，单向传播时延为 $\mathrm{RTT}/2$，而从服务器发出某轮第 1 段到收到该段的 ACK 耗时为 $\dfrac{S}{R} + \mathrm{RTT}$）。
2. **慢启动窗口变化**：服务器依次按每轮窗口 $1S \to 2S \to 4S \to 8S$ 发送，总计 $1 + 2 + 4 + 8 = 15S$，刚好 4 个窗口轮次发完。关键在于**每一轮发完本轮所有报文段后，是否需要“停等（stall）”以等待本轮第 1 个段的 ACK 返回**：
   - 第 1 轮（发 1 段，耗时 $S/R$）：发完后距收到该段 ACK 还需等待 $\mathrm{RTT}$；
   - 第 2 轮（发 2 段，耗时 $2S/R$）：发完后是否停等取决于 $\dfrac{S}{R} + \mathrm{RTT}$ 与 $\dfrac{2S}{R}$ 的大小（即 $\mathrm{RTT}$ 与 $\dfrac{S}{R}$ 的大小）；
   - 第 3 轮（发 4 段，耗时 $4S/R$）：发完后是否停等取决于 $\dfrac{S}{R} + \mathrm{RTT}$ 与 $\dfrac{4S}{R}$ 的大小；
   - 第 4 轮（发 8 段）：只要第 3 轮不停等，第 4 轮自然也不停等。

---

### a. $\dfrac{4S}{R} > \dfrac{S}{R} + \mathrm{RTT} > \dfrac{2S}{R}$

- **第 1 轮**（发 1 段）：必须停等，到第 2 轮开始耗时 $\dfrac{S}{R} + \mathrm{RTT}$；
- **第 2 轮**（发 2 段）：因 $\dfrac{S}{R} + \mathrm{RTT} > \dfrac{2S}{R}$，发完 2 段后仍需停等，到第 3 轮开始再耗时 $\dfrac{S}{R} + \mathrm{RTT}$；
- **第 3 轮**（发 4 段）与 **第 4 轮**（发 8 段）：因 $\dfrac{4S}{R} > \dfrac{S}{R} + \mathrm{RTT}$，第 3 轮还没发完 4 段时，第 3 轮第 1 段的 ACK 就已返回，因此**此后不再有任何停等**，剩余 $4 + 8 = 12$ 个报文段连续发完，耗时 $\dfrac{12S}{R}$。

加上最初的建连与请求 $2\,\mathrm{RTT}$，总取回时间为：

$$T_a = 2\,\mathrm{RTT} + \left(\frac{S}{R} + \mathrm{RTT}\right) + \left(\frac{S}{R} + \mathrm{RTT}\right) + \frac{12S}{R} = \mathbf{4\,\mathrm{RTT} + \frac{14S}{R}}$$

---

### b. $\dfrac{S}{R} + \mathrm{RTT} > \dfrac{4S}{R}$

此时第 1 轮、第 2 轮和第 3 轮发完后**全部都需要停等**：
- 第 1 轮至第 2 轮开始：$\dfrac{S}{R} + \mathrm{RTT}$；
- 第 2 轮至第 3 轮开始：$\dfrac{S}{R} + \mathrm{RTT}$；
- 第 3 轮至第 4 轮开始：$\dfrac{S}{R} + \mathrm{RTT}$；
- 第 4 轮发完最后 8 个报文段：$\dfrac{8S}{R}$。

总取回时间为：

$$T_b = 2\,\mathrm{RTT} + 3\left(\frac{S}{R} + \mathrm{RTT}\right) + \frac{8S}{R} = \mathbf{5\,\mathrm{RTT} + \frac{11S}{R}}$$

---

### c. $\dfrac{S}{R} > \mathrm{RTT}$（等价于 $\dfrac{2S}{R} > \dfrac{S}{R} + \mathrm{RTT}$）

- **第 1 轮**（发 1 段）：发完后停等至收到 ACK，耗时 $\dfrac{S}{R} + \mathrm{RTT}$；
- **第 2 轮起**：因 $\dfrac{2S}{R} > \dfrac{S}{R} + \mathrm{RTT}$，第 2 轮还没发完第 2 个段时，第 2 轮第 1 段的 ACK 就已返回！因此从第 2 轮开始**全程无停等**，剩余 $2 + 4 + 8 = 14$ 个报文段连续发送完毕，耗时 $\dfrac{14S}{R}$。

总取回时间为：

$$T_c = 2\,\mathrm{RTT} + \left(\frac{S}{R} + \mathrm{RTT}\right) + \frac{14S}{R} = \mathbf{3\,\mathrm{RTT} + \frac{15S}{R}}$$

::::

**来源**　中文翻译第 8 版第 195–196 页 · 英文第 9 版第 259–260 页 · 官方 8e 解答第 67 页
