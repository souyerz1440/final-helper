window.KC_CH03 = {
  "3.1": {
    title: "3.1 节知识点自测：概述和运输层服务",
    questions: [
      {
        title: "运输层功能的实现位置",
        type: "single",
        prompt: "运输层功能主要在哪里实现？",
        options: [
          { text: "主要实现在连接两台主机/路由器/交换机的物理链路两端。", correct: false },
          { text: "主要实现在网络核心的路由器与交换机中。", correct: false },
          { text: "主要实现在网络“边缘”的端系统（主机）中。", correct: true }
        ],
        explanation: "运输层协议仅运行在端系统中，负责在不同主机上的应用进程之间提供逻辑通信；网络核心的路由器仅工作在网络层及以下，不处理运输层首部。"
      },
      {
        title: "运输层功能",
        type: "single",
        prompt: "判断正误：运输层提供端到端（跨主机进程间）的交付服务？（原文：The transport layer provides for host-to-host delivery service?）",
        options: [
          { text: "正确（True）", correct: true },
          { text: "错误（False）", correct: false }
        ],
        explanation: "官方 9e 知识点自测将本题标为「正确（True）」。需要特别辨析：严格来讲，网络层（IP）提供的是<b>主机到主机</b>交付，而运输层在此基础上将其扩展为<b>跨主机的进程到进程</b>交付。"
      },
      {
        title: "TCP 提供的运输层服务",
        type: "multi",
        prompt: "勾选以下所有由 <b>TCP 协议</b>提供的服务。（提示：多选题）",
        options: [
          { text: "可靠数据交付（Reliable data delivery）。", correct: true },
          { text: "报文抽象：保留发送方在不同套接字发送调用之间的数据边界。", correct: false },
          { text: "按序数据交付（In-order data delivery）。", correct: true },
          { text: "字节流抽象：不保留发送方在不同套接字发送调用之间的报文边界。", correct: true },
          { text: "对发送方与接收方之间的最小吞吐量提供保证。", correct: false },
          { text: "流量控制服务：确保发送方发送速率不会过快而导致接收主机缓存溢出。", correct: true },
          { text: "对发送方到接收方的最大交付时延提供保证。", correct: false },
          { text: "拥塞控制服务：确保多个发送方不会使网络链路过载。", correct: true }
        ],
        explanation: "TCP 提供面向连接的可靠、按序字节流传输，以及流量控制和拥塞控制；但 TCP 既不保留应用报文边界，也不提供最小吞吐量或最大时延保证。"
      },
      {
        title: "UDP 提供的运输层服务",
        type: "multi",
        prompt: "勾选以下所有由 <b>UDP 协议</b>提供的服务。（提示：多选题）",
        options: [
          { text: "按序数据交付。", correct: false },
          { text: "报文抽象：保留发送方在不同套接字发送调用之间的数据边界。", correct: true },
          { text: "可靠数据交付。", correct: false },
          { text: "对最小吞吐量提供保证。", correct: false },
          { text: "对最大交付时延提供保证。", correct: false },
          { text: "字节流抽象：不保留报文边界。", correct: false },
          { text: "流量控制服务。", correct: false },
          { text: "拥塞控制服务。", correct: false }
        ],
        explanation: "UDP 是一种无连接、不可靠的“极简”协议，不提供按序交付、可靠性、流量控制、拥塞控制或带宽/时延保证；但它以独立数据报为单位封装，因此保留应用层的报文边界。"
      },
      {
        title: "网络层“尽力而为”服务",
        type: "single",
        prompt: "运输层位于网络层之上并利用网络层的服务。判断正误：网络层的“尽力而为（best-effort）”交付服务意味着 IP 会尽力在通信主机间交付报文段，但<b>不做任何保证</b>——既不保证报文段一定送达，也不保证按序送达，也不保证数据完整性。",
        options: [
          { text: "正确！网络层的尽力而为服务确实几乎不提供任何保证。", correct: true },
          { text: "错误。网络层的尽力而为服务会提供上述部分保证。", correct: false }
        ],
        explanation: "IP 是典型的不可靠、尽力而为交付服务，可能出现丢包、失序和比特差错，因此可靠性需要由运输层（如 TCP）或应用层来提供。"
      }
    ]
  },

  "3.2": {
    title: "3.2 节知识点自测：多路复用与多路分解",
    questions: [
      {
        title: "运输层多路分解（Demultiplexing）",
        type: "single",
        prompt: "什么是运输层的<b>多路分解（demultiplexing）</b>？",
        options: [
          { text: "从网络层接收运输层报文段，提取载荷，确定目的 IP 地址，再将报文段和 IP 地址交回网络层。", correct: false },
          { text: "从网络层接收运输层报文段，提取载荷（数据），并将其交付给正确的套接字。", correct: true },
          { text: "从某个套接字（多个套接字之一）收集数据，封装上首部信息形成运输层报文段，并交给网络层。", correct: false },
          { text: "从多个指向同一目的 IP 的套接字收集数据，各自加上目的端口号后拼接为一个报文段再交给网络层。", correct: false }
        ],
        explanation: "多路分解发生在接收端：运输层根据报文段首部（及 IP 首部）中的标识信息，将载荷准确交付给对应的应用进程套接字。"
      },
      {
        title: "运输层多路复用（Multiplexing）",
        type: "single",
        prompt: "什么是运输层的<b>多路复用（multiplexing）</b>？",
        options: [
          { text: "从多个指向同一目的 IP 的套接字收集数据，拼接成单个报文段后交给网络层。", correct: false },
          { text: "从网络层接收报文段并确定目的 IP 地址后再交回网络层。", correct: false },
          { text: "从源主机的不同套接字收集数据块，为每个数据块封装首部信息（生成报文段），并将报文段传递到网络层。", correct: true },
          { text: "从网络层接收运输层报文段，提取载荷并交付给正确的套接字。", correct: false }
        ],
        explanation: "多路复用发生在发送端：将来自多个应用套接字的数据分别封装运输层首部（含源/目的端口号等）形成报文段，统一交付给网络层发送。"
      },
      {
        title: "UDP 多路分解与目的端口号",
        type: "single",
        prompt: "判断正误：当多个 UDP 客户端向同一接收主机的<b>相同目的端口号</b>发送 UDP 报文段时，这些来自不同发送方的报文段总会被定向到接收主机上的<b>同一个套接字</b>。",
        options: [
          { text: "错误（False）", correct: false },
          { text: "正确（True）", correct: true }
        ],
        explanation: "UDP 套接字仅由二元组 <code>(目的 IP 地址, 目的端口号)</code> 标识，因此发往同一主机同一 UDP 端口的数据报（无论源 IP/源端口是否不同）都会进入同一个 UDP 套接字。"
      },
      {
        title: "TCP 多路分解与目的端口号",
        type: "single",
        prompt: "判断正误：当多个 TCP 客户端向同一接收主机的<b>相同目的端口号</b>发送 TCP 报文段时，这些来自不同发送方的报文段总会被定向到接收主机上的<b>同一个套接字</b>。",
        options: [
          { text: "错误（False）", correct: true },
          { text: "正确（True）", correct: false }
        ],
        explanation: "TCP 连接套接字由四元组 <code>(源 IP, 源端口, 目的 IP, 目的端口)</code> 唯一标识。不同客户端拥有不同的源 IP（或源端口），因此它们的报文段会被分解到各自独立的连接套接字中。"
      },
      {
        title: "UDP 相同源端口发往不同客户端",
        type: "single",
        prompt: "判断正误：服务器上的同一个 UDP 套接字可以使用相同的源端口号 5723 向两个不同的客户端发送 UDP 报文段。",
        options: [
          { text: "正确（True）", correct: true },
          { text: "错误（False）", correct: false }
        ],
        explanation: "UDP 服务器通常只用一个绑定在固定端口（如 5723）的套接字服务所有客户端，每次调用 <code>sendto()</code> 时指定不同客户端的目的 IP 和目的端口即可。"
      },
      {
        title: "TCP 相同源端口发往不同客户端",
        type: "single",
        prompt: "判断正误：发送主机可以向不同客户端发送源端口号同为 80 的多个 TCP 报文段。",
        options: [
          { text: "正确（True）", correct: true },
          { text: "错误（False）", correct: false }
        ],
        explanation: "例如 Web 服务器在 80 端口上同时维护多条 TCP 连接，每条连接发往不同客户端的报文段源端口均为 80，依靠不同的目的 IP 和目的端口加以区分。"
      }
    ]
  },

  "3.3": {
    title: "3.3 节知识点自测：无连接运输：UDP",
    questions: [
      {
        title: "UDP 是否保留应用层报文边界",
        type: "single",
        prompt: "判断正误：在发送端，UDP 将应用层写入 UDP 套接字的每一个数据块封装为独立的 UDP 数据报发送；在接收端，UDP 将该报文段的载荷交付给对应套接字，从而<b>保留应用层定义的报文边界</b>。",
        options: [
          { text: "正确（True）", correct: true },
          { text: "错误（False）", correct: false }
        ],
        explanation: "UDP 是面向报文的协议，每次发送调用对应一个独立 UDP 数据报，接收端按完整数据报读取，严格保留报文边界。"
      },
      {
        title: "UDP 首部字段",
        type: "multi",
        prompt: "以下哪些字段包含在 <b>UDP 报文段首部</b>中？（提示：注意题干中的“首部”一词，多选题）",
        options: [
          { text: "长度（UDP 首部加载荷的总字节数）", correct: true },
          { text: "源端口号（Source port number）", correct: true },
          { text: "数据（载荷 Payload）", correct: false },
          { text: "因特网检验和（Internet checksum）", correct: true },
          { text: "目的端口号（Destination port number）", correct: true },
          { text: "上层协议号", correct: false },
          { text: "源 IP 地址", correct: false },
          { text: "序号（Sequence number）", correct: false }
        ],
        explanation: "UDP 首部仅固定 8 字节，由 4 个 16 比特字段组成：源端口号、目的端口号、长度和检验和。数据载荷不属于首部，源 IP 与上层协议号位于 IP 首部，UDP 无序号字段。"
      },
      {
        title: "UDP 长度字段的作用",
        type: "single",
        prompt: "为什么 UDP 首部中需要“长度（Length）”字段？",
        options: [
          { text: "为了使首部长度为偶数字节。", correct: false },
          { text: "以上两项皆是。", correct: false },
          { text: "因为 TCP 首部中也需要该字段。", correct: false },
          { text: "因为载荷部分的长度可变，该字段用于指明 UDP 报文段在哪里结束。", correct: true }
        ],
        explanation: "UDP 首部固定 8 字节，但应用数据载荷长度可变，长度字段指明了整个 UDP 报文段（首部 + 数据）的字节数。"
      },
      {
        title: "UDP 检验和的计算范围",
        type: "single",
        prompt: "UDP 首部中的检验和字段是对哪些字节范围计算得出的？",
        options: [
          { text: "整个 UDP 报文段（检验和字段本身置 0），以及 IP 首部中的源/目的 IP 地址等伪首部字段。", correct: true },
          { text: "仅 UDP 首部，不包含载荷。", correct: false },
          { text: "仅整个 UDP 报文段（除检验和字段外），不包含任何 IP 字段。", correct: false }
        ],
        explanation: "UDP 检验和不仅覆盖 UDP 首部与数据载荷，还包含 IP 伪首部（含源 IP、目的 IP、协议号和 UDP 长度），用于防止因 IP 地址出错导致的错误交付。"
      },
      {
        title: "检验和的基本概念",
        type: "multi",
        prompt: "关于检验和（checksum），以下哪些说法是正确的？（提示：多选题）",
        options: [
          { text: "接收方按相同方式计算检验和并与首部检验和比对；若两者相同，则接收方可以绝对确信所有比特在传输过程中均未发生变化。", correct: false },
          { text: "发送方计算出的检验和通常存放在分组首部的检验和字段中。", correct: true },
          { text: "发送方将分组中的字/字节视作数值并相加求和（取反码）以得到检验和。", correct: true },
          { text: "接收方按相同方式计算检验和并与首部检验和比对；若两者不同，则接收方可以确定传输过程中至少有比特发生了差错。", correct: true }
        ],
        explanation: "检验和不同一定说明发生了差错；但检验和相同并不能绝对排除差错（例如两个不同字中同一比特位同时发生相反的翻转，和保持不变）。"
      },
      {
        title: "因特网检验和计算（1）",
        type: "single",
        prompt: "计算以下两个 16 比特字的因特网检验和：<br><code>11110101 11010011</code> 与 <code>10110011 01000100</code>",
        options: [
          { text: "<code>01101110 11010101</code>", correct: false },
          { text: "<code>01011110 11000101</code>", correct: false },
          { text: "<code>01010110 11100111</code>", correct: true },
          { text: "<code>01010110 11101000</code>", correct: false }
        ],
        explanation: "两数相加：<code>11110101 11010011 + 10110011 01000100 = 1 10101001 00010111</code>；最高位进位 1 回卷加到最低位得 <code>10101001 00011000</code>；逐位取反得检验和 <code>01010110 11100111</code>。"
      },
      {
        title: "因特网检验和计算（2）",
        type: "single",
        prompt: "计算以下两个 16 比特字的因特网检验和：<br><code>01000001 11000100</code> 与 <code>00100000 00101011</code>",
        options: [
          { text: "<code>10011110 00010000</code>", correct: true },
          { text: "<code>10011110 00010001</code>", correct: false },
          { text: "<code>01101110 11010101</code>", correct: false },
          { text: "<code>10011110 00001111</code>", correct: false }
        ],
        explanation: "两数相加（无最高位溢出）：<code>01000001 11000100 + 00100000 00101011 = 01100001 11101111</code>；逐位取反得检验和 <code>10011110 00010000</code>。"
      },
      {
        title: "UDP 检验和的检错能力（单比特错）",
        type: "single",
        prompt: "判断正误：在计算两个数的因特网检验和时，仅其中一个数发生<b>单个比特翻转</b>，必然会导致检验和发生变化。",
        options: [
          { text: "错误（False）", correct: false },
          { text: "正确（True）", correct: true }
        ],
        explanation: "单比特翻转会使总和增加或减少 2<sup><i>k</i></sup>（模 2<sup>16</sup>−1 不为 0），因此所有 1 比特差错都一定能被因特网检验和检出。"
      },
      {
        title: "UDP 检验和的检错能力（双比特错）",
        type: "single",
        prompt: "判断正误：在计算两个数的因特网检验和时，若两个数中<b>各有一个比特发生翻转</b>，必然会导致检验和发生变化。",
        options: [
          { text: "错误（False）", correct: true },
          { text: "正确（True）", correct: false }
        ],
        explanation: "若两个数在同一比特位上分别发生 0→1 和 1→0 的翻转，则两数之和保持不变，检验和也不会改变，从而漏检。"
      },
      {
        title: "回复 UDP 报文段中的 IP 地址与端口号",
        type: "match",
        img: "kc_3_3_10_3.3.9.jpg",
        prompt: "假设一个 UDP 报文段（图中 A）到达 IP 地址为 <code>128.119.40.186</code> 的主机，其源端口号为 <code>4829</code>，目的端口号为 <code>3546</code>，发送主机的 IP 地址为 <code>60.54.75.24</code>。现考虑主机 <code>128.119.40.186</code> 回复给原发送主机的 UDP 报文段（图中 B）及其 IP 数据报，请完成以下配对。",
        choices: [
          "80",
          "3546",
          "60.54.75.24",
          "10.0.0.1",
          "4829",
          "128.119.40.186",
          "24"
        ],
        prompts: [
          "回复的 UDP 报文段（B）的源端口号是：",
          "封装回复报文段（B）的 IP 数据报的源 IP 地址是：",
          "回复的 UDP 报文段（B）的目的端口号是：",
          "封装回复报文段（B）的 IP 数据报的目的 IP 地址是："
        ],
        answers: [1, 5, 4, 2],
        explanation: "回复报文段将原请求报文段的源与目的互换：源端口 = 原目的端口 3546（B），源 IP = 128.119.40.186（F），目的端口 = 原源端口 4829（E），目的 IP = 60.54.75.24（C）。"
      }
    ]
  },

  "3.4": {
    title: "3.4 节知识点自测：可靠数据传输原理",
    questions: [
      {
        title: "可靠数据传输协议机制配对",
        type: "match",
        prompt: "将下列可靠数据传输（RDT）的目标/用途与对应的协议机制进行配对。",
        choices: [
          "否定确认（NAK）",
          "检验和（Checksum）",
          "序号（Sequence numbers）",
          "肯定确认（ACK）",
          "重传（Retransmission）"
        ],
        prompts: [
          "告知发送方某个分组未被接收方正确收到。",
          "供发送方或接收方检测分组传输过程中发生的比特翻转。",
          "使接收方能够检测重复分组。",
          "告知发送方某个分组已被接收方正确收到。",
          "使接收方最终能收到先前受损或丢失的分组。"
        ],
        answers: [0, 1, 2, 3, 4],
        explanation: "NAK 反馈差错（A），检验和检测比特翻转（B），序号用于检测重复（C），ACK 确认正确接收（D），重传用于恢复受损或丢失分组（E）。"
      },
      {
        title: "rdt2.0 协议状态转换序列",
        type: "multi",
        imgs: ["kc_3_4_2_3.4.2a.jpg", "kc_3_4_2_3.4.2b.jpg"],
        prompt: "观察下方 <code>rdt2.0</code> 发送方（转换标号 S1、S2、S3）和接收方（转换标号 R1、R2）的 FSM。从发送方初始调用 <code>rdt_send()</code> 开始，在可能发生报文损坏及后续恢复的情况下，以下哪些转换序列是<b>可能发生</b>的？（提示：多选题）",
        options: [
          { text: "S1, R2, S2", correct: false },
          { text: "S1, R1, S2, R1, S3", correct: false },
          { text: "S1, R1, S2, R2, S3", correct: true },
          { text: "S1, R2, S3", correct: true },
          { text: "S1, R1, S3", correct: false },
          { text: "S1, R1, S2", correct: true },
          { text: "S1, S2, S3", correct: false }
        ],
        explanation: "在 <code>rdt2.0</code> 中：S1 发送数据；若接收方收到受损分组执行 R1（发 NAK），发送方收到 NAK 执行 S2（重传）；若接收方收到正常分组执行 R2（发 ACK），发送方收到 ACK 执行 S3（返回等待上层调用）。因此 S1→R2→S3（无差错）、S1→R1→S2（受损并重传的前半段）、S1→R1→S2→R2→S3（首次受损、重传后成功）均为合法序列。"
      },
      {
        title: "rdt2.1 协议（a）：无差错传输",
        type: "match",
        img: "kc_3_4_3_3.4.3.jpg",
        prompt: "考虑图中 <code>rdt2.1</code> 的发送方（S1–S6）和接收方（R1–R6）FSM，初始状态分别为「等待上层调用 0」和「等待下层 0」。假定信道<b>无差错</b>，以下交错序列最终交付 2 个报文并使双方回到初始状态：<br><code>S1, x<sub>1</sub>, x<sub>2</sub>, S4, x<sub>3</sub>, x<sub>4</sub></code><br>请为 <code>x<sub>1</sub></code> 至 <code>x<sub>4</sub></code> 选择对应的转换。",
        choices: ["R4", "S3", "R3", "S6", "S2", "R1"],
        prompts: [
          "转换 x<sub>1</sub>",
          "转换 x<sub>2</sub>",
          "转换 x<sub>3</sub>",
          "转换 x<sub>4</sub>"
        ],
        answers: [5, 1, 0, 3],
        explanation: "无差错传输两个分组的完整序列为：发送 pkt0（S1）→ 接收方正常收 pkt0 发 ACK（R1）→ 发送方收 ACK 转等待调用 1（S3）→ 发送 pkt1（S4）→ 接收方正常收 pkt1 发 ACK（R4）→ 发送方收 ACK 回到等待调用 0（S6）。"
      },
      {
        title: "rdt2.1 协议（b）：首包数据损坏",
        type: "match",
        img: "kc_3_4_4_3.4.3.jpg",
        prompt: "同上 <code>rdt2.1</code> FSM。假定发送方<b>首次发送的数据分组损坏</b>，此后其余所有传输均无差错。完整序列为：<br><code>S1（报文损坏）, x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub>, S4, x<sub>5</sub>, S6</code><br>请为 <code>x<sub>1</sub></code> 至 <code>x<sub>5</sub></code> 选出对应转换。",
        choices: ["R3", "R6", "S4", "R4", "S3", "R1", "S2"],
        prompts: [
          "转换 x<sub>1</sub>",
          "转换 x<sub>2</sub>",
          "转换 x<sub>3</sub>",
          "转换 x<sub>4</sub>",
          "转换 x<sub>5</sub>"
        ],
        answers: [1, 6, 5, 4, 3],
        explanation: "S1 发 pkt0 损坏 → 接收方在等待 0 状态收到损坏分组发 NAK（R6）→ 发送方收到 NAK 重传 pkt0（S2）→ 接收方正确收到 pkt0 发 ACK（R1）→ 发送方收到 ACK（S3）→ 发 pkt1（S4）→ 接收方正确收到 pkt1 发 ACK（R4）→ 发送方收到 ACK（S6）。"
      },
      {
        title: "rdt2.1 协议（c）：首个 ACK 损坏",
        type: "match",
        img: "kc_3_4_5_3.4.3.jpg",
        prompt: "同上 <code>rdt2.1</code> FSM。假定发送方首次发送的 pkt0 正确到达接收方，但接收方发回的 <b>ACK 损坏</b>，其余传输均无差错。完整序列为：<br><code>S1, x<sub>1</sub>（ACK 损坏）, x<sub>2</sub>, x<sub>3</sub>, x<sub>4</sub>, S4, x<sub>5</sub>, S6</code><br>请为 <code>x<sub>1</sub></code> 至 <code>x<sub>5</sub></code> 选出对应转换。",
        choices: ["R2", "R4", "S2", "S3", "R3", "R1"],
        prompts: [
          "转换 x<sub>1</sub>",
          "转换 x<sub>2</sub>",
          "转换 x<sub>3</sub>",
          "转换 x<sub>4</sub>",
          "转换 x<sub>5</sub>"
        ],
        answers: [5, 2, 4, 3, 1],
        explanation: "S1 发 pkt0 → 接收方正确收到 pkt0 转至等待 1 并回 ACK（R1，但该 ACK 损坏）→ 发送方收到损坏 ACK 重传 pkt0（S2）→ 接收方在等待 1 状态收到重复的 pkt0，重发 ACK 并留在等待 1（R3）→ 发送方收到 ACK（S3）→ 发 pkt1（S4）→ 接收方正常收 pkt1（R4）→ 发送方收 ACK（S6）。"
      },
      {
        title: "累积确认（Cumulative ACK）",
        type: "single",
        prompt: "什么是累积确认 <code>ACK(n)</code>？",
        options: [
          { text: "累积确认 <code>ACK(n)</code> 表明序号小于等于 <i>n</i> 的所有分组均已被正确接收。", correct: true },
          { text: "累积确认 <code>ACK(n)</code> 告知发送方尚未收到序号为 <i>n</i> 的分组的 ACK。", correct: false },
          { text: "累积确认 <code>ACK(n)</code> 告知发送方自上次确认以来未收到任何新序号分组。", correct: false }
        ],
        explanation: "在 GBN 等使用累积确认的协议中，<code>ACK(n)</code> 确认序号直至并包含 <i>n</i> 的全部按序分组均已到达。"
      },
      {
        title: "停等协议的信道利用率",
        type: "single",
        prompt: "假设分组长度为 10 Kbits（10<sup>4</sup> bits），链路传输速率为 10 Mbps（10<sup>7</sup> bps），往返传播时延 RTT 为 10 ms。该信道上<b>停等协议</b>的最大信道利用率约为多少？",
        options: [
          { text: "0.1", correct: true },
          { text: "0.01", correct: false },
          { text: "10.0", correct: false },
          { text: "0.001", correct: false },
          { text: "1.0", correct: false }
        ],
        explanation: "单个分组的传输时延 <i>L</i>/<i>R</i> = 10<sup>4</sup> / 10<sup>7</sup> = 1 ms。停等利用率 <i>U</i> = (<i>L</i>/<i>R</i>) / (RTT + <i>L</i>/<i>R</i>) = 1 / (10 + 1) ≈ 0.091 ≈ <b>0.1</b>。"
      },
      {
        title: "流水线协议的信道利用率",
        type: "single",
        prompt: "同上参数（分组 10 Kbits，速率 10 Mbps，RTT = 10 ms）。若采用具有足够大窗口的<b>流水线协议</b>，信道利用率可达多少？",
        options: [
          { text: "0.001", correct: false },
          { text: "10.0", correct: false },
          { text: "1.0", correct: true },
          { text: "0.1", correct: false },
          { text: "0.01", correct: false }
        ],
        explanation: "只要窗口大小 <i>N</i> 足够大（<i>N</i> ≥ 11），发送方可以在等待首个 ACK 返回期间持续发送分组而不空闲，信道利用率可达 <b>1.0</b>（100%）。"
      },
      {
        title: "流水线在途分组数",
        type: "single",
        prompt: "同上参数（分组 10 Kbits，速率 10 Mbps，RTT = 10 ms）。在发送方开始收到确认之前，它最多可以连续发送多少个分组？（提示：计算 RTT 与单包传输时延之比）",
        options: [
          { text: "1000", correct: false },
          { text: "1", correct: false },
          { text: "10", correct: true },
          { text: "10,000", correct: false },
          { text: "100", correct: false }
        ],
        explanation: "单包传输时延为 1 ms，RTT = 10 ms，因此在 10 ms 的往返传播时间内可发出 10 / 1 = <b>10</b> 个分组（不含第 1 个包自身传输的 1 ms，对应带宽-时延积 10 Mbps × 10 ms = 100 Kbits = 10 个分组）。"
      },
      {
        title: "流水线机制（Pipelining）特性",
        type: "multi",
        prompt: "关于流水线（pipelining），以下哪些说法是正确的？（提示：多选题）",
        options: [
          { text: "采用流水线后，随着流水线程度提高，接收方需要发送的确认数量会减少。", correct: false },
          { text: "采用流水线后，只有在某个分组或其 ACK 丢失时才会重传该分组。", correct: false },
          { text: "流水线发送方可以同时拥有多个已发送但尚未收到确认的在途分组。", correct: true },
          { text: "流水线发送方发出的数据中，可能同时有多个分组正在信道中传播（尚未到达接收方）。", correct: true }
        ],
        explanation: "流水线允许发送方在收到确认前连续发送多个分组（多包在途）。GBN 流水线在单个分组丢失时也会重传后续未丢失的分组，且并不减少接收方发出的 ACK 次数。"
      },
      {
        title: "GBN 接收方丢弃失序分组的原因",
        type: "multi",
        prompt: "在 Go-Back-N（GBN）协议中，接收方直接丢弃收到的失序分组有哪些原因？（提示：多选题）",
        options: [
          { text: "接收方的实现更简单（无需维护接收缓存，只需记录 <code>expectedseqnum</code>）。", correct: true },
          { text: "无论如何，发送方稍后都会重传这些失序分组。", correct: true },
          { text: "如果某些分组出错，那么其他分组也很可能出错。", correct: false },
          { text: "丢弃失序分组会强制触发发送方立即重传。", correct: false }
        ],
        explanation: "GBN 发送方在发生超时后会回退并重传从 <code>base</code> 开始的所有分组，因此接收方直接丢弃失序分组既不会影响最终交付，又能大幅简化接收端实现。"
      },
      {
        title: "GBN 接收方不丢弃失序分组的理由",
        type: "multi",
        prompt: "在 GBN 协议中，有哪些理由主张<b>不要丢弃</b>正确收到但失序的分组？（提示：多选题）",
        options: [
          { text: "不丢弃可以让接收方隐式告知发送方无需重传该分组。", correct: false },
          { text: "复杂的协议总是更好。", correct: false },
          { text: "尽管该分组之后会被重传，但重传的副本可能发生损坏或丢失，因此丢弃已经完好收到的分组是一种浪费。", correct: true }
        ],
        explanation: "如果接收方缓存了完好收到的失序分组，就能避免后续重传副本再次出错或丢失带来的额外延迟——这正是选择重传（SR）和 TCP 所采用的思路。"
      },
      {
        title: "选择重传（SR）接收方窗口操作",
        type: "multi",
        img: "kc_3_4_13_3.4.13.jpg",
        prompt: "观察下方 SR 接收窗口示意图，为什么图中已收到的红色分组尚未交付给应用层？（提示：多选题）",
        options: [
          { text: "红色分组向上层交付的优先级较低。", correct: false },
          { text: "在红色分组之前还有序号更小的分组尚未收到，因此无法将红色分组按序交付给应用层。", correct: true },
          { text: "在红色分组之后还有序号更大的分组尚未收到，因此无法交付。", correct: false }
        ],
        explanation: "SR 要求向应用层<b>按序交付</b>。只要 <code>rcv_base</code> 处的分组还未到达，后续已经收到的高序号分组（红色）就只能暂存于接收缓存中等待。"
      },
      {
        title: "SR 接收方为何需确认窗口左侧的分组",
        type: "multi",
        img: "kc_3_4_14_3.4.13.jpg",
        prompt: "在选择重传（SR）协议中，为什么接收方必须对序号小于 <code>rcv_base</code>（位于接收窗口左侧）的到达分组再次发送 ACK？",
        options: [
          { text: "因为在分组到达接收方时，发送方肯定还没有收到该分组的 ACK。", correct: false },
          { text: "因为发送方可能尚未收到该分组此前的 ACK（若不重发 ACK，发送方窗口将永远无法向前滑动）。", correct: true },
          { text: "其实可以忽略这些分组而不重发 ACK，协议仍能正确工作，只是性能稍差。", correct: false }
        ],
        explanation: "若之前的 ACK 丢失，发送方窗口停留在旧序号并反复重传该分组。接收方必须重新发送 ACK，否则发送方永远无法推进 <code>send_base</code>，导致协议停滞。"
      }
    ]
  },

  "3.5": {
    title: "3.5 节知识点自测：面向连接的运输：TCP",
    questions: [
      {
        title: "TCP 字节流语义",
        type: "single",
        prompt: "判断正误：在发送端，TCP 会将应用层每次写入套接字的数据块分别装入独立的 TCP 报文段发送；在接收端，TCP 交付载荷时会保留应用层定义的报文边界。",
        options: [
          { text: "错误（False）", correct: true },
          { text: "正确（True）", correct: false }
        ],
        explanation: "TCP 是面向<b>无结构字节流</b>的协议，发送方 TCP 自主决定何时从发送缓存取出多少字节组装成报文段，不保留应用层写入的报文边界。"
      },
      {
        title: "TCP 报文段首部字段配对",
        type: "match",
        prompt: "根据下列对 TCP 报文段各字段功能的描述，从下拉列表中选择对应的字段名称。",
        choices: [
          "首部长度字段（Header length）",
          "接收窗口字段（Receiver advertised window / rwnd）",
          "序号字段（Sequence number）",
          "ACK 标志位（ACK bit）",
          "数据/载荷字段（Data / Payload）",
          "确认号字段（ACK number）",
          "检验和字段（Checksum）",
          "源端口号（Source port number）"
        ],
        prompts: [
          "包含与该 TCP 报文段发送套接字相关联的端口号。",
          "包含由发送方写入套接字的应用层数据。",
          "包含本报文段载荷中第一个字节在发送方字节流中的编号。",
          "包含接收方期望收到的下一个按序字节在字节流中的编号。",
          "置位时表示确认号字段有效，累积确认小于确认号的所有字节。",
          "包含 TCP 接收方当前可用的空闲缓存字节数。",
          "包含 TCP 报文段及 IP 伪首部字段的因特网检验和。",
          "指明 TCP 首部的长度。"
        ],
        answers: [7, 4, 2, 5, 3, 1, 6, 0],
        explanation: "依次对应：源端口号（H）、数据/载荷（E）、序号（C）、确认号（F）、ACK 标志位（D）、接收窗口 rwnd（B）、检验和（G）、首部长度（A）。"
      },
      {
        title: "TCP 序号与确认号（1）：Telnet 示例",
        type: "single",
        img: "kc_3_5_3_3.5.3.jpg",
        prompt: "观察下图 TCP Telnet 场景（教材图 3-31）。为什么接收方返回的确认号恰好比收到报文段的序号大 1？",
        options: [
          { text: "因为 TCP 序号每发一个新报文段固定加 1，接收方返回下一个期望的报文段序号。", correct: false },
          { text: "因为发送方该报文段仅携带了 1 字节数据，收到该字节后，接收方期望的下一个字节编号恰好比当前序号大 1。", correct: true }
        ],
        explanation: "TCP 按字节流编号。Telnet 键入单个字符 `'C'` 仅占 1 字节（序号 42），因此接收方期望的下一个字节编号为 42 + 1 = 43。"
      },
      {
        title: "TCP 序号与确认号（2）：丢包与累积确认",
        type: "match",
        img: "kc_3_5_4_3.5.4.jpg",
        prompt: "如图所示，TCP 发送方连续发送 5 个各含 100 字节载荷的报文段，序号分别为 100、200、300、400、500。假设序号 300 的报文段丢失，接收方缓存失序到达的报文段。请完成下列确认号配对：",
        choices: [
          "400",
          "300",
          "300（冗余 ACK）",
          "600",
          "200"
        ],
        prompts: [
          "收到序号 100 的报文段后，接收方回复的确认号是：",
          "收到序号 200 的报文段后，接收方回复的确认号是：",
          "收到序号 500 的报文段后，接收方回复的确认号是：",
          "收到<b>重传的</b>序号 300 报文段后，接收方回复的确认号是：",
          "本例中 TCP 接收方<b>不会</b>回复的确认号是："
        ],
        answers: [4, 1, 2, 3, 0],
        explanation: "收 100（100–199）回 ACK 200（E）；收 200（200–299）回 ACK 300（B）；300 丢失，收 400、500 均缓存并回复冗余 ACK 300（C）；重传的 300 到达后，300–599 全部齐备，一次性累积确认 ACK 600（D）；因此自始至终不会回复 ACK 400（A）。"
      },
      {
        title: "TCP RTT 估计：指数加权移动平均（EWMA）",
        type: "single",
        prompt: "考虑 TCP 使用指数加权移动平均（EWMA）计算第 <i>n</i> 次估计值：<br><code>EstimatedRTT<sub>n</sub> = (1 − α)·EstimatedRTT<sub>n−1</sub> + α·SampleRTT<sub>n</sub></code><br>判断正误：在该算法中，<code>EstimatedRTT<sub>n</sub></code> 的值完全不依赖于前一次样本 <code>SampleRTT<sub>n−1</sub></code>。",
        options: [
          { text: "错误（False）", correct: true },
          { text: "正确（True）", correct: false }
        ],
        explanation: "将递推式展开可知 <code>EstimatedRTT<sub>n−1</sub></code> 中包含 <code>α·SampleRTT<sub>n−1</sub></code>，因此 <code>EstimatedRTT<sub>n</sub></code> 对 <code>SampleRTT<sub>n−1</sub></code> 的权重为 <code>(1−α)α</code>，历史样本以指数衰减权重持续参与计算。"
      },
      {
        title: "TCP 定时器管理",
        type: "single",
        img: "kc_3_5_6_3.5.6.jpg",
        prompt: "观察下图 TCP 场景（教材图 3-36）。当发送方收到 <code>ACK 120</code> 时，会对定时器采取什么操作？",
        options: [
          { text: "保持当前正在运行的定时器继续运行。", correct: false },
          { text: "取消（停止）所有正在运行的定时器。", correct: true },
          { text: "为序号 92 的报文段重启定时器。", correct: false }
        ],
        explanation: "收到 <code>ACK 120</code> 时，所有已发送字节（序号 92–119）均已被累积确认，发送方已无未确认报文段，因此停止/取消定时器。"
      },
      {
        title: "TCP 流量控制",
        type: "single",
        prompt: "判断正误：在 TCP 流量控制机制下，接收方通过 <code>rwnd</code> 告知发送方当前空闲缓存空间，发送方始终限制未确认的在途数据量不超过 <code>rwnd</code>，因此发送方不可能发送超出接收方缓存容量的数据。",
        options: [
          { text: "正确（True）", correct: true },
          { text: "错误（False）", correct: false }
        ],
        explanation: "流量控制的核心目标就是使发送速率与接收方应用读取速率相匹配，防止接收缓存溢出。"
      },
      {
        title: "TCP 连接管理报文配对",
        type: "match",
        prompt: "将下列 TCP 连接管理报文的描述与其报文名称进行配对。",
        choices: [
          "RESET（RST）报文",
          "FINACK 报文",
          "FIN 报文",
          "SYN 报文",
          "SYNACK 报文"
        ],
        prompts: [
          "由客户端发往服务器，用于发起连接建立请求的报文。",
          "由服务器发往客户端，确认收到 SYN 并表明愿意建立 TCP 连接的报文。",
          "表明发送端发起连接终止协议的报文。",
          "响应连接终止请求，确认接收端也同意关闭连接的报文。",
          "在连接建立或拆除期间发生异常时，通知对端立即中止连接的通用差错报文。"
        ],
        answers: [3, 4, 2, 1, 0],
        explanation: "建连请求为 SYN（D），服务器应答为 SYNACK（E），发起断连为 FIN（C），确认断连为 FINACK（B），异常强行复位为 RESET（A）。"
      },
      {
        title: "TCP 快速重传与失序",
        type: "multi",
        img: "kc_3_5_9_3.5.9.jpg",
        prompt: "考虑 TCP 的快速重传优化（教材图 3-37）。发送方能否为一个<b>实际并未丢失</b>的报文段收到 3 个冗余 ACK？假设信道可能丢包但不会损坏报文，以下哪些说法正确？（提示：多选题）",
        options: [
          { text: "如果信道<b>不会对报文重排序</b>，3 个冗余 ACK 必然意味着发生了丢包；事实上在不损坏且不失序的信道上，哪怕仅 1 个冗余 ACK 就足以确定丢包。", correct: true },
          { text: "如果信道<b>可能对报文重排序</b>，即使没有丢包也可能出现 3 个冗余 ACK，因为该报文可能只是被延迟并排到了后面 3 个报文之后到达。", correct: true }
        ],
        explanation: "两项均正确。现实 IP 网络可能出现轻微的分组失序，TCP 选择等待 3 个冗余 ACK 而非 1 个，正是在“快速检测丢包”与“避免因轻微失序导致误重传”之间取得平衡。"
      }
    ]
  },

  "3.6": {
    title: "3.6 节知识点自测：拥塞控制原理",
    questions: [
      {
        title: "拥塞控制与流量控制的直观对比",
        type: "multi",
        img: "kc_3_6_1_3.6.1.jpg",
        prompt: "观察下方 5 幅示意图，选出其中形象地体现需要<b>流量控制（flow control）</b>的场景（其余场景体现的是拥塞控制）。（提示：多选题）",
        options: [
          { text: "汽车交通拥堵（Car traffic）", correct: false },
          { text: "拥挤的企鹅群（A penguin crowd）", correct: false },
          { text: "语速过快的讲话者（A talking head）", correct: true },
          { text: "拥挤的人群（A crowd of people）", correct: false },
          { text: "水杯溢出（A glass overflowing）", correct: true }
        ],
        explanation: "流量控制是“一对一”的速率匹配（防止发送方压垮接收方，如讲得太快听不过来、倒水太快水杯溢出）；拥塞控制则是“多对多”共享公共资源引发的拥堵（车流、人群、企鹅群）。"
      },
      {
        title: "两个拥塞发送方的重传比例",
        type: "single",
        img: "kc_3_6_2_3.6.2.jpg",
        prompt: "如图所示，两个发送方竞争共享瓶颈链路。假设当每个发送方的总供给负载 <i>λ</i><sub>in</sub>' 接近 <i>R</i>/2 时，交付给应用层的吞吐量 <i>λ</i><sub>out</sub> = 0.8 · <i>λ</i><sub>in</sub>'。那么发送方传输的分组中，有多大比例是<b>重传分组</b>？",
        options: [
          { text: "0.50", correct: false },
          { text: "0", correct: false },
          { text: "0.20", correct: true },
          { text: "0.80", correct: false }
        ],
        explanation: "有效吞吐量（原始数据）占总发送速率的比例为 <i>λ</i><sub>out</sub> / <i>λ</i><sub>in</sub>' = 0.80，因此其余 1 − 0.80 = <b>0.20</b>（20%）为重传分组。"
      },
      {
        title: "网络辅助拥塞控制（Network-assisted）",
        type: "multi",
        prompt: "以下哪些动作属于<b>网络辅助的拥塞控制</b>（相对于端到端拥塞控制）用于发出拥塞信号的方式？（提示：多选题）",
        options: [
          { text: "运输层接收方向发送方通告接收窗口大小。", correct: false },
          { text: "发送方根据测得的 RTT 增大而降低发送速率。", correct: false },
          { text: "数据报在拥塞路由器经历排队时延，发送方测量该时延后降速。", correct: false },
          { text: "路由器在拥塞时丢弃分组。", correct: false },
          { text: "发送方通过运输层 ACK 检测到丢包后降低发送速率。", correct: false },
          { text: "拥塞路由器在数据报首部中标记特定比特字段（如 ECN）。", correct: true },
          { text: "路由器向主机发送 ICMP 报文，明确要求其降低发送速率。", correct: true }
        ],
        explanation: "网络辅助拥塞控制由网络层路由器向端系统提供<b>显式反馈</b>（如标记 IP 首部 ECN 比特或发送显式阻塞分组/ICMP 源抑制报文）；而通过丢包或 RTT 增大由端系统自行推断属于端到端拥塞控制。"
      },
      {
        title: "端到端拥塞控制（End-to-end）",
        type: "multi",
        prompt: "以下哪些动作与<b>端到端拥塞控制</b>相关？（提示：多选题）",
        options: [
          { text: "拥塞路由器丢弃分组，导致运输层发送方因收不到对应 ACK 而推断发生拥塞。", correct: true },
          { text: "运输层发送方响应测得的 RTT 增大而降低发送速率。", correct: true },
          { text: "路由器向主机发送 ICMP 报文要求降速。", correct: false },
          { text: "发送方通过运输层 ACK 检测到丢包后降低发送速率。", correct: true },
          { text: "运输层接收方向发送方通告接收窗口大小。", correct: false },
          { text: "数据报在拥塞路由器经历排队时延，发送方测得该时延后降低发送速率。", correct: true },
          { text: "拥塞路由器在数据报首部标记特定字段。", correct: false }
        ],
        explanation: "端到端拥塞控制不依赖路由器的显式反馈，端系统仅通过对丢包（超时/3 个冗余 ACK）或时延增大（RTT 升高）的观测来推断拥塞并调整速率。通告接收窗口属于流量控制。"
      },
      {
        title: "不同拥塞控制方法的检测机制配对",
        type: "match",
        prompt: "使用下拉菜单，将每种拥塞控制方法与发送方检测拥塞的方式进行配对。",
        choices: [
          "基于时延的拥塞控制（delay-based）",
          "端到端拥塞控制（end-end）",
          "网络辅助拥塞控制（network-assisted）"
        ],
        prompts: [
          "发送方根据未收到接收方 ACK 来推断发生了报文段丢失。",
          "拥塞路由器在发往接收方的数据报中置位标记，并由接收方通过 ACK 带回给发送方以指示拥塞。",
          "发送方测量 RTT 并利用当前 RTT 测量值推断拥塞程度。"
        ],
        answers: [1, 2, 0],
        explanation: "依据 ACK 缺失推断丢包 → 端到端（B）；路由器置位标记经接收方反馈 → 网络辅助（C）；测量 RTT 推断拥塞 → 基于时延（A）。"
      }
    ]
  },

  "3.7": {
    title: "3.7 节知识点自测：TCP 拥塞控制",
    questions: [
      {
        title: "TCP 的 AIMD 算法（1）",
        type: "multi",
        prompt: "关于 TCP 的加性增、乘性减（AIMD）算法，以下哪些说法正确？（提示：多选题）",
        options: [
          { text: "AIMD 使用观测到的分组丢失来检测拥塞（注：官方题库中该项未勾选，详见解析）。", correct: false },
          { text: "每当通过 3 个冗余 ACK 检测到丢包时，AIMD 将拥塞窗口 <code>cwnd</code> 减半。", correct: true },
          { text: "每当发生超时时，将拥塞窗口 <code>cwnd</code> 降至 1 MSS。", correct: true },
          { text: "AIMD 使用测得的 RTT 时延来检测拥塞。", correct: false },
          { text: "AIMD 是一种端到端的拥塞控制方法。", correct: true },
          { text: "AIMD 是一种网络辅助的拥塞控制方法。", correct: false },
          { text: "只要检测到丢包，AIMD 总是将 <code>cwnd</code> 减半。", correct: false }
        ],
        explanation: "经典 TCP Reno 的 AIMD 是端到端拥塞控制：3 个冗余 ACK 将 <code>cwnd</code> 减半（快速恢复），超时将 <code>cwnd</code> 重置为 1 MSS（并非所有丢包都减半）。注：官方 9e 在线题库中本题仅勾选了第 2、3、5 项，此处严格与官方判题一致。"
      },
      {
        title: "TCP 发送速率的调节方式",
        type: "single",
        prompt: "TCP 实现中通常如何调节发送速率？",
        options: [
          { text: "在序号空间上维护大小为 <code>cwnd</code> 的窗口，确保未确认的在途字节数不超过 <code>cwnd</code>，并通过 AIMD 动态调整 <code>cwnd</code>。", correct: true },
          { text: "利用重传超时定时器统计自上次超时以来的发送字节数以计算发送速率，确保不超过 AIMD 设定值。", correct: false }
        ],
        explanation: "TCP 通过限制未确认数据量 <code>LastByteSent − LastByteAcked ≤ min(cwnd, rwnd)</code> 来间接控制发送速率（近似为 <code>cwnd / RTT</code>）。"
      },
      {
        title: "TCP 慢启动（Slow Start）速率增长",
        type: "single",
        prompt: "以下哪项最准确地补全句子：“在无丢包的情况下，TCP 慢启动提升发送速率的速度……”",
        options: [
          { text: "“……与 AIMD（拥塞避免）相同。”", correct: false },
          { text: "“……比 AIMD 更慢，所以才叫慢启动。”", correct: false },
          { text: "“……比 AIMD 更快。事实上，慢启动每个 RTT 将发送速率按指数级翻倍。”", correct: true }
        ],
        explanation: "“慢启动”之所以得名，只是因为其初始窗口很小（1 MSS），但随后每收到一个新 ACK 窗口加 1 MSS，每经过一个 RTT 窗口翻倍，增长速度远快于拥塞避免阶段的线性加性增。"
      },
      {
        title: "不响应拥塞的传输流",
        type: "single",
        prompt: "考虑多个运输层流共享一条拥塞链路。在发生拥塞时，对于其中一条<b>不主动降低发送速率</b>的流（如 UDP 流），路由器会如何对待它？",
        options: [
          { text: "路由器会向该发送方发送信号，强制其将发送速率减半。", correct: false },
          { text: "拥塞路由器会优先丢弃该发送方的数据报。", correct: false },
          { text: "路由器不会区别对待，它与其他经过该拥塞链路的流受到相同的处理。", correct: true }
        ],
        explanation: "普通 FIFO 尾丢弃路由器不区分流类型，也不强制限速；因此不执行拥塞控制的 UDP 流可能挤压主动降速的 TCP 流的带宽份额。"
      },
      {
        title: "TCP CUBIC 特性",
        type: "multi",
        prompt: "假设拥塞窗口 <code>cwnd</code> 尚未达到上次丢包时的窗口 <i>W</i><sub>max</sub>，那么 <b>TCP CUBIC</b> 会……（提示：多选题）",
        options: [
          { text: "当 <code>cwnd</code> 远离 <i>W</i><sub>max</sub> 时比 AIMD 增长更快；当 <code>cwnd</code> 接近 <i>W</i><sub>max</sub> 时比 AIMD 增长更慢。", correct: true },
          { text: "在相同丢包阈值 <i>W</i><sub>max</sub> 下，其窗口大小 <code>cwnd</code>（及发送速率）始终高于经典 AIMD。", correct: true },
          { text: "其发送速率的增长速度始终快于 AIMD。", correct: false }
        ],
        explanation: "TCP CUBIC 使用关于时间的三次函数控制窗口增长：远离 <i>W</i><sub>max</sub> 时快速逼近，临近 <i>W</i><sub>max</sub> 时放缓探测以减少丢包，整体吞吐曲线位于经典 Reno 之上。"
      },
      {
        title: "基于时延的拥塞控制",
        type: "match",
        prompt: "在基于时延的拥塞控制（如 TCP Vegas / BBR 思想）中，将当前测得吞吐量与 <code>cwnd / RTT<sub>min</sub></code> 的关系和发送方采取的动作进行配对。",
        choices: [
          "降低发送速率",
          "提高发送速率",
          "这种情况理论上不应发生"
        ],
        prompts: [
          "当前测得的吞吐量大于 <code>cwnd / RTT<sub>min</sub></code>",
          "当前测得的吞吐量等于或略小于 <code>cwnd / RTT<sub>min</sub></code>",
          "当前测得的吞吐量远小于 <code>cwnd / RTT<sub>min</sub></code>"
        ],
        answers: [2, 1, 0],
        explanation: "<code>RTT<sub>min</sub></code> 是无排队时的最小往返时延，因此实际吞吐量不会超过 <code>cwnd / RTT<sub>min</sub></code>（C）；若接近该值说明路径无明显排队拥塞，可线性提高速率（B）；若远小于该值说明排队时延增大、路径拥塞，应降低速率（A）。"
      }
    ]
  },

  "3.8": {
    title: "3.8 节知识点自测：运输层功能的演化（QUIC）",
    questions: [
      {
        title: "QUIC 流（Streams）的优势",
        type: "multi",
        prompt: "QUIC 引入“流（streams）”概念有哪些优势？（提示：多选题）",
        options: [
          { text: "使用 <i>N</i> 条流时总吞吐量可提升 <i>N</i> 倍，因为每条流拥有各自独立的拥塞控制。", correct: false },
          { text: "多条流支持并发获取多个 Web 对象，同时避免队头阻塞（HOL blocking）。", correct: true },
          { text: "由于每条流拥有独立的差错控制，当某一条流发生丢包或损坏时，其他流不受影响。", correct: true }
        ],
        explanation: "QUIC 在单条连接上复用多条独立的逻辑流，每条流独立进行可靠交付与差错恢复（避免 TCP 的队头阻塞），但所有流共享连接级的拥塞控制（并不会使吞吐量翻 <i>N</i> 倍）。"
      },
      {
        title: "在应用层实现 QUIC 的优势",
        type: "multi",
        prompt: "在应用层（基于 UDP）实现 QUIC 运输层功能有哪些优势？（提示：多选题）",
        options: [
          { text: "在应用层可以更好地优化代码性能，从而必然比操作系统内核实现更快。", correct: false },
          { text: "作为应用层协议，QUIC 可以按“应用程序更新频率”快速迭代，而不必等待操作系统内核升级。", correct: true },
          { text: "QUIC 可以在单次握手中同时完成连接参数（安全加密、可靠性、流控与拥塞控制）协商，而无需像 TCP+TLS 那样分两次握手。", correct: true },
          { text: "QUIC 采用了与 TCP 完全不同的全新拥塞控制和差错恢复机制，因此性能必然全面超越 TCP。", correct: false }
        ],
        explanation: "QUIC 部署在用户态应用层，便于快速演进更新，并将运输层建连与 TLS 加密握手合并为 1-RTT（甚至 0-RTT）；其拥塞控制与差错恢复思想仍借鉴 TCP 的成熟机制。"
      }
    ]
  }
};
