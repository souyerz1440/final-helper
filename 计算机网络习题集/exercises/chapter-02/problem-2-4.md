---
title: 习题 P4　Wireshark 捕获的 HTTP GET 请求报文解析
short_title: P4 Wireshark HTTP GET 报文解析
---

[返回第 2 章习题目录](problems.md)

## 题目

考虑当浏览器发送一个 HTTP GET 报文时，通过 Wireshark 捕获到下列 ASCII 字符串（即这是一个 HTTP GET 报文的实际内容）。字符 `<cr><lf>` 是回车和换行符。回答下列问题，指出你在下面 HTTP GET 报文中找到答案的地方。

```http
GET /cs453/index.html HTTP/1.1<cr><lf>
Host: gaia.cs.umass.edu<cr><lf>
User-Agent: Mozilla/5.0 (Windows;U; Windows NT 5.1; en-US; rv:1.7.2) Gecko/20040804 Netscape/7.2 (ax) <cr><lf>
Accept: text/xml, application/xml, application/xhtml+xml, text/html;q=0.9, text/plain;q=0.8, image/png,*/*;q=0.5<cr><lf>
Accept-Language: en-us,en;q=0.5<cr><lf>
Accept-Encoding: zip,deflate<cr><lf>
Accept-Charset: ISO-8859-1,utf-8;q=0.7,*;q=0.7<cr><lf>
Keep-Alive: 300<cr><lf>
Connection: keep-alive<cr><lf>
<cr><lf>
```

a. 由浏览器请求的文档的 URL 是什么？  
b. 该浏览器运行的是 HTTP 的何种版本？  
c. 该浏览器请求的是一条非持续连接还是一条持续连接？  
d. 该浏览器所运行的主机的 IP 地址是什么？  
e. 发起该报文的浏览器的类型是什么？在一个 HTTP 请求报文中，为什么需要浏览器类型？

::::{dropdown} 查看参考答案与解析

- **a.** 所请求文档的完整 URL 为 **`http://gaia.cs.umass.edu/cs453/index.html`**。
  - 依据：`Host:` 首部行指明了服务器主机名 `gaia.cs.umass.edu`，而第 1 行请求行中的路径字段指明了对象路径 `/cs453/index.html`。
- **b.** 该浏览器运行的是 **HTTP/1.1**。
  - 依据：第 1 行请求行末尾（第一个 `<cr><lf>` 之前）写明 `HTTP/1.1`。
- **c.** 该浏览器请求的是一条**持续连接（persistent connection）**。
  - 依据：首部行中包含 `Connection: keep-alive`（且 HTTP/1.1 默认使用持续连接）。
- **d.** **仅凭该 HTTP GET 报文无法确定客户端主机的 IP 地址**（这是一道易错/陷阱题）。
  - 依据：应用层的 HTTP 请求报文自身不包含客户端主机的 IP 地址；要获取该 IP 地址，必须查看封装该 TCP 报文段的底层 **IP 数据报首部**中的源 IP 地址字段。
- **e.** 发起该报文的浏览器类型为 **`Mozilla/5.0`**（Netscape 7.2 / Gecko 内核，见 `User-Agent:` 首部行）。
  - 原因：服务器需要获知客户端的浏览器类型（及操作系统、设备形态），以便向不同类型的浏览器返回最适配的版本（例如针对桌面端、移动端或旧版浏览器返回不同排版的 HTML/CSS 或不同格式的多媒体对象）。

::::

**来源**　中文翻译第 8 版第 112 页 · 英文第 9 版第 148 页 · 官方 8e 解答第 24–25 页
