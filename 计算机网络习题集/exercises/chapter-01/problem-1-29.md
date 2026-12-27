---
title: 习题 P29　同步卫星微波链路的传播时延、带宽-时延积与最小照片大小
short_title: P29 同步卫星微波链路的传播时延、带宽-时延积与最小照片大小
---

[返回第 1 章习题目录](problems.md)

## 题目

假定在同步卫星和它的地球基站之间有一条 $10\text{ Mbps}$ 的微波链路。每分钟该卫星拍摄一幅数字照片，并将它发送到基站。假定传播速率是 $2.4 \times 10^8\text{ m/s}$。

- a. 该链路的传播时延是多少？
- b. 带宽-时延积 $R \cdot d_{\text{prop}}$ 是多少？
- c. 若 $x$ 表示该照片的大小。对于这条微波链路，能够连续传输的 $x$ 的最小值是多少？

::::{dropdown} 查看参考答案与解析

地球同步卫星（geostationary satellite）距地球表面的典型高度约为 $d = 36\,000\text{ km} = 3.6 \times 10^7\text{ m}$。

- **a.** 传播时延：
  $$
  d_{\text{prop}} = \frac{3.6 \times 10^7\text{ m}}{2.4 \times 10^8\text{ m/s}} = 0.15\text{ s} = 150\text{ ms}
  $$
- **b.** 带宽-时延积：
  $$
  R \cdot d_{\text{prop}} = (10 \times 10^6\text{ bps}) \times 0.15\text{ s} = 1.5 \times 10^6\text{ bit} = 1\,500\,000\text{ bit}
  $$
- **c.** 每分钟（$60\text{ s}$）拍摄一幅照片，要使链路始终处于连续传输状态（不出现空闲），单幅照片的传输时间至少应为 $60\text{ s}$，故照片大小的最小值为：
  $$
  x_{\min} = R \times 60\text{ s} = (10 \times 10^6\text{ bps}) \times 60\text{ s} = 6 \times 10^8\text{ bit} = 600\text{ Mbit} = 75\text{ MB}
  $$

::::

**来源**　中文翻译第 8 版第 49 页 · 英文第 9 版第 67 页 · 官方 8e 解答第 16 页
