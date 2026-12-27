window.KC_CH06 = {
  "6.1": {
    title: "6.1 节知识点自测：链路层概述与服务",
    questions: [
      {
        title: "链路层服务",
        type: "multi",
        prompt: "以下哪些服务可能在<b>链路层协议</b>中实现？（提示：多选题，请选择所有正确选项）",
        options: [
          { text: "协调对共享物理媒介的访问（多路访问控制）。", correct: true },
          { text: "从网络层协议向下复用 / 向网络层协议向上分用（成帧与封装）。", correct: true },
          { text: "跨越多台 IP 路由器的端到端路径选择。", correct: false },
          { text: "直连节点之间的 TLS 安全保护（包含身份认证）。", correct: false },
          { text: "比特级差错检测与纠正。", correct: true },
          { text: "基于目的 IP 地址的查找与转发。", correct: false },
          { text: "直连节点之间的可靠数据传送。", correct: true },
          { text: "直连节点之间的流量控制。", correct: true }
        ],
        explanation: "链路层负责单跳直连节点间的通信，可提供成帧（复用/分用）、链路接入（协调共享媒介）、可靠交付、流量控制以及差错检测/纠正。跨路由器路径选择与 IP 查表转发属于网络层，TLS 安全位于运输层/应用层之间。"
      }
    ]
  },

  "6.2": {
    title: "6.2 节知识点自测：差错检测和纠正技术",
    questions: [
      {
        title: "二维奇偶校验（2D-Parity）",
        type: "multi",
        prompt: "关于对载荷计算的<b>二维奇偶校验（2D-parity）</b>，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "二维奇偶校验能够检测并纠正载荷中任意情况的 2 比特翻转。", correct: false },
          { text: "二维奇偶校验能够检测载荷中任意情况的 2 比特翻转。", correct: true },
          { text: "二维奇偶校验能够检测载荷中任意情况的 1 比特翻转。", correct: true },
          { text: "二维奇偶校验能够检测并纠正载荷中任意情况的 1 比特翻转。", correct: true }
        ],
        explanation: "二维奇偶校验可利用出错行与出错列的唯一交点，检测并纠正任意单比特翻转；对于任意双比特翻转，它总能检测到（至少有两行或两列校验出错），但无法唯一确定翻转位置，因此不能纠正。"
      }
    ]
  },

  "6.3": {
    title: "6.3 节知识点自测：多路访问链路和协议",
    questions: [
      {
        title: "信道划分协议（Channel Partitioning）",
        type: "multi",
        prompt: "关于<b>信道划分协议</b>（如 TDMA、FDMA），以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "可能存在信道处于空闲、某节点有帧要发送却被媒介访问协议阻止发送的时刻。", correct: true },
          { text: "当所有节点始终都有帧要发送时，信道划分协议可以达到 100% 的信道利用率。", correct: true },
          { text: "当仅有一个节点始终有帧要发送时，信道划分协议可以达到 100% 的信道利用率。", correct: false },
          { text: "可能出现多个节点同时发送而导致碰撞的情况。", correct: false }
        ],
        explanation: "TDMA/FDMA 为每个节点静态预留了专属时隙或频段，彻底消除了碰撞；全员满载时利用率可达 100%，但即使只有一个活跃节点，它也只能使用分给自己的 1/<i>N</i> 带宽，其余时隙/频段只能空置。"
      },
      {
        title: "纯 ALOHA 与 CSMA",
        type: "multi",
        prompt: "关于<b>纯 ALOHA（Pure ALOHA）</b>和<b>CSMA（含带与不带碰撞检测）</b>的共同特点，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "可能发生多个节点同时传输而产生碰撞。", correct: true },
          { text: "当仅有一个节点始终有帧要发送时，纯 ALOHA 和 CSMA 可以达到 100% 的信道利用率。", correct: true },
          { text: "当信道空闲且某节点有帧要发送时，协议仍会长期阻止该节点发送。", correct: false },
          { text: "当所有节点始终都有帧要发送时，纯 ALOHA 和 CSMA 可以达到 100% 的信道利用率。", correct: false }
        ],
        explanation: "随机接入协议（ALOHA、CSMA、CSMA/CD）允许单个活跃节点独占全部信道速率（100% 利用率）；但在多节点同时发送时会发生碰撞，因此高负载下无法达到 100% 利用率。"
      },
      {
        title: "轮询与令牌传递协议",
        type: "multi",
        prompt: "关于<b>轮询（Polling）</b>与<b>令牌传递（Token-Passing）</b>协议，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "当仅有一个节点始终有帧要发送时，这类协议可以达到接近 100% 的利用率（略低于 100% 是由于少量媒介访问控制开销，而非碰撞）。", correct: true },
          { text: "可能长时间出现信道空闲、某节点有帧要发送却被协议阻止发送的情况。", correct: false },
          { text: "可能发生同时传输导致的碰撞。", correct: false },
          { text: "当所有节点始终都有帧要发送时，这类协议可以达到接近 100% 的信道利用率（略低于 100% 是由于少量控制开销，而非碰撞）。", correct: true }
        ],
        explanation: "轮流协议结合了信道划分与随机接入的优点：无碰撞，且无论单节点活跃还是全节点活跃，利用率均可接近 100%（仅损失少量轮询报文或令牌传递开销）。"
      },
      {
        title: "多路访问协议特征对比（a）：无碰撞",
        type: "multi",
        prompt: "考虑我们学习过的四类多路访问协议：(1) TDMA 与 FDMA，(2) CSMA 与 CSMA/CD，(3) ALOHA，(4) 轮询（Polling）。其中哪些协议是<b>无碰撞（collision-free）</b>的？（提示：多选题）",
        options: [
          { text: "TDMA 与 FDMA", correct: true },
          { text: "轮询（Polling）", correct: true },
          { text: "ALOHA", correct: false },
          { text: "CSMA 与 CSMA/CD", correct: false }
        ],
        explanation: "TDMA/FDMA 通过正交划分时间或频率避免碰撞，轮询通过主节点逐一授权避免碰撞；ALOHA 与 CSMA/CSMA-CD 均属于随机接入协议，都可能发生碰撞。"
      },
      {
        title: "多路访问协议特征对比（b）：集中控制",
        type: "multi",
        prompt: "考虑上述四类协议：哪些协议需要某种形式的<b>集中式控制（centralized control）</b>来协调信道访问？（提示：多选题）",
        options: [
          { text: "CSMA 与 CSMA/CD", correct: false },
          { text: "TDMA 与 FDMA", correct: true },
          { text: "轮询（Polling）", correct: true },
          { text: "ALOHA", correct: false }
        ],
        explanation: "轮询依赖主节点集中调度；TDMA/FDMA 需要集中分配时隙或频段并维护同步。ALOHA 和 CSMA/CD 则是完全分散的协议。"
      },
      {
        title: "多路访问协议特征对比（c）：最大利用率接近 1",
        type: "multi",
        prompt: "考虑上述四类协议：对于哪些协议，其<b>最大信道利用率等于 1（或非常接近 1）</b>？（提示：多选题）",
        options: [
          { text: "ALOHA", correct: false },
          { text: "CSMA 与 CSMA/CD", correct: false },
          { text: "轮询（Polling）", correct: true },
          { text: "TDMA 与 FDMA", correct: true }
        ],
        explanation: "在多节点竞争下，TDMA/FDMA 与轮询协议无碰撞浪费，最大利用率可达 1（或接近 1）；ALOHA 最大效率仅 1/(2<i>e</i>) 或 1/<i>e</i>，CSMA/CD 也受传播时延与碰撞损耗限制。"
      },
      {
        title: "多路访问协议特征对比（d）：有界等待时间",
        type: "multi",
        prompt: "考虑上述四类协议：对于哪些协议，节点能够明确知道自己成功获得信道访问权之前<b>存在一个确定的最大等待时间上界</b>？（提示：多选题）",
        options: [
          { text: "ALOHA", correct: false },
          { text: "TDMA 与 FDMA", correct: true },
          { text: "CSMA 与 CSMA/CD", correct: false },
          { text: "轮询（Polling）", correct: true }
        ],
        explanation: "TDMA/FDMA 与轮询按确定性周期分配传输机会，等待时间有严格上界；ALOHA 与 CSMA/CD 采用随机退避竞争，理论上可能遭遇连续碰撞，没有确定性的等待上界。"
      }
    ]
  },

  "6.4": {
    title: "6.4 节知识点自测：交换局域网（MAC、ARP、以太网与交换机）",
    questions: [
      {
        title: "不同类型地址的属性对比（a）：仅属于 MAC 地址",
        type: "multi",
        prompt: "我们已经学习了 IPv4 地址和 MAC 地址。请选出以下属性中<b>仅属于 MAC 地址</b>（不属于 IPv4 地址）的所有选项！（提示：多选题）",
        options: [
          { text: "该地址在同一子网内的所有主机中必须唯一。", correct: false },
          { text: "这是一个 128 比特的地址。", correct: false },
          { text: "这是一个网络层地址。", correct: false },
          { text: "这是一个 32 比特的地址。", correct: false },
          { text: "这是一个链路层地址。", correct: true },
          { text: "这是一个 48 比特的地址。", correct: true },
          { text: "该地址由 DHCP 分配。", correct: false },
          { text: "当主机从一个网络移动到另一个网络时，该地址保持不变。", correct: true }
        ],
        explanation: "仅属于 MAC 地址的特性：链路层地址、48 比特长度、具有平面结构且随网卡固定（移动网络时不变）。128 比特属于 IPv6；“子网内唯一”则是 IPv4 与 MAC 共同的属性。"
      },
      {
        title: "不同类型地址的属性对比（b）：仅属于 IPv4 地址",
        type: "multi",
        prompt: "请选出以下属性中<b>仅属于 IPv4 地址</b>（不属于 MAC 地址）的所有选项！（提示：多选题）",
        options: [
          { text: "这是一个 48 比特的地址。", correct: false },
          { text: "当主机从一个网络移动到另一个网络时，该地址保持不变。", correct: false },
          { text: "这是一个 128 比特的地址。", correct: false },
          { text: "这是一个链路层地址。", correct: false },
          { text: "该地址可由 DHCP 动态分配。", correct: true },
          { text: "这是一个网络层地址。", correct: true },
          { text: "该地址在同一子网内的所有主机中必须唯一。", correct: false },
          { text: "这是一个 32 比特的地址。", correct: true }
        ],
        explanation: "仅属于 IPv4 地址的特性：网络层地址、32 比特长度、可通过 DHCP 动态获取。它与 MAC 地址共同拥有“同一子网内唯一”的特性。"
      },
      {
        title: "不同类型地址的属性对比（c）：两者共有属性",
        type: "multi",
        prompt: "请选出以下属性中<b>同时属于 IPv4 地址和 MAC 地址</b>的选项！",
        options: [
          { text: "该地址由 DHCP 分配。", correct: false },
          { text: "当主机从一个网络移动到另一个网络时，该地址保持不变。", correct: false },
          { text: "这是一个 48 比特的地址。", correct: false },
          { text: "这是一个网络层地址。", correct: false },
          { text: "这是一个 128 比特的地址。", correct: false },
          { text: "这是一个 32 比特的地址。", correct: false },
          { text: "这是一个链路层地址。", correct: false },
          { text: "该地址在同一子网内的所有主机中必须唯一。", correct: true }
        ],
        explanation: "在同一子网内，每台主机的 IPv4 地址和 MAC 地址都必须各不相同，否则会发生地址冲突。"
      },
      {
        title: "以太网帧的各个字段",
        type: "match",
        prompt: "请将下列以太网帧中的字段名称与其功能/用途进行配对。",
        choices: [
          "以太网帧中不存在该字段。",
          "用于检测（在理论上也可能用于纠正）帧中的比特级差错。",
          "发送节点的 48 比特 MAC 地址。",
          "仅用于检测、绝不用于纠正帧中的比特级差错。",
          "该字段的内容通常（但不总是）是一个网络层 IP 数据报。",
          "用于在接收端将载荷向上分用到对应的上层协议（如 IP、ARP）。",
          "用于流量控制。"
        ],
        prompts: [
          "循环冗余检测（CRC）字段",
          "源地址（Source address）字段",
          "数据载荷（Data / payload）字段",
          "类型（Type）字段",
          "序号（Sequence number）字段"
        ],
        answers: [1, 2, 4, 5, 0],
        explanation: "配对关系：CRC 字段 → B；源地址字段 → C（发送方 48 比特 MAC）；数据载荷字段 → E（通常封装 IP 数据报，也可封装 ARP 等）；类型字段 → F（向上分用至网络层协议）；序号字段 → A（以太网是无连接不可靠服务，帧中没有序号字段）。"
      },
      {
        title: "交换机的转发与过滤",
        type: "single",
        prompt: "假设一个以太网帧到达一台以太网交换机，而该交换机并不知道哪一个端口通往该帧的<b>目的 MAC 地址</b>。此时交换机会怎么做？",
        options: [
          { text: "随机选择一个端口并将该帧转发出去。", correct: false },
          { text: "使用地址解析协议（ARP）来查询对应的输出端口。", correct: false },
          { text: "直接丢弃该帧而不转发。", correct: false },
          { text: "将该帧向除到达端口之外的所有其他端口泛洪（广播转发）。", correct: true }
        ],
        explanation: "当交换机转发表中查不到目的 MAC 地址的表项时，会执行泛洪（flooding），即把该帧复制并从除入端口外的所有端口发送出去。"
      },
      {
        title: "自学习交换机（Self-Learning Switch）",
        type: "multi",
        prompt: "关于<b>自学习交换机</b>，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "自学习交换机会将到达帧的源 MAC 地址与到达端口号关联起来并存入转发表，从而学到通往该 MAC 地址的端口。", correct: true },
          { text: "自学习交换机免除了网络管理员手动配置转发表的至少一项管理负担（即插即用）。", correct: true },
          { text: "自学习交换机永远不会忘记已经学到的“MAC 地址 <i>x</i> ↔ 端口 <i>y</i>”关联。", correct: false },
          { text: "如果在一段老化时间（aging time）内没有再从端口 <i>y</i> 收到源 MAC 为 <i>x</i> 的帧，自学习交换机会自动删除（老化淘汰）该表项。", correct: true }
        ],
        explanation: "自学习交换机是即插即用的：根据入帧的源 MAC 和入端口自动构建转发表，并配有老化计时器（aging time），超时未更新的表项会自动删除，以适应主机拔出或换口。"
      },
      {
        title: "自学习交换机场景分析",
        type: "single",
        img: "kc_6_4_7_switch_6.4-7.jpg",
        prompt: "考虑下图所示的星形以太网局域网，假定交换机为自学习交换机且转发表初始为空。假设 C 向 C' 发送一个以太网帧，随后 C' 向 C 回复一个以太网帧。请问在这两个帧中，有多少个帧也会到达 <b>B 的接口</b>？",
        options: [
          { text: "4", correct: false },
          { text: "2", correct: false },
          { text: "1", correct: true },
          { text: "0", correct: false }
        ],
        explanation: "第 1 帧（C → C'）：转发表为空，交换机学习 C 的端口后将帧泛洪给除 C 外的所有接口，因此 <b>B 会收到第 1 帧</b>。第 2 帧（C' → C）：交换机学习 C' 的端口，并查表命中 C 的端口，因此仅单播转发给 C，<b>B 不会收到第 2 帧</b>。综上共有 1 个帧到达 B。"
      },
      {
        title: "交换机转发表项的清除机制",
        type: "single",
        img: "kc_6_4_8_switch_6.4-7.jpg",
        prompt: "继续考虑上述星形以太网局域网，假设交换机转发表中已经存有全部 6 台主机的表项。这些表项将如何从交换机表中被移除？",
        options: [
          { text: "主机关机或离开网络时，会通过 STPP（交换机表清除协议）通知交换机删除表项。", correct: false },
          { text: "如果某台主机在一段时间内没有发送任何帧，该主机的表项会因超时老化（timeout）而被自动移除。", correct: true },
          { text: "表项会永久保留在交换机中（直到交换机重启）。", correct: false },
          { text: "只能由网络管理员通过 SNMP 协议手动删除。", correct: false }
        ],
        explanation: "以太网交换机通过老化时间（aging time / TTL）自动管理表项：若在设定时间内未再收到来自某 MAC 地址的帧，该表项自动超时删除。"
      },
      {
        title: "MAC 地址与其他地址标识符的区分",
        type: "multi",
        prompt: "关于 <b>MAC（链路层）地址</b>，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "长度为 32 比特。", correct: false },
          { text: "存储在 SIM 卡中，用于在设备接入 LTE 蜂窝网络时标识自身。", correct: false },
          { text: "当设备从一个网络移动到另一个网络时，通常保持不变。", correct: true },
          { text: "地址的一部分比特与所连接的网络前缀绑定，因此在网络间移动时会随之改变。", correct: false },
          { text: "长度为 48 比特。", correct: true },
          { text: "通常在设备/网卡出厂制造时即烧录分配，一般不会改变。", correct: true }
        ],
        explanation: "MAC 地址为 48 比特，通常在网卡出厂时固化在 ROM 中，结构扁平且不随网络位置变化。32 比特及带网络前缀的是 IPv4 地址；存储在 SIM 卡中的是 IMSI。"
      }
    ]
  }
};
