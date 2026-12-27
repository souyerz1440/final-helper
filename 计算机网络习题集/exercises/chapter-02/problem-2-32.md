---
title: 习题 P32　Apache Web 服务器简介、成本与功能
short_title: P32 Apache Web 服务器简介
---

[返回第 2 章习题目录](problems.md)

## 题目

什么是 Apache Web 服务器？它值多少钱？它当前有多少功能？为回答这个问题，你也许要看一下维基百科。

:::{note} 版本差异说明
本题对应英文第 9 版的 **P25**，题干完全一致。
:::

::::{dropdown} 查看参考答案与解析

1. **什么是 Apache Web 服务器**：
   Apache HTTP Server（常简称 **Apache** 或 `httpd`）是由 Apache 软件基金会维护的、世界上历史最悠久且最具影响力的跨平台 Web 服务器软件之一（与 Nginx 齐名），用于接收客户端的 HTTP/HTTPS 请求并返回静态网页或动态生成的 Web 内容。
2. **成本（值多少钱）**：
   **完全免费且开源**，基于宽松的 Apache License 2.0 开源协议发布，任何个人与企业均可免费下载、部署、修改并用于商业环境。
3. **当前核心功能**：
   Apache 采用高度模块化的架构，具备极其丰富的功能，主要包括：
   - **协议与安全支持**：支持 HTTP/1.1、HTTP/2、TLS/SSL（`mod_ssl`）、身份认证与访问控制；
   - **虚拟主机（Virtual Hosting）**：允许单台服务器托管多个不同域名的网站；
   - **反向代理与负载均衡**：通过 `mod_proxy`、`mod_proxy_balancer` 实现反向代理、缓存与集群负载均衡；
   - **URL 重写与内容压缩**：支持正则 URL 重写（`mod_rewrite`）以及 Gzip/Brotli 传输压缩；
   - **动态语言集成**：支持 PHP、Python、Perl、CGI/FastCGI/WSGI 等多种服务器端动态脚本运行环境与自定义日志审计。

::::

**来源**　中文翻译第 8 版第 115 页 · 英文第 9 版第 153 页（P25） · 官方 8e 解答第 36 页
