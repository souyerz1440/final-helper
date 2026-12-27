---
title: 习题 P19　使用 `dig` 工具追踪 DNS 层次结构授权链
short_title: P19 使用 dig 追踪 DNS 授权链
---

[返回第 2 章习题目录](problems.md)

## 题目

在本习题中，我们使用在 Unix 和 Linux 主机上可用的 `dig` 工具来探索 DNS 服务器的等级结构。图 2-18 讲过，在 DNS 等级结构中较高的 DNS 服务器授权对该等级结构中较低 DNS 服务器的 DNS 请求，这是通过向 DNS 客户发送回那台较低层次的 DNS 服务器的名字来实现的。先阅读 `dig` 的帮助页，再回答下列问题。

a. 从一台根 DNS 服务器（从根服务器 `[a-m].root-servers.net` 之一）开始，通过使用 `dig` 得到你所在系的 Web 服务器的 IP 地址，发起一系列查询。显示回答你的查询的授权链中的 DNS 服务器的名字列表。  
b. 对几个流行 Web 站点如 `google.com`、`yahoo.com` 或 `amazon.com`，重复上一小题。

:::{note} 版本差异说明
本题对应英文第 9 版的 **P18**，题干完全一致。
:::

::::{dropdown} 查看参考答案与解析

### a. 以 `gaia.cs.umass.edu` 为例的迭代查询授权链

使用 `+norecurse` 参数强制执行非递归（迭代）查询，从根服务器逐级向下追踪：

1. **查询根服务器**（获取 `.edu` 顶级域 TLD 服务器）：
   ```bash
   dig +norecurse @a.root-servers.net A gaia.cs.umass.edu
   ```
   返回的 `AUTHORITY SECTION` 给出 `.edu` TLD 服务器列表，例如 `e.gtld-servers.net`、`a.gtld-servers.net` 等。

2. **查询 `.edu` TLD 服务器**（获取 `umass.edu` 权威 DNS 服务器）：
   ```bash
   dig +norecurse @e.gtld-servers.net A gaia.cs.umass.edu
   ```
   返回 `umass.edu` 的权威域名服务器：`ns1.umass.edu`、`ns2.umass.edu`、`ns3.umass.edu`。

3. **查询权威 DNS 服务器**（获取最终 A 记录 IP 地址）：
   ```bash
   dig +norecurse @ns1.umass.edu A gaia.cs.umass.edu
   ```
   返回最终权威回答：`gaia.cs.umass.edu. 21600 IN A 128.119.245.12`。

**完整授权链**：`a.root-servers.net` → `e.gtld-servers.net`（`.edu` TLD）→ `ns1.umass.edu`（权威 DNS）。

### b. 流行站点示例（如 `google.com`）

同样可通过 `dig +trace google.com` 或手动三步 `+norecurse` 获得授权链：

- **`google.com`**：`a.root-servers.net` → `a.gtld-servers.net`（`.com` TLD）→ `ns1.google.com`（权威 DNS）→ 返回 `google.com` 的 A 记录。
- **`amazon.com`**：`a.root-servers.net` → `a.gtld-servers.net`（`.com` TLD）→ `ns1.amzndns.com`（权威 DNS）→ 返回 A 记录。

::::

**来源**　中文翻译第 8 版第 114 页 · 英文第 9 版第 151–152 页（P18） · 官方 8e 解答第 30 页
