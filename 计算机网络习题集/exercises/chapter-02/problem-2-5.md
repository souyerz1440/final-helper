---
title: 习题 P5　HTTP 响应报文首部与报文体解析
short_title: P5 HTTP 响应报文解析
---

[返回第 2 章习题目录](problems.md)

## 题目

下面文本中显示的是来自服务器的回答，以响应习题 P4 中的 HTTP GET 报文。回答下列问题，指出你在下面报文中找到答案的地方。

```http
HTTP/1.1 200 OK<cr><lf>
Date: Tue, 07 Mar 2008 12:39:45 GMT<cr><lf>
Server: Apache/2.0.52 (Fedora)<cr><lf>
Last-Modified: Sat, 10 Dec 2005 18:27:46 GMT<cr><lf>
ETag: "526c3-f22-a88a4c80"<cr><lf>
Accept-Ranges: bytes<cr><lf>
Content-Length: 3874<cr><lf>
Keep-Alive: timeout=max=100<cr><lf>
Connection: Keep-Alive<cr><lf>
Content-Type: text/html; charset=ISO-8859-1<cr><lf>
<cr><lf>
<!doctype html public "-//w3c//dtd html 4.0 transitional//en"><lf>
<html><lf>
<head><lf>
 <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"><lf>
 <meta name="GENERATOR" content="Mozilla/4.79 [en] (Windows NT 5.0; U) [Netscape]"><lf>
 <title>CMPSCI 453 / 591 / NTU-ST550A Spring 2005 homepage</title><lf>
</head><lf>
<much more document text following here (not shown)>
```

a. 服务器能否成功地找到那个文档？该文档提供回答是什么时间？  
b. 该文档最后修改是什么时间？  
c. 文档中被返回的字节有多少？  
d. 文档被返回的前 5 个字节是什么？该服务器同意一条持续连接吗？

::::{dropdown} 查看参考答案与解析

- **a.** **能成功找到文档**。状态行中的状态码 `200` 和原因短语 `OK` 表明服务器成功定位并返回了文档。
  - 提供回答的时间为 **`Tue, 07 Mar 2008 12:39:45 GMT`**（2008 年 3 月 7 日星期二格林尼治时间 12:39:45），见 `Date:` 首部行。
- **b.** 该文档最后修改的时间为 **`Sat, 10 Dec 2005 18:27:46 GMT`**（2005 年 12 月 10 日星期六格林尼治时间 18:27:46），见 `Last-Modified:` 首部行。
- **c.** 文档中被返回的字节数为 **`3874` 字节**，见 `Content-Length: 3874` 首部行。
- **d.** 文档（报文体，紧跟在空行 `<cr><lf><cr><lf>` 之后）被返回的前 5 个字节为 **`<!doc`**（5 个 ASCII 字符）。
  - **服务器同意一条持续连接**，依据是响应首部中包含 `Connection: Keep-Alive`（以及 `Keep-Alive:` 参数行）。

::::

**来源**　中文翻译第 8 版第 112–113 页 · 英文第 9 版第 148–149 页 · 官方 8e 解答第 25 页
