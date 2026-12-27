---
title: 习题 P8　引用 8 个小对象时的非持续、并行与持续 HTTP 时延对比
short_title: P8 多对象 HTTP 时延对比
---

[返回第 2 章习题目录](problems.md)

## 题目

参照习题 P7，假定在同一服务器上的 HTML 文件引用了 8 个非常小的对象。忽略发送时间，在下列情况下需要多长时间：

a. 没有并行 TCP 连接的非持续 HTTP。  
b. 配置有 5 个并行连接的非持续 HTTP。  
c. 持续 HTTP。

:::{note} 版本差异说明
中文第 8 版第 b 小问为 **5 个并行连接**；英文第 9 版改为 **6 个并行连接**。由于 $\lceil 8/5 \rceil = 2$ 且 $\lceil 8/6 \rceil = 2$，两种参数下 8 个对象均恰好分为 2 批并行下载，因此**最终公式与结果完全相同**！
:::

::::{dropdown} 查看参考答案与解析

令 DNS 解析总时间为 $T_{\mathrm{DNS}} = \mathrm{RTT}_1 + \mathrm{RTT}_2 + \dots + \mathrm{RTT}_n$。无论哪种 HTTP 模式，首先都需要经过 $T_{\mathrm{DNS}} + 2\,\mathrm{RTT}_0$ 获取基础 HTML 文件（1 个 $\mathrm{RTT}_0$ 用于 TCP 建连，1 个 $\mathrm{RTT}_0$ 用于获取基础 HTML）。

### a. 无并行 TCP 连接的非持续 HTTP

收到基础 HTML 后，8 个内嵌对象必须串行获取，每个对象都要新建一条 TCP 连接（$1\,\mathrm{RTT}_0$）并请求/接收对象（$1\,\mathrm{RTT}_0$），每个对象耗时 $2\,\mathrm{RTT}_0$：

$$
T_a = T_{\mathrm{DNS}} + 2\,\mathrm{RTT}_0 + 8 \times 2\,\mathrm{RTT}_0 = 18\,\mathrm{RTT}_0 + \mathrm{RTT}_1 + \dots + \mathrm{RTT}_n
$$

### b. 配置有 5 个并行连接的非持续 HTTP

收到基础 HTML 后，8 个对象最多可同时开启 5 条并行连接，因此分为 **2 批**（第 1 批并行下载 5 个，第 2 批并行下载剩余 3 个；英文第 9 版 6 条并行连接同样是 5+3 → 6+2 共 2 批）。每批并行非持续下载耗时 $2\,\mathrm{RTT}_0$：

$$
T_b = T_{\mathrm{DNS}} + 2\,\mathrm{RTT}_0 + 2 \times 2\,\mathrm{RTT}_0 = 6\,\mathrm{RTT}_0 + \mathrm{RTT}_1 + \dots + \mathrm{RTT}_n
$$

### c. 持续 HTTP

持续连接复用已建立的 TCP 连接，后续 8 个对象不再需要额外的 TCP 握手：

- **带流水线（pipelining）的持续 HTTP**（默认高效模式）：浏览器一次性连续发出全部 8 个对象的请求，所有响应在同一个往返内陆续返回，仅需 $1\,\mathrm{RTT}_0$：
  $$
  T_{c1} = T_{\mathrm{DNS}} + 2\,\mathrm{RTT}_0 + \mathrm{RTT}_0 = 3\,\mathrm{RTT}_0 + \mathrm{RTT}_1 + \dots + \mathrm{RTT}_n
  $$
- **不带流水线（无并行）的持续 HTTP**：8 个对象依次请求并等待前一个返回后再发下一个，共需 $8\,\mathrm{RTT}_0$：
  $$
  T_{c2} = T_{\mathrm{DNS}} + 2\,\mathrm{RTT}_0 + 8\,\mathrm{RTT}_0 = 10\,\mathrm{RTT}_0 + \mathrm{RTT}_1 + \dots + \mathrm{RTT}_n
  $$

::::

**来源**　中文翻译第 8 版第 113 页 · 英文第 9 版第 149 页 · 官方 8e 解答第 26 页
