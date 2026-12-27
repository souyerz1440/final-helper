---
title: 习题 P28　TCP 与 UDP 客户端/服务器启动顺序及端口不匹配实验
short_title: P28 TCP/UDP 启动顺序与端口实验
---

[返回第 2 章习题目录](problems.md)

## 题目

在一台主机上安装并编译 `TCPClient` 和 `UDPClient` Python 程序，在另一台主机上安装并编译 `TCPServer` 和 `UDPServer` 程序。

a. 假设你在运行 `TCPServer` 之前运行 `TCPClient`，将发生什么现象？为什么？  
b. 假设你在运行 `UDPServer` 之前运行 `UDPClient`，将发生什么现象？为什么？  
c. 如果你对客户端和服务器端使用了不同的端口，将发生什么现象？

:::{note} 版本差异说明
本题对应英文第 9 版的 **P22**，题干完全一致。
:::

::::{dropdown} 查看参考答案与解析

- **a. 先运行 `TCPClient` 再运行 `TCPServer`**：
  - **现象**：`TCPClient` 启动后会立即报错退出（例如抛出 `ConnectionRefusedError: [Errno 111] Connection refused`），无法建立 TCP 连接。
  - **原因**：`TCPClient` 在等待用户输入之前就立即调用了 `clientSocket.connect((serverName, serverPort))` 向目标端口发起 TCP 三次握手；此时 `TCPServer` 尚未运行并监听该端口，目标主机操作系统直接返回 TCP RST 拒绝连接。
- **b. 先运行 `UDPClient` 再运行 `UDPServer`**：
  - **现象**：`UDPClient` 可以正常启动并停留在 `input('Input lowercase sentence:')` 等待键盘输入。如果在用户按下回车发送数据之前启动 `UDPServer`，随后输入句子并回车，通信将**完全正常完成**；即使发送时 `UDPServer` 仍未启动，发送操作本身也不会报错，客户端只会一直阻塞在 `recvfrom()` 等待回复（或收到 ICMP 端口不可达错误）。
  - **原因**：UDP 是无连接协议，`UDPClient` 启动时不与服务器进行任何握手。
- **c. 客户端与服务器端使用不同的端口号**：
  - **TCP 情形**：客户端尝试与服务器主机上错误的（未监听或运行其他服务的）端口建立连接，触发连接被拒（`ConnectionRefusedError`）或协议通信错误。
  - **UDP 情形**：客户端发送的数据报被投递到服务器主机上错误的端口而被丢弃，`UDPServer` 永远收不到该报文，而 `UDPClient` 会无限期阻塞等待响应（或收到 ICMP 差错）。

::::

**来源**　中文翻译第 8 版第 115 页 · 英文第 9 版第 152 页（P22） · 官方 8e 解答第 34–35 页
