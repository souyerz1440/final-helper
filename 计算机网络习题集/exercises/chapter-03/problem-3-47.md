---
title: 习题 P47　TCP 宏观吞吐量公式与丢包率 L 的推导
short_title: P47 TCP 宏观吞吐量公式与丢包率 L 的推导
---

[返回第 3 章习题目录](problems.md)

## 题目

回想 TCP 吞吐量的宏观描述。在连接速率从 $\dfrac{W}{2\,\mathrm{RTT}}$ 变化到 $\dfrac{W}{\mathrm{RTT}}$ 的周期内，只丢失了一个分组（在该周期的结束）。

a. 证明其丢包率（分组丢失的比率）等于：
$$L = \text{丢包率} = \frac{1}{\dfrac{3}{8}W^2 + \dfrac{3}{4}W}$$
b. 如果一条连接的丢包率为 $L$，使用上面的结果，则它的平均速率近似由下式给出：
$$\text{平均速率} \approx \frac{1.22 \cdot \mathrm{MSS}}{\mathrm{RTT}\sqrt{L}}$$

::::{dropdown} 查看参考答案与解析

### a. 证明丢包率 $L = \dfrac{1}{\frac{3}{8}W^2 + \frac{3}{4}W}$

在一个完整的锯齿周期内，拥塞窗口 `cwnd` 从 $\dfrac{W}{2}$ 开始，每经过 1 个 RTT 线性增加 1 个报文段，直至增长到 $W$ 并发生 1 次丢包。

该周期共包含 $\dfrac{W}{2} + 1$ 个 RTT 轮次，各轮次发送的报文段数量构成等差数列：

$$\frac{W}{2},\ \frac{W}{2} + 1,\ \frac{W}{2} + 2,\ \dots,\ W$$

利用等差数列求和公式，一个周期内总共发送的报文段数 $N$ 为：

$$N = \sum_{k=0}^{W/2} \left(\frac{W}{2} + k\right) = \frac{\left(\dfrac{W}{2} + W\right)\left(\dfrac{W}{2} + 1\right)}{2} = \frac{3W}{4}\left(\frac{W}{2} + 1\right) = \frac{3}{8}W^2 + \frac{3}{4}W$$

由于整个周期内仅丢失了 **1 个** 分组，因此丢包率 $L$ 为：

$$L = \frac{1}{N} = \mathbf{\frac{1}{\dfrac{3}{8}W^2 + \dfrac{3}{4}W}}$$

### b. 推导平均速率公式 $\approx \dfrac{1.22 \cdot \mathrm{MSS}}{\mathrm{RTT}\sqrt{L}}$

当最大窗口 $W$ 较大时，$\dfrac{3}{8}W^2 \gg \dfrac{3}{4}W$，可忽略一次项，近似得到：

$$L \approx \frac{1}{\dfrac{3}{8}W^2} = \frac{8}{3W^2} \implies W \approx \sqrt{\frac{8}{3L}}$$

根据教材 3.7 节的 TCP 宏观平均吞吐量公式，平均吞吐量为 $\dfrac{3}{4}\dfrac{W \cdot \mathrm{MSS}}{\mathrm{RTT}}$。将 $W \approx \sqrt{\dfrac{8}{3L}}$ 代入得：

$$\text{平均速率} \approx \frac{3}{4} \cdot \frac{\mathrm{MSS}}{\mathrm{RTT}} \cdot \sqrt{\frac{8}{3L}} = \sqrt{\frac{9}{16} \times \frac{8}{3}} \cdot \frac{\mathrm{MSS}}{\mathrm{RTT}\sqrt{L}} = \sqrt{\frac{3}{2}} \cdot \frac{\mathrm{MSS}}{\mathrm{RTT}\sqrt{L}} \approx \mathbf{\frac{1.22 \cdot \mathrm{MSS}}{\mathrm{RTT}\sqrt{L}}}$$

（其中 $\sqrt{3/2} = \sqrt{1.5} \approx 1.2247 \approx 1.22$，证毕。）

::::

**来源**　中文翻译第 8 版第 194 页 · 英文第 9 版第 257 页 · 官方 8e 解答第 59–60 页
