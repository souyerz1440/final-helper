---
title: 习题 P12　基于 TCPServer 搭建简易代理观察浏览器条件 GET 报文
short_title: P12 简易代理观察条件 GET
---

[返回第 2 章习题目录](problems.md)

## 题目

写一个简单的 TCP 程序，使服务器接收来自客户的行并将其打印在服务器的标准输出上。（可以通过修改本书中的 `TCPServer.py` 程序实现上述任务。）编译并执行你的程序。在另一台有浏览器的机器上，设置浏览器的代理服务器为你正在运行服务器程序的机器，同时适当地配置端口号。这时你的浏览器向服务器发送 GET 请求报文，你的服务器应当在其标准输出上显示该报文。使用这个平台来确定你的浏览器是否对本地缓存的对象产生了条件 GET 报文。

:::{note} 版本差异说明
本题对应英文第 9 版的 **P11**，题干完全一致。
:::

::::{dropdown} 查看参考答案与解析

### 1. Python 3 实现代码（修改自 `TCPServer.py`）

```python
from socket import *

serverPort = 12000
serverSocket = socket(AF_INET, SOCK_STREAM)
serverSocket.setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)
serverSocket.bind(('', serverPort))
serverSocket.listen(5)
print(f'The proxy-sniffer server is ready on port {serverPort}...')

try:
    while True:
        connectionSocket, addr = serverSocket.accept()
        request = connectionSocket.recv(4096).decode('utf-8', errors='replace')
        print(f'--- Received from {addr} ---\n{request}\n')
        connectionSocket.close()
finally:
    serverSocket.close()
```

### 2. 实验观察与结论

1. 将浏览器的 HTTP 代理指向运行该脚本的主机 IP 与端口 `12000`；
2. 先在未开代理时正常访问某个支持缓存的 HTTP 网页（如 `http://gaia.cs.umass.edu/wireshark-labs/HTTP-wireshark-file3.html`），使浏览器在本地缓存该对象；
3. 开启代理并刷新该页面，观察服务器控制台打印出的原始 HTTP 请求报文。如果报文中出现了 **`If-Modified-Since:`** 或 **`If-None-Match:`** 首部行，即证明浏览器对本地缓存的对象发出了**条件 GET（Conditional GET）** 请求。

::::

**来源**　中文翻译第 8 版第 113 页 · 英文第 9 版第 150 页（P11） · 官方 8e 解答第 27–28 页
