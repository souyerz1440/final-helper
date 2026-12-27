window.KC_CH02 = {
  "2.1": {
    title: "2.1 节知识点自测：网络应用原理",
    questions: [
      {
        title: "客户-服务器体系结构（Client-Server）",
        type: "multi",
        prompt: "下列哪些特征属于<b>客户-服务器（client-server）</b>网络应用体系结构（与 P2P 体系结构相对）？（提示：多选题）",
        options: [
          { text: "HTTP 使用了这种应用程序体系结构。", correct: true },
          { text: "一个进程既向它联系的进程请求服务，又向联系它的其他进程提供服务。", correct: false },
          { text: "存在一台具有众所周知的固定 IP 地址的服务器。", correct: true },
          { text: "不存在总是打开（always-on）的服务器。", correct: false },
          { text: "存在一台总是打开（always-on）的服务器。", correct: true }
        ],
        explanation: "客户-服务器体系结构的核心特征是存在总是打开且具有固定/众所周知 IP 地址的服务器（如 Web 服务器），HTTP、SMTP、FTP 等均采用此结构；而对等方既请求服务又提供服务、不依赖常开服务器属于 P2P 体系结构的特征。"
      },
      {
        title: "对等体系结构（P2P）",
        type: "multi",
        prompt: "下列哪些特征属于<b>对等（P2P）</b>网络应用体系结构（与客户-服务器体系结构相对）？（提示：多选题）",
        options: [
          { text: "存在一台具有众所周知的固定 IP 地址的服务器。", correct: false },
          { text: "HTTP 使用了这种应用程序体系结构。", correct: false },
          { text: "一个进程既向它联系的进程请求服务，又向联系它的其他进程提供服务。", correct: true },
          { text: "不存在总是打开（always-on）的中心服务器。", correct: true },
          { text: "存在一台总是打开（always-on）的服务器。", correct: false }
        ],
        explanation: "在纯粹的 P2P 体系结构中，没有总是打开的中心服务器，任意一对间歇连接的主机（对等方）可以直接通信，每个对等方既可以向其他对等方请求服务，也可以向其他对等方提供服务。"
      },
      {
        title: "UDP 提供的运输层服务",
        type: "multi",
        prompt: "当应用程序使用 <b>UDP 套接字</b>时，UDP 为该应用程序提供哪些运输层服务？（勾选所有适用项）",
        options: [
          { text: "无丢失数据传输：可靠地将所有数据传送到接收方，能够从路由器缓存溢出引起的丢包中恢复。", correct: false },
          { text: "拥塞控制：控制发送方的发送速率，使网络中的链路不会过载。", correct: false },
          { text: "流量控制：确保发送方不会发送过快而导致接收方缓存溢出。", correct: false },
          { text: "实时交付：保证数据在规定的时间上限内送达接收方。", correct: false },
          { text: "吞吐量保证：套接字可配置为在发送方和接收方之间提供最低吞吐量保证。", correct: false },
          { text: "尽力而为（best-effort）服务：尽最大努力将数据交付至目的地，但不保证任何特定数据段一定能到达。", correct: true }
        ],
        explanation: "UDP 是轻量级、无连接的不可靠运输协议，仅提供尽力而为交付服务，不提供可靠数据传输、流量控制、拥塞控制、定时保证或吞吐量保证。"
      },
      {
        title: "TCP 提供的运输层服务",
        type: "multi",
        prompt: "当应用程序使用 <b>TCP 套接字</b>时，TCP 为该应用程序提供哪些运输层服务？（勾选所有适用项）",
        options: [
          { text: "尽力而为（best-effort）服务：不保证任何特定报文段一定能到达目的地。", correct: false },
          { text: "无丢失数据传输：可靠地将所有数据传送到接收方，能从路由器缓存溢出引起的丢包中恢复。", correct: true },
          { text: "拥塞控制：调控发送方速率，避免所有发送方共同发送超过网络链路承受能力的数据。", correct: true },
          { text: "流量控制：确保发送方不会发送过快而导致接收方缓存溢出。", correct: true },
          { text: "实时交付：保证数据在规定时间上限内送达接收方。", correct: false },
          { text: "吞吐量保证：保证发送方与接收方之间维持最低吞吐量。", correct: false }
        ],
        explanation: "TCP 提供面向连接的可靠无丢失数据传输、流量控制和拥塞控制；但因特网中的 TCP 同样无法提供硬性的实时定时保证或最低吞吐量保证。"
      }
    ]
  },

  "2.2": {
    title: "2.2 节知识点自测：Web 和 HTTP",
    questions: [
      {
        title: "“HTTP 是无状态的”含义",
        type: "multi",
        prompt: "当我们说<b>“HTTP 是无状态的（stateless）”</b>时，这是什么意思？（假定不使用 cookie，勾选所有适用项）",
        options: [
          { text: "HTTP 服务器不记得之前与该 HTTP 客户交互过程中发生的任何事情。", correct: true },
          { text: "当一台 HTTP 服务器宕机不可用时，我们这样称呼它。", correct: false },
          { text: "HTTP 客户不记得之前与任何 HTTP 服务器交互过程中发生的任何事情。", correct: false },
          { text: "HTTP 客户不记得它曾经交互过的服务器身份。", correct: false },
          { text: "HTTP 协议在任何国家都没有取得许可。", correct: false }
        ],
        explanation: "“HTTP 是无状态的”特指 HTTP 服务器本身不保存关于客户的任何历史状态信息：即使同一客户在几秒内连续两次请求同一对象，服务器也会完全独立地重新响应。"
      },
      {
        title: "HTTP Cookie 的用途",
        type: "single",
        prompt: "HTTP <b>cookie</b> 的用途是什么？",
        options: [
          { text: "用于向 HTTP 服务器伪造客户端身份。", correct: false },
          { text: "是服务器使用的一个编码，随客户的 HTTP 请求携带，用于访问服务器先前保存的与“该个人”交互的信息。（提示：注意区分浏览器与个人）", correct: false },
          { text: "像餐后甜点一样，在事务结束时用于标识本次通信结束。", correct: false },
          { text: "是客户端用来向 HTTP 服务器验证个人身份的密码。", correct: false },
          { text: "是服务器使用的一个编码，随客户的 HTTP 请求携带，用于访问服务器先前保存的与“该 Web 浏览器”交互的信息。（提示：注意区分浏览器与个人）", correct: true }
        ],
        explanation: "Cookie 存储在特定的 Web 浏览器中，服务器通过请求中携带的 cookie 值识别出的是“同一个浏览器”而非绝对意义上的“同一个人”（多人可能共用同一浏览器，同一人也可能使用多个浏览器）。"
      },
      {
        title: "HTTP GET 报文的作用",
        type: "single",
        prompt: "<b>HTTP GET</b> 报文的目的是什么？",
        options: [
          { text: "Web 客户用它向 Web 服务器提交并发布一个新对象。", correct: false },
          { text: "Web 服务器用它向 Web 客户索取下一个请求。", correct: false },
          { text: "Web 客户用它请求 Web 服务器将指定的对象发送给客户。", correct: true },
          { text: "Web 服务器用它向 Web 客户查询客户身份。", correct: false }
        ],
        explanation: "HTTP GET 是最常用的请求方法，由浏览器（客户）发往 Web 服务器，请求服务器返回 URL 所标识的 Web 对象。"
      },
      {
        title: "条件 HTTP GET（Conditional GET）",
        type: "single",
        prompt: "<b>条件 HTTP GET</b> 请求报文的目的是什么？",
        options: [
          { text: "仅当服务器未过载时，才允许服务器向客户发送所请求的对象。", correct: false },
          { text: "仅当客户获得授权时，才允许服务器向客户发送所请求的对象。", correct: false },
          { text: "仅当所请求的对象自服务器上次将其发给客户以来发生过修改时，服务器才重新发送该对象。", correct: true },
          { text: "仅当客户此前从未请求过该对象时，服务器才向客户发送该对象。", correct: false }
        ],
        explanation: "条件 GET 在请求首部中携带 If-Modified-Since 字段；若对象自该时间后未修改，服务器只需返回不包含报文体的 304 Not Modified，从而节省带宽并减少传输时延。"
      },
      {
        title: "HTTP GET 报文详解（1）",
        type: "single",
        prompt: `假定某客户向 Web 服务器 <code>gaia.cs.umass.edu</code> 发送如下 HTTP GET 请求报文：<pre style="background:#f8fafc;padding:10px;border-radius:6px;overflow-x:auto;font-size:12px;">GET /kurose_ross_sandbox/interactive/quotation2.htm HTTP/1.1
Host: gaia.cs.umass.edu
Accept: text/plain, text/html, text/xml, image/jpeg, image/gif, audio/mpeg, audio/mp4, video/wmv, video/mp4,
Accept-Language: en-us, en-gb;q=0.1, en;q=0.7, fr, fr-ch, da, de, fi
If-Modified-Since: Wed, 09 Sep 2020 16:06:01 -0700
User Agent: Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/535.11 (KHTML, like Gecko) Chrome/17.0.963.56 Safari/535.11</pre>该客户使用的 HTTP 版本是多少？`,
        options: [
          { text: "1.1", correct: true },
          { text: "2", correct: false },
          { text: "1", correct: false },
          { text: "2.1", correct: false }
        ],
        explanation: "请求行末尾明确写着 <code>HTTP/1.1</code>，表明客户运行的是 HTTP 1.1 版本。"
      },
      {
        title: "HTTP GET 报文详解（2）",
        type: "single",
        prompt: `继续观察上一题中的同一份 HTTP GET 请求报文，重点查看语言首部行：<pre style="background:#f8fafc;padding:10px;border-radius:6px;overflow-x:auto;font-size:12px;">Accept-Language: en-us, en-gb;q=0.1, en;q=0.7, fr, fr-ch, da, de, fi</pre>在下列可接受的语言中，客户<b>最不偏好</b>接收哪种语言的响应？`,
        options: [
          { text: "美式英语（US English，en-us）", correct: false },
          { text: "英式英语（United Kingdom English，en-gb）", correct: true },
          { text: "印地语（Hindi）", correct: false },
          { text: "波斯语（Farsi）", correct: false },
          { text: "法语（French）", correct: false },
          { text: "西班牙语（Spanish）", correct: false },
          { text: "中文普通话（Mandarin）", correct: false },
          { text: "芬兰语（Finnish）", correct: false }
        ],
        explanation: "在 <code>Accept-Language</code> 首部中，未标明质量因子 q 的语言默认 q=1.0；而 <code>en-gb;q=0.1</code> 的权重最低（0.1），低于 <code>en;q=0.7</code> 和其余默认 1.0 的语言，因此最不偏好的是英式英语（en-gb）。"
      },
      {
        title: "HTTP GET 报文详解（3）",
        type: "single",
        prompt: `继续观察该 HTTP GET 请求报文，其中包含首部行：<pre style="background:#f8fafc;padding:10px;border-radius:6px;overflow-x:auto;font-size:12px;">If-Modified-Since: Wed, 09 Sep 2020 16:06:01 -0700</pre>客户本地是否已经缓存了所请求对象的副本？`,
        options: [
          { text: "是，因为这是一个包含 If-Modified-Since 字段的条件 GET 请求。", correct: true },
          { text: "首部中没有足够的信息来回答该问题。", correct: false },
          { text: "是，因为使用了 HTTP/1.1。", correct: false },
          { text: "否，如果对象已在缓存中，客户就不会再请求该对象。", correct: false }
        ],
        explanation: "只有当客户（或缓存器）本地已经保存了该对象的历史副本时，才会在请求中附上 <code>If-Modified-Since</code> 首部行以向服务器核验副本是否仍然新鲜。"
      },
      {
        title: "HTTP 响应报文详解",
        type: "single",
        prompt: `假定服务器向客户发送如下 HTTP 响应报文：<pre style="background:#f8fafc;padding:10px;border-radius:6px;overflow-x:auto;font-size:12px;">HTTP/1.0 200 OK
Date: Wed, 09 Sep 2020 23:46:21 +0000
Server: Apache/2.2.3 (CentOS)
Last-Modified: Wed, 09 Sep 2020 23:51:41 +0000
ETag: 17dc6-a5c-bf716880
Content-Length: 418
Connection: Close
Content-type: image/html</pre>发送完这条响应报文后，Web 服务器会关闭 TCP 连接吗？`,
        options: [
          { text: "响应报文中没有足够的信息来判断。", correct: false },
          { text: "会，因为使用的是 HTTP/1.0（且带有 Connection: Close），TCP 连接不会保持持续打开。", correct: true },
          { text: "会，因为 HTTP 响应表明 GET 请求只请求了一个对象。", correct: false },
          { text: "不会，服务器会将连接保持为持续 HTTP 连接。", correct: false }
        ],
        explanation: "HTTP/1.0 默认采用非持续连接，且首部中明确写明 <code>Connection: Close</code>，因此服务器发送完该响应报文后会关闭 TCP 连接。"
      },
      {
        title: "为什么要使用 Web 缓存？",
        type: "multi",
        prompt: "使用 <b>Web 缓存器（Web cache）</b>具有下列哪些优势？（提示：多选题）",
        options: [
          { text: "若缓存器位于客户所在的机构网络内，缓存可显著减少从外部进入该机构接入链路的带宽消耗。", correct: true },
          { text: "缓存可以让初始服务器更精确地追踪哪些客户正在请求和接收哪些 Web 对象。", correct: false },
          { text: "若缓存器位于客户所在的机构网络内，页面从近处缓存加载而非远处初始服务器加载，通常能加快页面加载速度。", correct: true },
          { text: "总体而言，缓存需要更少的设备/主机来满足 Web 请求，从而节省服务器与缓存硬件成本。", correct: false }
        ],
        explanation: "在机构局域网内部署 Web 缓存器既能缩短用户的响应时间，又能大幅降低机构接入链路上的外部流量；但缓存反而会减少初始服务器直接看到的请求，且需要额外购置/部署缓存设备。"
      },
      {
        title: "HTTP/2 与 HTTP/1.1 的对比",
        type: "multi",
        prompt: "与 HTTP/1.1 相比，<b>HTTP/2</b> 引入了以下哪些改进？（提示：多选题）",
        options: [
          { text: "HTTP/2 引入了大量全新的 HTTP 方法和状态码。", correct: false },
          { text: "HTTP/2 允许将大对象拆分为较小的帧，并与较小对象的帧交错传输，从而避免大对象阻塞排在其后的小对象（缓解队首阻塞）。", correct: true },
          { text: "HTTP/2 允许在持续连接上按照客户指定的优先级顺序发送对象。", correct: true },
          { text: "HTTP/2 本身通过内置运输层安全（TLS）提供增强安全性。", correct: false }
        ],
        explanation: "HTTP/2 保留了 HTTP/1.1 的语义（方法、状态码、首部字段），其核心改进在于二进制分帧、同一连接上的帧交错复用以缓解 HOL 阻塞，以及请求优先级调度与服务器推送等机制。"
      },
      {
        title: "HTTP 响应报文包含哪些信息？",
        type: "multi",
        prompt: "下列哪些信息会出现在服务器的应用层 <b>HTTP 响应报文</b>中？（勾选所有适用项）",
        options: [
          { text: "Web 服务器的主机名（例如 gaia.cs.umass.edu）", correct: false },
          { text: "与状态码对应的原因短语（response phrase，如 OK）", correct: true },
          { text: "序号（sequence number）", correct: false },
          { text: "状态码（response code，如 200、404）", correct: true },
          { text: "服务器的 IP 地址", correct: false },
          { text: "校验和（checksum）", correct: false }
        ],
        explanation: "HTTP 响应报文的状态行包含协议版本、状态码及原因短语（如 <code>HTTP/1.1 200 OK</code>）。序号与校验和属于运输层 TCP 首部，IP 地址属于网络层 IP 首部，主机名 <code>Host:</code> 出现在 HTTP 请求报文中。"
      },
      {
        title: "If-Modified-Since 首部字段的作用",
        type: "single",
        prompt: "HTTP GET 请求报文中的 <b>If-Modified-Since</b> 字段有什么作用？",
        options: [
          { text: "允许服务器通知客户应该缓存该对象。", correct: false },
          { text: "向服务器表明客户希望获取该对象，并告知浏览器将该对象缓存到何时。", correct: false },
          { text: "通知 HTTP 缓存器从服务器获取完整对象并缓存至指定时间。", correct: false },
          { text: "指示服务器若该对象自指定时间起未被修改，就用 GET 附带的新版本替换它。", correct: false },
          { text: "向服务器表明客户此前通过 GET 缓存了该对象，并告知其缓存（上次修改）的时间戳。", correct: true }
        ],
        explanation: "<code>If-Modified-Since</code> 由客户/缓存器放在条件 GET 请求中，用于向服务器说明自己手中已有该对象的旧副本及其修改时间戳，请服务器仅在对象更新后才回传实体内容。"
      },
      {
        title: "Cookie 值的本质",
        type: "single",
        prompt: "HTTP GET 请求中携带的 <b>cookie 值</b>起什么作用？",
        options: [
          { text: "cookie 值是与该 GET 请求关联的用户电子邮件地址的编码。", correct: false },
          { text: "cookie 值编码了客户希望服务器返回的响应格式。", correct: false },
          { text: "cookie 值直接编码了用户为该网站设置的全部默认偏好。", correct: false },
          { text: "cookie 值指明了用户希望本次请求使用 HTTP/1.0、HTTP/1.1 还是 HTTP/2。", correct: false },
          { text: "cookie 值本身并没有固定语义，它只是 Web 服务器在先前交互中返回给该客户的一个标识值。", correct: true }
        ],
        explanation: "对协议本身而言，cookie 值只是一个由服务器生成并下发的不透明标识符（通常对应服务器后端数据库的一条记录），浏览器在后续请求中原样带回即可。"
      },
      {
        title: "HTTP GET 缓存判断（进阶巩固）",
        type: "single",
        prompt: `若客户发出的 HTTP GET 请求报文中包含 <code>If-Modified-Since: Wed, 09 Sep 2020 16:06:01 -0700</code>，客户是否拥有所请求对象的缓存副本？`,
        options: [
          { text: "是，因为这是一个条件 GET（conditional GET）。", correct: true },
          { text: "否，如果对象已缓存，客户根本不会发起请求。", correct: false },
          { text: "信息不足，无法回答该问题。", correct: false }
        ],
        explanation: "浏览器或代理缓存为了验证本地副本是否过期，会发送带 <code>If-Modified-Since</code> 的条件 GET 请求；因此出现该首部即说明本地已有缓存副本。"
      },
      {
        title: "HTTP 响应之后连接的状态",
        type: "single",
        prompt: `若服务器返回的响应状态行为 <code>HTTP/1.0 200 OK</code> 且首部包含 <code>Connection: Close</code>，发送完该响应后 Web 服务器会关闭 TCP 连接吗？`,
        options: [
          { text: "信息不足，无法回答该问题。", correct: false },
          { text: "会，因为这是 HTTP/1.0（非持续连接）。", correct: true },
          { text: "不会，这是一条持续连接，服务器会保持 TCP 连接打开。", correct: false }
        ],
        explanation: "HTTP/1.0 采用非持续连接模式，每次请求-响应完成后服务器即关闭底层的 TCP 连接。"
      }
    ]
  },

  "2.3": {
    title: "2.3 节知识点自测：因特网中的电子邮件",
    questions: [
      {
        title: "电子邮件 SMTP 握手时延",
        type: "single",
        img: "kc_2_3_1_2.3.1.jpg",
        prompt: "如下图所示，从邮件客户首次联系邮件服务器（发起 TCP 会话）开始，到完成所有必需的初始 TCP 和 SMTP 握手、客户可以开始发送邮件正文为止，一共经历了多少个 <b>RTT</b>？",
        options: [
          { text: "3", correct: true },
          { text: "2", correct: false },
          { text: "2.5", correct: false },
          { text: "1", correct: false },
          { text: "0", correct: false }
        ],
        explanation: "从 TCP 建连（1 个 RTT，含服务器 220 问候）到 SMTP 应用层握手交互（HELO/250、MAIL FROM/250、RCPT TO/250、DATA/354，按图示简化模型共 3 个 RTT）后，客户才开始发送邮件正文。"
      },
      {
        title: "HTTP 与 SMTP 对比（仅适用于 HTTP）",
        type: "multi",
        prompt: "以下哪些特性<b>仅适用于 HTTP</b>（而不适用于 SMTP）？（勾选所有适用项）",
        options: [
          { text: "使用 CRLF.CRLF 表示报文结束。", correct: false },
          { text: "主要作为“客户拉取（client pull）”协议运行。", correct: true },
          { text: "使用服务器端口 25。", correct: false },
          { text: "使用空行（CRLF）标识请求首部的结束。", correct: true },
          { text: "能够使用持续 TCP 连接传输多个对象。", correct: false },
          { text: "采用 ASCII 命令/响应交互和状态码。", correct: false },
          { text: "使用服务器端口 80。", correct: true },
          { text: "主要作为“客户推送（client push）”协议运行。", correct: false }
        ],
        explanation: "HTTP 是拉取（pull）协议、默认使用端口 80、使用空行分隔首部与报文体；而 SMTP 是推送（push）协议、使用端口 25、使用独立行句点 <code>CRLF.CRLF</code> 结束邮件正文。两者都使用 ASCII 命令/响应及状态码，且都支持持续 TCP 连接。"
      },
      {
        title: "HTTP 与 SMTP 对比（仅适用于 SMTP）",
        type: "multi",
        prompt: "以下哪些特性<b>仅适用于 SMTP</b>（而不适用于 HTTP）？（勾选所有适用项）",
        options: [
          { text: "使用服务器端口 25。", correct: true },
          { text: "使用服务器端口 80。", correct: false },
          { text: "使用 CRLF.CRLF 表示报文结束。", correct: true },
          { text: "主要作为“客户拉取（client pull）”协议运行。", correct: false },
          { text: "主要作为“客户推送（client push）”协议运行。", correct: true },
          { text: "采用 ASCII 命令/响应交互和状态码。", correct: false },
          { text: "使用空行（CRLF）标识请求首部的结束。", correct: false },
          { text: "能够使用持续 TCP 连接传输多个对象。", correct: false }
        ],
        explanation: "SMTP 独有的特征包括：服务器端口 25、推送（push）协议以及用单独一行的句点 <code>CRLF.CRLF</code> 标志邮件报文体结束。"
      },
      {
        title: "HTTP 与 SMTP 对比（两者共有）",
        type: "multi",
        prompt: "以下哪些特性<b>同时适用于 HTTP 和 SMTP</b>？（勾选所有适用项）",
        options: [
          { text: "能够使用持续 TCP 连接传输多个对象。", correct: true },
          { text: "采用 ASCII 命令/响应交互和状态码。", correct: true },
          { text: "使用 CRLF.CRLF 表示报文结束。", correct: false },
          { text: "主要作为“客户拉取（client pull）”协议运行。", correct: false },
          { text: "主要作为“客户推送（client push）”协议运行。", correct: false },
          { text: "使用空行（CRLF）标识请求首部的结束。", correct: false }
        ],
        explanation: "HTTP 与 SMTP 均运行在 TCP 之上，均支持在一条持续 TCP 连接上传输多个对象（邮件或 Web 对象），且均采用可读的 ASCII 命令/响应交互及数字状态码。"
      },
      {
        title: "电子邮件协议功能配对",
        type: "match",
        prompt: "请将下列电子邮件传输功能与实现该功能的协议名称进行配对。",
        choices: [
          "SMTP",
          "SMTP 和 IMAP 均不执行此操作",
          "IMAP"
        ],
        prompts: [
          "将电子邮件从邮件客户端推送到邮件服务器。",
          "从一台邮件服务器拉取邮件到另一台邮件服务器。",
          "从邮件服务器将电子邮件拉取到邮件客户端。"
        ],
        answers: [0, 1, 2],
        explanation: "配对关系：客户端推送邮件至服务器 → A（SMTP）；邮件服务器之间是推送而非拉取（使用 SMTP 推送），因此“拉取”→ B（SMTP 和 IMAP 均不执行此操作）；客户端从服务器拉取邮件 → C（IMAP）。"
      }
    ]
  },

  "2.4": {
    title: "2.4 节知识点自测：DNS：因特网的目录服务",
    questions: [
      {
        title: "DNS 服务器层次结构功能配对",
        type: "match",
        prompt: "请将下列 DNS 功能描述与 DNS 层次结构中对应的服务器类型进行配对。",
        choices: [
          "根 DNS 服务器（DNS root servers）",
          "本地 DNS 服务器（Local DNS server）",
          "顶级域服务器（TLD servers）",
          "权威 DNS 服务器（Authoritative DNS server）"
        ],
        prompts: [
          "为机构内部命名主机提供权威的主机名到 IP 地址映射。",
          "充当本地主机的代理，通过联系其他 DNS 服务器来回答本地主机的 DNS 查询。",
          "负责特定顶级域（如 .com、.edu），知道如何联系对应的权威域名服务器。",
          "位于 DNS 层次结构的最高层，知道如何找到负责给定顶级域（如 .com、.edu）的服务器。"
        ],
        answers: [3, 1, 2, 0],
        explanation: "配对关系：提供机构主机权威映射 → D（权威 DNS 服务器）；代理本地主机查询 → B（本地 DNS 服务器）；负责 .com/.edu 等域并指向权威服务器 → C（TLD 服务器）；最高层指向 TLD → A（根 DNS 服务器）。"
      },
      {
        title: "为什么 DNS 要使用缓存？",
        type: "multi",
        prompt: "在本地 DNS 域名服务器中进行<b>缓存（caching）</b>有哪些价值？（勾选所有适用项）",
        options: [
          { text: "当本地缓存命中时，无需向根/TLD/权威服务器发包，从而减轻 DNS 系统其他部分的负载。", correct: true },
          { text: "当查询结果命中本地缓存时，能够显著加快解析响应速度。", correct: true },
          { text: "DNS 缓存使本地服务器能够同时充当多个机构的权威域名服务器。", correct: false },
          { text: "DNS 缓存为来自本地 DNS 缓存的请求提供对根服务器的优先访问权。", correct: false }
        ],
        explanation: "DNS 缓存的两大核心收益是：大幅降低查询时延（本地直接返回），以及显著减轻根服务器、TLD 服务器和权威服务器的查询压力。"
      },
      {
        title: "DNS Type A 资源记录的内容",
        type: "multi",
        prompt: "DNS 数据库中的 <b>A 类（Type A）</b>资源记录保存什么信息？（勾选所有适用项）",
        options: [
          { text: "一个域名以及与该域名关联的 SMTP 邮件服务器名。", correct: false },
          { text: "一个域名以及该域权威域名服务器的名称。", correct: false },
          { text: "一个主机名及其对应的 IP 地址。", correct: true },
          { text: "一台服务器的别名及其规范（真实）主机名。", correct: false }
        ],
        explanation: "A 类记录提供标准的主机名到 IPv4 地址映射；MX 记录映射邮件服务器名，NS 记录映射域权威服务器名，CNAME 记录映射别名到规范主机名。"
      },
      {
        title: "DNS 缓存实战（1）：哪些请求耗时 8 个时间单位？",
        type: "multi",
        img: "kc_2_4_4_2.4.4.jpg",
        prompt: `假定本地 DNS 服务器将来自根、TLD 和权威 DNS 服务器的所有信息都缓存 <b>20 个时间单位</b>，初始缓存为空，全部采用迭代查询，且每次主机与服务器或服务器与服务器之间的单向传输耗时 1 个时间单位（1 次往返 = 2 个时间单位）。本地主机在以下时刻发起域名解析请求：<ul><li><b>t=0</b>：解析 <code>gaia.cs.umass.edu</code></li><li><b>t=1</b>：解析 <code>icann.org</code></li><li><b>t=5</b>：解析 <code>cs.umd.edu</code></li><li><b>t=10</b>：再次解析 <code>gaia.cs.umass.edu</code></li><li><b>t=12</b>：解析 <code>cs.mit.edu</code></li><li><b>t=30</b>：再次解析 <code>gaia.cs.umass.edu</code></li></ul>请问哪些请求需要 <b>8 个时间单位</b>（即 4 次往返：本地 + 根 + TLD + 权威）才能完成解析？`,
        options: [
          { text: "t=0 时的请求", correct: true },
          { text: "t=10 时的请求", correct: false },
          { text: "t=1 时的请求", correct: true },
          { text: "t=5 时的请求", correct: false },
          { text: "t=12 时的请求", correct: false },
          { text: "t=30 时的请求", correct: true }
        ],
        explanation: "t=0 时缓存全空，需访问根、.edu TLD、umass 权威（4 次往返 = 8 单位）；t=1 时解析 .org 域，缓存中尚无 .org TLD，需 8 单位；t=30 时，t=0 缓存的 .edu TLD 与 gaia.cs.umass.edu 均已超过 20 单位TTL 而过期（且 t=12 只是复用旧的 .edu TLD，未刷新其 20 单位 TTL，到 t=30 时已在 t=23 左右过期），因此需重新查根、TLD 和权威，耗时 8 单位。"
      },
      {
        title: "DNS 缓存实战（2）：哪些请求耗时 6 个时间单位？",
        type: "multi",
        img: "kc_2_4_5_2.4.4.jpg",
        prompt: "沿用上一题的相同场景与 6 次请求时间点（缓存 TTL = 20 个时间单位，每次往返耗时 2 个时间单位）。请问哪些请求需要 <b>6 个时间单位</b>（即 3 次往返：跳过根服务器，直接查 TLD + 权威）才能完成解析？",
        options: [
          { text: "t=0 时的请求", correct: false },
          { text: "t=30 时的请求", correct: false },
          { text: "t=1 时的请求", correct: false },
          { text: "t=10 时的请求", correct: false },
          { text: "t=5 时的请求", correct: true },
          { text: "t=12 时的请求", correct: true }
        ],
        explanation: "t=5（解析 cs.umd.edu）和 t=12（解析 cs.mit.edu）时，本地 DNS 缓存中已有 t=0 获得的 .edu TLD 服务器记录且未过期，因此只需跳过根服务器，依次查 .edu TLD 和对应学校权威服务器，共 3 次往返 = 6 个时间单位。"
      },
      {
        title: "DNS 缓存实战（3）：哪些请求耗时 2 个时间单位？",
        type: "multi",
        img: "kc_2_4_6_2.4.4.jpg",
        prompt: "沿用上一题的相同场景与 6 次请求时间点。请问哪些请求只需要 <b>2 个时间单位</b>（即 1 次往返：本地 DNS 缓存直接命中）即可完成解析？",
        options: [
          { text: "t=10 时的请求", correct: true },
          { text: "t=5 时的请求", correct: false },
          { text: "t=12 时的请求", correct: false },
          { text: "t=1 时的请求", correct: false },
          { text: "t=0 时的请求", correct: false },
          { text: "t=30 时的请求", correct: false }
        ],
        explanation: "t=10 时再次解析 gaia.cs.umass.edu，该记录在 t=0 解析后已缓存在本地 DNS 服务器中（TTL=20，尚未过期），因此本地 DNS 直接返回结果，仅耗时 1 次往返 = 2 个时间单位。"
      },
      {
        title: "本地 DNS 服务器的性质",
        type: "multi",
        prompt: "勾选下列所有正确描述<b>本地 DNS 服务器（local DNS server）</b>性质的选项：",
        options: [
          { text: "本地 DNS 服务器中保存的某远程主机记录有时可能与其权威服务器中的最新记录不同。", correct: true },
          { text: "与每次都遍历 DNS 层次结构相比，本地 DNS 服务器（借助缓存）能够缩短本地主机体验到的域名解析时间。", correct: true },
          { text: "本地 DNS 服务器只保存主机名到 IP 的映射记录，不保存 MX 等其他类型的 DNS 记录。", correct: false },
          { text: "只有当本地主机自己无法通过迭代或递归查询解析域名时，才会联系本地 DNS 服务器。", correct: false }
        ],
        explanation: "由于缓存存在 TTL 延迟，若权威服务器修改了记录，本地缓存过期前可能与权威记录暂时不一致；本地 DNS 缓存能显著加速解析，且可缓存 A、NS、MX、CNAME 等各类记录；主机发起 DNS 解析时总是首先联系本地 DNS 服务器。"
      },
      {
        title: "权威 DNS 服务器的角色",
        type: "multi",
        prompt: "<b>权威域名服务器（authoritative name server）</b>在 DNS 中扮演什么角色？（勾选所有适用项）",
        options: [
          { text: "它是靠近查询主机的本地服务器，通过缓存域名-IP 映射对来快速给出权威回答。", correct: false },
          { text: "它提供能够给出最终确定答案的另一台 DNS 服务器的 IP 地址。", correct: false },
          { text: "它提供一组可供查询的 TLD 服务器列表。", correct: false },
          { text: "对于其管辖域内的主机名，它负责给出最终的确定性（权威）解析答案。", correct: true }
        ],
        explanation: "每个在因特网上拥有可公开访问主机的机构都必须维护权威 DNS 记录，权威域名服务器对其管辖域内的主机名提供权威、最终的映射记录。"
      },
      {
        title: "DNS 缓存与 HTTP 缓存的共享性",
        type: "multi",
        prompt: "在 HTTP 浏览器缓存、HTTP 本地代理（Web）缓存以及本地 DNS 缓存中，下列哪些缓存形式不仅能让用户受益于<b>自己</b>最近的请求，还能受益于<b>同一网络内其他用户</b>最近的请求？（提示：多选题）",
        options: [
          { text: "本地 DNS 服务器缓存", correct: true },
          { text: "HTTP 本地 Web 代理缓存", correct: true },
          { text: "HTTP 浏览器缓存", correct: false }
        ],
        explanation: "本地 DNS 服务器缓存和机构/ISP 的 HTTP 本地 Web 代理缓存都是由多台主机共享的；而浏览器缓存仅保存在单个用户的本机浏览器中，无法与其他用户共享。"
      }
    ]
  },

  "2.6": {
    title: "2.6 节知识点自测：视频流和内容分发网",
    questions: [
      {
        title: "清单文件（Manifest File）的作用",
        type: "single",
        prompt: "在流式多媒体（如 DASH）场景中，<b>清单文件（manifest file）</b>的目的是什么？",
        options: [
          { text: "允许客户端沿服务器到客户端的路径预留带宽，以确保流畅播放。", correct: false },
          { text: "通知 OTT 视频服务器客户端想要观看哪一部视频。", correct: false },
          { text: "让视频服务商记录客户端观看的视频及所连接的服务器。", correct: false },
          { text: "告知客户端不同编码速率对应的各个视频块的 URL 位置，以便客户端按需获取。", correct: true }
        ],
        explanation: "在 DASH 中，清单文件列出了视频各个版本（不同码率）以及每个时间块的 URL，客户端据此动态决定下一步以何种码率、从何处请求下一块视频。"
      },
      {
        title: "CDN 如何支撑海量并发视频流？",
        type: "single",
        prompt: "<b>内容分发网络（CDN）</b>采用什么方法向成百上千乃至数十万并发用户流畅分发视频？",
        options: [
          { text: "仅依靠一台拥有超高速网络和存储的单一中央“超级服务器”提供服务。", correct: false },
          { text: "在地理位置分散的多个站点上存储并提供视频的多个副本。", correct: true },
          { text: "让客户端设备之间互相转发内容以卸载 CDN 压力。", correct: false },
          { text: "利用机器学习预测用户将要观看的视频，提前主动推送到用户设备。", correct: false }
        ],
        explanation: "CDN 的核心思想是在全球多个地理位置分布式部署服务器集群并缓存内容副本，使每个用户都能就近从高吞吐、低时延的边缘节点获取视频。"
      },
      {
        title: "流式视频核心概念配对",
        type: "match",
        prompt: "请将下列网络流式视频系统中的概念或机制描述与其名称进行配对。",
        choices: [
          "DASH",
          "视频块（Chunk）",
          "清单文件（Manifest）",
          "视频帧（Video frame）",
          "过顶服务（Over The Top，OTT）",
          "深入部署（Enter deep）"
        ],
        prompts: [
          "视频的一个时间片段单元，每个单元可以按多种不同码率编码并存为不同文件。",
          "包含视频各分段文件所在位置（URL）及对应编码码率信息的文件。",
          "一种允许客户端根据当前网络拥塞状况动态调整所拉取视频码率的方法。",
          "一种将内容服务器集群直接部署到靠近客户端的接入 ISP 网络中的 CDN 放置策略。"
        ],
        answers: [1, 2, 0, 5],
        explanation: "配对关系：多码率编码的视频单元 → B（Chunk）；记录分段位置与码率的文件 → C（Manifest）；自适应码率流媒体方法 → A（DASH）；部署到接入网贴近用户 → F（Enter deep）。"
      },
      {
        title: "什么是 DASH？",
        type: "single",
        prompt: "在 <b>DASH（经 HTTP 的动态适应性流）</b>中，服务器将视频文件划分为若干块（chunk），这些块……（选择最准确的补全）",
        options: [
          { text: "……使付费会员能够跳过包含广告的视频块。", correct: false },
          { text: "……按体积从小到大下载，以最大化接收到的块数。", correct: false },
          { text: "……均以多种码率（画质）编码并存储；客户端逐块播放视频，并根据当时测得的可用带宽动态请求合适码率的视频块。", correct: true },
          { text: "……仅在播放时刻前才下载，分块主要是为了方便观众快进或跳转。", correct: false },
          { text: "……以多种码率存储，客户端同时接收多个不同码率的块并挑选最匹配屏幕尺寸的块播放。", correct: false }
        ],
        explanation: "DASH 的核心特点是“多码率分块存储 + 客户端智能自适应调度”：客户端实时估计可用带宽，逐块通过 HTTP GET 请求最匹配当前带宽的码率版本。"
      }
    ]
  },

  "2.7": {
    title: "2.7 节知识点自测：套接字编程",
    questions: [
      {
        title: "UDP 套接字的特征",
        type: "multi",
        prompt: "下列哪些特征与 <b>UDP 套接字</b>相关？（勾选所有适用项）",
        options: [
          { text: "服务器可以在这种套接字上调用 accept()。", correct: false },
          { text: "当收到客户联系时，服务器会创建一个新的服务器端套接字与该客户通信。", correct: false },
          { text: "提供从客户到服务器的不可靠字节组（“数据报”）传输。", correct: true },
          { text: "调用 socket(AF_INET, SOCK_DGRAM) 创建这种套接字。", correct: true },
          { text: "来自不同客户的数据可以在同一个套接字上接收。", correct: true },
          { text: "应用程序必须为写入套接字的每一组字节显式指定目的 IP 地址和端口号。", correct: true },
          { text: "调用 socket(AF_INET, SOCK_STREAM) 创建这种套接字。", correct: false },
          { text: "提供从客户到服务器的可靠、按序字节流传输（“管道”）。", correct: false }
        ],
        explanation: "UDP 使用 <code>SOCK_DGRAM</code> 创建，提供无连接、不可靠的数据报服务；发送每个分组时都需显式附带目的地址和端口，服务器端只需单一套接字即可接收所有客户的数据报。"
      },
      {
        title: "TCP 套接字的特征",
        type: "multi",
        prompt: "下列哪些特征与 <b>TCP 套接字</b>相关？（勾选所有适用项）",
        options: [
          { text: "提供从客户到服务器的可靠、按序字节流传输（“管道”）。", correct: true },
          { text: "服务器可以在这种套接字上调用 accept()。", correct: true },
          { text: "当收到客户联系时，服务器会创建一个新的服务器端套接字与该客户通信。", correct: true },
          { text: "调用 socket(AF_INET, SOCK_DGRAM) 创建这种套接字。", correct: false },
          { text: "应用程序必须为写入套接字的每一组字节显式指定目的 IP 地址和端口号。", correct: false },
          { text: "来自不同客户的数据可以在同一个连接套接字上混合接收。", correct: false },
          { text: "提供从客户到服务器的不可靠字节组（“数据报”）传输。", correct: false },
          { text: "调用 socket(AF_INET, SOCK_STREAM) 创建这种套接字。", correct: true }
        ],
        explanation: "TCP 使用 <code>SOCK_STREAM</code> 创建，提供可靠的按序字节流管道；服务器在欢迎套接字上调用 <code>accept()</code> 为每个客户生成专用的连接套接字。"
      },
      {
        title: "UDP 服务器如何回复客户端？",
        type: "single",
        prompt: "运行在服务器上的 <b>UDP</b> 网络应用程序，在收到一个数据报后如何知道要回复给哪个客户端 IP 地址和端口号？",
        options: [
          { text: "服务器通过众所周知的端口号自然知道客户端端口，因为所有服务都有固定端口。", correct: false },
          { text: "服务器端应用代码从客户端发来的初始数据报中提取出源 IP 地址和源端口号，并在向套接字发送回复时显式指定这两个值。", correct: true },
          { text: "服务器通过查询 DNS 获取客户端的 IP 地址。", correct: false },
          { text: "由于调用了 accept()，服务器已创建绑定该客户端的新套接字，直接写入即可。", correct: false }
        ],
        explanation: "在 Python 的 <code>UDPServer.py</code> 中，<code>message, clientAddress = serverSocket.recvfrom(2048)</code> 会同时返回客户端的 <code>(IP, port)</code> 二元组，随后服务器调用 <code>sendto(..., clientAddress)</code> 发回响应。"
      },
      {
        title: "Web 服务器上打开了多少个 TCP 套接字？",
        type: "single",
        prompt: "假定某 Web 服务器当前有 <b>5 条</b>正在进行的连接，它们均使用 TCP 接收端口 80，且该服务器上没有其他 TCP 连接。此时该服务器上共使用了多少个 TCP 套接字？",
        options: [
          { text: "6", correct: true },
          { text: "4", correct: false },
          { text: "1", correct: false },
          { text: "5", correct: false }
        ],
        explanation: "TCP 服务器需要 1 个持续监听 80 端口的欢迎套接字（welcoming socket），加上为 5 条并发连接各自创建的 5 个连接套接字（connection sockets），共计 5 + 1 = 6 个套接字。"
      },
      {
        title: "套接字 connect() 的作用",
        type: "single",
        prompt: "当客户端调用套接字的 <b>connect()</b> 过程时会发生什么？",
        options: [
          { text: "该过程促使客户端套接字与指定的服务器建立 TCP 连接（在客户端创建并连接该套接字到目标服务器）。", correct: true },
          { text: "它促使服务器主动联系某 TCP 客户以建立连接。", correct: false },
          { text: "它促使客户联系某 TCP 服务器；若该连接上已有其他服务器，新服务器也会被加入同一条连接。", correct: false }
        ],
        explanation: "<code>connect()</code> 由 TCP 客户端调用，触发底层的 TCP 三次握手，将客户端套接字与指定目标服务器的 IP 和端口建立起一对一的 TCP 连接。"
      }
    ]
  }
};
