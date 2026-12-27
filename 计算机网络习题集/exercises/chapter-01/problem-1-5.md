---
title: 习题 P5　车队类比下的三收费站端到端时延
short_title: P5 车队类比下的三收费站端到端时延
---

[返回第 1 章习题目录](problems.md)

## 题目

回顾 1.4 节中的车队类比（车队默认 10 辆车，每个收费站每 12 秒服务一辆车，相邻收费站之间等距）。假定传播速度为 $100\text{ km/h}$。

- a. 假定车队旅行 $150\text{ km}$：在一个收费站前面开始，通过第二个收费站，并且正好在第三个收费站后面结束。其端到端时延是多少？
- b. 重复 (a)，现在假定车队中有 8 辆汽车而不是 10 辆。

::::{dropdown} 查看参考答案与解析

根据题意，车队共经过 3 个收费站、2 段公路（总里程 $150\text{ km}$，故每两座收费站之间相距 $75\text{ km}$）。每段公路的传播时延为：

$$
d_{\text{prop}} = \frac{75\text{ km}}{100\text{ km/h}} = 0.75\text{ h} = 45\text{ min}
$$

- **a. 10 辆车时：**
  - 每个收费站服务完整个车队需要 $d_{\text{trans}} = 10 \times 12\text{ s} = 120\text{ s} = 2\text{ min}$。
  - 从第 1 个收费站前开始，经过第 1 个收费站（$2\text{ min}$）、行驶第 1 段公路（$45\text{ min}$）、经过第 2 个收费站（$2\text{ min}$）、行驶第 2 段公路（$45\text{ min}$）、经过第 3 个收费站（$2\text{ min}$）：
  $$
  d_{\text{end-to-end}} = 3 \times 2\text{ min} + 2 \times 45\text{ min} = 96\text{ min}
  $$
- **b. 8 辆车时：**
  - 每个收费站服务完整个车队需要 $d_{\text{trans}} = 8 \times 12\text{ s} = 96\text{ s} = 1.6\text{ min}$。
  - 总端到端时延为：
  $$
  d_{\text{end-to-end}} = 3 \times 1.6\text{ min} + 2 \times 45\text{ min} = 94.8\text{ min}
  $$

:::{note} 版本差异与官方解答核对
- **英文第 9 版**将总距离改为 $175\text{ km}$（传播速度仍为 $100\text{ km/h}$，传播总耗时 $105\text{ min}$），对应答案分别为 **a. $111\text{ min}$**、**b. $109.8\text{ min}$**。
- **官方 8e 解答手册（`SM 8e`）** 误将距离 $175\text{ km}$ 写成了车速 $175\text{ km/h}$（两站间距 $75\text{ km}$，单段传播 $75/175\text{ h} \approx 25.71\text{ min}$），由此算得 $57.4\text{ min}$ 与 $53\text{ min}$，属于原解答手册的参数抄录错误。
:::

::::

**来源**　中文翻译第 8 版第 46 页 · 英文第 9 版第 63 页 · 官方 8e 解答第 8 页
