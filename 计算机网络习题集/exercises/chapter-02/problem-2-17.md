---
title: 习题 P17　RFC 5321 中的 MTA 与垃圾邮件 `Received:` 链路追踪
short_title: P17 MTA 与垃圾邮件追踪
---

[返回第 2 章习题目录](problems.md)

## 题目

阅读用于 SMTP 的 RFC 5321。MTA 代表什么？考虑下面收到的垃圾邮件（从一份真实垃圾邮件修改得到）。假定这封垃圾邮件的唯一始作俑者是恶意的，而其他主机是诚实的，指出产生了这封垃圾邮件的恶意主机。

```text
From - Fri Nov 07 13:41:30 2008
Return-Path: <tennis5@pp33head.com>
Received: from barmail.cs.umass.edu (barmail.cs.umass.edu [128.119.240.3]) by cs.umass.edu (8.13.1/8.12.6) for <hg@cs.umass.edu>; Fri, 7 Nov 2008 13:27:10 -0500
Received: from asusus-4b96 (localhost [127.0.0.1]) by barmail.cs.umass.edu (Spam Firewall) for <hg@cs.umass.edu>; Fri, 7 Nov 2008 13:27:07 -0500 (EST)
Received: from asusus-4b96 ([58.88.21.177]) by barmail.cs.umass.edu for <hg@cs.umass.edu>; Fri, 07 Nov 2008 13:27:07 -0500 (EST)
Received: from [58.88.21.177] by inbnd55.exchangeddd.com; Sat, 8 Nov 2008 01:27:07 +0700
From: "Jonny" <tennis5@pp33head.com>
To: <hg@cs.umass.edu>
Subject: How to secure your savings
```

:::{note} 版本差异说明
本题对应英文第 9 版的 **P16**，题干完全一致。
:::

::::{dropdown} 查看参考答案与解析

1. **MTA 的含义**：MTA 代表**邮件传输代理（Mail Transfer Agent）**，即负责使用 SMTP 协议在因特网上接收、中继和投递电子邮件的邮件服务器软件/主机。
2. **恶意始作俑者主机**：**`asusus-4b96`（IP 地址为 `58.88.21.177`）**。
3. **推理分析**：
   - 电子邮件的 `Received:` 首部行是**自底向上**按时间顺序逐跳追加的，每一台诚实的 MTA 在收到邮件时都会如实记录“从哪台上游主机收到（`from ...`）”以及“由自己接收（`by ...`）”。
   - 从最顶部（收件人本地诚实服务器 `cs.umass.edu`）向下回溯：
     1. `cs.umass.edu` 从 `barmail.cs.umass.edu` 收到该邮件；
     2. `barmail.cs.umass.edu`（垃圾邮件防火墙）经内部环回处理后，确认它是直接从 **`asusus-4b96 ([58.88.21.177])`** 收到该邮件的；
     3. 而最底部那一条 `Received: from [58.88.21.177] by inbnd55.exchangeddd.com` 声称是发给了 `inbnd55.exchangeddd.com`，与上面诚实服务器 `barmail.cs.umass.edu` 记录的直接来源 `[58.88.21.177]` 链条断裂（`asusus-4b96` 没有诚实报告它的上游，而是伪造了一条虚假的底层 `Received:` 首部）。
   - 在“仅有始作俑者不诚实”的假设下，产生这封垃圾邮件的恶意主机必然是 **`asusus-4b96 ([58.88.21.177])`**。

::::

**来源**　中文翻译第 8 版第 114 页 · 英文第 9 版第 151 页（P16） · 官方 8e 解答第 28 页
