---
title: 习题 P6　传播时延与传输时延的对比与比特位置分析
short_title: P6 传播时延与传输时延的对比与比特位置分析
---

[返回第 1 章习题目录](problems.md)

## 题目

本题开始探讨传播时延和传输时延，这是数据网络中的两个重要概念。考虑两台主机 A 和 B 由一条速率为 $R\text{ (bps)}$ 的链路相连。假定这两台主机相隔 $m\text{ (m)}$，沿该链路的传播速率为 $s\text{ (m/s)}$。主机 A 向主机 B 发送长度为 $L\text{ (bit)}$ 的分组。

- a. 用 $m$ 和 $s$ 来表示传播时延 $d_{\text{prop}}$。
- b. 用 $L$ 和 $R$ 来确定该分组的传输时间 $d_{\text{trans}}$。
- c. 忽略处理和排队时延，得出端到端时延的表达式。
- d. 假定主机 A 在时刻 $t = 0$ 开始传输该分组。在时刻 $t = d_{\text{trans}}$，该分组的最后一个比特在什么地方？
- e. 假定 $d_{\text{prop}} > d_{\text{trans}}$。在时刻 $t = d_{\text{trans}}$，该分组的第一个比特在何处？
- f. 假定 $d_{\text{prop}} < d_{\text{trans}}$。在时刻 $t = d_{\text{trans}}$，该分组的第一个比特在何处？
- g. 假定 $s = 2.5 \times 10^8\text{ m/s}$，$L = 120\text{ bit}$，$R = 56\text{ kbps}$。求出使 $d_{\text{prop}}$ 等于 $d_{\text{trans}}$ 的距离 $m$。

::::{dropdown} 查看参考答案与解析

- **a.** $d_{\text{prop}} = \dfrac{m}{s}$ 秒。
- **b.** $d_{\text{trans}} = \dfrac{L}{R}$ 秒。
- **c.** $d_{\text{end-to-end}} = d_{\text{prop}} + d_{\text{trans}} = \dfrac{m}{s} + \dfrac{L}{R}$ 秒。
- **d.** 在时刻 $t = d_{\text{trans}}$，最后一个比特**刚刚离开主机 A**（进入链路的起点）。
- **e.** 由于 $d_{\text{prop}} > d_{\text{trans}}$，第一个比特在时刻 $t = d_{\text{trans}}$ **仍在链路上传播，尚未到达主机 B**。
- **f.** 由于 $d_{\text{prop}} < d_{\text{trans}}$，第一个比特在时刻 $t = d_{\text{trans}}$ **已经到达主机 B**。
- **g.** 令 $\dfrac{m}{s} = \dfrac{L}{R}$，得：
  $$
  m = \frac{L}{R} \cdot s = \frac{120\text{ bit}}{56 \times 10^3\text{ bps}} \times 2.5 \times 10^8\text{ m/s} \approx 5.357 \times 10^5\text{ m} \approx 535.71\text{ km}
  $$

:::{note} 版本差异说明
英文第 9 版与官方 8e 解答手册中 (g) 问参数为 $L = 1500\text{ B} = 12\,000\text{ bit}$，$R = 10\text{ Mbps}$，对应距离为：
$$m = \frac{12\,000}{10 \times 10^6} \times 2.5 \times 10^8 = 300\text{ km}$$
:::

::::

**来源**　中文翻译第 8 版第 46 页 · 英文第 9 版第 63 页 · 官方 8e 解答第 8 页
