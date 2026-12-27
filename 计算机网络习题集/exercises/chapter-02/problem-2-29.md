---
title: 习题 P29　为 `UDPClient.py` 绑定固定端口号 5432 的影响分析
short_title: P29 UDPClient 绑定端口 5432 分析
---

[返回第 2 章习题目录](problems.md)

## 题目

假定在 `UDPClient.py` 中在创建套接字后增加了下面一行：

```python
clientSocket.bind(('', 5432))
```

有必要修改 `UDPServer.py` 吗？`UDPClient` 和 `UDPServer` 中的套接字端口号是多少？在变化之前它们是多少？

:::{note} 版本差异说明
本题对应英文第 9 版的 **P23**，题干完全一致。注意：第 8/9 版教材 Python 代码中 `UDPServer.py` 的监听端口为 **`12000`**（官方解答手册中误保留了早期 Java 版本的 `9876`）。
:::

::::{dropdown} 查看参考答案与解析

1. **是否需要修改 `UDPServer.py`？** **不需要（No）**。
   - **原因**：查看 `UDPServer.py` 可知，服务器代码中并没有将客户端端口号“硬编码”。服务器通过 `message, clientAddress = serverSocket.recvfrom(2048)` 自动从收到的 UDP 数据报首部中解包提取出客户端的源 IP 地址和源端口号，随后调用 `sendto(..., clientAddress)` 发回响应。因此，无论客户端使用什么端口号（包括 `5432`），`UDPServer.py` 都能无缝正常工作。
2. **修改前后的套接字端口号对比**：

| 状态 | `UDPClient` 套接字端口号 | `UDPServer` 套接字端口号 |
| --- | --- | --- |
| **修改之前** | 由操作系统自动分配的一个临时空闲端口号 $x$（ephemeral port） | `12000`（Python 版教材代码；旧版 Java 解答为 `9876`） |
| **修改之后** | 显式绑定为 **`5432`** | 保持不变，仍为 `12000` |

::::

**来源**　中文翻译第 8 版第 115 页 · 英文第 9 版第 152 页（P23） · 官方 8e 解答第 35 页
