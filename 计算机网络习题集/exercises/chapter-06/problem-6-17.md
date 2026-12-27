---
title: 习题 P17　CSMA/CD 二进制指数退避时间计算（$K=100$）
short_title: P17 CSMA/CD 二进制指数退避时间计算（K=100）
---

[返回第 6 章习题目录](problems.md)

## 题目

前面讲过，使用 CSMA/CD 协议，适配器在碰撞之后等待 $K \cdot 512$ 比特时间，其中 $K$ 是随机选取的。对于 $K = 100$，对于一个 10 Mbps 的广播信道，适配器返回到第 2 步要等多长时间？对于 100 Mbps 的广播信道来说呢？

:::{note} 版本差异说明
中文翻译第 8 版询问的是 **10 Mbps** 和 **100 Mbps** 信道；英文第 9 版及官方 8e 解答手册询问的是 **100 Mbps** 和 **1 Gbps** 信道。下方同时给出 10 Mbps、100 Mbps 和 1 Gbps 三种速率的完整计算。
:::

::::{dropdown} 查看参考答案与解析

当 $K = 100$ 时，适配器需要等待的总比特时间为：
$$K \times 512 = 100 \times 512 = 51\,200\text{ 比特时间}$$

1. **10 Mbps 广播信道（中文第 8 版）**：
   $$t = \frac{51\,200\text{ bits}}{10 \times 10^6\text{ bps}} = 5.12 \times 10^{-3}\text{ s} = \mathbf{5.12\text{ ms}}$$

2. **100 Mbps 广播信道（第 8 / 9 版）**：
   $$t = \frac{51\,200\text{ bits}}{100 \times 10^6\text{ bps}} = 5.12 \times 10^{-4}\text{ s} = \mathbf{0.512\text{ ms}} \quad (512\ \mu\text{s})$$

3. **1 Gbps 广播信道（英文第 9 版）**：
   $$t = \frac{51\,200\text{ bits}}{10^9\text{ bps}} = 5.12 \times 10^{-5}\text{ s} = \mathbf{0.0512\text{ ms}} \quad (51.2\ \mu\text{s})$$

> **勘误提示**：官方 8e 解答手册将 1 Gbps 对应的结果误印为 `0.0512 sec`（漏写了 `m`），精确值应为 `0.0512 msec`（即 $51.2\ \mu\text{s}$）。

::::

**来源**　中文翻译第 8 版第 344 页 · 英文第 9 版第 458 页 · 官方 8e 解答第 107 页
