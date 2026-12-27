---
title: 习题 P18　利用 whois 数据库与 `nslookup` 探索 DNS 与网络安全侦察
short_title: P18 whois 与 nslookup 实践分析
---

[返回第 2 章习题目录](problems.md)

## 题目

a. 什么是 whois 数据库？  
b. 使用因特网上的各种 whois 数据库，获得两台 DNS 服务器的名字。指出你使用的是哪个 whois 数据库。  
c. 在你本地机器上使用 `nslookup` 向 3 台 DNS 服务器发送 DNS 查询：你的本地 DNS 服务器和两台你在 (b) 中发现的 DNS 服务器。尝试对类型 A、NS 和 MX 报告进行查询。总结你的发现。  
d. 使用 `nslookup` 找出一台具有多个 IP 地址的 Web 服务器。你所在的机构（学校或公司）的 Web 服务器具有多个 IP 地址吗？  
e. 使用 ARIN whois 数据库，确定你所在大学使用的 IP 地址范围。  
f. 描述一个攻击者在发动攻击前，能够怎样利用 whois 数据库和 `nslookup` 工具来执行对一个机构的侦察。  
g. 讨论为什么 whois 数据库应当为公众所用。

:::{note} 版本差异说明
本题对应英文第 9 版的 **P17**，题干完全一致。
:::

::::{dropdown} 查看参考答案与解析

- **a. 什么是 whois 数据库**：whois 是一种公开的因特网目录数据库服务。给定一个域名（如 `cnn.com`）、IP 地址段或网络管理员名称，可以通过 whois 查询其对应的域名注册商（registrar）、注册机构、联系方式、权威 DNS 服务器列表及 IP 地址块归属等信息。
- **b. 获取两台 DNS 服务器示例**：例如通过 `whois.verisign-grs.com` 或 `lookup.icann.org`（以及 `www.register.com`）查询 `yahoo.com` 与 `microsoft.com`，可获得权威 DNS 服务器名称如 `ns1.yahoo.com`、`ns1-39.azure-dns.com`（或旧版示例 `NS4.YAHOO.COM`、`NS1.MSFT.NET`）。
- **c. 使用 `nslookup` 查询 A、NS、MX 记录**：
  - 命令示例：
    - `nslookup -type=A www.yahoo.com`
    - `nslookup -type=NS yahoo.com`
    - `nslookup -type=MX yahoo.com`
    - 指定服务器查询：`nslookup -type=A www.yahoo.com ns1.yahoo.com`
  - **典型发现**：向本地 DNS 服务器查询时返回的是**非权威应答（Non-authoritative answer）**（可能来自缓存）；向域的权威服务器查询该域内主机时返回**权威应答**，但向某公司权威服务器查询**外部其他域名**时通常会因关闭递归而被拒绝或仅返回转介。
- **d. 具有多个 IP 地址的 Web 服务器**：大型网站为了负载均衡和容灾，通常为同一主机名配置多个 A/AAAA 记录（例如 `www.baidu.com`、`www.yahoo.com`、`www.google.com` 或 `www.cloudflare.com`）；高校/中小型机构官网通常只有 1 个 IP（若接入 CDN 则可能有多个 IP）。
- **e. ARIN whois 查询 IP 地址范围**：访问 [ARIN Whois](https://whois.arin.net/)（亚太地区大学可查 APNIC）输入大学名称或主站 IP，即可查得该校分配到的 CIDR 网段（例如教材解答中以纽约大学理工学院为例：`128.238.0.0 – 128.238.255.255`）。
- **f. 攻击者的信息侦察（Reconnaissance）**：攻击者可以利用 whois 收集目标机构的**IP 地址段、权威 DNS 服务器、管理员邮箱与域名注册信息**，再结合 `nslookup` 枚举该机构的 Web 服务器、邮件服务器（MX）、子域名及负载均衡架构，从而锁定高价值攻击目标或规划社会工程学/DDoS 攻击。
- **g. 为什么 whois 应当公开**：公开 whois 信息对因特网运维与安全防御同样至关重要——当某台主机遭受来自特定 IP 段的网络攻击、垃圾邮件或路由异常时，受害方和网络管理员可以通过 whois 快速查明攻击源所属的网络运营商或机构并联系其管理员协作处置；同时也有助于域名归属透明化与知识产权纠纷排查。

::::

**来源**　中文翻译第 8 版第 114 页 · 英文第 9 版第 151 页（P17） · 官方 8e 解答第 28–30 页
