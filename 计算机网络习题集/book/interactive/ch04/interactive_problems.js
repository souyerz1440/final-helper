(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function toBin8(n) {
    return n.toString(2).padStart(8, "0");
  }
  function ipToInt(ip) {
    const p = ip.split(".").map(Number);
    return (((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3]) >>> 0;
  }
  function intToIp(n) {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  }
  function normStr(s) {
    return String(s || "").trim().toLowerCase().replace(/\s+/g, "");
  }
  function checkSeq(userStr, expectedArr) {
    const nums = String(userStr || "")
      .trim()
      .replace(/[,，、;；]+/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    if (nums.length !== expectedArr.length) return false;
    return nums.every((v, i) => Number(v) === expectedArr[i]);
  }
  function checkYesNo(userStr, expectedYes) {
    const s = String(userStr || "").trim().toLowerCase();
    const isYes = ["yes", "y", "是", "会", "有", "true", "对"].includes(s);
    const isNo = ["no", "n", "否", "不会", "没有", "无", "false", "错"].includes(s);
    return expectedYes ? isYes : isNo;
  }

  // =========================================================================
  // 6 Interactive Problem Generators for Chapter 4
  // =========================================================================
  const PROBLEMS = {
    // -----------------------------------------------------------------------
    // 1. Longest Prefix Matching
    // -----------------------------------------------------------------------
    longestprefix: {
      title: "最长前缀匹配（Longest Prefix Matching）",
      hasPreset: false,
      generate() {
        // Generate 4 non-trivial overlapping prefixes + otherwise
        const b1 = pick(["0", "1"]);
        const b2 = b1 === "0" ? "1" : "0";
        const p1 = b1 + pick(["0", "1"]);                 // len 2
        const p2 = p1 + pick(["0", "1"]) + pick(["0", "1"]); // len 4 (extends p1)
        const p3 = b2 + pick(["0", "1"]) + pick(["0", "1"]); // len 3
        const p4 = p3 + pick(["0", "1"]);                 // len 4 (extends p3)

        const ifaces = [0, 1, 2, 3];
        const i1 = pick([0, 1]);
        const i2 = (i1 + 1) % 4;
        const i3 = (i1 + 2) % 4;
        const i4 = (i1 + 3) % 4;
        const iDef = pick(ifaces);

        const entries = [
          { prefix: p1, iface: i1 },
          { prefix: p2, iface: i2 },
          { prefix: p3, iface: i3 },
          { prefix: p4, iface: i4 },
          { prefix: "otherwise", iface: iDef }
        ];

        function lookup(addr) {
          let best = entries[entries.length - 1];
          let bestLen = -1;
          const allMatches = [];
          for (const e of entries) {
            if (e.prefix === "otherwise") continue;
            if (addr.startsWith(e.prefix)) {
              allMatches.push(e);
              if (e.prefix.length > bestLen) {
                bestLen = e.prefix.length;
                best = e;
              }
            }
          }
          return { best, allMatches };
        }

        function randSuffix(len) {
          let s = "";
          for (let i = 0; i < len; i++) s += randInt(0, 1);
          return s;
        }

        // Build 3 distinct interesting test addresses:
        // 1) Matches both p1 and p2 (tests longest match over shorter prefix)
        const addr1 = p2 + randSuffix(8 - p2.length);
        // 2) Matches p1 only (not p2) OR matches p4
        const addr2 = (Math.random() < 0.5)
          ? (p1 + (p2[2] === "0" ? "1" : "0") + randSuffix(8 - p1.length - 1))
          : (p4 + randSuffix(8 - p4.length));
        // 3) Matches p3 only or otherwise
        const addr3 = (Math.random() < 0.5)
          ? (p3 + (p4[3] === "0" ? "1" : "0") + randSuffix(8 - p3.length - 1))
          : (b2 + (p3[1] === "0" ? "1" : "0") + randSuffix(6));

        const testAddrs = [addr1, addr2, addr3];

        const rowsHtml = entries.map((e, idx) => {
          const disp = e.prefix === "otherwise"
            ? "其他（otherwise / 默认）"
            : `<code>${e.prefix}${"*".repeat(8 - e.prefix.length)}</code>（前 ${e.prefix.length} 位）`;
          return `<tr>
            <td style="padding:8px 14px;border:1px solid #cbd5e1;text-align:center;">规则 ${idx + 1}</td>
            <td style="padding:8px 14px;border:1px solid #cbd5e1;font-family:monospace;">${disp}</td>
            <td style="padding:8px 14px;border:1px solid #cbd5e1;text-align:center;font-weight:700;color:#1d4ed8;">接口 ${e.iface}</td>
          </tr>`;
        }).join("");

        const svg = `
          <div style="width:100%;max-width:520px;margin:0 auto;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;background:#fff;">
              <thead>
                <tr style="background:#eff6ff;color:#1e3a8a;">
                  <th style="padding:8px 12px;border:1px solid #cbd5e1;">表项</th>
                  <th style="padding:8px 12px;border:1px solid #cbd5e1;">目的地址前缀匹配（8 比特）</th>
                  <th style="padding:8px 12px;border:1px solid #cbd5e1;">输出链路接口</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>`;

        const desc = "考虑一个使用 <b>8 比特</b> 主机地址的数据报网络。假定某路由器采用 <b>最长前缀匹配（Longest Prefix Matching）</b> 规则，其转发表如下表所示（<code>*</code> 表示任意比特 0 或 1）。";

        const questions = testAddrs.map(addr => {
          const res = lookup(addr);
          const matchDesc = res.allMatches.length
            ? res.allMatches.map(m => `<code>${m.prefix}*</code>（长 ${m.prefix.length} 位 → 接口 ${m.iface}）`).join("、")
            : "无特定前缀匹配，仅匹配默认项 <code>otherwise</code>";
          return {
            prompt: `假设到达路由器的一个数据报目的地址为 <code>${addr}</code>，按最长前缀匹配原则，它将被转发到哪个输出链路接口？`,
            type: "choice",
            choices: ["接口 0", "接口 1", "接口 2", "接口 3"],
            check: (v) => v === `接口 ${res.best.iface}`,
            answerDisplay: `接口 ${res.best.iface}`,
            hint: "逐一比对表中所有前缀的最高若干位；若同时匹配多个表项，选择固定前缀位数最长的那一条。",
            solution: `目的地址 <code>${addr}</code> 的匹配情况：${matchDesc}。取最长前缀匹配，应转发至 <b>接口 ${res.best.iface}</b>。`
          };
        });

        return { desc, svg, questions };
      }
    },

    // -----------------------------------------------------------------------
    // 2. Packet Scheduling (FIFO, Priority, Round Robin)
    // -----------------------------------------------------------------------
    scheduling: {
      title: "分组调度（FIFO / 优先权 / 循环 RR）",
      hasPreset: false,
      generate() {
        // Generate 7 packets arriving across t in [0.1, 3.8], 2 classes (红=类1高优, 蓝=类2低优)
        const n = 7;
        const rawTimes = [
          +(0.15 + Math.random() * 0.2).toFixed(2),
          +(0.55 + Math.random() * 0.3).toFixed(2),
          +(1.15 + Math.random() * 0.25).toFixed(2),
          +(1.60 + Math.random() * 0.25).toFixed(2),
          +(2.15 + Math.random() * 0.3).toFixed(2),
          +(2.60 + Math.random() * 0.25).toFixed(2),
          +(3.20 + Math.random() * 0.5).toFixed(2)
        ];
        // Assign classes (1=高优先/第1类, 2=低优先/第2类) ensuring both classes appear early
        const classes = [pick([1, 2]), 1, 2, 1, 2, 1, 2];
        // Shuffle classes[1..6] slightly for variety
        for (let i = 6; i > 1; i--) {
          const j = randInt(1, i);
          [classes[i], classes[j]] = [classes[j], classes[i]];
        }

        const pkts = rawTimes.map((t, idx) => ({
          id: idx + 1,
          arrival: t,
          readySlot: Math.ceil(t), // earliest integer slot t_start >= arrival
          cls: classes[idx]
        }));

        // Simulate slotted departure: each packet transmits in [slot, slot+1] and departs at slot+1
        function simulate(mode) {
          const remaining = pkts.map(p => ({ ...p }));
          const order = [];
          const departSlot = {};
          let slot = 1; // first slot after t=0..1 arrivals is t=1 (transmitting in [1,2], departing at 2)
          // Wait: let's start at slot = 1 since all arrivals > 0 and <= 1 are ready at t=1!
          let rrNextClass = 1;
          while (remaining.length > 0) {
            const ready = remaining.filter(p => p.arrival <= slot);
            if (ready.length === 0) {
              slot++;
              rrNextClass = 1;
              continue;
            }
            let chosen = null;
            if (mode === "FIFO") {
              chosen = ready[0];
            } else if (mode === "PRIORITY") {
              const high = ready.filter(p => p.cls === 1);
              chosen = high.length ? high[0] : ready[0];
            } else if (mode === "RR") {
              const pref = ready.filter(p => p.cls === rrNextClass);
              if (pref.length) {
                chosen = pref[0];
                rrNextClass = rrNextClass === 1 ? 2 : 1;
              } else {
                const otherCls = rrNextClass === 1 ? 2 : 1;
                chosen = ready.filter(p => p.cls === otherCls)[0];
                rrNextClass = otherCls === 1 ? 2 : 1;
              }
            }
            order.push(chosen.id);
            departSlot[chosen.id] = slot + 1;
            const idx = remaining.findIndex(p => p.id === chosen.id);
            remaining.splice(idx, 1);
            slot++;
          }
          return { order, departSlot };
        }

        const simFifo = simulate("FIFO");
        const simPrio = simulate("PRIORITY");
        const simRR = simulate("RR");

        // Build SVG timeline
        const W = 580, H = 175, left = 45, right = 550;
        const maxT = 8;
        const xOf = (t) => left + (t / maxT) * (right - left);

        let ticks = "";
        for (let t = 0; t <= maxT; t++) {
          const x = xOf(t);
          ticks += `<line x1="${x}" y1="120" x2="${x}" y2="132" stroke="#475569" stroke-width="1.5"/>`;
          ticks += `<text x="${x}" y="148" text-anchor="middle" font-size="12" fill="#334155">t=${t}</text>`;
          if (t < maxT) {
            ticks += `<line x1="${x}" y1="30" x2="${x}" y2="120" stroke="#e2e8f0" stroke-dasharray="4,3"/>`;
          }
        }

        let arrows = "";
        pkts.forEach(p => {
          const x = xOf(p.arrival);
          const color = p.cls === 1 ? "#dc2626" : "#2563eb";
          const fill = p.cls === 1 ? "#fee2e2" : "#dbeafe";
          arrows += `
            <line x1="${x}" y1="68" x2="${x}" y2="117" stroke="${color}" stroke-width="2"/>
            <polygon points="${x},120 ${x - 4},111 ${x + 4},111" fill="${color}"/>
            <rect x="${x - 13}" y="38" width="26" height="26" rx="6" fill="${fill}" stroke="${color}" stroke-width="2"/>
            <text x="${x}" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${p.id}</text>
            <text x="${x}" y="31" text-anchor="middle" font-size="10" fill="#64748b">${p.arrival}</text>`;
        });

        const svg = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="#ffffff"/>
            <text x="45" y="18" font-size="12" font-weight="700" fill="#dc2626">■ 红色 = 第 1 类（高优先级）</text>
            <text x="235" y="18" font-size="12" font-weight="700" fill="#2563eb">■ 蓝色 = 第 2 类（低优先级）</text>
            <line x1="${left}" y1="120" x2="${right}" y2="120" stroke="#334155" stroke-width="2"/>
            ${ticks}
            ${arrows}
          </svg>`;

        const desc = `下图展示了 7 个等长分组（编号 1–7）在时间区间 [0, 4] 内到达路由器输出端口队列的时刻（方框上方为到达时刻）。假定时间按整数时隙划分，每个分组恰好需要 <b>1 个时隙</b> 传输，且只能在到达后的下一个整数时隙起点（t = 1, 2, 3, ...）开始发送。<b>红色</b>表示第 1 类（优先权调度中高优先级），<b>蓝色</b>表示第 2 类（低优先级）。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "在 <b>FIFO（先入先出）</b> 调度下，这 7 个分组的离开顺序是什么？（用空格分隔 7 个数字，如 <code>1 2 3 4 5 6 7</code>）",
              type: "text",
              placeholder: "例如：1 2 3 4 5 6 7",
              check: (v) => checkSeq(v, simFifo.order),
              answerDisplay: simFifo.order.join(" "),
              hint: "FIFO 严格按照分组到达的先后次序依次发送。",
              solution: `FIFO 严格按到达顺序发送，离开顺序为：<b>${simFifo.order.join(" ")}</b>。`
            },
            {
              prompt: "在 <b>非抢占优先权（Priority）</b> 调度下（第 1 类红色优先于第 2 类蓝色，同类内按 FIFO），离开顺序是什么？",
              type: "text",
              placeholder: "输入 7 个以空格分隔的编号",
              check: (v) => checkSeq(v, simPrio.order),
              answerDisplay: simPrio.order.join(" "),
              hint: "在每个时隙起点 t = 1, 2, ...，只要队列中有已到达的红色（第 1 类）分组，就优先发送队头红色分组；否则发送队头蓝色分组。",
              solution: `在每个整数时隙起点优先选取队头红色（第 1 类）分组，依次离开的顺序为：<b>${simPrio.order.join(" ")}</b>。`
            },
            {
              prompt: "在 <b>循环（Round Robin）</b> 调度下（若两类均就绪，从第 1 类红色开始交替服务，某类为空则跳过），离开顺序是什么？",
              type: "text",
              placeholder: "输入 7 个以空格分隔的编号",
              check: (v) => checkSeq(v, simRR.order),
              answerDisplay: simRR.order.join(" "),
              hint: "t = 1 时若红蓝均有则先发红，下一时隙轮到蓝，再下一时隙轮到红……若轮到的类当前队列为空，则直接服务另一非空类。",
              solution: `按第 1 类（红）与第 2 类（蓝）交替轮询调度，离开顺序为：<b>${simRR.order.join(" ")}</b>。`
            },
            {
              prompt: "在这三种工作守恒（work-conserving）调度算法下，7 个分组的 <b>平均排队时延</b> 相比如何？",
              type: "choice",
              choices: ["三种算法完全相同", "FIFO 最小", "优先权调度最小", "RR 调度最小"],
              check: (v) => v === "三种算法完全相同",
              answerDisplay: "三种算法完全相同",
              hint: "思考所有分组等长且链路不空闲时，7 个分组的离开时刻集合是否发生变化。",
              solution: "根据排队论中的 <b>守恒定律（Conservation Law）</b>，所有分组等长且调度为工作守恒时，离开时刻集合恒为 {2, 3, ..., 8}，故三种算法的平均时延 <b>完全相同</b>。"
            }
          ]
        };
      }
    },

    // -----------------------------------------------------------------------
    // 3. Subnet Addressing & CIDR
    // -----------------------------------------------------------------------
    subnet_addressing: {
      title: "子网寻址与 CIDR（Subnet Addressing）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        let baseIp, parentPrefix, isPrivate, hostsA, hostsB;
        if (usePreset) {
          baseIp = "221.8.20.0";
          parentPrefix = 23;
          isPrivate = false;
          hostsA = 118;
          hostsB = 33;
        } else {
          isPrivate = Math.random() < 0.45;
          parentPrefix = 23;
          if (isPrivate) {
            const pChoice = pick([
              `10.${randInt(1, 200)}.${randInt(0, 120) * 2}.0`,
              `172.${randInt(16, 31)}.${randInt(0, 120) * 2}.0`,
              `192.168.${randInt(0, 120) * 2}.0`
            ]);
            baseIp = pChoice;
          } else {
            const o1 = pick([128, 134, 145, 198, 203, 214, 221]);
            baseIp = `${o1}.${randInt(1, 220)}.${randInt(1, 120) * 2}.0`;
          }
          // Choose host counts so Subnet A needs /25 (63..126) and Subnet B needs /26 (31..62) or /27 (15..30)
          hostsA = randInt(66, 120);
          hostsB = pick([randInt(32, 60), randInt(16, 28)]);
        }

        const parentHostBits = 32 - parentPrefix;
        const maxParentHosts = Math.pow(2, parentHostBits) - 2;

        function calcSubnet(startInt, hosts) {
          const hBits = Math.ceil(Math.log2(hosts + 2));
          const pLen = 32 - hBits;
          const size = Math.pow(2, hBits);
          return {
            cidr: `${intToIp(startInt)}/${pLen}`,
            netIp: intToIp(startInt),
            bcastIp: intToIp(startInt + size - 1),
            firstIp: intToIp(startInt + 1),
            lastIp: intToIp(startInt + size - 2),
            hBits,
            pLen,
            size,
            nextInt: startInt + size
          };
        }

        const baseInt = ipToInt(baseIp);
        const subA = calcSubnet(baseInt, hostsA);
        const subB = calcSubnet(subA.nextInt, hostsB);

        const svg = `
          <svg viewBox="0 0 540 210" width="520" height="200" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="540" height="210" rx="8" fill="#ffffff"/>
            <rect x="175" y="14" width="190" height="32" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="270" y="35" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">父地址块：${baseIp}/${parentPrefix}</text>
            <line x1="270" y1="46" x2="270" y2="75" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>
            <line x1="120" y1="145" x2="245" y2="95" stroke="#2563eb" stroke-width="3"/>
            <line x1="420" y1="145" x2="295" y2="95" stroke="#2563eb" stroke-width="3"/>
            <circle cx="270" cy="95" r="24" fill="#1e293b"/>
            <text x="270" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">路由器</text>
            <rect x="35" y="135" width="170" height="58" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
            <text x="120" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="#065f46">子网 A</text>
            <text x="120" y="180" text-anchor="middle" font-size="13" fill="#047857">需要 ${hostsA} 台主机</text>
            <rect x="335" y="135" width="170" height="58" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
            <text x="420" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="#92400e">子网 B</text>
            <text x="420" y="180" text-anchor="middle" font-size="13" fill="#b45309">需要 ${hostsB} 台主机</text>
          </svg>`;

        const desc = `考虑下图所示路由器及其相连的两个子网 A 和 B。这两个子网共享地址空间 <b><code>${baseIp}/${parentPrefix}</code></b>。请按<b>“最小分配且在末尾留出最大连续剩余空间”</b>的原则依次为子网 A（${hostsA} 台主机）和子网 B（${hostsB} 台主机）分配地址，然后回答以下问题。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: `地址空间 <code>${baseIp}/${parentPrefix}</code> 是公有地址（Public）还是私有地址（Private）？`,
              type: "choice",
              choices: ["公有（Public）", "私有（Private）"],
              check: (v) => v === (isPrivate ? "私有（Private）" : "公有（Public）"),
              answerDisplay: isPrivate ? "私有（Private）" : "公有（Public）",
              hint: "RFC 1918 私有地址块为 10.0.0.0/8、172.16.0.0/12 和 192.168.0.0/16。",
              solution: `<code>${baseIp}/${parentPrefix}</code> ${isPrivate ? "属于 RFC 1918 私有地址段，故为 <b>私有（Private）</b>" : "不属于任何 RFC 1918 私有地址段，故为 <b>公有（Public）</b>"}。`
            },
            {
              prompt: `整个父地址空间 <code>${baseIp}/${parentPrefix}</code> 最多可分配给多少台主机（扣除网络地址和广播地址）？`,
              type: "text",
              placeholder: "请输入整数",
              check: (v) => Number(String(v).trim()) === maxParentHosts,
              answerDisplay: String(maxParentHosts),
              hint: "公式为 2<sup>32 − 前缀长度</sup> − 2。",
              solution: `主机位有 32 − ${parentPrefix} = ${parentHostBits} 比特，最大可用主机数 = 2<sup>${parentHostBits}</sup> − 2 = <b>${maxParentHosts}</b>。`
            },
            {
              prompt: `子网 A（${hostsA} 台主机）的最小子网地址是什么？（CIDR 记法，如 <code>a.b.c.d/x</code>）`,
              type: "text",
              placeholder: "如 221.8.20.0/25",
              check: (v) => normStr(v) === subA.cidr,
              answerDisplay: subA.cidr,
              hint: `需要容纳 ${hostsA} + 2 = ${hostsA + 2} 个地址，求最小的 2<sup>h</sup> ≥ ${hostsA + 2}，前缀长为 32 − h，从基地址开始分配。`,
              solution: `子网 A 至少需 ${hostsA} + 2 = ${hostsA + 2} 个地址，最小取 2<sup>${subA.hBits}</sup> = ${subA.size}（主机位 ${subA.hBits} 位，前缀 /${subA.pLen}），故子网 A 地址为 <b><code>${subA.cidr}</code></b>。`
            },
            {
              prompt: "子网 A 的广播地址是什么？",
              type: "text",
              placeholder: "如 221.8.20.127",
              check: (v) => normStr(v) === subA.bcastIp,
              answerDisplay: subA.bcastIp,
              hint: "广播地址是该子网地址块中的最后一个 IP 地址（主机位全为 1）。",
              solution: `子网 A 共 ${subA.size} 个地址，最后一个地址即广播地址为 <b><code>${subA.bcastIp}</code></b>。`
            },
            {
              prompt: "子网 A 的首个可用主机 IP 地址是什么？",
              type: "text",
              placeholder: "如 221.8.20.1",
              check: (v) => normStr(v) === subA.firstIp,
              answerDisplay: subA.firstIp,
              hint: "子网号加 1 即可。",
              solution: `首个可用主机地址 = 网络号 + 1 = <b><code>${subA.firstIp}</code></b>。`
            },
            {
              prompt: "子网 A 的末个可用主机 IP 地址是什么？",
              type: "text",
              placeholder: "如 221.8.20.126",
              check: (v) => normStr(v) === subA.lastIp,
              answerDisplay: subA.lastIp,
              hint: "广播地址减 1 即可。",
              solution: `末个可用主机地址 = 广播地址 − 1 = <b><code>${subA.lastIp}</code></b>。`
            },
            {
              prompt: `紧接子网 A 之后，子网 B（${hostsB} 台主机）的最小子网地址是什么？（CIDR 记法）`,
              type: "text",
              placeholder: "如 221.8.20.128/26",
              check: (v) => normStr(v) === subB.cidr,
              answerDisplay: subB.cidr,
              hint: `子网 B 需容纳 ${hostsB} + 2 = ${hostsB + 2} 个地址，紧跟在子网 A 广播地址之后起始。`,
              solution: `子网 B 需 ${hostsB} + 2 = ${hostsB + 2} 个地址，最小取 2<sup>${subB.hBits}</sup> = ${subB.size}（/${subB.pLen}），紧接子网 A 之后起始于 <b><code>${subB.cidr}</code></b>。`
            },
            {
              prompt: "子网 B 的广播地址是什么？",
              type: "text",
              placeholder: "输入点分十进制 IP",
              check: (v) => normStr(v) === subB.bcastIp,
              answerDisplay: subB.bcastIp,
              hint: "子网 B 起始地址 + 块大小 − 1。",
              solution: `子网 B 广播地址为 <b><code>${subB.bcastIp}</code></b>。`
            },
            {
              prompt: "子网 B 的首个可用主机 IP 地址是什么？",
              type: "text",
              placeholder: "输入点分十进制 IP",
              check: (v) => normStr(v) === subB.firstIp,
              answerDisplay: subB.firstIp,
              hint: "子网 B 网络号加 1。",
              solution: `子网 B 首个可用主机地址为 <b><code>${subB.firstIp}</code></b>。`
            },
            {
              prompt: "子网 B 的末个可用主机 IP 地址是什么？",
              type: "text",
              placeholder: "输入点分十进制 IP",
              check: (v) => normStr(v) === subB.lastIp,
              answerDisplay: subB.lastIp,
              hint: "子网 B 广播地址减 1。",
              solution: `子网 B 末个可用主机地址为 <b><code>${subB.lastIp}</code></b>。`
            }
          ]
        };
      }
    },

    // -----------------------------------------------------------------------
    // 4. Network Address Translation (NAT)
    // -----------------------------------------------------------------------
    nat: {
      title: "网络地址转换（NAT）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        const lanPrefix = usePreset ? "10.0.1" : pick(["10.0.1", "10.0.2", "192.168.1", "192.168.10"]);
        const h1 = usePreset ? `${lanPrefix}.12` : `${lanPrefix}.${randInt(2, 15)}`;
        const h2 = usePreset ? `${lanPrefix}.16` : `${lanPrefix}.${randInt(16, 30)}`;
        const h3 = usePreset ? `${lanPrefix}.22` : `${lanPrefix}.${randInt(31, 50)}`;
        const lanRouter = usePreset ? `${lanPrefix}.28` : `${lanPrefix}.1`;
        const wanRouter = usePreset ? "135.122.205.209" : `${randInt(128, 210)}.${randInt(10, 240)}.${randInt(10, 240)}.${randInt(10, 240)}`;
        const serverIp = usePreset ? "128.119.161.189" : `${randInt(128, 210)}.${randInt(10, 240)}.${randInt(10, 240)}.${randInt(10, 240)}`;
        const activeHost = usePreset ? h2 : pick([h1, h2, h3]);
        const srcPort = usePreset ? 3425 : randInt(3100, 9900);

        const svg = `
          <svg viewBox="0 0 600 220" width="580" height="212" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="600" height="220" rx="8" fill="#ffffff"/>
            <rect x="12" y="18" width="168" height="184" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-dasharray="5,3"/>
            <text x="96" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">局域网（私有网络）</text>
            ${[h1, h2, h3].map((ip, i) => {
              const y = 60 + i * 48;
              const hi = ip === activeHost;
              return `<rect x="26" y="${y}" width="140" height="32" rx="6" fill="${hi ? '#dcfce7' : '#ffffff'}" stroke="${hi ? '#16a34a' : '#94a3b8'}" stroke-width="${hi ? 2.5 : 1.5}"/>
                      <text x="96" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="${hi ? 700 : 500}" fill="#0f172a">${ip}${hi ? ' ★' : ''}</text>`;
            }).join("")}
            <rect x="235" y="72" width="130" height="76" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="300" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">NAT 路由器</text>
            <text x="300" y="116" text-anchor="middle" font-size="11" fill="#1d4ed8">LAN: ${lanRouter}</text>
            <text x="300" y="134" text-anchor="middle" font-size="11" fill="#dc2626">WAN: ${wanRouter}</text>
            <rect x="445" y="78" width="140" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="515" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">远端 Web 服务器</text>
            <text x="515" y="124" text-anchor="middle" font-size="12" fill="#78350f">${serverIp}:80</text>
            <!-- Outbound arrows: Step 1 & Step 2 -->
            <line x1="180" y1="92" x2="233" y2="92" stroke="#16a34a" stroke-width="2.5"/>
            <polygon points="235,92 226,87 226,97" fill="#16a34a"/>
            <text x="206" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">步骤 1 →</text>
            <line x1="365" y1="92" x2="443" y2="92" stroke="#2563eb" stroke-width="2.5"/>
            <polygon points="445,92 436,87 436,97" fill="#2563eb"/>
            <text x="405" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">步骤 2 →</text>
            <!-- Inbound arrows: Step 3 & Step 4 -->
            <line x1="445" y1="128" x2="367" y2="128" stroke="#d97706" stroke-width="2.5"/>
            <polygon points="365,128 374,123 374,133" fill="#d97706"/>
            <text x="405" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">← 步骤 3</text>
            <line x1="235" y1="128" x2="182" y2="128" stroke="#7c3aed" stroke-width="2.5"/>
            <polygon points="180,128 189,123 189,133" fill="#7c3aed"/>
            <text x="206" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">← 步骤 4</text>
          </svg>`;

        const desc = `考虑下图场景：三台主机（<code>${h1}</code>、<code>${h2}</code>、<code>${h3}</code>）位于 NAT 路由器之后的私有局域网中。路由器 LAN 侧接口地址为 <code>${lanRouter}</code>，WAN 侧公网地址为 <code>${wanRouter}</code>。现假定标星主机 <b><code>${activeHost}</code></b> 向远端服务器 <b><code>${serverIp}</code></b>（端口 80，源端口 ${srcPort}）发送一个 IP 数据报并收到回复。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "【步骤 1】数据报刚从本地主机发出、尚未到达 NAT 路由器时，其 <b>源 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === activeHost,
              answerDisplay: activeHost,
              hint: "尚未经过 NAT 转换，源 IP 就是发送该数据报的局域网主机私有 IP。",
              solution: `步骤 1 位于局域网出站前，源 IP 为本地主机地址 <b><code>${activeHost}</code></b>。`
            },
            {
              prompt: "【步骤 1】此时该数据报的 <b>目的 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === serverIp,
              answerDisplay: serverIp,
              hint: "目的 IP 直接填写远端服务器的公网 IP。",
              solution: `步骤 1 的目的 IP 为远端服务器地址 <b><code>${serverIp}</code></b>。`
            },
            {
              prompt: "【步骤 2】数据报经过 NAT 路由器转发到公网后，其 <b>源 IP 地址</b> 变为多少？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === wanRouter,
              answerDisplay: wanRouter,
              hint: "NAT 将出站数据报的私有源 IP 替换为路由器的广域网（WAN）公网 IP。",
              solution: `NAT 将源 IP 改写为路由器 WAN 侧公网地址 <b><code>${wanRouter}</code></b>。`
            },
            {
              prompt: "【步骤 2】经过 NAT 路由器后，其 <b>目的 IP 地址</b> 是多少？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === serverIp,
              answerDisplay: serverIp,
              hint: "出站时 NAT 只修改源 IP 和源端口，不修改目的地址。",
              solution: `步骤 2 的目的 IP 保持为远端服务器 <b><code>${serverIp}</code></b> 不变。`
            },
            {
              prompt: "【步骤 2】数据报经过 NAT 路由器转发到公网后，其 <b>源端口号</b> 是否可能/会被 NAT 路由器改写？",
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "NAT（NAPT）会为该连接分配一个新的外部端口号并记录在 NAT 转换表中。",
              solution: "<b>是（Yes）</b>。NAT 路由器会为出站连接分配外部源端口号，并在 NAT 转换表中建立“WAN 侧 IP:端口 ↔ LAN 侧 IP:端口”的映射。"
            },
            {
              prompt: "【步骤 3】远端服务器发出响应数据报，在即将到达 NAT 路由器前，其 <b>源 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === serverIp,
              answerDisplay: serverIp,
              hint: "此时发送方是远端 Web 服务器。",
              solution: `步骤 3 响应报文的源 IP 是远端服务器 <b><code>${serverIp}</code></b>。`
            },
            {
              prompt: "【步骤 3】该响应数据报在即将到达 NAT 路由器前，其 <b>目的 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === wanRouter,
              answerDisplay: wanRouter,
              hint: "远端服务器只知道请求来自 NAT 路由器的公网 IP。",
              solution: `步骤 3 响应报文的目的 IP 是 NAT 路由器的 WAN 公网地址 <b><code>${wanRouter}</code></b>。`
            },
            {
              prompt: "【步骤 4】NAT 路由器查表转换后发往局域网主机，此时数据报的 <b>源 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === serverIp,
              answerDisplay: serverIp,
              hint: "入站转换只修改目的 IP 和目的端口，不修改远端服务器的源 IP。",
              solution: `步骤 4 的源 IP 依然是远端服务器 <b><code>${serverIp}</code></b>。`
            },
            {
              prompt: "【步骤 4】NAT 路由器查表转换后，此时数据报的 <b>目的 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IP 地址",
              check: (v) => normStr(v) === activeHost,
              answerDisplay: activeHost,
              hint: "NAT 查转换表将目的 IP 还原为对应的局域网主机私有 IP。",
              solution: `NAT 查表将目的 IP 改写回本地主机私有地址 <b><code>${activeHost}</code></b>。`
            },
            {
              prompt: "【步骤 3 → 4】当响应数据报经过 NAT 路由器返回局域网时，NAT 路由器会在转换表中 <b>新建</b> 一条表项吗？",
              type: "yesno",
              check: (v) => checkYesNo(v, false),
              answerDisplay: "否（No）",
              hint: "新表项是在出站请求（步骤 1 → 2）时创建的，入站响应只需查询已有表项。",
              solution: "<b>否（No）</b>。NAT 表项在步骤 1 → 2 处理出站请求时已创建；步骤 3 → 4 仅根据目的端口号查询已有表项完成逆向转换。"
            }
          ]
        };
      }
    },

    // -----------------------------------------------------------------------
    // 5. IPv6 Tunneling and Encapsulation
    // -----------------------------------------------------------------------
    ip_tunneling: {
      title: "IPv6 隧道与封装（IPv6 Tunneling）",
      hasPreset: false,
      generate() {
        const v6Src = `2001:db8:${randInt(10, 99)}::${randInt(10, 99)}`;
        const v6Dst = `2001:db8:${randInt(10, 99)}::${randInt(10, 99)}`;
        const v4Entry = `${randInt(110, 190)}.${randInt(10, 240)}.${randInt(10, 240)}.${randInt(10, 240)}`;
        const v4Exit = `${randInt(110, 190)}.${randInt(10, 240)}.${randInt(10, 240)}.${randInt(10, 240)}`;

        const svg = `
          <svg viewBox="0 0 620 190" width="600" height="184" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="620" height="190" rx="8" fill="#ffffff"/>
            <!-- Tunnel dashed box -->
            <rect x="130" y="20" width="350" height="118" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6,4"/>
            <text x="305" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">IPv4 隧道区间（纯 IPv4 路由器：c → a → b）</text>
            <!-- Links -->
            <line x1="65" y1="88" x2="155" y2="88" stroke="#2563eb" stroke-width="3"/>
            <line x1="155" y1="88" x2="255" y2="88" stroke="#dc2626" stroke-width="3"/>
            <line x1="255" y1="88" x2="355" y2="88" stroke="#dc2626" stroke-width="3"/>
            <line x1="355" y1="88" x2="455" y2="88" stroke="#dc2626" stroke-width="3"/>
            <line x1="455" y1="88" x2="555" y2="88" stroke="#2563eb" stroke-width="3"/>
            <!-- Nodes -->
            <circle cx="65" cy="88" r="22" fill="#2563eb"/>
            <text x="65" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">A</text>
            <text x="65" y="126" text-anchor="middle" font-size="11" fill="#1e40af">IPv6 源主机</text>
            <text x="65" y="142" text-anchor="middle" font-size="10" font-family="monospace" fill="#1e3a8a">${v6Src}</text>

            <circle cx="155" cy="88" r="22" fill="#2563eb" stroke="#dc2626" stroke-width="4"/>
            <text x="155" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">B</text>
            <text x="155" y="126" text-anchor="middle" font-size="10" font-family="monospace" fill="#991b1b">IPv4: ${v4Entry}</text>

            <circle cx="255" cy="88" r="20" fill="#dc2626"/>
            <text x="255" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">c</text>
            <circle cx="355" cy="88" r="20" fill="#dc2626"/>
            <text x="355" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">a</text>

            <circle cx="455" cy="88" r="22" fill="#2563eb" stroke="#dc2626" stroke-width="4"/>
            <text x="455" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">F</text>
            <text x="455" y="126" text-anchor="middle" font-size="10" font-family="monospace" fill="#991b1b">IPv4: ${v4Exit}</text>

            <circle cx="555" cy="88" r="22" fill="#2563eb"/>
            <text x="555" y="93" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">D</text>
            <text x="555" y="126" text-anchor="middle" font-size="11" fill="#1e40af">IPv6 目的主机</text>
            <text x="555" y="142" text-anchor="middle" font-size="10" font-family="monospace" fill="#1e3a8a">${v6Dst}</text>

            <text x="310" y="175" text-anchor="middle" font-size="11" fill="#475569">图例：蓝圈 = 纯 IPv6 节点 ｜ 红圈 = 纯 IPv4 路由器 ｜ 蓝芯红边 = IPv4/IPv6 双栈路由器</text>
          </svg>`;

        const desc = `如图所示，源主机 A（IPv6 地址 <code>${v6Src}</code>）向目的主机 D（IPv6 地址 <code>${v6Dst}</code>）发送一个 IPv6 数据报，转发路径为 <b><code>A → B → c → a → F → D</code></b>。其中 <b>B</b> 和 <b>F</b> 是双栈路由器（IPv4 接口地址分别为 <code>${v4Entry}</code> 与 <code>${v4Exit}</code>），<b>c</b> 和 <b>a</b> 是仅支持 IPv4 的路由器。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "哪一台路由器是“隧道入口（tunnel entrance）”？",
              type: "choice",
              choices: ["A", "B", "c", "a", "F", "D"],
              check: (v) => v === "B",
              answerDisplay: "B",
              hint: "从 IPv6 网络进入 IPv4 区域的第一台双栈路由器负责执行封装。",
              solution: "双栈路由器 <b>B</b> 位于 IPv6 与 IPv4 边界，负责将 IPv6 数据报封装进 IPv4 数据报，故为隧道入口。"
            },
            {
              prompt: "哪一台路由器是“隧道出口（tunnel exit）”？",
              type: "choice",
              choices: ["A", "B", "c", "a", "F", "D"],
              check: (v) => v === "F",
              answerDisplay: "F",
              hint: "在离开 IPv4 核心、回到 IPv6 网络的双栈路由器处执行解封装。",
              solution: "双栈路由器 <b>F</b> 收到外层 IPv4 数据报后解封装还原出 IPv6 数据报并继续转发，故为隧道出口。"
            },
            {
              prompt: "在隧道内部，是哪一个协议封装了另一个协议？",
              type: "choice",
              choices: ["IPv4 封装 IPv6", "IPv6 封装 IPv4"],
              check: (v) => v === "IPv4 封装 IPv6",
              answerDisplay: "IPv4 封装 IPv6",
              hint: "中间路由器只认识 IPv4 首部，因此外层必须是 IPv4。",
              solution: "<b>IPv4 封装 IPv6</b>：完整的 IPv6 数据报作为有效载荷放入 IPv4 数据报的数据部分（IPv4 协议字段为 41）。"
            },
            {
              prompt: "在链路 <code>B → c</code>（以及 <code>c → a</code>、<code>a → F</code>）上传输的外层数据报是 IPv4 还是 IPv6？",
              type: "choice",
              choices: ["IPv4", "IPv6"],
              check: (v) => v === "IPv4",
              answerDisplay: "IPv4",
              hint: "路由器 c 和 a 仅支持 IPv4 转发。",
              solution: "隧道内部所有跳（B → c → a → F）传输的均为外层 <b>IPv4</b> 数据报。"
            },
            {
              prompt: "在链路 <code>B → c</code> 上，该外层数据报的 <b>源 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IPv4 地址",
              check: (v) => normStr(v) === v4Entry,
              answerDisplay: v4Entry,
              hint: "外层 IPv4 首部的源地址是隧道入口双栈路由器的 IPv4 地址。",
              solution: `外层 IPv4 数据报的源地址是隧道入口 B 的 IPv4 地址 <b><code>${v4Entry}</code></b>。`
            },
            {
              prompt: "在链路 <code>B → c</code> 上，该外层数据报的 <b>目的 IP 地址</b> 是什么？",
              type: "text",
              placeholder: "输入 IPv4 地址",
              check: (v) => normStr(v) === v4Exit,
              answerDisplay: v4Exit,
              hint: "外层 IPv4 首部的目的地址是隧道出口双栈路由器的 IPv4 地址。",
              solution: `外层 IPv4 数据报的目的地址是隧道出口 F 的 IPv4 地址 <b><code>${v4Exit}</code></b>。`
            },
            {
              prompt: "在链路 <code>c → a</code> 上传输的 IPv4 数据报内部，是否封装了另一个数据报？",
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "整个隧道区间内，原始 IPv6 数据报一直被原封不动地封装在有效载荷中。",
              solution: "<b>是（Yes）</b>。在到达隧道出口 F 之前，原始 IPv6 数据报始终封装在 IPv4 载荷中。"
            },
            {
              prompt: "被封装在内部的原始 IPv6 数据报的 <b>源地址</b> 是什么？",
              type: "text",
              placeholder: "如 2001:db8:...",
              check: (v) => normStr(v) === v6Src.toLowerCase(),
              answerDisplay: v6Src,
              hint: "内层 IPv6 首部的源地址始终是最初发送主机 A 的 IPv6 地址。",
              solution: `内层 IPv6 源地址为源主机 A 的地址 <b><code>${v6Src}</code></b>。`
            },
            {
              prompt: "被封装在内部的原始 IPv6 数据报的 <b>目的地址</b> 是什么？",
              type: "text",
              placeholder: "如 2001:db8:...",
              check: (v) => normStr(v) === v6Dst.toLowerCase(),
              answerDisplay: v6Dst,
              hint: "内层 IPv6 首部的目的地址始终是最终目的主机 D 的 IPv6 地址。",
              solution: `内层 IPv6 目的地址为目的主机 D 的地址 <b><code>${v6Dst}</code></b>。`
            },
            {
              prompt: "在离开隧道出口后的最后一跳 <code>F → D</code> 上，转发的数据报是 IPv4 还是 IPv6？",
              type: "choice",
              choices: ["IPv4", "IPv6"],
              check: (v) => v === "IPv6",
              answerDisplay: "IPv6",
              hint: "路由器 F 已剥离外层 IPv4 首部，还原出原始 IPv6 数据报。",
              solution: "在 <code>F → D</code> 上转发的是解封装后的纯 <b>IPv6</b> 数据报（不再封装其他数据报）。"
            }
          ]
        };
      }
    },

    // -----------------------------------------------------------------------
    // 6. OpenFlow Flow Tables
    // -----------------------------------------------------------------------
    openflow: {
      title: "OpenFlow 流表与泛化转发（OpenFlow Flow Tables）",
      hasPreset: true,
      presetLabel: "载入官网原题数据",
      generate(usePreset) {
        // Exact topology matching assets/inter_openflow_openflow.png:
        // s1 (128.119/16, port1=local, port2=s2, port3=s3, port4=s4)
        // s2 (128.120/16, port1=local, port2=s3, port3=s1)
        // s3 (128.121/16, port1=local, port2=s4, port3=s1, port4=s2)
        // s4 (128.122/16, port1=local, port2=s1, port3=s3)
        const scenarios = [
          {
            srcNet: "128.122/16", dstNet: "128.120/16",
            pathText: "s4 → s3 → s2",
            hops: [
              { sw: "s4", outPort: "3" },
              { sw: "s3", outPort: "4" },
              { sw: "s2", outPort: "1" }
            ],
            filterDesc: "在目标交换机 <b>s2</b> 上，仅允许 <b>HTTP 流量（TCP，源端口 80，目的端口任意）</b> 进入本地网络",
            proto: "TCP", srcPort: "80", dstPort: "Any"
          },
          {
            srcNet: "128.119/16", dstNet: "128.121/16",
            pathText: "s1 → s2 → s3",
            hops: [
              { sw: "s1", outPort: "2" },
              { sw: "s2", outPort: "2" },
              { sw: "s3", outPort: "1" }
            ],
            filterDesc: "在目标交换机 <b>s3</b> 上，仅允许发往 <b>HTTPS 服务（TCP，目的端口 443，源端口任意）</b> 的流量进入本地网络",
            proto: "TCP", srcPort: "Any", dstPort: "443"
          },
          {
            srcNet: "128.120/16", dstNet: "128.122/16",
            pathText: "s2 → s3 → s4",
            hops: [
              { sw: "s2", outPort: "2" },
              { sw: "s3", outPort: "2" },
              { sw: "s4", outPort: "1" }
            ],
            filterDesc: "在目标交换机 <b>s4</b> 上，仅允许发往 <b>DNS 服务（UDP，目的端口 53，源端口任意）</b> 的流量进入本地网络",
            proto: "UDP", srcPort: "Any", dstPort: "53"
          },
          {
            srcNet: "128.122/16", dstNet: "128.120/16",
            pathText: "s4 → s1 → s2",
            hops: [
              { sw: "s4", outPort: "2" },
              { sw: "s1", outPort: "2" },
              { sw: "s2", outPort: "1" }
            ],
            filterDesc: "在目标交换机 <b>s2</b> 上，仅允许发往 <b>HTTP 服务（TCP，目的端口 80，源端口任意）</b> 的流量进入本地网络",
            proto: "TCP", srcPort: "Any", dstPort: "80"
          }
        ];

        const sc = usePreset ? scenarios[0] : pick(scenarios);
        const [h1, h2, h3] = sc.hops;

        const svg = `<img src="./assets/inter_openflow_openflow.png" alt="OpenFlow 4 路由器网络拓扑" style="max-width:640px;">`;

        const desc = `考虑下图所示的 4 交换机 SDN OpenFlow 网络，各交换机所连子网及接口编号如图中所示。我们希望实现以下严格的转发策略（未匹配任何规则的分组默认丢弃）：<br>
        来自子网 <b><code>${sc.srcNet}</code></b>、发往子网 <b><code>${sc.dstNet}</code></b> 的分组必须沿路径 <b><code>${sc.pathText}</code></b> 转发；且${sc.filterDesc}。请依次补全路径上三台交换机的流表项。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: `在起始交换机 <b>${h1.sw}</b> 的流表项中，<code>IP Src</code> 应填写什么？`,
              type: "choice",
              choices: ["128.119/16", "128.120/16", "128.121/16", "128.122/16", "Any"],
              check: (v) => v === sc.srcNet,
              answerDisplay: sc.srcNet,
              hint: "规则应尽可能严格，仅匹配题目指定的源子网。",
              solution: `${h1.sw} 仅放行来自源子网 <b><code>${sc.srcNet}</code></b> 的流量。`
            },
            {
              prompt: `在起始交换机 <b>${h1.sw}</b> 的流表项中，匹配成功后应 <code>Forward</code> 到哪个输出接口？`,
              type: "choice",
              choices: ["1", "2", "3", "4"],
              check: (v) => v === h1.outPort,
              answerDisplay: `Forward(${h1.outPort})`,
              hint: `查看图中 ${h1.sw} 连向下一跳 ${h2.sw} 的接口编号。`,
              solution: `由拓扑图可知，${h1.sw} 通过 <b>接口 ${h1.outPort}</b> 连向 ${h2.sw}，故动作为 <code>Forward(${h1.outPort})</code>。`
            },
            {
              prompt: `在中间交换机 <b>${h2.sw}</b> 的流表项中，<code>IP Dst</code> 应填写什么？`,
              type: "choice",
              choices: ["128.119/16", "128.120/16", "128.121/16", "128.122/16", "Any"],
              check: (v) => v === sc.dstNet,
              answerDisplay: sc.dstNet,
              hint: "严格匹配目标子网前缀。",
              solution: `${h2.sw} 的 <code>IP Dst</code> 应设为 <b><code>${sc.dstNet}</code></b>。`
            },
            {
              prompt: `在中间交换机 <b>${h2.sw}</b> 的流表项中，匹配成功后应 <code>Forward</code> 到哪个输出接口？`,
              type: "choice",
              choices: ["1", "2", "3", "4"],
              check: (v) => v === h2.outPort,
              answerDisplay: `Forward(${h2.outPort})`,
              hint: `查看图中 ${h2.sw} 连向下一跳 ${h3.sw} 的接口编号。`,
              solution: `由拓扑图可知，${h2.sw} 通过 <b>接口 ${h2.outPort}</b> 连向 ${h3.sw}，故动作为 <code>Forward(${h2.outPort})</code>。`
            },
            {
              prompt: `在目标交换机 <b>${h3.sw}</b> 的流表项中，<code>IP Proto</code>（运输层协议）应匹配什么？`,
              type: "choice",
              choices: ["TCP", "UDP", "Any"],
              check: (v) => v === sc.proto,
              answerDisplay: sc.proto,
              hint: "根据题干在目标交换机上的协议过滤要求选择 TCP 或 UDP。",
              solution: `按过滤策略要求，${h3.sw} 仅放行 <b><code>${sc.proto}</code></b> 流量。`
            },
            {
              prompt: `在目标交换机 <b>${h3.sw}</b> 的流表项中，<code>Src Port</code>（源端口）应填写什么？`,
              type: "choice",
              choices: ["80", "443", "53", "Any"],
              check: (v) => v === sc.srcPort,
              answerDisplay: sc.srcPort,
              hint: "仔细核对题干要求限制的是源端口还是目的端口。",
              solution: `按题干要求，${h3.sw} 的 <code>Src Port</code> 应为 <b><code>${sc.srcPort}</code></b>。`
            },
            {
              prompt: `在目标交换机 <b>${h3.sw}</b> 的流表项中，<code>Dst Port</code>（目的端口）应填写什么？`,
              type: "choice",
              choices: ["80", "443", "53", "Any"],
              check: (v) => v === sc.dstPort,
              answerDisplay: sc.dstPort,
              hint: "仔细核对题干要求限制的是源端口还是目的端口。",
              solution: `按题干要求，${h3.sw} 的 <code>Dst Port</code> 应为 <b><code>${sc.dstPort}</code></b>。`
            },
            {
              prompt: `在目标交换机 <b>${h3.sw}</b> 的流表项中，匹配成功后应 <code>Forward</code> 到哪个输出接口以交付给本地子网 <code>${sc.dstNet}</code>？`,
              type: "choice",
              choices: ["1", "2", "3", "4"],
              check: (v) => v === h3.outPort,
              answerDisplay: `Forward(${h3.outPort})`,
              hint: `查看图中 ${h3.sw} 连接本地子网 ${sc.dstNet} 的接口编号。`,
              solution: `每台交换机的本地子网均连接在 <b>接口 ${h3.outPort}</b>，故 ${h3.sw} 动作为 <code>Forward(${h3.outPort})</code>。`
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
  const pid = params.get("id") || "longestprefix";
  const spec = PROBLEMS[pid] || PROBLEMS.longestprefix;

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
          <button type="button" class="${st.value === 'Yes' ? 'btn-primary' : ''}" data-pick="Yes">是（Yes）</button>
          <button type="button" class="${st.value === 'No' ? 'btn-primary' : ''}" data-pick="No">否（No）</button>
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
