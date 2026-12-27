---
title: 习题 P17　异构链路与节点排队下的端到端时延一般表达式
short_title: P17 异构链路与节点排队下的端到端时延一般表达式
---

[返回第 1 章习题目录](problems.md)

## 题目

- a. 对于不同的处理速率、传输速率和传播时延，给出 1.4.3 节中式（1-2）的一般表达式（路径上有 $N-1$ 台路由器，共 $N$ 个发送节点与 $N$ 段链路）。
- b. 重复 (a)，不过此时假定在每个节点有平均排队时延 $d_{\text{queue}}$（或一般地，第 $i$ 个节点的平均排队时延为 $d_{\text{queue}, i}$）。

::::{dropdown} 查看参考答案与解析

路径上共有 $N$ 个发送节点（源主机记为第 $1$ 个节点，其余 $N-1$ 台路由器记为第 $2, \dots, N$ 个节点）与 $N$ 段链路（编号 $1, \dots, N$）。令 $d_{\text{proc}, i}$ 表示第 $i$ 个节点的处理时延，$d_{\text{trans}, i} = L / R_i$ 表示第 $i$ 段链路的传输时延，$d_{\text{prop}, i}$ 表示第 $i$ 段链路的传播时延。

- **a. 忽略排队时延：**
  $$
  d_{\text{end-to-end}} = \sum_{i=1}^{N} \left( d_{\text{proc}, i} + d_{\text{trans}, i} + d_{\text{prop}, i} \right) = \sum_{i=1}^{N} \left( d_{\text{proc}, i} + \frac{L}{R_i} + d_{\text{prop}, i} \right)
  $$

- **b. 计入各节点平均排队时延：**
  若每个节点平均排队时延为 $d_{\text{queue}, i}$（若各节点相同则为 $d_{\text{queue}}$）：
  $$
  d_{\text{end-to-end}} = \sum_{i=1}^{N} \left( d_{\text{proc}, i} + d_{\text{queue}, i} + \frac{L}{R_i} + d_{\text{prop}, i} \right)
  $$

::::

**来源**　中文翻译第 8 版第 48 页 · 英文第 9 版第 65 页 · 官方 8e 解答第 11 页
