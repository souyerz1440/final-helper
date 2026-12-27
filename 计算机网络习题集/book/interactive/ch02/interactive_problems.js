(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function randIP() {
    return `${randInt(11, 223)}.${randInt(1, 254)}.${randInt(1, 254)}.${randInt(2, 250)}`;
  }
  function checkNumeric(userStr, expected, relTol) {
    const cleaned = String(userStr || "").trim().replace(/,/g, "").replace(/\s+/g, "");
    if (!cleaned) return false;
    const num = Number(cleaned);
    if (!Number.isFinite(num)) return false;
    if (expected === 0) return Math.abs(num) < 1e-6;
    const tol = relTol || 0.02;
    return Math.abs(num - expected) <= Math.max(Math.abs(expected) * tol, 0.02);
  }
  function checkYesNo(userStr, expectedYes) {
    const s = String(userStr || "").trim().toLowerCase();
    const isYes = ["yes", "y", "是", "true", "对", "正确"].includes(s);
    const isNo = ["no", "n", "否", "false", "错", "错误"].includes(s);
    return expectedYes ? isYes : isNo;
  }
  function normPair(s) {
    return String(s || "").trim().toLowerCase().replace(/^[(\s]+|[)\s]+$/g, "").replace(/\s*,\s*/g, ",");
  }

  // =========================================================================
  // 8 Interactive Problem Generators for Chapter 2
  // =========================================================================
  const PROBLEMS = {
    dns: {
      title: "DNS 基础与资源记录（DNS - Basics）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        const domain = usePreset ? "enterprise.com" : pick(["enterprise.com", "voyager.org", "aurora.net", "nebula.edu"]);
        const webHost = `www.${domain}`;
        const dnsHost = `dns.${domain}`;
        const cnameHost = usePreset ? `west4.${domain}` : `${pick(["west4", "east2", "cdn1", "web3"])}.${domain}`;
        const mailHost = `mail.${domain}`;
        const dnsIp = usePreset ? "146.54.105.99" : randIP();
        const webIp = usePreset ? "142.81.17.206" : randIP();
        const mailIp = usePreset ? "247.29.42.111" : randIP();

        const desc = `
          假定你想要访问 <code>${webHost}</code>，但并不记得该 Web 服务器对应的 IP 地址。<br>
          <b>TLD DNS 服务器</b>上保存如下记录：<br>
          <code>(${webHost}, ${dnsHost}, NS)</code><br>
          <code>(${dnsHost}, ${dnsIp}, A)</code><br>
          <b>${domain} 权威 DNS 服务器</b>上保存如下记录：<br>
          <code>(${webHost}, ${cnameHost}, CNAME)</code><br>
          <code>(${cnameHost}, ${webIp}, A)</code><br>
          <code>(${domain}, ${mailHost}, MX)</code><br>
          <code>(${mailHost}, ${mailIp}, A)</code><br>
          假定你的本地 DNS 服务器仅缓存了 TLD DNS 服务器的地址。
        `;

        const svg = `<img src="./assets/inter_dns_dns.png" alt="DNS 层次查询示意图" style="max-width:560px;border-radius:8px;">`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "DNS 使用哪种运输层协议？",
              type: "choice",
              choices: ["TCP", "UDP", "Both（两者皆有）"],
              check: (v) => v === "Both（两者皆有）",
              answerDisplay: "Both（两者皆有）",
              hint: "常规 DNS 查询使用 UDP，但区域传送（zone transfer）或超大响应会使用 TCP。",
              solution: "<b>Both（两者皆有）</b>。DNS 常规查询使用 UDP，但在区域传送（zone transfer）或报文超过长度限制时会使用 TCP。"
            },
            {
              prompt: "DNS 使用的知名端口号（well-known port）是多少？",
              type: "text",
              placeholder: "请输入端口号",
              check: (v) => checkNumeric(v, 53, 0.001),
              answerDisplay: "53",
              hint: "HTTP 用 80，SMTP 用 25，DNS 用的是 50 多的端口号。",
              solution: "DNS 使用知名端口 <b>53</b>。"
            },
            {
              prompt: `在上述示例中，权威服务器 <code>${domain}</code> 上一共有多少种不同类型的资源记录（RR）？`,
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, 3, 0.001),
              answerDisplay: "3",
              hint: "数一下权威服务器列出的 4 条记录中，第 3 列（Type）去重后有几种类型。",
              solution: `权威服务器 <code>${domain}</code> 上共有 <b>3</b> 种不同类型的资源记录：<code>CNAME</code>、<code>A</code> 和 <code>MX</code>（<code>NS</code> 记录存放在 TLD 服务器上）。`
            },
            {
              prompt: "是否可以在单个 DNS 报文中发送多个查询问题并接收多个资源记录（RR）回答？",
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "回顾 DNS 报文格式中的“问题数（# questions）”和“回答 RR 数（# answer RRs）”字段。",
              solution: "<b>是（Yes）</b>。单个 DNS 报文的问题区和回答区都可以包含多条记录。"
            },
            {
              prompt: "主机发起 DNS 解析时，首先将请求发送到哪一类 DNS 服务器？",
              type: "choice",
              choices: ["本地 DNS 服务器（Local DNS server）", "根 DNS 服务器（Root DNS server）", "TLD DNS 服务器", "权威 DNS 服务器（Authoritative DNS server）"],
              check: (v) => v === "本地 DNS 服务器（Local DNS server）",
              answerDisplay: "本地 DNS 服务器（Local DNS server）",
              hint: "它充当主机的代理，先查缓存，未命中再替主机向层次结构查询。",
              solution: "主机首先联系<b>本地 DNS 服务器（Local DNS server）</b>，由其代理完成后续查询。"
            },
            {
              prompt: "哪一类 DNS 服务器负责保存一个公司或机构自己的权威 DNS 记录？",
              type: "choice",
              choices: ["本地 DNS 服务器（Local DNS server）", "根 DNS 服务器（Root DNS server）", "TLD DNS 服务器", "权威 DNS 服务器（Authoritative DNS server）"],
              check: (v) => v === "权威 DNS 服务器（Authoritative DNS server）",
              answerDisplay: "权威 DNS 服务器（Authoritative DNS server）",
              hint: "机构自己维护或托管其域名映射记录的服务器。",
              solution: "<b>权威 DNS 服务器（Authoritative DNS server）</b>保存机构的权威资源记录。"
            },
            {
              prompt: `在本例中，<code>${domain}</code> 的权威 DNS 服务器的主机名是什么？`,
              type: "text",
              placeholder: `例如 dns.${domain}`,
              check: (v) => String(v || "").trim().toLowerCase() === dnsHost.toLowerCase(),
              answerDisplay: dnsHost,
              hint: "查看 TLD 服务器上的 NS 记录。",
              solution: `由 TLD 服务器上的 NS 记录可知，权威 DNS 服务器主机名为 <b>${dnsHost}</b>。`
            },
            {
              prompt: `当你请求解析 <code>${webHost}</code> 时，本地 DNS 服务器联系 TLD 服务器，TLD 服务器会返回几条资源记录（RR）？`,
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, 2, 0.001),
              answerDisplay: "2",
              hint: "不仅需要告诉本地 DNS 权威服务器的名字（NS），还需要附上它的 IP（A）。",
              solution: `共返回 <b>2</b> 条记录：1 条 <code>NS</code> 记录和 1 条对应的 <code>A</code> 记录。`
            },
            {
              prompt: `承上题，TLD 服务器返回的 A 记录内容是什么？请按格式 <code>name, value</code> 填写。`,
              type: "text",
              placeholder: "name, value",
              check: (v) => normPair(v) === normPair(`${dnsHost}, ${dnsIp}`),
              answerDisplay: `${dnsHost}, ${dnsIp}`,
              hint: "抄写 TLD 服务器中 Type 为 A 的那一条记录的 name 与 value。",
              solution: `返回的 A 记录内容为 <b>${dnsHost}, ${dnsIp}</b>。`
            },
            {
              prompt: `假定 <code>${webHost}</code> 网站实际托管在规范主机 <code>${cnameHost}</code> 上，这需要哪一种类型的资源记录？`,
              type: "choice",
              choices: ["A", "NS", "CNAME", "MX"],
              check: (v) => v === "CNAME",
              answerDisplay: "CNAME",
              hint: "将别名（alias）映射到规范主机名（canonical name）的记录类型。",
              solution: "需要 <b>CNAME</b>（规范名称）记录。"
            },
            {
              prompt: `现在假定向 <code>admin@${domain}</code> 发送电子邮件，其邮件服务器名为 <code>${mailHost}</code>。包含域名与邮件服务器名映射的记录是什么类型？`,
              type: "choice",
              choices: ["A", "NS", "CNAME", "MX"],
              check: (v) => v === "MX",
              answerDisplay: "MX",
              hint: "Mail Exchange 邮件交换记录。",
              solution: "需要 <b>MX</b> 记录。"
            },
            {
              prompt: `该 MX 记录的内容是什么？请按格式 <code>name, value</code> 填写。`,
              type: "text",
              placeholder: "name, value",
              check: (v) => normPair(v) === normPair(`${domain}, ${mailHost}`),
              answerDisplay: `${domain}, ${mailHost}`,
              hint: "查看权威服务器中 Type 为 MX 的记录。",
              solution: `MX 记录内容为 <b>${domain}, ${mailHost}</b>。`
            },
            {
              prompt: "本地 DNS 服务器是否像 Web 代理一样利用缓存来加速后续查询？",
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "DNS 缓存是减轻根/TLD 负载和降低时延的关键机制。",
              solution: "<b>是（Yes）</b>。本地 DNS 服务器会按 TTL 缓存已解析的资源记录，以加速后续查询并降低上层服务器负载。"
            }
          ]
        };
      }
    },

    dns_query: {
      title: "DNS 迭代查询与递归查询（Iterative vs Recursive）",
      hasPreset: true,
      presetLabel: "载入官网原题（gaia.cs.umass.edu）",
      generate(usePreset) {
        const mode = usePreset ? "iterative" : pick(["iterative", "recursive"]);
        const modeCn = mode === "iterative" ? "迭代查询（Iterative）" : "递归查询（Recursive）";
        const hostName = usePreset ? "gaia.cs.umass.edu" : pick(["gaia.cs.umass.edu", "www.mit.edu", "cs.stanford.edu"]);
        const tld = "." + hostName.split(".").pop();

        const desc = `
          假定本地主机想要访问 <code>${hostName}</code>，但浏览器不知道其 IP 地址，且本地 DNS 服务器缓存为空。<br>
          当前考察模式：<b>${modeCn}</b>（点击「换一题」可在迭代查询与递归查询场景之间随机切换）。
        `;

        const svg = `
          <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
            <img src="./assets/inter_dns_query_dns_query.png" alt="DNS 查询架构图" style="max-width:520px;border-radius:8px;">
            <div style="font-size:13px;color:#334155;background:#f1f5f9;padding:8px 14px;border-radius:8px;">
              当前模式：<b>${modeCn}</b> ｜ 目标域名：<code>${hostName}</code>（顶级域 <code>${tld}</code>）
            </div>
          </div>
        `;

        const qs = mode === "iterative" ? [
          {
            prompt: "在混合/迭代查询模式中，本地主机（Requesting host）向本地 DNS 服务器发出的第 1 条查询属于递归查询还是迭代查询？",
            type: "choice",
            choices: ["递归查询（Recursive）", "迭代查询（Iterative）"],
            check: (v) => v === "递归查询（Recursive）",
            answerDisplay: "递归查询（Recursive）",
            hint: "主机希望本地 DNS 服务器直接替自己查出最终 IP，而不是只返回一个转介地址。",
            solution: "主机到本地 DNS 服务器的查询通常是<b>递归查询（Recursive）</b>，而本地 DNS 服务器向上层服务器的查询才是迭代查询。"
          },
          {
            prompt: "本地 DNS 服务器缓存未命中时，向根 DNS 服务器发起迭代查询后，根 DNS 服务器返回什么？",
            type: "choice",
            choices: [`${hostName} 的最终 IP 地址`, `负责 ${tld} 域的 TLD 服务器名称与 IP`, "权威 DNS 服务器的 IP 地址"],
            check: (v) => v === `负责 ${tld} 域的 TLD 服务器名称与 IP`,
            answerDisplay: `负责 ${tld} 域的 TLD 服务器名称与 IP`,
            hint: "在迭代查询中，根服务器不替本地 DNS 继续向下查，只返回下一跳（TLD）的转介信息。",
            solution: `根 DNS 服务器返回负责 <code>${tld}</code> 顶级域的 <b>TLD 服务器名称与 IP</b>。`
          },
          {
            prompt: "在迭代查询中，由哪一台服务器负责依次主动联系根 DNS、TLD DNS 和权威 DNS 服务器？",
            type: "choice",
            choices: ["请求主机（Requesting host）", "本地 DNS 服务器（Local DNS server）", "根 DNS 服务器（Root DNS server）"],
            check: (v) => v === "本地 DNS 服务器（Local DNS server）",
            answerDisplay: "本地 DNS 服务器（Local DNS server）",
            hint: "所有迭代请求都是从同一台代理服务器发出的。",
            solution: "由<b>本地 DNS 服务器（Local DNS server）</b>依次向根、TLD 和权威 DNS 服务器发起迭代查询。"
          },
          {
            prompt: "从主机发出查询到最终收到 IP 地址（缓存全空、无 CNAME 重定向），一共交换了多少条 DNS 报文（请求 + 响应）？",
            type: "text",
            placeholder: "请输入整数",
            check: (v) => checkNumeric(v, 8, 0.001),
            answerDisplay: "8",
            hint: "主机↔本地（2条）、本地↔根（2条）、本地↔TLD（2条）、本地↔权威（2条）。",
            solution: "共 4 次往返，每次包含 1 条请求和 1 条响应，合计 <b>8</b> 条 DNS 报文。"
          },
          {
            prompt: "实践中因特网 DNS 为什么普遍采用“主机→本地递归，本地→上层迭代”而非全链路递归查询？",
            type: "choice",
            choices: ["减少总报文数量", "避免根服务器和 TLD 服务器承担过重的递归转发与状态维护负担", "迭代查询不需要使用 UDP 端口 53"],
            check: (v) => v === "避免根服务器和 TLD 服务器承担过重的递归转发与状态维护负担",
            answerDisplay: "避免根服务器和 TLD 服务器承担过重的递归转发与状态维护负担",
            hint: "思考如果全球数十亿次查询都让根服务器替大家层层代查会发生什么。",
            solution: "全链路递归会让根服务器和 TLD 服务器承受极高的并发连接与转发负载；采用迭代查询可将查询协调压力分散到各地的本地 DNS 服务器。"
          }
        ] : [
          {
            prompt: "在全链路递归查询（Recursive Query）模式下，本地 DNS 服务器将查询发给根 DNS 服务器后，根 DNS 服务器下一步会怎么做？",
            type: "choice",
            choices: ["直接把 TLD 地址退回给本地 DNS 服务器", `主动代表本地 DNS 服务器向 ${tld} TLD 服务器转发该查询`, "直接向请求主机返回结果"],
            check: (v) => v === `主动代表本地 DNS 服务器向 ${tld} TLD 服务器转发该查询`,
            answerDisplay: `主动代表本地 DNS 服务器向 ${tld} TLD 服务器转发该查询`,
            hint: "递归查询意味着被查询服务器必须替查询方继续向下游查询直到拿到最终答案。",
            solution: `在递归查询中，根 DNS 服务器会主动将查询继续转发给负责 <code>${tld}</code> 的 <b>TLD 服务器</b>。`
          },
          {
            prompt: "在全链路递归查询中，权威 DNS 服务器得到最终 IP 地址后，会把响应发给谁？",
            type: "choice",
            choices: ["直接发给请求主机", "直接发给本地 DNS 服务器", "发回给向它发起请求的 TLD DNS 服务器"],
            check: (v) => v === "发回给向它发起请求的 TLD DNS 服务器",
            answerDisplay: "发回给向它发起请求的 TLD DNS 服务器",
            hint: "递归响应沿原查询路径逐级原路返回。",
            solution: "权威 DNS 服务器将答案返回给 <b>TLD DNS 服务器</b>，再由 TLD 返回给根服务器，最后经本地 DNS 返回给请求主机。"
          },
          {
            prompt: "在全链路递归查询下，从主机发起查询到收到最终 IP（缓存全空），一共交换了多少条 DNS 报文（请求 + 响应）？",
            type: "text",
            placeholder: "请输入整数",
            check: (v) => checkNumeric(v, 8, 0.001),
            answerDisplay: "8",
            hint: "主机→本地→根→TLD→权威（4 条请求），再原路逐级返回（4 条响应）。",
            solution: "逐级下行 4 条请求、逐级上行 4 条响应，总报文数依然为 <b>8</b> 条。"
          },
          {
            prompt: "在全链路递归查询中，哪个层级的服务器承受了最高的工作负荷？",
            type: "choice",
            choices: ["权威 DNS 服务器", "根 DNS 服务器与 TLD 服务器", "请求主机"],
            check: (v) => v === "根 DNS 服务器与 TLD 服务器",
            answerDisplay: "根 DNS 服务器与 TLD 服务器",
            hint: "处于层次树顶端的服务器必须为下游所有查询维持未完成状态并代为转发。",
            solution: "<b>根 DNS 服务器与 TLD 服务器</b>需要替下游维护大量挂起查询并中转响应，因此负荷极高，现实中根服务器通常拒绝递归查询。"
          }
        ];

        return { desc, svg, questions: qs };
      }
    },

    DNS_HTTP_delay: {
      title: "DNS 与 HTTP 联合时延（DNS and HTTP Delays）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        const rtt0 = usePreset ? 2 : randInt(2, 10);
        const rtt1 = usePreset ? 26 : randInt(15, 45);
        const rtt2 = usePreset ? 43 : randInt(20, 60);
        const rttHttp = usePreset ? 5 : randInt(4, 20);
        const numObj = usePreset ? 8 : pick([6, 8, 9, 10, 12]);
        const maxPar = usePreset ? 5 : pick([3, 4, 5]);

        const dnsTotal = rtt0 + rtt1 + rtt2;
        const ans1 = dnsTotal + 2 * rttHttp;
        const ans2 = dnsTotal + 2 * rttHttp + 2 * numObj * rttHttp;
        const batches = Math.ceil(numObj / maxPar);
        const ans3 = dnsTotal + 2 * rttHttp + 2 * batches * rttHttp;
        const ans4 = dnsTotal + 2 * rttHttp + batches * rttHttp;

        const desc = `
          假定你在浏览器中点击一个超链接以获取 Web 页面，对应 URL 的 IP 地址未缓存在本地，必须进行 DNS 查询。<br>
          主机在获得 IP 前依次访问了 3 台 DNS 服务器：本地 DNS（<i>RTT</i><sub>0</sub> = <b>${rtt0} ms</b>）、第二台 DNS（<i>RTT</i><sub>1</sub> = <b>${rtt1} ms</b>）和第三台 DNS（<i>RTT</i><sub>2</sub> = <b>${rtt2} ms</b>）。<br>
          本地主机与目标 Web 服务器之间的往返时延为 <i>RTT</i><sub>HTTP</sub> = <b>${rttHttp} ms</b>。忽略所有对象的传输时间。
        `;

        const svg = `
          <svg viewBox="0 0 560 135" width="540" height="130" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="18" width="120" height="96" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="70" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">DNS 解析阶段</text>
            <text x="70" y="68" text-anchor="middle" font-size="12" fill="#334155">RTT0=${rtt0}, RTT1=${rtt1}</text>
            <text x="70" y="86" text-anchor="middle" font-size="12" fill="#334155">RTT2=${rtt2} ms</text>
            <text x="70" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">合计 ${dnsTotal} ms</text>
            <line x1="130" y1="66" x2="168" y2="66" stroke="#64748b" stroke-width="2"/>
            <polygon points="168,61 178,66 168,71" fill="#64748b"/>
            <rect x="178" y="18" width="150" height="96" rx="8" fill="#f0fdf4" stroke="#86efac"/>
            <text x="253" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">基础 HTML 页面</text>
            <text x="253" y="70" text-anchor="middle" font-size="12" fill="#334155">TCP 握手 + GET/响应</text>
            <text x="253" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">2 × ${rttHttp} = ${2 * rttHttp} ms</text>
            <line x1="328" y1="66" x2="366" y2="66" stroke="#64748b" stroke-width="2"/>
            <polygon points="366,61 376,66 366,71" fill="#64748b"/>
            <rect x="376" y="18" width="174" height="96" rx="8" fill="#fefce8" stroke="#fde047"/>
            <text x="463" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="#854d0e">${numObj} 个内嵌小对象</text>
            <text x="463" y="70" text-anchor="middle" font-size="12" fill="#334155">最大并行连接数：${maxPar}</text>
            <text x="463" y="94" text-anchor="middle" font-size="12" fill="#334155">所需并行批次：⌈${numObj}/${maxPar}⌉ = ${batches} 批</text>
          </svg>`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "若该 Web 页面仅包含 1 个极小的 HTML 文本对象，从点击链接到收到该对象共需多少毫秒（ms）？",
              type: "text",
              placeholder: "请输入数值（ms）",
              check: (v) => checkNumeric(v, ans1, 0.005),
              answerDisplay: `${ans1} ms`,
              hint: "总时延 = DNS 解析总时延 + 1 个 RTT 建立 TCP 连接 + 1 个 RTT 请求并接收 HTML。",
              solution: `<i>RTT</i><sub>0</sub> + <i>RTT</i><sub>1</sub> + <i>RTT</i><sub>2</sub> + 2 × <i>RTT</i><sub>HTTP</sub> = ${rtt0} + ${rtt1} + ${rtt2} + 2 × ${rttHttp} = <b>${ans1} ms</b>。`
            },
            {
              prompt: `若基础 HTML 文件在同一服务器上引用了 <b>${numObj}</b> 个极小对象，采用<b>非持续 HTTP 且无并行连接</b>，共需多少毫秒（ms）？`,
              type: "text",
              placeholder: "请输入数值（ms）",
              check: (v) => checkNumeric(v, ans2, 0.005),
              answerDisplay: `${ans2} ms`,
              hint: "每个内嵌对象都需要单独建立 TCP 连接（1 RTT）+ 请求响应（1 RTT），共 2 RTT。",
              solution: `DNS (${dnsTotal}) + 基础 HTML (${2 * rttHttp}) + ${numObj} × 2 × ${rttHttp} = ${dnsTotal} + ${2 * rttHttp} + ${2 * numObj * rttHttp} = <b>${ans2} ms</b>。`
            },
            {
              prompt: `若采用<b>非持续 HTTP 且配置最多 ${maxPar} 条并行 TCP 连接</b>，共需多少毫秒（ms）？`,
              type: "text",
              placeholder: "请输入数值（ms）",
              check: (v) => checkNumeric(v, ans3, 0.005),
              answerDisplay: `${ans3} ms`,
              hint: `${numObj} 个对象每次并行拉取最多 ${maxPar} 个，共需 ⌈${numObj}/${maxPar}⌉ = ${batches} 批，每批非持续连接耗时 2 × RTT_HTTP。`,
              solution: `共需 ⌈${numObj}/${maxPar}⌉ = ${batches} 批非持续并行下载，每批耗时 2 × ${rttHttp} ms，总计 ${dnsTotal} + ${2 * rttHttp} + ${batches} × 2 × ${rttHttp} = <b>${ans3} ms</b>。`
            },
            {
              prompt: `若采用<b>持续 HTTP 且配置最多 ${maxPar} 条并行请求</b>（按官网模型：持续连接复用无需再次建连，分 ${batches} 批每批 1 个 <i>RTT</i><sub>HTTP</sub>），共需多少毫秒（ms）？`,
              type: "text",
              placeholder: "请输入数值（ms）",
              check: (v) => checkNumeric(v, ans4, 0.005),
              answerDisplay: `${ans4} ms`,
              hint: "持续 HTTP 省去了后续对象的 TCP 握手，每批对象只需 1 × RTT_HTTP。",
              solution: `DNS (${dnsTotal}) + 基础 HTML (${2 * rttHttp}) + ${batches} × ${rttHttp} = <b>${ans4} ms</b>。`
            },
            {
              prompt: "在以上探索的三种方式中，哪一种总时延最短（最快）？",
              type: "choice",
              choices: ["非持续串行（Nonpersistent-serial）", "非持续并行（Nonpersistent-parallel）", "持续并行（Persistent-parallel）"],
              check: (v) => v === "持续并行（Persistent-parallel）",
              answerDisplay: "持续并行（Persistent-parallel）",
              hint: "对比前 3 问计算出的毫秒数。",
              solution: `<b>持续并行（Persistent-parallel）</b>最快（${ans4} ms < ${ans3} ms < ${ans2} ms）。`
            }
          ]
        };
      }
    },

    "http-get": {
      title: "HTTP GET 请求报文解析（The HTTP GET Message）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        const fileName = usePreset ? "quotation9.htm" : pick(["quotation9.htm", "index.html", "syllabus.htm", "lab2.html"]);
        const version = usePreset ? "HTTP/1.1" : pick(["HTTP/1.1", "HTTP/1.0"]);
        const hasHtml = usePreset ? true : pick([true, false]);
        const hasJpeg = usePreset ? true : pick([true, false]);
        const acceptList = ["text/plain", ...(hasHtml ? ["text/html"] : []), "image/png", ...(hasJpeg ? ["image/jpeg"] : []), "audio/mp4", "video/mpeg"].join(", ");
        const prefUs = usePreset ? true : pick([true, false]);
        const hasGerman = usePreset ? false : pick([true, false]);
        const langLine = prefUs
          ? `en-us, en-gb;q=0.3, en;q=0.1, fr, zh${hasGerman ? ", de" : ""}, fi`
          : `en-gb, en-us;q=0.4, en;q=0.1, fr, zh${hasGerman ? ", de" : ""}, fi`;
        const hasCache = usePreset ? true : pick([true, false]);
        const imsLine = hasCache ? `\nIf-Modified-Since: Sat, 26 Dec 2026 04:26:25 -0800` : "";

        const rawMsg = `GET /kurose_ross_sandbox/interactive/${fileName} ${version}
Host: gaia.cs.umass.edu
Accept: ${acceptList}
Accept-Language: ${langLine}${imsLine}
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) Gecko/20100101 Firefox/115.0`;

        const desc = `考虑客户端向 Web 服务器 <code>gaia.cs.umass.edu</code> 发送的如下 HTTP GET 请求报文，请逐项解析其中的协议信息：`;
        const svg = `<pre style="text-align:left;background:#0f172a;color:#e2e8f0;padding:14px 18px;border-radius:8px;overflow-x:auto;font-size:13px;line-height:1.6;margin:0;width:100%;box-sizing:border-box;">${rawMsg}</pre>`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "该 GET 请求报文正在获取的文件名是什么？（仅填文件名，如 quotation9.htm）",
              type: "text",
              placeholder: "例如 quotation9.htm",
              check: (v) => String(v || "").trim().toLowerCase() === fileName.toLowerCase(),
              answerDisplay: fileName,
              hint: "查看第一行请求行中 URL 路径的最后一段。",
              solution: `请求行路径末尾的文件名为 <b>${fileName}</b>。`
            },
            {
              prompt: "客户端运行的是哪一个版本的 HTTP？",
              type: "choice",
              choices: ["HTTP/1.0", "HTTP/1.1", "HTTP/2"],
              check: (v) => v === version,
              answerDisplay: version,
              hint: "查看请求行末尾的版本字段。",
              solution: `请求行末尾明确标示为 <b>${version}</b>。`
            },
            {
              prompt: "判断正误：客户端接受 HTML 文件（text/html）。",
              type: "yesno",
              check: (v) => checkYesNo(v, hasHtml),
              answerDisplay: hasHtml ? "是（True）" : "否（False）",
              hint: "检查 Accept 首部行中是否包含 text/html。",
              solution: hasHtml ? "<b>正确（True）</b>。<code>Accept</code> 首部包含 <code>text/html</code>。" : "<b>错误（False）</b>。<code>Accept</code> 首部未列出 <code>text/html</code>。"
            },
            {
              prompt: "判断正误：客户端接受 JPEG 图像（image/jpeg）。",
              type: "yesno",
              check: (v) => checkYesNo(v, hasJpeg),
              answerDisplay: hasJpeg ? "是（True）" : "否（False）",
              hint: "检查 Accept 首部行中是否包含 image/jpeg。",
              solution: hasJpeg ? "<b>正确（True）</b>。<code>Accept</code> 首部包含 <code>image/jpeg</code>。" : "<b>错误（False）</b>。<code>Accept</code> 首部未列出 <code>image/jpeg</code>。"
            },
            {
              prompt: "客户端最偏好的英语变体是哪一种？",
              type: "choice",
              choices: ["美式英语（en-us）", "英式英语（en-gb）", "通用英语（en）"],
              check: (v) => v === (prefUs ? "美式英语（en-us）" : "英式英语（en-gb）"),
              answerDisplay: prefUs ? "美式英语（en-us）" : "英式英语（en-gb）",
              hint: "未标明 q 值的语言默认权重最高（q=1.0）。",
              solution: `未指定 q 值的语言默认权重为 1.0，因此最偏好的是 <b>${prefUs ? "美式英语（en-us）" : "英式英语（en-gb）"}</b>。`
            },
            {
              prompt: "客户端最不偏好的英语变体是哪一种？",
              type: "choice",
              choices: ["美式英语（en-us）", "英式英语（en-gb）", "通用英语（en）"],
              check: (v) => v === "通用英语（en）",
              answerDisplay: "通用英语（en）",
              hint: "找出英语变体中 q 值最小的一项。",
              solution: "<b>通用英语（en）</b>的权重最低（<code>q=0.1</code>），因此最不偏好。"
            },
            {
              prompt: "判断正误：客户端接受德语（de）。",
              type: "yesno",
              check: (v) => checkYesNo(v, hasGerman),
              answerDisplay: hasGerman ? "是（True）" : "否（False）",
              hint: "检查 Accept-Language 中是否包含德语代码 de。",
              solution: hasGerman ? "<b>正确（True）</b>。<code>Accept-Language</code> 中包含 <code>de</code>。" : "<b>错误（False）</b>。<code>Accept-Language</code> 中未包含德语代码 <code>de</code>。"
            },
            {
              prompt: "判断正误：客户端本地已经缓存了该文件的副本。",
              type: "yesno",
              check: (v) => checkYesNo(v, hasCache),
              answerDisplay: hasCache ? "是（True）" : "否（False）",
              hint: "查看报文中是否带有条件 GET 的 If-Modified-Since 首部行。",
              solution: hasCache ? "<b>正确（True）</b>。报文中包含 <code>If-Modified-Since</code> 首部，说明这是一个条件 GET，本地已有缓存副本。" : "<b>错误（False）</b>。报文中没有 <code>If-Modified-Since</code> 首部，说明客户端未携带本地缓存验证时间戳。"
            }
          ]
        };
      }
    },

    "http-response": {
      title: "HTTP 响应报文解析（The HTTP RESPONSE Message）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        const version = usePreset ? "HTTP/1.0" : pick(["HTTP/1.0", "HTTP/1.1"]);
        const isOk = usePreset ? false : pick([true, false]);
        const statusLine = isOk ? `${version} 200 OK` : `${version} 404 Not Found`;
        const length = usePreset ? 977 : randInt(320, 4800);
        const isPersistent = usePreset ? false : (version === "HTTP/1.1" ? pick([true, false]) : false);
        const connHeader = isPersistent ? "Keep-Alive" : "Close";
        const contentType = usePreset ? "image/html" : pick(["text/html", "image/jpeg", "application/json", "text/plain"]);
        const serverVer = usePreset ? "Apache/2.2.3" : pick(["Apache/2.4.57", "nginx/1.24.0", "Apache/2.2.3"]);
        const osTag = serverVer.startsWith("Apache") ? " (CentOS)" : " (Ubuntu)";

        const rawMsg = `${statusLine}
Date: Sat, 26 Dec 2026 12:14:26 +0000
Server: ${serverVer}${osTag}
ETag: "526c3-f22-a88a4c80"
Content-Length: ${length}
Connection: ${connHeader}
Content-Type: ${contentType}`;

        const desc = `考虑 Web 服务器向客户端返回如下 HTTP 响应报文，请根据首部信息回答下列问题：`;
        const svg = `<pre style="text-align:left;background:#0f172a;color:#e2e8f0;padding:14px 18px;border-radius:8px;overflow-x:auto;font-size:13px;line-height:1.6;margin:0;width:100%;box-sizing:border-box;">${rawMsg}</pre>`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "该响应报文使用的是 HTTP/1.0 还是 HTTP/1.1？",
              type: "choice",
              choices: ["HTTP/1.0", "HTTP/1.1"],
              check: (v) => v === version,
              answerDisplay: version,
              hint: "查看第一行状态行的开头。",
              solution: `状态行开头标明该响应使用 <b>${version}</b>。`
            },
            {
              prompt: "服务器是否成功找到了并发送了所请求的文档？",
              type: "yesno",
              check: (v) => checkYesNo(v, isOk),
              answerDisplay: isOk ? "是（Yes）" : "否（No）",
              hint: "状态码 200 OK 表示成功，404 Not Found 表示未找到文档。",
              solution: isOk ? "<b>是（Yes）</b>。状态码为 <code>200 OK</code>，表示文档已成功返回。" : "<b>否（No）</b>。状态码为 <code>404 Not Found</code>，说明服务器未能找到请求的文档。"
            },
            {
              prompt: "响应报文体（文档）的大小是多少字节（bytes）？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, length, 0.001),
              answerDisplay: `${length}`,
              hint: "查看 Content-Length 首部行。",
              solution: `由 <code>Content-Length: ${length}</code> 可知大小为 <b>${length}</b> 字节。`
            },
            {
              prompt: "该连接是持续连接（persistent）还是非持续连接（nonpersistent）？",
              type: "choice",
              choices: ["持续连接（persistent）", "非持续连接（nonpersistent）"],
              check: (v) => v === (isPersistent ? "持续连接（persistent）" : "非持续连接（nonpersistent）"),
              answerDisplay: isPersistent ? "持续连接（persistent）" : "非持续连接（nonpersistent）",
              hint: "查看 Connection 首部行的值是 Keep-Alive 还是 Close。",
              solution: `由 <code>Connection: ${connHeader}</code> 可知这是一条<b>${isPersistent ? "持续连接（persistent）" : "非持续连接（nonpersistent）"}</b>。`
            },
            {
              prompt: "服务器返回的内容类型（Content-Type）是什么？",
              type: "text",
              placeholder: "例如 text/html",
              check: (v) => String(v || "").trim().toLowerCase() === contentType.toLowerCase(),
              answerDisplay: contentType,
              hint: "查看 Content-Type 首部行。",
              solution: `由 <code>Content-Type</code> 首部可知内容类型为 <b>${contentType}</b>。`
            },
            {
              prompt: "Web 服务器的软件名称及版本号是什么？（格式如 <code>Apache/2.2.3</code>）",
              type: "text",
              placeholder: "server/x.y.z",
              check: (v) => String(v || "").trim().toLowerCase() === serverVer.toLowerCase(),
              answerDisplay: serverVer,
              hint: "查看 Server 首部行中括号前的软件名与版本号。",
              solution: `由 <code>Server</code> 首部可知服务器名称及版本为 <b>${serverVer}</b>。`
            },
            {
              prompt: "如果该 URL 位置上的资源内容发生了更新，对应的 ETag 值会改变吗？",
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "ETag 是资源的实体标签（版本指纹）。",
              solution: "<b>是（Yes）</b>。ETag 用于唯一标识资源的特定版本，一旦资源内容发生变化，ETag 将随之改变。"
            }
          ]
        };
      }
    },

    browser_caching: {
      title: "浏览器 Web 缓存与条件 GET（Browser Caching）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        const rtt = usePreset ? 30 : pick([20, 30, 40, 50]);
        const trans = usePreset ? 0.25 : pick([0.2, 0.25, 0.5, 1.0]);
        const nReq = usePreset ? 100 : pick([50, 100, 150, 200]);
        const unchangedPct = usePreset ? 40 : pick([20, 30, 40, 50, 60]);
        const changedFrac = (100 - unchangedPct) / 100;
        const totalMs = Number((rtt * nReq + nReq * changedFrac * trans).toFixed(2));

        const desc = `
          考虑一个 HTTP 客户端与服务器，两者之间的往返时延为 <i>RTT</i> = <b>${rtt} ms</b>；服务器将一个完整对象发送到出链路的传输时延为 <b>${trans} ms</b>；不包含对象本体的控制报文（请求或 304 响应）传输时延忽略不计。<br>
          客户端使用 <b>HTTP/1.1 持续连接</b>并携带 <code>If-Modified-Since</code> 首部行，依次串行发起 <b>${nReq}</b> 次请求（每次等待收到响应后再发下一次请求）。假定所请求的对象中有 <b>${unchangedPct}%</b> 自上次缓存以来<b>未发生修改</b>。
        `;

        const svg = `
          <svg viewBox="0 0 540 130" width="520" height="125" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="34" width="110" height="58" rx="8" fill="#1e293b"/>
            <text x="71" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">浏览器客户端</text>
            <text x="71" y="78" text-anchor="middle" font-size="11" fill="#94a3b8">携带条件 GET</text>
            <rect x="414" y="34" width="110" height="58" rx="8" fill="#1d4ed8"/>
            <text x="469" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Web 服务器</text>
            <text x="469" y="78" text-anchor="middle" font-size="11" fill="#bfdbfe">传输耗时 ${trans} ms</text>
            <line x1="126" y1="52" x2="404" y2="52" stroke="#2563eb" stroke-width="2.5"/>
            <polygon points="404,47 414,52 404,57" fill="#2563eb"/>
            <text x="270" y="44" text-anchor="middle" font-size="12" fill="#1e3a8a">GET + If-Modified-Since（共 ${nReq} 次）</text>
            <line x1="414" y1="76" x2="136" y2="76" stroke="#16a34a" stroke-width="2.5"/>
            <polygon points="136,71 126,76 136,81" fill="#16a34a"/>
            <text x="270" y="96" text-anchor="middle" font-size="12" fill="#166534">${unchangedPct}% 返回 304（0 传输）｜ ${100 - unchangedPct}% 返回 200 OK（+${trans} ms）</text>
            <text x="270" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">单次往返时延 RTT = ${rtt} ms</text>
          </svg>`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: `从客户端发送第 1 个请求开始，到最后第 ${nReq} 个请求完成接收为止，一共经过了多少毫秒（ms）？`,
              type: "text",
              placeholder: "请输入数值（ms）",
              check: (v) => checkNumeric(v, totalMs, 0.005),
              answerDisplay: `${totalMs} ms`,
              hint: "无论是否修改，每次条件 GET 都需要消耗 1 个 RTT；只有发生修改的对象（占比 " + (100 - unchangedPct) + "%）才会额外产生对象传输时延。",
              solution: `总时间 = (<i>RTT</i> × 请求数) + (发生修改的请求数 × 传输时延) = (${rtt} × ${nReq}) + (${nReq} × ${100 - unchangedPct}% × ${trans}) = ${rtt * nReq} + ${Number((nReq * changedFrac * trans).toFixed(2))} = <b>${totalMs} ms</b>。`
            }
          ]
        };
      }
    },

    smtp: {
      title: "电子邮件与 SMTP 协议交互（Electronic Mail and SMTP）",
      hasPreset: true,
      presetLabel: "载入官网原题（双方均为 Web 邮件 HTTP）",
      generate(usePreset) {
        const bobProto = usePreset ? "HTTP" : pick(["HTTP", "IMAP", "POP3"]);
        const bobPort = bobProto === "HTTP" ? 80 : bobProto === "IMAP" ? 143 : 110;
        const desc = `
          观察下图中 Alice 向 Bob 发送电子邮件的完整流程（图中标记了 1–6 个步骤）。<br>
          假定 <b>Alice</b> 使用基于 Web 的邮箱（HTTP）发送邮件，而 <b>Bob</b> 的用户代理使用 <b>${bobProto}</b> 协议从其邮件服务器读取邮件。
        `;
        const svg = `<img src="./assets/inter_smtp_smtp.png" alt="电子邮件与 SMTP 架构图" style="max-width:560px;border-radius:8px;">`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "在图中步骤 2（Alice 用户代理 → Alice 邮件服务器，或按官网标注 SMTP/HTTP 推送阶段，官网原题此处标准答案为 SMTP），使用的是什么协议？",
              type: "choice",
              choices: ["SMTP", "HTTP", "IMAP", "POP3"],
              check: (v) => v === "SMTP",
              answerDisplay: "SMTP",
              hint: "按教材图 2-15 与官网原题标注，步骤 2 与步骤 4 均为 SMTP。",
              solution: "步骤 2 使用 <b>SMTP</b> 协议将邮件推送至发件方邮件服务器。"
            },
            {
              prompt: "在图中步骤 4（Alice 邮件服务器 → Bob 邮件服务器），使用的是什么协议？",
              type: "choice",
              choices: ["SMTP", "HTTP", "IMAP", "POP3"],
              check: (v) => v === "SMTP",
              answerDisplay: "SMTP",
              hint: "邮件服务器之间永远使用 SMTP 推送邮件。",
              solution: "邮件服务器之间传输邮件使用 <b>SMTP</b> 协议。"
            },
            {
              prompt: `在图中步骤 6（Bob 邮件服务器 → Bob 用户代理），使用的是什么协议？`,
              type: "choice",
              choices: ["SMTP", "HTTP", "IMAP", "POP3"],
              check: (v) => v === bobProto,
              answerDisplay: bobProto,
              hint: `题目已明确假定 Bob 的用户代理使用 ${bobProto} 协议读取邮件。`,
              solution: `步骤 6 是 Bob 从其邮件服务器拉取邮件，使用 <b>${bobProto}</b> 协议。`
            },
            {
              prompt: "SMTP 运行在 TCP 还是 UDP 之上？",
              type: "choice",
              choices: ["TCP", "UDP"],
              check: (v) => v === "TCP",
              answerDisplay: "TCP",
              hint: "电子邮件不允许丢失字符，需要可靠传输。",
              solution: "SMTP 使用面向连接的可靠运输协议 <b>TCP</b>。"
            },
            {
              prompt: "SMTP 是一个“推（push）”协议还是“拉（pull）”协议？",
              type: "choice",
              choices: ["推协议（push）", "拉协议（pull）"],
              check: (v) => v === "推协议（push）",
              answerDisplay: "推协议（push）",
              hint: "由发送方主动建立连接把邮件内容推送给接收方服务器。",
              solution: "SMTP 是<b>推协议（push）</b>。"
            },
            {
              prompt: "HTTP 是一个“推（push）”协议还是“拉（pull）”协议？",
              type: "choice",
              choices: ["推协议（push）", "拉协议（pull）"],
              check: (v) => v === "拉协议（pull）",
              answerDisplay: "拉协议（pull）",
              hint: "浏览器主动向 Web 服务器请求并拉取对象。",
              solution: "HTTP 主要是<b>拉协议（pull）</b>。"
            },
            {
              prompt: "SMTP 使用的默认知名端口号是多少？",
              type: "text",
              placeholder: "请输入端口号",
              check: (v) => checkNumeric(v, 25, 0.001),
              answerDisplay: "25",
              hint: "20–30 之间的经典邮件端口。",
              solution: "SMTP 的知名端口号为 <b>25</b>。"
            },
            {
              prompt: `${bobProto} 使用的默认知名端口号是多少？`,
              type: "text",
              placeholder: "请输入端口号",
              check: (v) => checkNumeric(v, bobPort, 0.001),
              answerDisplay: String(bobPort),
              hint: "HTTP 为 80，POP3 为 110，IMAP 为 143。",
              solution: `${bobProto} 的知名端口号为 <b>${bobPort}</b>。`
            }
          ]
        };
      }
    },

    CS_vs_P2P_download: {
      title: "客户-服务器与 P2P 文件分发对比（CS vs P2P）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        const F_Gb = usePreset ? 4 : pick([2, 4, 5, 8]);
        const F_Mb = F_Gb * 1000; // SI: 1 Gb = 1000 Mb (matches official 7*4000/55 = 509.09s)
        const N = usePreset ? 7 : pick([5, 6, 7]);
        const us = usePreset ? 55 : pick([40, 50, 55, 60]);
        const uArr = usePreset ? [24, 15, 20, 18, 29, 19, 17] : Array.from({ length: N }, () => randInt(8, 28));
        const dArr = usePreset ? [38, 30, 33, 19, 34, 10, 20] : Array.from({ length: N }, () => randInt(10, 40));

        const dMin = Math.min(...dArr);
        const dMinIdx = dArr.indexOf(dMin) + 1;
        const sumU = uArr.reduce((a, b) => a + b, 0);

        const tCsServer = (N * F_Mb) / us;
        const tCsClient = F_Mb / dMin;
        const tCS = Math.max(tCsServer, tCsClient);
        const csBottle = tCsServer >= tCsClient ? "s" : `c${dMinIdx}`;

        const tP2pServer = F_Mb / us;
        const tP2pClient = F_Mb / dMin;
        const tP2pComb = (N * F_Mb) / (us + sumU);
        const tP2P = Math.max(tP2pServer, tP2pClient, tP2pComb);
        let p2pBottle = "s";
        if (tP2pClient >= tP2pServer && tP2pClient >= tP2pComb) p2pBottle = "c";
        else if (tP2pComb >= tP2pServer && tP2pComb >= tP2pClient) p2pBottle = "cu";

        const desc = `
          现需要将一个大小为 <i>F</i> = <b>${F_Gb} Gbits</b>（按 1 Gbit = 1000 Mbits 计算）的文件分发给 <b>${N}</b> 个对等方。服务器的上载速率为 <i>u</i><sub>s</sub> = <b>${us} Mbps</b>。<br>
          各对等方的上载速率：${uArr.map((v, i) => `<i>u</i><sub>${i + 1}</sub>=${v}`).join("，")} Mbps（合计 ${sumU} Mbps）。<br>
          各对等方的下载速率：${dArr.map((v, i) => `<i>d</i><sub>${i + 1}</sub>=${v}`).join("，")} Mbps（最小下载速率 <i>d</i><sub>min</sub> = <i>d</i><sub>${dMinIdx}</sub> = ${dMin} Mbps）。
        `;
        const svg = `<img src="./assets/inter_CS_vs_P2P_download_CS_vs_P2P_download.png" alt="C/S 与 P2P 文件分发示意图" style="max-width:520px;border-radius:8px;">`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: `采用<b>客户-服务器（C/S）</b>模式将文件分发给全部 ${N} 个对等方，所需的最小分发时间是多少秒（保留 2 位小数）？`,
              type: "text",
              placeholder: "请输入数值（秒）",
              check: (v) => checkNumeric(v, tCS, 0.015),
              answerDisplay: `${tCS.toFixed(2)} 秒`,
              hint: "D_CS = max(N·F / u_s, F / d_min)。",
              solution: `<i>D</i><sub>CS</sub> = max(<i>NF</i>/<i>u</i><sub>s</sub>, <i>F</i>/<i>d</i><sub>min</sub>) = max(${N}×${F_Mb}/${us}, ${F_Mb}/${dMin}) = max(${tCsServer.toFixed(2)}, ${tCsClient.toFixed(2)}) = <b>${tCS.toFixed(2)} 秒</b>。`
            },
            {
              prompt: "上一问的最小分发时间是由哪一个瓶颈决定的？（输入 <code>s</code> 表示服务器，或 <code>ci</code> 表示第 i 个客户，例如 <code>c6</code>）",
              type: "text",
              placeholder: "s 或 ci（如 c6）",
              check: (v) => String(v || "").trim().toLowerCase() === csBottle,
              answerDisplay: csBottle,
              hint: "比较 N·F / u_s 与 F / d_min 哪一项更大。",
              solution: csBottle === "s"
                ? `因为服务器总上载时间 ${tCsServer.toFixed(2)} s ≥ 最慢客户下载时间 ${tCsClient.toFixed(2)} s，瓶颈在服务器（<b>s</b>）。`
                : `因为第 ${dMinIdx} 个客户的下载时间 ${tCsClient.toFixed(2)} s > 服务器上载时间 ${tCsServer.toFixed(2)} s，瓶颈在第 ${dMinIdx} 个客户（<b>${csBottle}</b>）。`
            },
            {
              prompt: `采用<b>P2P</b> 模式将文件分发给全部 ${N} 个对等方，所需的最小分发时间是多少秒（保留 2 位小数）？`,
              type: "text",
              placeholder: "请输入数值（秒）",
              check: (v) => checkNumeric(v, tP2P, 0.015),
              answerDisplay: `${tP2P.toFixed(2)} 秒`,
              hint: "D_P2P = max(F / u_s, F / d_min, N·F / (u_s + Σu_i))。",
              solution: `<i>D</i><sub>P2P</sub> = max(${F_Mb}/${us}, ${F_Mb}/${dMin}, ${N}×${F_Mb}/(${us}+${sumU})) = max(${tP2pServer.toFixed(2)}, ${tP2pClient.toFixed(2)}, ${tP2pComb.toFixed(2)}) = <b>${tP2P.toFixed(2)} 秒</b>。`
            },
            {
              prompt: "在 P2P 模式下，该最小分发时间的瓶颈来源是什么？",
              type: "choice",
              choices: ["s（服务器上载速率）", "c（最慢客户端下载速率）", "cu（服务器与全部客户端的联合上载速率）"],
              check: (v) => v.startsWith(p2pBottle + "（"),
              answerDisplay: p2pBottle === "s" ? "s（服务器上载速率）" : p2pBottle === "c" ? "c（最慢客户端下载速率）" : "cu（服务器与全部客户端的联合上载速率）",
              hint: "看三项公式中取最大值的是哪一项。",
              solution: `三项分别为 <i>F</i>/<i>u</i><sub>s</sub> = ${tP2pServer.toFixed(2)} s、<i>F</i>/<i>d</i><sub>min</sub> = ${tP2pClient.toFixed(2)} s、<i>NF</i>/(<i>u</i><sub>s</sub>+Σ<i>u</i><sub>i</sub>) = ${tP2pComb.toFixed(2)} s，最大值对应 <b>${p2pBottle}</b>。`
            }
          ]
        };
      }
    }
  };

  function isFullscreen() {
    const pDoc = (window.parent && window.parent !== window) ? window.parent.document : null;
    return !!(document.fullscreenElement || (pDoc && pDoc.fullscreenElement) || (window.frameElement && window.frameElement.dataset.pseudoFs === "1"));
  }
  function toggleFullscreen() {
    const pDoc = (window.parent && window.parent !== window) ? window.parent.document : null;
    const fe = window.frameElement;
    if (!isFullscreen()) {
      const target = fe || document.documentElement;
      const req = target.requestFullscreen || target.webkitRequestFullscreen;
      if (req) {
        Promise.resolve(req.call(target)).catch(() => enterPseudoFs());
      } else {
        enterPseudoFs();
      }
    } else {
      if (fe && fe.dataset.pseudoFs === "1") {
        exitPseudoFs();
      } else if (pDoc && pDoc.fullscreenElement) {
        (pDoc.exitFullscreen || pDoc.webkitExitFullscreen).call(pDoc);
      } else if (document.fullscreenElement) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      }
    }
  }
  function enterPseudoFs() {
    const fe = window.frameElement;
    if (!fe) return;
    fe.dataset.origStyle = fe.getAttribute("style") || "";
    fe.dataset.pseudoFs = "1";
    fe.setAttribute("style", "position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;border:none;border-radius:0;background:#fff;");
    syncFsBtn();
  }
  function exitPseudoFs() {
    const fe = window.frameElement;
    if (!fe) return;
    fe.setAttribute("style", fe.dataset.origStyle || "");
    fe.dataset.pseudoFs = "0";
    syncFsBtn();
  }
  function syncFsBtn() {
    const btnFs = document.getElementById("btnFs");
    if (btnFs) btnFs.textContent = isFullscreen() ? "✕ 退出全屏" : "⛶ 全屏答题";
  }

  // =========================================================================
  // UI Renderer
  // =========================================================================
  const params = new URLSearchParams(window.location.search);
  const pid = params.get("id") || "dns";
  const spec = PROBLEMS[pid] || PROBLEMS.dns;

  let instance = null;
  let curIdx = 0;
  let states = [];

  function init(usePreset) {
    instance = spec.generate(!!usePreset);
    curIdx = 0;
    states = instance.questions.map(() => ({ status: "unanswered", value: "" }));
    render();
  }

  function render() {
    const app = document.getElementById("app");
    const q = instance.questions[curIdx];
    const st = states[curIdx];
    const solvedCount = states.filter(s => s.status === "correct").length;

    let inputHtml = "";
    if (q.type === "yesno") {
      inputHtml = `
        <div class="btn-group" style="margin-bottom:12px;">
          <button type="button" class="${st.value === 'Yes' ? 'btn-primary' : ''}" data-pick="Yes">是（Yes / True）</button>
          <button type="button" class="${st.value === 'No' ? 'btn-primary' : ''}" data-pick="No">否（No / False）</button>
        </div>`;
    } else if (q.type === "choice") {
      inputHtml = `
        <div class="btn-group" style="margin-bottom:12px;">
          ${q.choices.map(c => `<button type="button" class="${st.value === c ? 'btn-primary' : ''}" data-pick="${c}">${c}</button>`).join("")}
        </div>`;
    } else {
      inputHtml = `
        <div class="input-row">
          <input type="text" id="ansInput" value="${st.value || ""}" placeholder="${q.placeholder || '请输入答案'}" autocomplete="off">
        </div>`;
    }

    app.innerHTML = `
      <div class="widget-header">
        <h2 class="widget-title">${spec.title}</h2>
        <div class="btn-group">
          ${spec.hasPreset ? `<button type="button" class="btn-soft" id="btnPreset">${spec.presetLabel}</button>` : ""}
          <button type="button" class="btn-primary" id="btnNew">换一题（随机数据）</button>
          <button type="button" id="btnToggleSol">查看完整解析</button>
          <button type="button" id="btnFs">${isFullscreen() ? "✕ 退出全屏" : "⛶ 全屏答题"}</button>
        </div>
      </div>

      <div class="card">${instance.desc}</div>
      <div class="diagram-box">${instance.svg}</div>

      <div class="q-nav">
        ${instance.questions.map((_, i) => {
          const cls = ["q-pill", i === curIdx ? "active" : "", states[i].status === "correct" ? "correct" : states[i].status === "wrong" ? "wrong" : ""].join(" ");
          return `<button type="button" class="${cls}" data-goto="${i}">${i + 1}</button>`;
        }).join("")}
      </div>

      <div class="q-box">
        <div class="q-meta">
          <span>第 ${curIdx + 1} 问 / 共 ${instance.questions.length} 问</span>
          <span class="badge">已答对 ${solvedCount} / ${instance.questions.length}</span>
        </div>
        <div class="q-prompt">${curIdx + 1}. ${q.prompt}</div>
        ${inputHtml}
        <div class="btn-group">
          <button type="button" class="btn-success" id="btnCheck">检查答案</button>
          <button type="button" class="btn-warn" id="btnHint">提示</button>
          <button type="button" id="btnSkip">显示答案</button>
          <button type="button" id="btnPrev" ${curIdx === 0 ? "disabled" : ""}>← 上一问</button>
          <button type="button" id="btnNext" ${curIdx === instance.questions.length - 1 ? "disabled" : ""}>下一问 →</button>
        </div>
        <div id="fb" class="feedback"></div>
      </div>

      <div id="solPanel" class="solution-panel">
        <h4>当前题目完整解答与步骤</h4>
        <ol>
          ${instance.questions.map(item => `<li>${item.solution}</li>`).join("")}
        </ol>
      </div>
    `;

    document.getElementById("btnNew").onclick = () => init(false);
    const btnPreset = document.getElementById("btnPreset");
    if (btnPreset) btnPreset.onclick = () => init(true);
    document.getElementById("btnToggleSol").onclick = () => {
      document.getElementById("solPanel").classList.toggle("show");
    };
    const btnFs = document.getElementById("btnFs");
    if (btnFs) btnFs.onclick = toggleFullscreen;
    app.querySelectorAll("[data-goto]").forEach(btn => {
      btn.onclick = () => { curIdx = Number(btn.dataset.goto); render(); };
    });
    app.querySelectorAll("[data-pick]").forEach(btn => {
      btn.onclick = () => {
        states[curIdx].value = btn.dataset.pick;
        render();
      };
    });
    const inp = document.getElementById("ansInput");
    if (inp) {
      inp.oninput = () => { states[curIdx].value = inp.value; };
      inp.onkeydown = (e) => { if (e.key === "Enter") document.getElementById("btnCheck").click(); };
    }
    document.getElementById("btnPrev").onclick = () => { if (curIdx > 0) { curIdx--; render(); } };
    document.getElementById("btnNext").onclick = () => { if (curIdx < instance.questions.length - 1) { curIdx++; render(); } };

    const fb = document.getElementById("fb");
    document.getElementById("btnHint").onclick = () => {
      fb.className = "feedback hint show";
      fb.innerHTML = `💡 <b>提示：</b>${q.hint}`;
    };
    document.getElementById("btnSkip").onclick = () => {
      states[curIdx].status = "skipped";
      fb.className = "feedback info show";
      fb.innerHTML = `📌 <b>参考答案：</b>${q.answerDisplay}<br>${q.solution}`;
    };
    document.getElementById("btnCheck").onclick = () => {
      const val = states[curIdx].value;
      if (!val || !String(val).trim()) {
        fb.className = "feedback hint show";
        fb.innerHTML = "请先输入或选择一个答案后再检查。";
        return;
      }
      if (q.check(val)) {
        states[curIdx].status = "correct";
        render();
        const fb2 = document.getElementById("fb");
        fb2.className = "feedback ok show";
        fb2.innerHTML = `✅ <b>回答正确！</b> ${q.solution}`;
      } else {
        states[curIdx].status = "wrong";
        render();
        const fb2 = document.getElementById("fb");
        fb2.className = "feedback err show";
        fb2.innerHTML = "❌ 回答不正确，请再试一次，或点击「提示」查看思路。";
      }
    };
  }

  document.addEventListener("fullscreenchange", syncFsBtn);
  try {
    if (window.parent && window.parent !== window) {
      window.parent.document.addEventListener("fullscreenchange", syncFsBtn);
    }
  } catch (e) {}

  init(spec.hasPreset);
})();
