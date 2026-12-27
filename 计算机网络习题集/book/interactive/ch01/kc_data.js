window.KC_CH01 = {
  "1.1": {
    title: "1.1 节知识点自测：什么是因特网",
    questions: [
      {
        title: "什么是因特网？（具体构成视角）",
        type: "multi",
        prompt: "以下哪些描述属于因特网的<b>“具体构成（nuts-and-bolts）”视角</b>？（提示：多选题，有多个正确选项）",
        options: [
          { text: "一组硬件和软件组件的集合，它们执行协议——协议定义了两个或多个通信实体间交换报文的格式与顺序，以及报文发送/接收或其他事件发生时所采取的动作。", correct: true },
          { text: "一个我用来获取信息、娱乐以及与他人交流的地方。", correct: false },
          { text: "由通信链路互连的数十亿台计算设备与分组交换机的集合。", correct: true },
          { text: "一个“网络的网络（network of networks）”。", correct: true },
          { text: "一个用于构建网络应用程序的平台。", correct: false }
        ],
        explanation: "具体构成（nuts-and-bolts）视角从基本硬件和软件组件出发描述因特网：端系统、分组交换机、通信链路、协议以及由众多 ISP 互连构成的“网络的网络”。其余两项属于“服务视角”。"
      },
      {
        title: "什么是因特网？（服务视角）",
        type: "multi",
        prompt: "以下哪些描述属于因特网的<b>“服务（services）”视角</b>？（提示：多选题，有多个正确选项）",
        options: [
          { text: "由通信链路互连的数十亿台计算设备与分组交换机的集合。", correct: false },
          { text: "一组硬件和软件组件的集合，它们执行协议——协议定义了报文的格式、顺序及相应动作。", correct: false },
          { text: "一个用于构建网络应用程序的基础设施/平台。", correct: true },
          { text: "一个“网络的网络（network of networks）”。", correct: false },
          { text: "一个我用来获取信息、娱乐以及与他人交流的地方。", correct: true }
        ],
        explanation: "服务视角将因特网描述为向分布式应用程序提供通信服务的基础设施平台，也是人们获取信息、娱乐和社交的载体。"
      },
      {
        title: "什么是协议？",
        type: "multi",
        prompt: "以下哪些人类日常场景涉及“协议”（回顾：协议定义了通信实体之间收发报文的格式、顺序以及采取的动作）？（提示：多选题）",
        options: [
          { text: "学生举手提问，老师示意允许、认真倾听并给出清晰回答，最后感谢学生提问。", correct: true },
          { text: "一个人正在睡觉。", correct: false },
          { text: "一个人正在独自看书。", correct: false },
          { text: "两个人互相自我介绍。", correct: true },
          { text: "一个人向另一个人询问时间并得到回复。", correct: true }
        ],
        explanation: "协议必然发生在两个或多个通信实体之间，包含既定的消息交换顺序与相应动作。独自睡觉或看书不涉及实体间通信。"
      }
    ]
  },

  "1.2": {
    title: "1.2 节知识点自测：网络边缘",
    questions: [
      {
        title: "各类接入网的单用户典型速率",
        type: "match",
        prompt: "请将下列接入网技术与用户通常可体验到的大致速率进行配对（参考第 8/9 版教材口径）。",
        choices: [
          "无线：每设备最高可达数十 Mbps",
          "有线：每用户下行可达数十 Mbps",
          "无线：每设备数十至数百 Mbps",
          "无线：每设备最高数十 kbps",
          "有线：单链路最高可达 1 Tbps",
          "有线：单链路最高可达数百 Gbps",
          "有线：每用户下行可达数十至数百 Mbps"
        ],
        prompts: [
          "以太网（Ethernet）",
          "802.11 Wi-Fi",
          "有线电视电缆接入网（Cable / HFC）",
          "数字用户线（DSL）",
          "4G 蜂窝 LTE"
        ],
        answers: [5, 2, 6, 1, 0],
        explanation: "配对关系：以太网 → F（有线，单链路最高可达数百 Gbps）；802.11 Wi-Fi → C（无线，数十至数百 Mbps）；有线电视电缆接入网 → G（有线，每用户下行数十至数百 Mbps）；DSL → B（有线，每用户下行可达数十 Mbps）；4G LTE → A（无线，每设备最高可达数十 Mbps）。"
      },
      {
        title: "物理媒介的传输特性",
        type: "single",
        prompt: "在实践中，以下哪种物理层传输媒介具有<b>最高的传输速率</b>和<b>最低的比特差错率</b>？",
        options: [
          { text: "4G / 5G 蜂窝无线信道", correct: false },
          { text: "光缆（光纤，Fiber optic cable）", correct: true },
          { text: "同轴电缆（Coaxial cable）", correct: false },
          { text: "双绞铜线（如 CAT5、CAT6）", correct: false },
          { text: "卫星信道", correct: false },
          { text: "802.11 Wi-Fi 无线信道", correct: false }
        ],
        explanation: "光纤以光脉冲传输信号，具有极高带宽（可达数十至数百 Gbps 以上）、极低衰减以及极强的抗电磁干扰能力，因此误码率最低。"
      }
    ]
  },

  "1.3": {
    title: "1.3 节知识点自测：网络核心",
    questions: [
      {
        title: "路由选择（Routing）与转发（Forwarding）的区别",
        type: "single",
        prompt: "下列哪一项准确区分了<b>路由选择（routing）</b>与<b>转发（forwarding）</b>？",
        options: [
          { text: "路由选择是将到达的分组从路由器输入链路移动到适当输出链路的本地动作；转发是决定分组从源到目的地所经路径的全局动作。", correct: false },
          { text: "转发是将到达的分组从路由器输入链路移动到适当输出链路的本地动作；路由选择是决定分组从源到目的地所经路径的全局动作。", correct: true }
        ],
        explanation: "转发（Forwarding）是路由器内部的局部、快速操作（查转发表送出链路）；路由选择（Routing）是全网范围的全局过程（运行路由算法计算端到端路径并生成转发表）。"
      },
      {
        title: "分组交换与电路交换的对比（1）",
        type: "multi",
        prompt: "以下哪些特征属于<b>分组交换（Packet Switching）</b>？（提示：多选题）",
        options: [
          { text: "可能出现拥塞丢包和可变的端到端时延。", correct: true },
          { text: "数据在发送前可能因其他用户的数据也在等待传输而进入队列排队。", correct: true },
          { text: "20 世纪及本世纪初传统电话呼叫交换的基础技术。", correct: false },
          { text: "为一次呼叫从源到目的地预先保留所需网络资源。", correct: false },
          { text: "当今因特网所采用的核心交换技术。", correct: true },
          { text: "频分复用（FDM）与时分复用（TDM）是实现该技术的两种典型方式。", correct: false },
          { text: "网络资源按需使用，无需事先预留。", correct: true }
        ],
        explanation: "分组交换按需共享链路资源（统计复用），用于因特网，但可能发生排队时延波动与缓存溢出丢包。"
      },
      {
        title: "分组交换与电路交换的对比（2）",
        type: "multi",
        prompt: "以下哪些特征属于<b>电路交换（Circuit Switching）</b>？（提示：多选题）",
        options: [
          { text: "可能出现拥塞丢包和可变的端到端时延。", correct: false },
          { text: "为一次呼叫从源到目的地预先保留所需网络资源。", correct: true },
          { text: "网络资源按需使用，无需事先预留。", correct: false },
          { text: "数据在发送前可能因其他用户的数据也在等待传输而进入队列排队。", correct: false },
          { text: "当今因特网所采用的核心交换技术。", correct: false },
          { text: "频分复用（FDM）与时分复用（TDM）是实现该技术的两种典型方式。", correct: true },
          { text: "20 世纪及本世纪初传统电话呼叫交换的基础技术。", correct: true }
        ],
        explanation: "电路交换在通话前预留端到端专用资源，常以 FDM 或 TDM 划分电路，是传统电话网的基础。"
      },
      {
        title: "网络最多能承载多少条呼叫？",
        type: "single",
        img: "kc_1_3_4.png",
        prompt: "如图所示，由 4 台电路交换机 A、B、C、D 构成的电路交换网中，A–B 有 20 条电路，B–C 有 19 条电路，C–D 有 15 条电路，D–A 有 16 条电路。网络在任意时刻最多能同时进行多少条连接？",
        options: [
          { text: "31", correct: false },
          { text: "70", correct: true },
          { text: "20", correct: false },
          { text: "16", correct: false },
          { text: "39", correct: false }
        ],
        explanation: "若每条连接仅跨越相邻交换机之间的 1 跳链路，4 条链路上的全部电路均可同时使用：20 + 19 + 15 + 16 = 70 条。"
      },
      {
        title: "动手体验 Traceroute",
        type: "short",
        prompt: "在你的电脑上向 <code>gaia.cs.umass.edu</code> 执行一次 traceroute（Windows 用 <code>tracert</code>，macOS/Linux 用 <code>traceroute</code>）。官网参考题中到达 <code>gaia.cs.umass.edu</code> 之前最后一台路由器的主机名形如 <code>??.cs.umass.edu</code>，请输入缺失的前缀部分（注：因实际网络路由变动，官网预设参考答案为 <code>nscs1bbs1</code>）。",
        exact: "nscs1bbs1",
        placeholder: "请输入路由器前缀（官网参考：nscs1bbs1）",
        explanation: "官网参考答案为 <code>nscs1bbs1</code>（即 <code>nscs1bbs1.cs.umass.edu</code>）。由于全球网络拓扑与防火墙策略变化，部分网络环境下最后一跳可能显示为 <code>*</code> 或不同的边界路由器名称。"
      },
      {
        title: "什么是“网络的网络”？",
        type: "multi",
        prompt: "当我们说因特网是一个“网络的网络（network of networks）”时，指的是什么？（提示：多选题）",
        options: [
          { text: "因特网是人类历史上建造的规模最大的单一网络。", correct: false },
          { text: "因特网由位于边缘的接入网、位于核心的第一层（Tier-1）网络，以及相互连接的区域网络和内容提供商网络共同组成。", correct: true },
          { text: "因特网由大量彼此互连的不同网络共同组成。", correct: true },
          { text: "因特网是人类历史上速度最快的网络。", correct: false }
        ],
        explanation: "“网络的网络”强调因特网并非单一组织建设的同构网络，而是由接入 ISP、区域 ISP、Tier-1 ISP、IXP 以及内容提供商专网等海量异构网络互连而成的体系。"
      },
      {
        title: "选择分组交换还是电路交换？",
        type: "match",
        prompt: "假定有 5 个用户复用一条容量为 10 Mbps 的信道。请根据以下 3 种业务流量场景，判断哪种交换方式更合适：",
        choices: [
          "分组交换更合适",
          "电路交换更合适",
          "在该过载场景下，两者都无法良好工作"
        ],
        prompts: [
          "每个用户的平均速率为 2.1 Mbps，传输时的瞬时速率为 15 Mbps",
          "每个用户的平均速率为 2 Mbps，传输时的瞬时速率恒为 2 Mbps",
          "每个用户的平均速率为 0.21 Mbps，传输时的瞬时速率为 15 Mbps"
        ],
        answers: [2, 1, 0],
        explanation: "1) 5 × 2.1 = 10.5 Mbps > 10 Mbps，平均总需求超过链路容量，长期必然过载，两者都不行（C）；2) 5 个用户各恒定 2 Mbps，总计恰好 10 Mbps 且无突发，电路交换无排队且零浪费（B）；3) 平均总需求仅 1.05 Mbps 但突发峰值高，分组交换的统计复用最合适（A）。"
      }
    ]
  },

  "1.4": {
    title: "1.4 节知识点自测：时延、丢包与吞吐量",
    questions: [
      {
        title: "分组时延的四种组成成分",
        type: "match",
        prompt: "请将下列各种时延的文字描述与其对应的术语名称进行配对：",
        choices: [
          "节点处理时延（Processing delay）",
          "排队时延（Queuing delay）",
          "传播时延（Propagation delay）",
          "传输时延（Transmission delay）"
        ],
        prompts: [
          "路由器检查分组完整性、查询本地转发表并将分组从输入链路移至输出链路所需的时间。",
          "分组在路由器缓存队列中等待被发送到链路上的时间。",
          "将分组的所有比特推向（发送至）物理链路所需的时间。",
          "比特信号在物理传输媒介中从链路一端传播到另一端所需的时间。"
        ],
        answers: [0, 1, 3, 2],
        explanation: "1 → 处理时延（A）；2 → 排队时延（B）；3 → 传输时延 L/R（D）；4 → 传播时延 d/s（C）。"
      },
      {
        title: "计算分组传输时延（1）",
        type: "single",
        img: "kc_1_4_2.png",
        prompt: "假定分组长度 L = 1500 字节（1 字节 = 8 比特），链路传输速率 R = 1 Gbps（1,000,000,000 bps）。该分组的传输时延是多少？",
        options: [
          { text: "0.0015 秒", correct: false },
          { text: "0.00012 秒", correct: false },
          { text: "0.000012 秒", correct: true },
          { text: "666,666 秒", correct: false },
          { text: "0.0000015 秒", correct: false }
        ],
        explanation: "L = 1500 × 8 = 12,000 bit，d_trans = L / R = 12,000 / 10^9 = 0.000012 秒（12 μs）。"
      },
      {
        title: "计算分组传输时延（2）",
        type: "single",
        img: "kc_1_4_2.png",
        prompt: "假定分组长度 L = 1200 字节（1 字节 = 8 比特），链路传输速率 R = 100 Mbps（100,000,000 bps）。该分组的传输时延是多少？",
        options: [
          { text: "0.000096 秒", correct: true },
          { text: "8,333 秒", correct: false },
          { text: "0.0012 秒", correct: false },
          { text: "0.000015 秒", correct: false },
          { text: "0.00096 秒", correct: false }
        ],
        explanation: "L = 1200 × 8 = 9,600 bit，d_trans = 9,600 / 10^8 = 0.000096 秒（96 μs）。"
      },
      {
        title: "计算分组传输时延（3）",
        type: "single",
        img: "kc_1_4_4.png",
        prompt: "考虑下图所示的三跳网络，假定分组长度为 8000 比特。请问在<b>链路 2</b>（速率 100 Mbps）上的传输时延是多少？",
        options: [
          { text: "0.00096 秒", correct: false },
          { text: "12,500 秒", correct: false },
          { text: "100 秒", correct: false },
          { text: "8 × 10⁻⁵ 秒", correct: true },
          { text: "12.5 秒", correct: false }
        ],
        explanation: "链路 2 速率为 100 Mbps = 10^8 bps，传输时延 = 8000 / 10^8 = 8 × 10⁻⁵ 秒（80 μs）。"
      },
      {
        title: "计算传播时延",
        type: "single",
        img: "kc_1_4_4.png",
        prompt: "接上题，假定每段链路上的信号传播速率均为 3 × 10⁸ m/s。请问在<b>链路 2</b>（长度 1000 km）上的传播时延是多少？",
        options: [
          { text: "0.33 秒", correct: false },
          { text: "3 秒", correct: false },
          { text: "3 × 10⁸ 秒", correct: false },
          { text: "0.0033 秒", correct: true }
        ],
        explanation: "链路 2 长 1000 km = 10^6 m，传播时延 d_prop = 10^6 / (3 × 10^8) ≈ 0.00333 秒（3.33 ms）。"
      },
      {
        title: "计算吞吐量（简单场景）",
        type: "single",
        img: "kc_1_4_6.jpg",
        prompt: "在下图所示的两跳串联场景（1.5 Mbps 与 10 Mbps）中，发送方与接收方之间能够达到的最大吞吐量是多少？",
        options: [
          { text: "10 Mbps", correct: false },
          { text: "1.5 Mbps", correct: true },
          { text: "11.5 Mbps", correct: false }
        ],
        explanation: "端到端吞吐量受限于路径上的瓶颈链路：min(1.5 Mbps, 10 Mbps) = 1.5 Mbps。"
      },
      {
        title: "计算吞吐量（4 对共享核心链路）",
        type: "short",
        img: "kc_1_4_7.png",
        prompt: "如图所示，4 对客户-服务器共享中间链路 R = 300 Mbps，服务器链路 R_S = 50 Mbps，客户链路 R_C = 90 Mbps。假定中间链路公平共享，每对客户-服务器可达到的最大端到端吞吐量是多少？（请输入整数，单位 Mbps）",
        numeric: 50,
        tol: 0.1,
        placeholder: "请输入整数（如 50）",
        explanation: "每对分得共享链路 R/4 = 300/4 = 75 Mbps，故最大吞吐量 = min(R_S, R_C, R/4) = min(50, 90, 75) = <b>50 Mbps</b>。"
      },
      {
        title: "计算链路利用率（1：服务器链路）",
        type: "short",
        img: "kc_1_4_7.png",
        prompt: "接上题（R = 300 Mbps，R_S = 50 Mbps，R_C = 90 Mbps）。当所有服务器以最大可能速率发送时，<b>服务器链路（R_S）</b>的利用率是多少？（以小数形式填写，如 1.00 或 0.xx）",
        numeric: 1.0,
        tol: 0.01,
        placeholder: "例如 1.00",
        explanation: "每对实际发送速率为 50 Mbps，等于 R_S = 50 Mbps，因此服务器链路利用率 = 50 / 50 = <b>1.00</b>（满载瓶颈）。"
      },
      {
        title: "计算链路利用率（2：中间共享链路）",
        type: "short",
        img: "kc_1_4_7.png",
        prompt: "接上题（R = 300 Mbps，R_S = 50 Mbps，R_C = 90 Mbps）。此时<b>中间共享链路（R）</b>的利用率是多少？（保留两位小数，如 0.xx）",
        numeric: 0.67,
        tol: 0.015,
        placeholder: "例如 0.67",
        explanation: "4 对连接汇集到共享链路的总流量为 4 × 50 = 200 Mbps，利用率 = 200 / 300 ≈ <b>0.67</b>。"
      },
      {
        title: "计算链路利用率（3：客户链路）",
        type: "short",
        img: "kc_1_4_7.png",
        prompt: "接上题（R = 300 Mbps，R_S = 50 Mbps，R_C = 90 Mbps）。此时<b>客户链路（R_C）</b>的利用率是多少？（保留两位小数，如 0.xx）",
        numeric: 0.56,
        tol: 0.015,
        placeholder: "例如 0.56",
        explanation: "每条客户链路承载的速率为 50 Mbps，利用率 = 50 / 90 ≈ <b>0.56</b>。"
      }
    ]
  },

  "1.5": {
    title: "1.5 节知识点自测：协议层次及其服务模型",
    questions: [
      {
        title: "因特网协议栈各层的功能",
        type: "match",
        prompt: "请将以下各层的主要功能描述与对应的协议层名称进行配对：",
        choices: [
          "应用层（Application Layer）",
          "运输层（Transport Layer）",
          "网络层（Network Layer）",
          "物理层（Physical Layer）",
          "链路层（Link Layer）"
        ],
        prompts: [
          "作为分布式网络应用程序组成部分的协议。",
          "在两个应用进程（通常位于不同主机上）之间传输数据。",
          "将数据报从源主机交付到目的主机。",
          "在相邻网络设备（节点）之间传输数据。",
          "将一个个比特移入和移出物理传输媒介。"
        ],
        answers: [0, 1, 2, 4, 3],
        explanation: "1 → 应用层（A）；2 → 运输层（B）；3 → 网络层（C）；4 → 链路层（E）；5 → 物理层（D）。"
      },
      {
        title: "各层“分组”的专业名称",
        type: "match",
        prompt: "请将因特网协议栈的每一层与该层协议实体之间交换的数据单元名称配对：",
        choices: [
          "帧（Frame）",
          "报文（Message）",
          "比特（Bit）",
          "数据报（Datagram）",
          "报文段（Segment）"
        ],
        prompts: [
          "应用层",
          "运输层",
          "网络层",
          "链路层",
          "物理层"
        ],
        answers: [1, 4, 3, 0, 2],
        explanation: "应用层 → 报文（B）；运输层 → 报文段（E）；网络层 → 数据报（D）；链路层 → 帧（A）；物理层 → 比特（C）。"
      },
      {
        title: "识别封装后的协议首部",
        type: "match",
        img: "kc_1_5_3.jpg",
        prompt: "观察下图所示正从主机发往路由器的链路层帧，其中标有三个首部字段 H1、H2、H3（从最外层到最内层）。请将各首部与其所属层次配对：",
        choices: [
          "应用层",
          "网络层",
          "物理层",
          "运输层",
          "链路层"
        ],
        prompts: [
          "首部 H1（最外层首部）",
          "首部 H2（中间首部）",
          "首部 H3（最内层首部，紧贴应用报文 M）"
        ],
        answers: [4, 1, 3],
        explanation: "数据自顶向下封装时依次添加运输层首部（H3）、网络层首部（H2）和最外层的链路层首部（H1）。"
      },
      {
        title: "什么是“封装（Encapsulation）”？",
        type: "single",
        prompt: "以下哪一项准确描述了网络术语<b>“封装（encapsulation）”</b>的含义？",
        options: [
          { text: "接收来自上一层的数据，为其添加本层所需的首部字段，并将上层数据作为本层分组的有效载荷（payload）。", correct: true },
          { text: "计算分组中所有字节的校验和，并将该值填入分组首部字段。", correct: false },
          { text: "为已发送的报文段启动运输层定时器，若超时未收到 ACK 则放入重传队列。", correct: false },
          { text: "确定目的主机域名并将其解析为 IP 地址后填入首部字段。", correct: false },
          { text: "接收来自下一层的分组，剥离首部并提取有效载荷交给上层协议。", correct: false }
        ],
        explanation: "封装是发送端自顶向下逐层添加首部的过程；最后一个选项描述的是接收端的“解封装（decapsulation）”。"
      }
    ]
  },

  "1.6": {
    title: "1.6 节知识点自测：面对攻击的网络",
    questions: [
      {
        title: "网络安全防御机制",
        type: "match",
        prompt: "请将下列安全防御手段的描述与其对应的名称进行配对：",
        choices: [
          "数字签名（Digital signatures）",
          "防火墙（Firewall）",
          "加密（Encryption）",
          "鉴别 / 身份认证（Authentication）",
          "访问控制（Access control）"
        ],
        prompts: [
          "专门的“中间盒”，用于过滤或阻断恶意流量并检查分组内容。",
          "通过对内容进行编码来提供通信机密性（confidentiality）。",
          "用于检测报文内容是否被篡改，并确认报文的发送源身份。",
          "限制特定用户对某些资源或功能的使用权限。",
          "证明“你确实是你所声称的那个通信实体”。"
        ],
        answers: [1, 2, 0, 4, 3],
        explanation: "1 → 防火墙（B）；2 → 加密（C）；3 → 数字签名（A）；4 → 访问控制（E）；5 → 身份认证/鉴别（D）。"
      }
    ]
  },

  "1.7": {
    title: "1.7 节知识点自测：计算机网络和因特网的历史",
    questions: [
      {
        title: "网络发展史上的里程碑时间线",
        type: "match",
        prompt: "请将下列计算机网络发展史上的重要事件与其发生的时间段进行配对：",
        choices: [
          "20 世纪 60 年代初（Early 1960s）",
          "20 世纪 90 年代（1990s）",
          "2010–2020 年",
          "20 世纪 80 年代末（Late 1980s）",
          "2000–2010 年",
          "20 世纪 60 年代末（Late 1960s）",
          "20 世纪 70 年代（1970s）",
          "20 世纪 80 年代初（Early 1980s）"
        ],
        prompts: [
          "Baran、Davies、Kleinrock 开展分组交换的早期理论研究。",
          "首个 ARPAnet 节点投入运行（1969 年）。",
          "网络互连（Internetting）：DARPA 研究人员将三个异构网络互连起来。",
          "因特网协议（IP）在 RFC 791 中完成标准化（1981 年）。",
          "拥塞控制机制被引入 TCP 协议（约 1988 年）。",
          "万维网（WWW）兴起并走向普及。",
          "软件定义网络（SDN）开始兴起。",
          "接入因特网的无线设备数量超过有线设备数量（2011 年）。"
        ],
        answers: [0, 5, 6, 7, 3, 1, 4, 2],
        explanation: "按时间顺序：早期分组交换理论（60 年代初，A）→ 首个 ARPAnet 节点（60 年代末 1969，F）→ 网络互连（70 年代，G）→ IP RFC 791 标准化（80 年代初 1981，H）→ TCP 拥塞控制（80 年代末，D）→ WWW 兴起（90 年代，B）→ SDN 兴起（2000–2010，E）→ 无线设备数超越有线设备（2011，属 2010–2020，C）。"
      }
    ]
  },

  "1.8": {
    title: "1.8 节知识点自测：今日因特网",
    questions: [
      {
        title: "“谁在管理因特网？”（国际组织职能配对）",
        type: "match",
        prompt: "请将以下国际网络治理与标准化组织与其主要职责进行配对：",
        choices: [
          "负责分配与裁决因特网域名/地址资源，并管理 DNS 根区。",
          "制定以太网（Ethernet）和 Wi-Fi 等链路层技术标准。",
          "制定 3G、4G 和 5G 移动蜂窝通信系统的技术标准。",
          "由联合国召集的多利益相关方讨论平台，本身不作强制决策，但为决策者提供启发与参考。",
          "通过 9000 余份征求意见稿（RFC）制定因特网基础设施技术标准（协议、设备要求与数据格式等）。"
        ],
        prompts: [
          "因特网治理论坛（IGF）",
          "因特网工程任务组（IETF）",
          "第三代合作伙伴计划（3GPP）",
          "因特网名称与数字地址分配机构（ICANN）",
          "电气与电子工程师协会（IEEE）"
        ],
        answers: [3, 4, 2, 0, 1],
        explanation: "IGF → D；IETF → E（负责 RFC 标准）；3GPP → C（负责蜂窝通信标准）；ICANN → A（负责域名与 DNS 根管理）；IEEE → B（负责 802.3 以太网与 802.11 Wi-Fi 标准）。"
      },
      {
        title: "“使用因特网”在统计上的定义",
        type: "single",
        prompt: "2021 年国际电信联盟（ITU）报告称全球 61.6% 的人口为“因特网用户”。根据 ITU 的定义，“因特网用户”是指满足以下哪项条件的人？",
        options: [
          { text: "平均每天至少使用一次因特网。", correct: false },
          { text: "在过去 1 个月内至少使用过一次因特网。", correct: false },
          { text: "平均每周至少使用一次因特网。", correct: false },
          { text: "在过去 3 个月内至少使用过一次因特网。", correct: true }
        ],
        explanation: "按照 ITU 的国际统计口径，凡在过去 3 个月内从任何地点、经由任何设备至少使用过一次因特网的个人，即计为“因特网用户”。"
      },
      {
        title: "数字鸿沟（The Digital Divide）",
        type: "single",
        prompt: "2010 年至 2018 年间，在美国以下哪一项因特网使用率的“数字鸿沟”缩小幅度最小（变化最少）？",
        options: [
          { text: "美国农村人口与城市人口之间的因特网使用率差距。", correct: false },
          { text: "美国黑人/西班牙裔人口与白人人口之间的因特网使用率差距。", correct: true }
        ],
        explanation: "根据教材第 1 章配套讲座“Who Uses the Internet?”中引用的统计数据，2010–2018 年间美国不同族裔（黑人/西班牙裔与白人）之间的因特网使用率差距变化幅度最小，数字鸿沟依然显著存在。"
      }
    ]
  }
};
