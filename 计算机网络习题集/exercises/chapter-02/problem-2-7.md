---
title: 习题 P7　经过 $n$ 台 DNS 服务器查询并获取单对象网页的总时延
short_title: P7 DNS 查询与单对象网页总时延
---

[返回第 2 章习题目录](problems.md)

## 题目

假定你在浏览器中点击一条超链接获得 Web 页面，相关联的 URL 的 IP 地址没有缓存在本地主机上，因此必须使用 DNS lookup 以获得该 IP 地址。如果主机从 DNS 得到 IP 地址之前已经访问了 $n$ 个 DNS 服务器；相继产生的 RTT 依次为 $\mathrm{RTT}_1, \dots, \mathrm{RTT}_n$。进一步假定与链接相关的 Web 页面只包含一个对象，即由少量的 HTML 文本组成。令 $\mathrm{RTT}_0$ 表示本地主机和包含对象的服务器之间的 RTT 值。假定该对象传输时间为零，则从该客户点击该超链接到它接收到该对象需要多长时间？

::::{dropdown} 查看参考答案与解析

整个过程可分为三个顺序阶段：

1. **DNS 域名解析阶段**：主机依次访问 $n$ 台 DNS 服务器获得目标 Web 服务器的 IP 地址，总耗时为：
   $$
   T_{\mathrm{DNS}} = \mathrm{RTT}_1 + \mathrm{RTT}_2 + \dots + \mathrm{RTT}_n
   $$
2. **TCP 连接建立阶段**：获得 IP 地址后，客户端与 Web 服务器进行 TCP 握手，耗时 $1 \times \mathrm{RTT}_0$。
3. **HTTP 请求与接收阶段**：客户端发送 HTTP GET 请求并接收该小 HTML 对象（传输时间忽略不计），耗时 $1 \times \mathrm{RTT}_0$。

因此，从点击超链接到接收到对象的总响应时间为：

$$
T_{\text{total}} = 2\,\mathrm{RTT}_0 + \mathrm{RTT}_1 + \mathrm{RTT}_2 + \dots + \mathrm{RTT}_n
$$

::::

**来源**　中文翻译第 8 版第 113 页 · 英文第 9 版第 149 页 · 官方 8e 解答第 26 页
