window.KC_CH05 = {
  "5.1": {
    title: "5.1 节知识点自测：概述",
    questions: [
      {
        title: "路由选择（Routing）与转发（Forwarding）的区别",
        type: "multi",
        prompt: "以下哪些陈述正确区分了<b>路由选择（routing）</b>与<b>转发（forwarding）</b>？（多选题，请选择所有正确项）",
        options: [
          { text: "转发是指决定分组从源到目的地所经路径的动作，并在数据平面中实现。", correct: false },
          { text: "转发是指将分组从路由器的输入链路移动到适当输出链路的动作，并在数据平面中实现。", correct: true },
          { text: "路由选择是指将分组从路由器的输入链路移动到适当输出链路的动作，并在控制平面中实现。", correct: false },
          { text: "路由选择是指将分组从路由器的输入链路移动到适当输出链路的动作，并在数据平面中实现。", correct: false },
          { text: "转发是指决定分组从源到目的地所经路径的动作，并在控制平面中实现。", correct: false },
          { text: "转发是指将分组从路由器的输入链路移动到适当输出链路的动作，并在控制平面中实现。", correct: false },
          { text: "路由选择是指决定分组从源到目的地所经路径的动作，并在控制平面中实现。", correct: true },
          { text: "路由选择是指决定分组从源到目的地所经路径的动作，并在数据平面中实现。", correct: false }
        ],
        explanation: "<b>转发</b>是路由器本地的、纳秒级的<b>数据平面</b>动作（将分组从输入端口送到合适的输出端口）；<b>路由选择</b>是全网范围的、秒级的<b>控制平面</b>动作（确定分组从源到目的地的端到端路径并生成转发表）。"
      },
      {
        title: "构建网络层控制平面的两种方法",
        type: "match",
        prompt: "请将下列控制平面实现方法与其对应的工作原理进行配对。",
        choices: [
          "网络运维人员使用简单网络管理协议（SNMP）向路由器安装转发表。",
          "一个（通常是远程的）控制器收集来自路由器的信息，计算转发表并将其下发安装到各路由器中。",
          "独立的路由选择算法组件运行在每一台路由器中，并在控制平面彼此交互；每台路由器中的路由算法组件各自计算本地转发表。"
        ],
        prompts: [
          "每路由器控制平面（Per-router control plane）",
          "软件定义网络（SDN）"
        ],
        answers: [2, 1],
        explanation: "配对关系：每路由器控制平面 → C（各路由器独立运行路由组件并互相通信计算本地转发表）；SDN → B（逻辑上集中的远程控制器统一计算并下发流表/转发表）。"
      }
    ]
  },

  "5.2": {
    title: "5.2 节知识点自测：路由选择算法",
    questions: [
      {
        title: "什么是“好”路径？",
        type: "single",
        prompt: "对于路由选择协议而言，所谓一条<b>“好（good）”路径</b>的准确定义是什么？（请选择最佳单项答案）",
        options: [
          { text: "跳数（hop count）最少的路径。", correct: false },
          { text: "几乎没有或完全没有拥塞的路径。", correct: false },
          { text: "路由选择算法通常基于抽象的链路权重（开销）工作，这些权重可以代表上述任意一种指标或其综合组合。", correct: true },
          { text: "带宽最高的路径。", correct: false },
          { text: "时延最低的路径。", correct: false }
        ],
        explanation: "路由算法在抽象带权图上寻找“最低开销（least-cost）”路径；链路开销可以由管理员定义为跳数、链路带宽倒数、传播时延、拥塞程度或它们的综合指标。"
      },
      {
        title: "Dijkstra 链路状态路由算法的性质",
        type: "multi",
        prompt: "考虑使用 Dijkstra 链路状态路由算法计算从源节点 <i>a</i> 到其他节点 <i>b, c, d, e, f</i> 的最低开销路径。以下哪些陈述是正确的？（符号含义参见教材 5.2 节，多选题）",
        options: [
          { text: "假设节点 <i>b, c, d</i> 已经加入集合 <i>N'</i>，则在算法剩余执行过程中它们将一直留在 <i>N'</i> 中，因为从 <i>a</i> 到 <i>b, c, d</i> 的最低开销路径已经确定。", correct: true },
          { text: "在初始化步骤之后，如果节点 <i>b</i> 和 <i>c</i> 与 <i>a</i> 直接相连，则到 <i>b</i> 和 <i>c</i> 的最低开销路径绝不会再从初始直连开销发生变化。", correct: false },
          { text: "矢量 <i>D</i>(<i>v</i>)（当前已知从 <i>a</i> 到任意节点 <i>v</i> 的最低路径开销）在每次迭代后绝不会增大。", correct: true },
          { text: "矢量 <i>D</i>(<i>v</i>) 在每次迭代后总是严格减小。", correct: false },
          { text: "在初始化步骤中，从 <i>a</i> 到每个目的节点的初始开销被设为直连链路开销（若直接相连）或无穷大 ∞（若不直接相连）。", correct: true }
        ],
        explanation: "Dijkstra 算法中，一旦节点加入 <i>N'</i> 其最短路径即永久确定；每次松弛仅在发现更小值时更新 <i>D</i>(<i>v</i>)，因此 <i>D</i>(<i>v</i>) 单调非递增（不会增大，但未必每次都严格减小）；直连邻居也可能在后续迭代中通过多跳路径获得更小的开销。"
      },
      {
        title: "路由选择算法的分类特征",
        type: "match",
        prompt: "请将下列路由选择方法与各自的特征进行配对。",
        choices: [
          "路由随时间快速变化。",
          "所有路由器都掌握完整的网络拓扑和所有链路开销信息。",
          "路由随时间缓慢变化。",
          "一种迭代式的计算与邻居信息交换过程；路由器最初可能仅知道直接相连链路的开销。"
        ],
        prompts: [
          "集中式、全局路由（Centralized, global routing）",
          "分布式路由（Decentralized routing）",
          "静态路由（Static routing）",
          "动态路由（Dynamic routing）"
        ],
        answers: [1, 3, 2, 0],
        explanation: "配对关系：集中式/全局路由 → B；分布式路由 → D；静态路由 → C；动态路由 → A。"
      },
      {
        title: "Dijkstra 链路状态算法演练（1）",
        type: "single",
        img: "kc_5_2_4_Dijsktra_kc_network.png",
        prompt: "考虑下图所示的网络，使用 Dijkstra 算法计算从源节点 <b><i>a</i></b> 到所有目的地的最低开销路径。假设节点 <b><i>b</i></b> 和 <b><i>d</i></b> 已经被加入集合 <i>N'</i>，请问<b>下一个被加入 <i>N'</i> 的节点</b>是哪一个？",
        options: [
          { text: "c", correct: false },
          { text: "f", correct: false },
          { text: "e", correct: true }
        ],
        explanation: "当 <i>N'</i> = {<i>a, b, d</i>} 时，检查尚未加入 <i>N'</i> 的节点 <i>c, e, f</i> 的当前最小距离 <i>D</i>(·)，其中节点 <b><i>e</i></b> 具有最小当前距离（4），因此下一个加入 <i>N'</i> 的节点是 <b><i>e</i></b>。"
      },
      {
        title: "Dijkstra 链路状态算法演练（2）",
        type: "single",
        img: "kc_5_2_5_Dijsktra_kc_network.png",
        prompt: "承接上题：在节点 <b><i>b</i></b> 和 <b><i>d</i></b> 已经加入 <i>N'</i> 之后，<b>下一个被加入 <i>N'</i> 的节点（即节点 <i>e</i>）</b>对应的最低路径开销是多少？",
        options: [
          { text: "7", correct: false },
          { text: "6", correct: false },
          { text: "5", correct: false },
          { text: "4", correct: true }
        ],
        explanation: "从 <i>a</i> 经由已确定集合 <i>N'</i> = {<i>a, b, d</i>} 到达节点 <i>e</i> 的最低路径开销为 <b>4</b>。"
      }
    ]
  },

  "5.3": {
    title: "5.3 节知识点自测：因特网中自治系统内部的路由选择 OSPF",
    questions: [
      {
        title: "域间路由与域内路由的定义",
        type: "match",
        prompt: "请将“域间路由（interdomain routing）”和“域内路由（intradomain routing）”与其准确定义进行配对。（回顾：AS 即自治系统，指受单一组织管理的网络。）",
        choices: [
          "在不同自治系统（AS，即不同“网络”）之间进行的路由选择。",
          "在同一公共子网内两个物理相连接口之间转发分组。",
          "在同一个自治系统（AS，即同一“网络”）内部各路由器之间进行的路由选择。",
          "在两个不同但相邻的子网接口之间转发分组。"
        ],
        prompts: [
          "域间路由（Interdomain routing）",
          "域内路由（Intradomain routing）"
        ],
        answers: [0, 2],
        explanation: "配对关系：域间路由 → A（不同 AS 之间的路由，如 BGP）；域内路由 → C（同一 AS 内部的路由，如 OSPF）。"
      },
      {
        title: "开放最短路径优先（OSPF）协议特性",
        type: "multi",
        prompt: "请勾选以下关于 <b>OSPF</b> 协议的所有正确陈述。（多选题）",
        options: [
          { text: "OSPF 因特网路由选择协议实现的是 Bellman-Ford 距离矢量路由算法。", correct: false },
          { text: "OSPF 使用类 Dijkstra 算法来实现最低开销路径路由。", correct: true },
          { text: "OSPF 支持层次化路由（通过划分区域 area 实现）。", correct: true },
          { text: "OSPF 是一种域内（AS 内部）路由选择协议。", correct: true },
          { text: "OSPF 是一种域间（AS 间）路由选择协议。", correct: false }
        ],
        explanation: "OSPF 属于域内（AS 内部）链路状态路由协议，采用 Dijkstra 算法计算最短路径树，并支持通过划分主干区域和普通区域实现层次化路由。"
      },
      {
        title: "OSPF 与 BGP 的核心特征对比",
        type: "multi",
        prompt: "以下哪些特征属于 <b>OSPF</b> 路由选择协议（而非 BGP）？（多选题）",
        options: [
          { text: "是一种域内（intra-domain）路由选择协议。", correct: true },
          { text: "是一种域间（inter-domain）路由选择协议。", correct: false },
          { text: "策略（而非最低开销等性能指标）主导所选用的路径。", correct: false },
          { text: "寻找从源到目的地的最低开销路径。", correct: true },
          { text: "在网络中洪泛（广播）链路状态控制信息。", correct: true }
        ],
        explanation: "OSPF 是域内链路状态协议，通过洪泛链路状态通告获取全网拓扑并计算最低开销路径；而域间路由与策略主导属于 BGP 的特征。"
      }
    ]
  },

  "5.4": {
    title: "5.4 节知识点自测：ISP 之间的路由选择 BGP",
    questions: [
      {
        title: "单一网络内部路由的相关概念",
        type: "multi",
        prompt: "在以下协议、术语和考量因素中，请勾选所有与<b>“单一网络（通常由同一组织拥有和运营）内部的路由选择”</b>相关的项。（多选题）",
        options: [
          { text: "域内路由（intra-domain routing）", correct: true },
          { text: "OSPF", correct: true },
          { text: "AS 内部路由（intra-AS routing）", correct: true },
          { text: "更多受路由策略驱动，而非端到端性能驱动", correct: false },
          { text: "BGP", correct: false },
          { text: "更多受性能驱动，而非路由策略驱动", correct: true },
          { text: "域间路由（inter-domain routing）", correct: false },
          { text: "AS 间路由（inter-AS routing）", correct: false }
        ],
        explanation: "单一管理域内部的路由称为域内路由 / AS 内部路由，典型代表是 OSPF，以性能优化（最低开销）为主导；而 BGP 属于域间 / AS 间路由，以商业策略为主导。"
      },
      {
        title: "BGP 路径通告与商业策略（1）",
        type: "multi",
        img: "kc_5_4_2_policy1.jpg",
        prompt: "假定提供商网络只愿意承载进出其客户网络的流量（不为对等体提供中转服务），客户网络只愿意承载进出自身的流量。考虑下图，为了实现这一策略，<b>网络 C 会将路径 <code>Cy</code> 通告给以下哪些网络</b>？（多选题）",
        options: [
          { text: "x", correct: true },
          { text: "B", correct: true },
          { text: "w", correct: false },
          { text: "A", correct: true }
        ],
        explanation: "<i>y</i> 是提供商 C 的客户网络，C 希望自己的所有直连邻居（包括对等提供商 A、B 以及其他客户 x）都能访问其付费客户 y，从而由 C 赚取流量费，因此 C 会向直连的 <b>A、B、x</b> 通告路径 <code>Cy</code>（w 与 C 不直接相连）。"
      },
      {
        title: "BGP 路径通告与商业策略（2）",
        type: "multi",
        img: "kc_5_4_3_policy1.jpg",
        prompt: "承接上题策略：假定 C 已经向 A 通告了路径 <code>Cy</code>。为了实现“不为非客户中转”的策略，<b>网络 A 会将路径 <code>ACy</code> 通告给以下哪些网络</b>？（多选题）",
        options: [
          { text: "C", correct: false },
          { text: "B", correct: false },
          { text: "x", correct: false },
          { text: "w", correct: true }
        ],
        explanation: "A 从对等提供商 C 学到 <code>Cy</code>，A 愿意让自己的付费客户 <b>w</b> 经由自己访问 y，但 A 绝不会把从对等体 C 学到的路由再通告给另一对等体 B（否则 A 会替 B 和 C 免费中转流量），故 A 仅向 <b>w</b> 通告 <code>ACy</code>。"
      },
      {
        title: "BGP 路径通告与商业策略（3）",
        type: "multi",
        img: "kc_5_4_4_policy1.jpg",
        prompt: "承接上题策略：假定 C 已经向双宿主客户网络 x 通告了路径 <code>Cy</code>。为了实现“客户网络只承载进出自身的流量”的策略，<b>网络 x 会将路径 <code>xCy</code> 通告给以下哪些网络</b>？（多选题）",
        options: [
          { text: "B", correct: false },
          { text: "以上网络都不通告（None of these other networks）", correct: true },
          { text: "w", correct: false },
          { text: "C", correct: false },
          { text: "A", correct: false }
        ],
        explanation: "x 是一个双宿主桩客户网络，它既不愿充当 B 与 C 之间的中转通道，也不应把 <code>xCy</code> 回告给 C。因此 x <b>不向任何其他网络通告</b> <code>xCy</code>。"
      },
      {
        title: "eBGP 与 iBGP 会话识别",
        type: "match",
        img: "kc_5_4_5_ebgp_ibgp.jpg",
        prompt: "考虑下图中自治系统 AS2 内的路由器 <b>2c</b> 和 <b>2d</b>，请配对它们分别是从哪台路由器、通过哪种 BGP 会话学到通往目的网络 <i>X</i> 的路径 <code>AS3, X</code>。",
        choices: [
          "通过 iBGP 从 3a 学到。",
          "通过 eBGP 从 3a 学到。",
          "通过 iBGP 从 2c 学到。",
          "通过 eBGP 从 2c 学到。",
          "通过 eBGP 从 x 学到。"
        ],
        prompts: [
          "路由器 2c 是如何学到通往目的网络 X 的路径 AS3, X 的？",
          "路由器 2d 是如何学到通往目的网络 X 的路径 AS3, X 的？"
        ],
        answers: [1, 2],
        explanation: "2c 位于 AS2 边界并与 AS3 的边界路由器 3a 直接相连，故 2c <b>通过 eBGP 从 3a 学到</b>（选 B）；2d 与 2c 同属 AS2，故 2d <b>通过 iBGP 从 2c 学到</b>（选 C）。"
      }
    ]
  },

  "5.5": {
    title: "5.5 节知识点自测：SDN 控制平面",
    questions: [
      {
        title: "SDN 体系结构的三层划分",
        type: "match",
        img: "kc_5_5_1_SDN_layers.jpg",
        prompt: "观察下图所示的 SDN 分层体系结构，请将下列各层名称与图中的标号 (a)、(b)、(c) 正确配对。",
        choices: [
          "(a)",
          "(c)",
          "(b)"
        ],
        prompts: [
          "SDN 控制器（网络操作系统）",
          "SDN 受控交换机",
          "网络控制应用程序"
        ],
        answers: [2, 1, 0],
        explanation: "SDN 体系结构自顶向下依次为：(a) 网络控制应用程序（最上层大脑）；(b) SDN 控制器 / 网络操作系统（中间层）；(c) SDN 受控交换机（底层数据平面设备）。"
      },
      {
        title: "SDN 控制器的内部子层结构（1）",
        type: "multi",
        img: "kc_5_5_2_SDN_controller_sublayers.jpg",
        prompt: "下图中标为<b>“面向网络控制应用的接口与抽象（Interface, abstractions for network control apps）”</b>的控制器顶层子层包含哪些功能？（多选题）",
        options: [
          { text: "OpenFlow 协议", correct: false },
          { text: "交换机信息（Switch information）", correct: false },
          { text: "主机信息（Host information）", correct: false },
          { text: "意图（Intent）", correct: true },
          { text: "统计数据（Statistics）", correct: false },
          { text: "链路状态信息（Link-state information）", correct: false },
          { text: "网络拓扑图（Network graph）", correct: true },
          { text: "流表（Flow tables）", correct: false }
        ],
        explanation: "北向接口与抽象层向网络控制应用提供高层抽象，主要包括<b>网络图（Network graph）</b>和<b>意图（Intent）</b>（以及 REST API 等）。"
      },
      {
        title: "SDN 控制器的内部子层结构（2）",
        type: "multi",
        img: "kc_5_5_3_SDN_controller_sublayers.jpg",
        prompt: "下图中标为<b>“全网分布式健壮状态管理（Network-wide distributed, robust state management）”</b>的控制器中间子层包含哪些信息？（多选题）",
        options: [
          { text: "流表（Flow tables）", correct: true },
          { text: "链路状态信息（Link-state information）", correct: true },
          { text: "网络拓扑图（Network graph）", correct: false },
          { text: "OpenFlow 协议", correct: false },
          { text: "意图（Intent）", correct: false },
          { text: "交换机信息（Switch information）", correct: true },
          { text: "主机信息（Host information）", correct: true },
          { text: "统计数据（Statistics）", correct: true }
        ],
        explanation: "网络范围状态管理层维护全网底层的最新状态数据，包括：<b>链路状态信息、主机信息、交换机信息、流表副本与流量统计数据</b>。"
      },
      {
        title: "SDN 控制器的内部子层结构（3）",
        type: "multi",
        img: "kc_5_5_4_SDN_controller_sublayers.jpg",
        prompt: "下图中标为<b>“与受控设备的通信层（Communication to/from controlled device）”</b>的控制器底层子层包含哪项功能？（多选题）",
        options: [
          { text: "网络拓扑图（Network graph）", correct: false },
          { text: "主机信息（Host information）", correct: false },
          { text: "OpenFlow 协议", correct: true },
          { text: "流表（Flow tables）", correct: false },
          { text: "链路状态信息（Link-state information）", correct: false },
          { text: "交换机信息（Switch information）", correct: false },
          { text: "意图（Intent）", correct: false },
          { text: "统计数据（Statistics）", correct: false }
        ],
        explanation: "控制器最底层的通信层通过南向协议（典型代表为 <b>OpenFlow 协议</b>）与远程受控交换机交换控制指令与事件报告。"
      }
    ]
  },

  "5.6": {
    title: "5.6 节知识点自测：ICMP：因特网控制报文协议",
    questions: [
      {
        title: "ICMP 协议的核心特性",
        type: "multi",
        prompt: "以下关于 <b>ICMP（因特网控制报文协议）</b> 的陈述中，哪些是正确的？（多选题）",
        options: [
          { text: "ICMP 被主机和路由器用于互相沟通网络层信息。", correct: true },
          { text: "ICMP 报文直接封装在 IP 数据报中传输，而不是作为 UDP 或 TCP 报文段的有效载荷。", correct: true },
          { text: "ICMP 报文承载在目的端口号为 86 的 UDP 报文段中。", correct: false },
          { text: "ICMP 通过在 IP 首部中标记特定比特位来在主机和路由器间传递信息。", correct: false },
          { text: "Traceroute 程序利用了 ICMP 中的 TTL 过期（TTL-expired）报文类型。", correct: true }
        ],
        explanation: "ICMP 位于 IP 之上但从体系结构上属于网络层的一部分，用于主机和路由器间传递差错报告与网络诊断信息；ICMP 报文直接作为 IP 有效载荷（协议号 1）传输，不经 UDP/TCP；<code>traceroute</code> 依赖路由器返回的 ICMP TTL 过期报文（Type 11 Code 0）探测沿途各跳。"
      }
    ]
  }
};
