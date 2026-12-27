window.KC_CH04 = {
  "4.1": {
    title: "4.1 节知识点自测：网络层概述",
    questions: [
      {
        title: "网络层实现在网络的何处？",
        type: "multi",
        prompt: "关于网络层在网络中的实现位置，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "网络层实现在局域网中的以太网交换机中。", correct: false },
          { text: "网络层实现在位于网络边缘的主机（端系统）中。", correct: true },
          { text: "网络层实现在位于网络核心的路由器中。", correct: true },
          { text: "网络层仅实现在有线联网设备中，而不实现在无线联网设备中。", correct: false }
        ],
        explanation: "网络层实现在网络边缘的每一台主机（无论有线还是无线）以及网络核心的每一台路由器中；传统以太网交换机是第 2 层设备，不实现网络层。"
      },
      {
        title: "转发（Forwarding）与路由选择（Routing）",
        type: "multi",
        prompt: "回顾教材中的旅行类比——旅途中的某些动作对应 <b>转发（forwarding）</b>，另一些对应 <b>路由选择（routing）</b>。以下哪些旅行动作对应 <b>转发</b>？（提示：多选题，未选中的项对应路由选择）",
        options: [
          { text: "汽车在十字路口停下来加油并稍作休息。", correct: true },
          { text: "登山者决定走南坳路线而非东北山脊路线登顶珠穆朗玛峰。", correct: false },
          { text: "旅客决定经由新加坡而非迪拜飞往悉尼。", correct: false },
          { text: "汽车在路口等红灯后左转。", correct: true },
          { text: "汽车在纽约和芝加哥之间选择 80 号高速公路，而不是先走 87 号到奥尔巴尼再转 90 号州际公路。", correct: false },
          { text: "汽车从环岛的第 3 个出口驶出。", correct: true }
        ],
        explanation: "转发是单个路口（路由器）内部的本地动作（如等灯左转、从环岛某出口驶出、在路口短暂停留）；路由选择则是规划从起点到终点的全局端到端路线。"
      },
      {
        title: "控制平面与数据平面",
        type: "multi",
        prompt: "请选出以下主要属于 <b>网络层数据平面（data plane）</b> 的动作（其余动作属于控制平面）。（提示：多选题）",
        options: [
          { text: "监控和管理网络设备的配置与性能。", correct: false },
          { text: "由于输出缓冲区已满（拥塞）而丢弃一个到达的数据报。", correct: true },
          { text: "将到达的数据报从路由器的输入端口移动到输出端口。", correct: true },
          { text: "计算转发表的内容。", correct: false },
          { text: "在转发表中查找到达数据报首部的地址比特。", correct: true }
        ],
        explanation: "数据平面负责每路由器本地的高速分组处理：查表、经交换结构从输入端口移至输出端口、排队与拥塞丢包；控制平面负责计算转发表和网络监控管理。"
      },
      {
        title: "哪种控制平面方式？",
        type: "multi",
        prompt: "实现网络控制平面有两种方式：<b>每路由器控制平面</b> 与 <b>软件定义网络（SDN）控制平面</b>。以下哪些动作发生在 <b>每路由器控制平面</b> 中？（其余发生在 SDN 控制平面）（提示：多选题）",
        options: [
          { text: "网络中的所有路由器将各自入/出链路信息发送给一个逻辑集中式控制器。", correct: false },
          { text: "路由器将各自入/出链路信息发送给网络中的其他路由器。", correct: true },
          { text: "路由器中的控制代理（CA）接收完整的转发表，并将其安装用于本地控制数据报转发。", correct: false },
          { text: "一台路由器与另一台路由器交换报文，告知其到达某目的主机的开销。", correct: true }
        ],
        explanation: "在传统每路由器控制中，各路由器上的路由算法组件彼此直接交换链路状态或距离向量信息；而在 SDN 中，各路由器仅与逻辑集中式控制器交互，由控制器统一计算并下发转发表。"
      },
      {
        title: "尽力而为服务（Best-Effort Service）",
        type: "multi",
        prompt: "以下哪些服务质量（QoS）保证属于因特网的 <b>尽力而为服务模型</b>？（提示：多选题）",
        options: [
          { text: "保证从发送主机到接收主机的交付时间上限。", correct: false },
          { text: "保证数据报一定能从发送主机送达接收主机。", correct: false },
          { text: "保证到达接收主机的数据报按发送顺序交付给运输层。", correct: false },
          { text: "为源到目的的分组流提供最小带宽保证。", correct: false },
          { text: "以上列出的服务保证均不属于尽力而为服务模型——显然，“尽力而为”意味着没有任何硬性保证！", correct: true }
        ],
        explanation: "因特网网络层的尽力而为（best-effort）服务不提供可靠交付、不保证按序到达、不保证时延上限，也不保证最小带宽。"
      }
    ]
  },

  "4.2": {
    title: "4.2 节知识点自测：路由器工作原理",
    questions: [
      {
        title: "路由器内部结构",
        type: "match",
        img: "kc_4_2_1_KC4.2a.jpg",
        prompt: "观察下图路由器内部结构，将图中标记的四个主要组件（A、B、C、D）与其名称及所属平面（数据平面或控制平面）进行配对。",
        choices: [
          "交换结构（switching fabric），主要工作在控制平面",
          "路由选择处理器（routing processor），主要工作在控制平面",
          "输入端口（input ports），主要工作在数据平面",
          "输入端口（input ports），主要工作在控制平面",
          "路由选择处理器（routing processor），主要工作在数据平面",
          "输出端口（output ports），主要工作在数据平面",
          "交换结构（switching fabric），主要工作在数据平面",
          "输出端口（output ports），主要工作在控制平面"
        ],
        prompts: [
          "图中 (A) 是……",
          "图中 (B) 是……",
          "图中 (C) 是……",
          "图中 (D) 是……"
        ],
        answers: [2, 6, 5, 1],
        explanation: "配对关系：(A) → C（输入端口，数据平面）；(B) → G（交换结构，数据平面）；(C) → F（输出端口，数据平面）；(D) → B（路由选择处理器，控制平面）。"
      },
      {
        title: "目的地址查找发生在何处？",
        type: "single",
        prompt: "在路由器内部，查询转发表以根据目的 IP 地址确定输出端口的操作发生在哪里？",
        options: [
          { text: "在交换结构内部。", correct: false },
          { text: "在路由选择处理器内部。", correct: false },
          { text: "在通往下一跳的输出端口处。", correct: false },
          { text: "在分组到达的输入端口处。", correct: true }
        ],
        explanation: "高速路由器在每个输入端口本地保存转发表的影子副本，分组一到达输入端口即完成本地查表。"
      },
      {
        title: "“匹配加操作（Match + Action）”发生在何处？",
        type: "single",
        prompt: "在路由器中，执行“匹配加操作”以决定到达数据报去向哪一输出端口的操作发生在哪里？",
        options: [
          { text: "在路由选择处理器内部。", correct: false },
          { text: "在分组到达的输入端口处。", correct: true },
          { text: "在交换结构内部。", correct: false },
          { text: "在通往下一跳的输出端口处。", correct: false }
        ],
        explanation: "与传统目的地址查找相同，泛化转发的“匹配加操作”表项同样安装在输入端口硬件中，以线速执行。"
      },
      {
        title: "最长前缀匹配",
        type: "match",
        img: "kc_4_2_4_longest_prefix_match_a.jpg",
        prompt: "观察下图转发表，按 <b>最长前缀匹配</b> 原则判断下列 7 个目的地址分别转发到哪个输出端口。（注意：若列表中有两个地址映射到同一端口，请将先出现的配对为“第一个映射到端口 X”，后出现的配对为“第二个映射到端口 X”。）",
        choices: [
          "列表中第 1 个映射到输出端口 0 的目的地址",
          "列表中第 1 个映射到输出端口 2 的目的地址",
          "列表中第 2 个映射到输出端口 0 的目的地址",
          "列表中第 2 个映射到输出端口 2 的目的地址",
          "列表中第 2 个映射到输出端口 1 的目的地址",
          "列表中第 2 个映射到输出端口 3 的目的地址",
          "列表中第 1 个映射到输出端口 1 的目的地址",
          "列表中第 1 个映射到输出端口 3 的目的地址"
        ],
        prompts: [
          "<code>11001000 00010111 00010010 10101101</code>",
          "<code>11001000 00010111 00011000 00001101</code>",
          "<code>11001000 00010111 00011001 11001101</code>",
          "<code>10001000 11100000 00011000 00001101</code>",
          "<code>11001000 00010111 00011000 11001111</code>",
          "<code>11001000 00010111 00010001 01010101</code>",
          "<code>11001000 00010111 00011101 01101101</code>"
        ],
        answers: [0, 6, 1, 7, 4, 2, 3],
        explanation: "依次查表结果：1→端口 0（第 1 个，A）；2→端口 1（第 1 个，G，匹配 24 位前缀）；3→端口 2（第 1 个，B，匹配 21 位前缀）；4→端口 3（第 1 个，H，默认）；5→端口 1（第 2 个，E）；6→端口 0（第 2 个，C）；7→端口 2（第 2 个，D）。"
      },
      {
        title: "输出端缓存满时的分组丢弃",
        type: "single",
        prompt: "假设一个数据报经交换结构到达目标输出端口时，发现输出端口已没有空闲缓冲区。此时会发生什么？",
        options: [
          { text: "该分组将被退回至输入端口。", correct: false },
          { text: "一定会从缓冲区中移除另一个分组来为该分组腾出空间。", correct: false },
          { text: "视丢弃策略而定，要么丢弃该新到达的分组（如弃尾），要么从缓冲区中移除另一个已有分组腾出空间；但绝不会将该分组退回输入端口。", correct: true },
          { text: "一定直接丢弃该新到达的分组。", correct: false }
        ],
        explanation: "输出缓存满时，路由器按队列管理策略执行弃尾（drop-tail）或丢弃队列中其他分组（如 RED/优先级丢弃），绝不会把分组退回输入端口。"
      },
      {
        title: "队头（HOL）阻塞",
        type: "single",
        prompt: "什么是队头阻塞（Head-of-the-Line, HOL blocking）？",
        options: [
          { text: "位于队列前端正在接受服务的分组阻止队列中其他分组接受服务。", correct: false },
          { text: "位于队列前端、正在等待服务的排队数据报阻止了排在它后面的其他数据报向前移动并接受服务。", correct: true },
          { text: "在分组纠错码中，编码的前几个字节用于指示所使用的编码类型。", correct: false }
        ],
        explanation: "HOL 阻塞指输入队列队头的分组因目标输出端口被占用而被迫等待，导致排在其后的分组即便自身目标输出端口空闲也无法被交换。"
      },
      {
        title: "分组调度（场景 1，FCFS / FIFO）",
        type: "short",
        img: "kc_4_2_7_output_queue_scheduling_1.png",
        prompt: "观察下图中红色和绿色分组到达路由器输出端口队列的时间轴。假设每个分组需要 1 个时隙传输，且只能在到达后的时隙起点开始发送。请给出 <b>FCFS（先来先服务 / FIFO）</b> 调度下在 t = 1, 2, 3, 4, 5, 7, 8 离开的 7 个分组编号顺序（用单个空格分隔，如 <code>7 6 5 4 3 2 1</code>）。",
        placeholder: "输入 7 个空格分隔的数字，如 1 2 3 4 5 6 7",
        exact: "1 2 3 4 5 6 7",
        explanation: "FCFS 严格按到达顺序依次发送分组，因此离开顺序为 <b><code>1 2 3 4 5 6 7</code></b>。"
      },
      {
        title: "分组调度（场景 1，优先权调度）",
        type: "short",
        img: "kc_4_2_8_output_queue_scheduling_1.png",
        prompt: "继续观察场景 1 的分组到达图。请给出 <b>优先权调度（红色分组具有更高优先级）</b> 下在 t = 1, 2, 3, 4, 5, 7, 8 离开的 7 个分组编号顺序（用单个空格分隔）。",
        placeholder: "输入 7 个空格分隔的数字",
        exact: "1 2 3 5 4 7 6",
        explanation: "按红色优先于绿色、同类内按到达顺序调度：先发 1、2、3；在 t = 3 队列中有绿 4 与红 5，优先发红 5 再发绿 4；空闲 1 时隙后，队列中有绿 6 与红 7，优先发红 7 再发绿 6。离开顺序为 <b><code>1 2 3 5 4 7 6</code></b>。"
      },
      {
        title: "分组调度（场景 1，循环 RR 调度）",
        type: "short",
        img: "kc_4_2_9_output_queue_scheduling_1.png",
        prompt: "继续观察场景 1 的分组到达图。请给出 <b>循环调度（Round Robin，空闲时隙后若红绿均就绪则红色先开始）</b> 下在 t = 1, 2, 3, 4, 5, 7, 8 离开的 7 个分组编号顺序（用单个空格分隔）。",
        placeholder: "输入 7 个空格分隔的数字",
        exact: "1 3 2 4 5 7 6",
        explanation: "按红、绿两类交替轮询：t=0 发红 1，下一时隙轮到绿 3（随后红 2、绿 4、红 5）；空闲时隙后红 7 与绿 6 均就绪，规则指定红先开始，故先发红 7 再发绿 6。离开顺序为 <b><code>1 3 2 4 5 7 6</code></b>。"
      },
      {
        title: "分组调度（场景 2，FCFS / FIFO）",
        type: "short",
        img: "kc_4_2_10_output_queue_scheduling_2.png",
        prompt: "观察场景 2 的红绿分组到达图。请给出 <b>FCFS（FIFO）</b> 调度下在 t = 1, 2, 3, 4, 5, 7, 8 离开的 7 个分组编号顺序（用单个空格分隔）。",
        placeholder: "输入 7 个空格分隔的数字",
        exact: "1 2 3 4 5 6 7",
        explanation: "FCFS 严格按照分组到达的先后顺序发送，离开顺序为 <b><code>1 2 3 4 5 6 7</code></b>。"
      },
      {
        title: "分组调度（场景 2，优先权调度）",
        type: "short",
        img: "kc_4_2_11_output_queue_scheduling_2.png",
        prompt: "继续观察场景 2 的分组到达图。请给出 <b>优先权调度（红色分组优先权更高）</b> 下在 t = 1, 2, 3, 4, 5, 7, 8 离开的 7 个分组编号顺序（用单个空格分隔）。",
        placeholder: "输入 7 个空格分隔的数字",
        exact: "1 2 4 3 5 6 7",
        explanation: "红色分组优先于绿色分组：依次发出 1、2 后，红色 4 优先于绿色 3 发出，接着发 3、5；之后依次发出 6、7。离开顺序为 <b><code>1 2 4 3 5 6 7</code></b>。"
      },
      {
        title: "分组调度（场景 2，循环 RR 调度）",
        type: "short",
        img: "kc_4_2_12_output_queue_scheduling_2.png",
        prompt: "继续观察场景 2 的分组到达图。请给出 <b>循环调度（Round Robin，空闲时隙后若红绿均就绪则红色先开始）</b> 下在 t = 1, 2, 3, 4, 5, 7, 8 离开的 7 个分组编号顺序（用单个空格分隔）。",
        placeholder: "输入 7 个空格分隔的数字",
        exact: "1 2 4 3 5 6 7",
        explanation: "在场景 2 的到达模式下，红绿两类轮流调度得到的离开顺序恰好也为 <b><code>1 2 4 3 5 6 7</code></b>。"
      }
    ]
  },

  "4.3": {
    title: "4.3 节知识点自测：网际协议 IPv4、寻址与 IPv6",
    questions: [
      {
        title: "什么是网际协议（IPv4）？",
        type: "multi",
        prompt: "以下哪些是 <b>IPv4 协议</b> 的主要组成部分？（提示：多选题）",
        options: [
          { text: "SDN 控制器协议。", correct: false },
          { text: "ICMP（因特网控制报文协议）。", correct: false },
          { text: "IPv4 数据报格式。", correct: true },
          { text: "IPv4 寻址约定。", correct: true },
          { text: "路由器上的分组处理约定（如分片与重组）。", correct: true },
          { text: "OSPF 和 BGP 等路由选择算法与协议。", correct: false }
        ],
        explanation: "教材 4.3 节指出，IPv4 协议核心包含三部分：数据报格式、寻址约定以及分组处理约定；ICMP 和 OSPF/BGP 属于网络层的其他协议（控制平面）。"
      },
      {
        title: "IPv4 首部字段配对",
        type: "match",
        prompt: "请将下列 IPv4 数据报字段与其功能或描述进行配对。",
        choices: [
          "包含运输层协议号，用于指示该数据报有效载荷应多路分解交付给哪个上层协议（如 UDP 或 TCP）",
          "包含 IP 协议的版本号",
          "包含显式拥塞通告（ECN）与差分服务（DiffServ）比特",
          "每经过一台路由器该字段值减 1，减为 0 时必须丢弃该分组",
          "指示整个 IP 数据报的总字节数",
          "承载例如 UDP 或 TCP 报文段的数据",
          "用于数据报的分片与重组",
          "包含该数据报首部字段的因特网检验和"
        ],
        prompts: [
          "版本（Version）字段",
          "服务类型（Type-of-Service）字段",
          "片偏移（Fragmentation Offset）字段",
          "寿命（Time-To-Live, TTL）字段",
          "首部检验和（Header Checksum）字段",
          "上层协议（Upper Layer / Protocol）字段",
          "有效载荷/数据（Payload / Data）字段",
          "数据报长度（Datagram Length）字段"
        ],
        answers: [1, 2, 6, 3, 7, 0, 5, 4],
        explanation: "配对关系：版本→B；服务类型→C；片偏移→G；TTL→D；首部检验和→H；上层协议→A；载荷/数据→F；数据报长度→E。"
      },
      {
        title: "IP 地址究竟关联到什么？",
        type: "multi",
        prompt: "关于 IP 地址的归属，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "使用 IP 协议的设备并不一定需要拥有 IP 地址。", correct: false },
          { text: "如果一台路由器有多个接口，那么它就有多个可被访问的 IP 地址。", correct: true },
          { text: "如果一台主机有多个接口（如同时连有线网和 Wi-Fi），那么它就有多个可被访问的 IP 地址。", correct: true },
          { text: "IP 地址是与网络接口（interface）相关联的。", correct: true }
        ],
        explanation: "IP 地址严格绑定在“接口（interface）”上，而不是绑定在整台主机或路由器上；因此多接口设备（尤其是路由器）必然拥有多个 IP 地址。"
      },
      {
        title: "什么是子网（Subnet）？",
        type: "multi",
        prompt: "IP 子网具有以下哪些特征？（提示：多选题）",
        options: [
          { text: "一组 IP 地址前 16 比特总是相同的设备。", correct: false },
          { text: "一组无需经过中间路由器即可在物理上彼此直达的设备接口。", correct: true },
          { text: "一组 IP 地址具有相同高位前缀比特的设备。", correct: true },
          { text: "一组由同一设备厂商制造的设备。", correct: false }
        ],
        explanation: "IP 子网的定义包含两层含义：地址层面共享相同的高位网络前缀（长度由 CIDR /x 决定，不一定是 16 位）；拓扑层面接口之间无需跨越路由器即可物理互连。"
      },
      {
        title: "子网划分（a）",
        type: "single",
        img: "kc_4_3_5_subnetting_1.jpg",
        prompt: "观察下图中的三个子网。子网 <code>223.1.2/24</code> 最多可以包含多少个接口地址（含全部 8 位主机空间）？",
        options: [
          { text: "2<sup>32</sup>", correct: false },
          { text: "仅图中所示的 2 台主机", correct: false },
          { text: "128", correct: false },
          { text: "256", correct: true },
          { text: "该子网的接口数没有先验上限", correct: false }
        ],
        explanation: "前缀长度为 24 比特，剩余 32 − 24 = 8 比特用于标识接口，故地址空间大小为 2<sup>8</sup> = <b>256</b>。"
      },
      {
        title: "子网划分（b）",
        type: "single",
        img: "kc_4_3_6_subnetting_1.jpg",
        prompt: "观察下图中的三个子网。子网 <code>223.1.3/29</code> 最多可以包含多少个接口地址？",
        options: [
          { text: "8", correct: true },
          { text: "仅图中所示的 3 台主机", correct: false },
          { text: "2<sup>32</sup>", correct: false },
          { text: "128", correct: false },
          { text: "该子网的接口数没有先验上限", correct: false }
        ],
        explanation: "前缀长度为 29 比特，剩余 32 − 29 = 3 比特，故地址空间大小为 2<sup>3</sup> = <b>8</b>（即 <code>223.1.3.0</code> – <code>223.1.3.7</code>）。"
      },
      {
        title: "子网划分（c）",
        type: "multi",
        img: "kc_4_3_7_subnetting_1.jpg",
        prompt: "继续观察下图。以下哪些 IP 地址 <b>不能</b> 用于子网 <code>223.1.3/29</code> 中的接口？（提示：多选题）",
        options: [
          { text: "<code>223.1.3.6</code>", correct: false },
          { text: "<code>223.1.3.2</code>", correct: false },
          { text: "<code>223.1.2.6</code>", correct: true },
          { text: "<code>223.1.3.28</code>", correct: true },
          { text: "<code>223.1.3.16</code>", correct: true }
        ],
        explanation: "<code>223.1.3.0/29</code> 的地址范围是 <code>223.1.3.0</code> 到 <code>223.1.3.7</code>，因此 <code>.2</code> 和 <code>.6</code> 合法，而 <code>223.1.2.6</code>、<code>223.1.3.16</code>、<code>223.1.3.28</code> 均不在该子网范围内。"
      },
      {
        title: "即插即用（Plug-and-Play）",
        type: "single",
        prompt: "说 DHCP 是一种“即插即用（plug-and-play）”协议是什么意思？",
        options: [
          { text: "网络为主机的以太网适配器提供了一个以太网插孔。", correct: false },
          { text: "主机接入网络时不需要人工手动配置即可自动完成联网参数设置。", correct: true },
          { text: "主机必须先通过有线或无线方式接入局域网才能访问因特网。", correct: false }
        ],
        explanation: "“即插即用”或“零配置（zeroconf）”指主机连入网络后能自动获取 IP 地址、子网掩码、默认网关和 DNS 等参数，无需人工干预。"
      },
      {
        title: "DHCP 请求（Request）报文",
        type: "multi",
        prompt: "关于 DHCP 协议四步交互中的 <b>DHCP 请求（DHCP Request）报文</b>，以下哪些陈述是正确的？（提示：多选题，可参考教材图 4-24）",
        options: [
          { text: "DHCP 请求报文中可以包含客户端将要使用的 IP 地址。", correct: true },
          { text: "DHCP 请求报文中的事务 ID（transaction ID）用于将该报文与客户端此前发送的报文关联。", correct: false },
          { text: "DHCP 请求报文以广播方式发送，目的 IP 地址为 <code>255.255.255.255</code>。", correct: true },
          { text: "DHCP 请求报文中的事务 ID 将用于将该报文与后续发送或接收的 DHCP 报文（如 DHCP ACK）关联。", correct: true },
          { text: "DHCP 请求报文是由 DHCP 服务器发往 DHCP 客户端的。", correct: false },
          { text: "DHCP 请求报文在 DHCP 协议中是可选的。", correct: false }
        ],
        explanation: "在教材图 4-24 的标准 DHCP 流程中：客户端广播发送 DHCP Request（目的 IP <code>255.255.255.255</code>），携带所选中的分配 IP 地址和新的事务 ID（用以匹配服务器随后返回的 DHCP ACK）。"
      },
      {
        title: "IPv4 与 IPv6 首部对比",
        type: "multi",
        prompt: "以下哪些字段 <b>仅出现在 IPv6 数据报首部中</b>（即 IPv6 有而 IPv4 没有）？（提示：多选题）",
        options: [
          { text: "首部长度（header length）字段。", correct: false },
          { text: "IP 版本号（version）字段。", correct: false },
          { text: "首部检验和（header checksum）字段。", correct: false },
          { text: "上层协议（或下一个首部）字段。", correct: false },
          { text: "寿命 TTL（或跳数限制）字段。", correct: false },
          { text: "流标签（flow label）字段。", correct: true },
          { text: "选项（options）字段。", correct: false },
          { text: "128 比特源 IP 地址与目的 IP 地址。", correct: true }
        ],
        explanation: "IPv6 新增了 20 比特的流标签（flow label）并将地址扩展为 128 比特；同时删除了 IPv4 中的首部长度（IPv6 固定 40B）、首部检验和及选项字段。"
      },
      {
        title: "DHCP 的用途",
        type: "single",
        prompt: "动态主机配置协议（DHCP）的主要用途是什么？",
        options: [
          { text: "为接入 IP 网络的主机自动获取一个 IP 地址（及相关网络配置）。", correct: true },
          { text: "为支持多种速率的以太网等硬件配置接口速率。", correct: false },
          { text: "为服务器配置可用开放端口集合（知名服务端口）。", correct: false },
          { text: "查询与网络层 IP 地址对应的 48 比特链路层 MAC 地址。", correct: false }
        ],
        explanation: "DHCP 用于为主机动态分配 IP 地址、子网掩码、默认网关和本地 DNS 服务器地址（根据 IP 查询 MAC 地址的是第 6 章的 ARP 协议）。"
      }
    ]
  },

  "4.4": {
    title: "4.4 节知识点自测：通用转发和 SDN",
    questions: [
      {
        title: "基于目的地的“匹配加操作”",
        type: "single",
        prompt: "4.2 节学习的基于目的地转发是“匹配加操作”与通用转发的一个特例。下列哪一项最准确地补全了句子：“在基于目的地转发中，……”",
        options: [
          { text: "……在匹配封装于 IP 数据报内 TCP 报文段中的 HTTP GET URL 后，查出对应服务器 IP 并转发到相应输出端口。", correct: false },
          { text: "……在匹配数据报首部中的源 IP 和目的 IP 地址后，将数据报转发到对应输出端口。", correct: false },
          { text: "……在匹配报文段首部中的端口号后，决定是否丢弃包含该报文段的数据报。", correct: false },
          { text: "……在匹配数据报首部中的目的 IP 地址后，将数据报转发到与该目的 IP 地址关联的输出端口。", correct: true },
          { text: "……在匹配报文段首部中的端口号后，将数据报转发到与该端口号关联的输出端口。", correct: false },
          { text: "……在匹配数据报首部中的目的 IP 地址后，决定是否丢弃该数据报。", correct: false },
          { text: "……在匹配 48 比特链路层目的 MAC 地址后，将数据报转发到对应输出端口。", correct: false }
        ],
        explanation: "传统基于目的地转发只匹配数据报首部中的“目的 IP 地址”，且动作只有“转发到对应输出端口”。"
      },
      {
        title: "OpenFlow 1.0 泛化“匹配加操作”",
        type: "multi",
        prompt: "在 4.4 节学习的 OpenFlow 1.0 泛化“匹配加操作”范式中，以下哪些操作是可以实现的？（提示：多选题）",
        options: [
          { text: "匹配报文段首部中的端口号后，决定是否丢弃包含该报文段的数据报。", correct: true },
          { text: "匹配数据报首部中的目的 IP 地址后，转发到对应输出端口。", correct: true },
          { text: "同时匹配源 IP 和目的 IP 地址后，转发到对应输出端口。", correct: true },
          { text: "匹配目的 IP 地址后，决定丢弃该数据报。", correct: true },
          { text: "匹配 48 比特链路层目的 MAC 地址后，转发到对应输出端口。", correct: true },
          { text: "匹配报文段首部中的端口号后，转发到与目的 IP 对应的输出端口。", correct: true },
          { text: "匹配 HTTP GET 请求中的应用层 URL 后，解析服务器 IP 并转发。", correct: false }
        ],
        explanation: "OpenFlow 1.0 支持匹配第 2、3、4 层（MAC、IP、TCP/UDP 端口等）多个字段，并可执行转发、丢弃、修改字段等动作；但它不解析应用层 HTTP URL。"
      },
      {
        title: "OpenFlow 1.0 支持匹配的字段",
        type: "multi",
        prompt: "以下哪些帧/数据报/报文段/应用层报文中的字段可以在 <b>OpenFlow 1.0</b> 中进行匹配？（提示：多选题）",
        options: [
          { text: "HTTP 报文中的 URL", correct: false },
          { text: "源端口号和/或目的端口号", correct: true },
          { text: "源 IP 地址", correct: true },
          { text: "上层协议（IP Proto）字段", correct: true },
          { text: "IP 服务类型（ToS）字段", correct: true },
          { text: "寿命（TTL）字段", correct: false },
          { text: "数据报字节长度字段", correct: false },
          { text: "目的 IP 地址", correct: true }
        ],
        explanation: "OpenFlow 1.0 支持匹配源/目的 MAC、以太网类型、VLAN、源/目的 IP、IP 协议号、IP ToS 以及 TCP/UDP 源/目的端口；不支持匹配 TTL、数据报长度或应用层 URL。"
      },
      {
        title: "OpenFlow 1.0 规则匹配实例",
        type: "match",
        img: "kc_4_4_4_openflow_fig_1.jpg",
        prompt: "观察下图路由器中的泛化流表（<code>*</code> 为通配符，靠前的规则优先级高于靠后的规则，未匹配任何规则的分组被丢弃）。请将以下 4 组到达数据报的源/目的 IP 与命中的规则配对。",
        choices: [
          "命中规则 3，动作：send to controller（上送控制器）",
          "命中规则 1，动作：forward(2)",
          "命中规则 2，动作：drop（丢弃）",
          "未匹配任何规则"
        ],
        prompts: [
          "源：<code>1.2.56.32</code>　目的：<code>128.116.40.186</code>",
          "源：<code>65.92.15.27</code>　目的：<code>3.4.65.76</code>",
          "源：<code>10.1.2.3</code>　目的：<code>7.8.9.2</code>",
          "源：<code>10.1.34.56</code>　目的：<code>54.72.29.90</code>"
        ],
        answers: [2, 1, 0, 3],
        explanation: "对照图中流表优先级逐条匹配：第 1 组命中规则 2（drop，C）；第 2 组命中规则 1（forward(2)，B）；第 3 组命中规则 3（send to controller，A）；第 4 组不满足任何规则（D）。"
      },
      {
        title: "使用流表构造全网转发策略（一）",
        type: "multi",
        img: "kc_4_4_5_openflow_fig_2.jpg",
        prompt: "观察下图拓扑。我们希望在交换机 <b>s3</b> 上配置“匹配加操作”规则，使其仅允许：来自 <code>128.119/16</code> 发往 <code>137.220/16</code> 的流量走 s3→s1 直连链路；来自 <code>128.119/16</code> 发往 <code>67.56/16</code> 的流量走 s3→s2 直连链路；从端口 2 或端口 3 到达且发往 <code>128.119/16</code> 的流量经本地端口 1 交付。不允许任何其他转发（尤其是禁止 s3 在 <code>137.220/16</code> 与 <code>67.56/16</code> 之间中继流量）。请勾选应放入 s3 流表的规则。（提示：多选题）",
        options: [
          { text: "入端口：2；目的：<code>128.119/16</code>　动作：<code>forward(1)</code>", correct: true },
          { text: "入端口：3；目的：<code>128.119/16</code>　动作：<code>forward(1)</code>", correct: true },
          { text: "入端口：3；目的：<code>137.220/16</code>　动作：<code>forward(2)</code>", correct: false },
          { text: "入端口：2；目的：<code>67.56/16</code>　动作：<code>forward(3)</code>", correct: false },
          { text: "入端口：1；目的：<code>137.220/16</code>　动作：<code>forward(2)</code>", correct: true },
          { text: "入端口：1；目的：<code>67.56/16</code>　动作：<code>forward(2)</code>", correct: false },
          { text: "入端口：1；目的：<code>137.220/16</code>　动作：<code>forward(3)</code>", correct: false },
          { text: "入端口：1；目的：<code>67.56/16</code>　动作：<code>forward(3)</code>", correct: true }
        ],
        explanation: "图中 s3 的端口 1 连本地 <code>128.119/16</code>，端口 2 连 s1（<code>137.220/16</code>），端口 3 连 s2（<code>67.56/16</code>）。因此只需 4 条规则：端口 1→2（去 <code>137.220/16</code>）、端口 1→3（去 <code>67.56/16</code>）、端口 2→1 与端口 3→1（去 <code>128.119/16</code>）。"
      },
      {
        title: "使用流表构造全网转发策略（二）",
        type: "multi",
        img: "kc_4_4_6_openflow_fig_2.jpg",
        prompt: "继续观察同一拓扑。现改为要求交换机 <b>s3 仅作为 <code>137.220/16</code> 与 <code>67.56/16</code> 之间的中继</b>，禁止转发任何进出 <code>128.119/16</code> 的流量。请勾选应放入 s3 流表的规则。（提示：多选题）",
        options: [
          { text: "入端口：1；目的：<code>137.220/16</code>　动作：<code>forward(2)</code>", correct: false },
          { text: "入端口：3；目的：<code>128.119/16</code>　动作：<code>forward(1)</code>", correct: false },
          { text: "入端口：3；目的：<code>137.220/16</code>　动作：<code>forward(2)</code>", correct: true },
          { text: "入端口：1；目的：<code>67.56/16</code>　动作：<code>forward(3)</code>", correct: false },
          { text: "入端口：1；目的：<code>137.220/16</code>　动作：<code>forward(3)</code>", correct: false },
          { text: "入端口：2；目的：<code>67.56/16</code>　动作：<code>forward(3)</code>", correct: true },
          { text: "入端口：1；目的：<code>67.56/16</code>　动作：<code>forward(2)</code>", correct: false },
          { text: "入端口：2；目的：<code>128.119/16</code>　动作：<code>forward(1)</code>", correct: false }
        ],
        explanation: "仅需允许端口 3 到端口 2（发往 <code>137.220/16</code>）以及端口 2 到端口 3（发往 <code>67.56/16</code>）这两条中继规则；所有涉及端口 1 或 <code>128.119/16</code> 的流量均不匹配而被丢弃。"
      },
      {
        title: "泛化转发的定义",
        type: "single",
        prompt: "路由器或交换机中的 <b>泛化转发（generalized forwarding，相对于基于目的地转发）</b> 指的是什么？",
        options: [
          { text: "根据输出端口的链路类型（如以太网 vs Wi-Fi）来决定将分组转发到哪个输出端口。", correct: false },
          { text: "可以根据一个或多个分组首部字段的内容，采取多种动作之一（包括丢弃/阻塞、转发到指定接口或复制并转发等）。", correct: true },
          { text: "除了转发外，设备还能泛化其服务以执行逐跳可靠数据传输与逐跳拥塞控制。", correct: false },
          { text: "以上选项均不是泛化转发的正确定义。", correct: false }
        ],
        explanation: "泛化转发的核心是“任意多层首部字段组合匹配 + 丰富动作集合（转发、丢弃、修改首部、复制/泛洪、上送控制器等）”。"
      }
    ]
  },

  "4.5": {
    title: "4.5 节知识点自测：中间盒与因特网体系结构",
    questions: [
      {
        title: "什么是“中间盒（Middlebox）”？",
        type: "multi",
        prompt: "以下哪些网络设备可以被视为 <b>中间盒（middlebox）</b>？（提示：多选题）",
        options: [
          { text: "HTTP 缓存（Web Cache）", correct: true },
          { text: "SDN 控制器", correct: false },
          { text: "标准 IP 路由器", correct: false },
          { text: "HTTP 负载均衡器（Load Balancer）", correct: true },
          { text: "Wi-Fi 基站（接入点）", correct: false },
          { text: "网络地址转换器（NAT 盒）", correct: true }
        ],
        explanation: "RFC 3234 将中间盒定义为“除了标准 IP 路由器正常转发功能之外、在源主机和目的主机之间数据路径上执行其他功能的任何中间设备”，典型例子包括 NAT、防火墙、HTTP 缓存与负载均衡器。"
      },
      {
        title: "因特网的“细腰（Thin Waist）”",
        type: "multi",
        prompt: "以下哪一个（或哪些）协议构成了因特网协议栈的 <b>“细腰”</b>？（提示：多选题）",
        options: [
          { text: "DNS", correct: false },
          { text: "HTTP", correct: false },
          { text: "IP", correct: true },
          { text: "TCP", correct: false },
          { text: "以太网（Ethernet）", correct: false },
          { text: "Wi-Fi", correct: false }
        ],
        explanation: "因特网协议栈呈沙漏形，其唯一的“细腰”就是网络层的 <b>IP 协议</b>（Everything over IP, IP over everything）。"
      },
      {
        title: "端到端原则（End-to-End Principle）",
        type: "multi",
        prompt: "关于因特网体系结构中的 <b>端到端原则</b>，以下哪些陈述是正确的？（提示：多选题）",
        options: [
          { text: "端到端原则允许为了提升性能，在网络内部和网络边缘同时部署某些冗余功能。", correct: true },
          { text: "端到端原则主张将功能放在网络边缘纯粹是为了优化端到端时延等性能指标。", correct: false },
          { text: "端到端原则主张将功能放在网络边缘，因为某些功能（如端到端可靠传输）在网络内部无法完全正确地实现，无论如何都必须在边缘实现，这使得网络内部实现成为冗余。", correct: true }
        ],
        explanation: "Saltzer 等人提出的端到端原则指出：只有借助通信端点的应用程序知识才能完全正确实现的功能（如端到端差错恢复与加密），不应强行塞入网络核心；但在网络内部提供不完整版本以辅助性能优化是允许的。"
      },
      {
        title: "因特网沙漏体系结构",
        type: "single",
        img: "kc_4_5_4_hourglass.jpg",
        prompt: "说因特网具有 <b>“沙漏（hourglass）”体系结构</b> 是什么意思？",
        options: [
          { text: "在匹配源 IP 和目的 IP 后，将数据报转发到对应输出端口。", correct: false },
          { text: "分组像沙漏里的沙子一样从协议栈顶部流向底部，到达接收端后把沙漏倒转再向上流动。", correct: false },
          { text: "因特网协议栈中间有一道像沙漏一样的“细腰”——网际协议（IP）是中间网络层唯一的通用协议，而上下其他各层都存在多种协议。", correct: true }
        ],
        explanation: "沙漏模型形象地表达了“上层应用与运输协议百花齐放、下层链路与物理技术多种多样，而中间统一汇聚到单一的 IP 层”的互操作架构。"
      },
      {
        title: "美国联邦通信委员会（FCC）与因特网监管",
        type: "single",
        prompt: "在美国，自 20 世纪以来一直受联邦通信委员会（FCC）监管的是以下哪类服务？（参见 4.5 节关于网络中立性的讨论）",
        options: [
          { text: "电信服务和信息服务均不受其监管；FCC 仅管辖无线电频谱链路。", correct: false },
          { text: "电信服务（telecommunications services）和信息服务（information services）均受其监管。", correct: false },
          { text: "电信服务（telecommunications services，如传统公共载波电话业务）。", correct: true },
          { text: "信息服务（information services）。", correct: false }
        ],
        explanation: "自 1934 年《通信法》以来，FCC 一直对作为“公共载波”的电信服务（Title II）实施严格监管，而网络中立性争议的核心正是宽带接入应归类为电信服务还是监管较松的信息服务。"
      }
    ]
  }
};
