---
title: 习题 P44　无慢启动无丢包 AIMD 从 6 MSS 增至 12 MSS 的耗时与吞吐量
short_title: P44 无慢启动无丢包 AIMD 从 6 MSS 增至 12 MSS 的耗时与吞吐量
---

[返回第 3 章习题目录](problems.md)

## 题目

考虑从一台主机经一条没有丢包的 TCP 连接向另一台主机发送一个大文件。

a. 假定 TCP 使用不具有慢启动的 AIMD 进行拥塞控制。假设每当收到一批 ACK 时，`cwnd` 增加 1 个 MSS，并且假设往返时间大约恒定，`cwnd` 从 6 MSS 增加到 12 MSS 要花费多长时间（假设没有丢包事件）？
b. 对于该连接，到时间 $t = 6\,\mathrm{RTT}$，其平均吞吐量是多少（根据 MSS 和 RTT 表示）？

::::{dropdown} 查看参考答案与解析

### a. `cwnd` 从 6 MSS 增至 12 MSS 所需时间

由于处于无丢包的加性增阶段，每经过 1 个 RTT（收到一整批 ACK），`cwnd` 线性增加 1 MSS：
- $t = 0$：`cwnd = 6 MSS`
- $t = 1\,\mathrm{RTT}$：`cwnd = 7 MSS`
- $t = 2\,\mathrm{RTT}$：`cwnd = 8 MSS`
- $t = 3\,\mathrm{RTT}$：`cwnd = 9 MSS`
- $t = 4\,\mathrm{RTT}$：`cwnd = 10 MSS`
- $t = 5\,\mathrm{RTT}$：`cwnd = 11 MSS`
- $t = 6\,\mathrm{RTT}$：`cwnd = 12 MSS`

因此共需花费 **$6\,\mathrm{RTT}$**。

### b. 到 $t = 6\,\mathrm{RTT}$ 为止的平均吞吐量

在这 6 个 RTT 周期内，各周期发送的数据量依次为：
- 第 1 个 RTT：6 MSS
- 第 2 个 RTT：7 MSS
- 第 3 个 RTT：8 MSS
- 第 4 个 RTT：9 MSS
- 第 5 个 RTT：10 MSS
- 第 6 个 RTT：11 MSS

在 $6\,\mathrm{RTT}$ 内累计发送的总数据量为：

$$6 + 7 + 8 + 9 + 10 + 11 = 51\,\mathrm{MSS}$$

因此，平均吞吐量为：

$$\text{平均吞吐量} = \frac{51\,\mathrm{MSS}}{6\,\mathrm{RTT}} = \mathbf{8.5\,\frac{\mathrm{MSS}}{\mathrm{RTT}}}$$

::::

**来源**　中文翻译第 8 版第 194 页 · 英文第 9 版第 257 页 · 官方 8e 解答第 59 页
