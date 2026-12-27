(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function padBin(num, bits) {
    return num.toString(2).padStart(bits, "0");
  }
  function fmtBin16(binStr) {
    return binStr.slice(0, 8) + " " + binStr.slice(8);
  }
  function cleanBin(s) {
    return String(s || "").replace(/\s+/g, "").trim();
  }
  function cleanList(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/，/g, ",")
      .replace(/\s+/g, "");
  }
  function checkNumeric(userStr, expected, tol) {
    const cleaned = String(userStr || "").trim().replace(/,/g, "").replace(/\s+/g, "");
    if (!cleaned) return false;
    const num = Number(cleaned);
    if (!Number.isFinite(num)) return false;
    return Math.abs(num - expected) <= (tol !== undefined ? tol : 0.05);
  }
  function round2(x) {
    return Math.round(x * 100) / 100;
  }

  // =========================================================================
  // 9 Interactive Problem Generators for Chapter 3
  // =========================================================================
  const PROBLEMS = {
    // 1. Internet Checksum
    internet_checksum: {
      title: "因特网检验和计算（Internet Checksum）",
      generate() {
        const a = randInt(0x1000, 0xf8ff);
        const b = randInt(0x1000, 0xf8ff);
        const rawSum = a + b;
        const carry = rawSum > 0xffff ? 1 : 0;
        const sum16 = (rawSum & 0xffff) + carry;
        const checksum = (~sum16) & 0xffff;

        const aBin = padBin(a, 16);
        const bBin = padBin(b, 16);
        const sumBin = padBin(sum16, 16);
        const chkBin = padBin(checksum, 16);

        const desc = `计算以下两个 16 比特二进制字的<b>因特网检验和（Internet Checksum）</b>。回顾：对两个 16 比特字做二进制反码求和时，若最高位（第 17 位）产生进位，需将该进位回卷加到最低位（第 1 位），最后对所得 16 比特和按位取反即得检验和。`;

        const svg = `
          <div style="display:inline-block;text-align:left;padding:12px 22px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-family:'Cascadia Code',Consolas,monospace;font-size:1.08rem;line-height:1.9;">
            <div>字 1：<b>${fmtBin16(aBin)}</b> <span style="color:#64748b;font-size:0.88rem;">（十进制 ${a}）</span></div>
            <div>字 2：<b>${fmtBin16(bBin)}</b> <span style="color:#64748b;font-size:0.88rem;">（十进制 ${b}）</span></div>
          </div>`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "这两个 16 比特字的反码和（含进位回卷）是多少？（请输入 16 位二进制数，可省略空格）",
              type: "text",
              placeholder: "例如 1001000000010010",
              check: (v) => cleanBin(v) === sumBin,
              answerDisplay: fmtBin16(sumBin),
              hint: carry
                ? "直接相加后产生了向第 17 位的进位 1，请记得把进位 1 加回到最低位！"
                : "直接按位相加，本例没有向第 17 位的进位。",
              solution: carry
                ? `${fmtBin16(aBin)} + ${fmtBin16(bBin)} = 1 ${fmtBin16(padBin(rawSum & 0xffff, 16))}，进位 1 回卷加到最低位得 <b>${fmtBin16(sumBin)}</b>。`
                : `${fmtBin16(aBin)} + ${fmtBin16(bBin)} = <b>${fmtBin16(sumBin)}</b>（无最高位进位）。`
            },
            {
              prompt: "根据第 1 问求得的和，因特网检验和是多少？（按位取反，请输入 16 位二进制数）",
              type: "text",
              placeholder: "例如 0110111111101101",
              check: (v) => cleanBin(v) === chkBin,
              answerDisplay: fmtBin16(chkBin),
              hint: "将第 1 问的 16 比特二进制结果逐位取反（0 变 1，1 变 0）。",
              solution: `对和 ${fmtBin16(sumBin)} 按位取反，得到因特网检验和 <b>${fmtBin16(chkBin)}</b>。`
            }
          ]
        };
      }
    },

    // 2. rdt2.2
    rdt22: {
      title: "可靠数据传输 rdt2.2（发送方与接收方动作）",
      generate() {
        // 4 data packets (indices 0,2,4,6) and 3 ACKs (indices 1,3,5) -> 7 transmissions, but questions ask t=0,1,2,3 (4 events) + total delivered across all 4 data packets
        // Let's simulate 4 data packets + 3 ACKs strictly following rdt2.2 FSM
        const events = [];
        for (let i = 0; i < 7; i++) {
          // Ensure at least one corruption so it's interesting
          events.push(Math.random() < 0.42 ? "corrupt" : "OK");
        }
        if (!events.slice(0, 4).includes("corrupt")) {
          events[pick([0, 1, 2])] = "corrupt";
        }

        // Initial states before t=0:
        // Sender starts in Wait for call 0 from above; at t=0 sends pkt0 -> transitions to "Wait for ACK 0"
        // Receiver starts in "Wait for 0 from below"
        let sSeq = 0; // current packet seq being sent by sender
        let rExp = 0; // receiver expected seq (0 or 1)
        let delivered = 0;

        // Track timeline of 7 arrows:
        // k=0 (t=0): Sender -> Receiver (Data)
        // k=1 (t=1): Receiver -> Sender (ACK)
        // k=2 (t=2): Sender -> Receiver (Data)
        // k=3 (t=3): Receiver -> Sender (ACK)
        // k=4: Sender -> Receiver (Data)
        // k=5: Receiver -> Sender (ACK)
        // k=6: Sender -> Receiver (Data)
        const trace = [];
        let lastAckVal = 1; // rdt2.2 receiver in Wait for 0 sends ACK 1 on corrupt/dup

        for (let k = 0; k < 7; k++) {
          const isData = (k % 2 === 0);
          const status = events[k];
          if (isData) {
            const pktSeq = sSeq;
            const sStateAfter = sSeq === 0 ? "Wait for ACK 0" : "Wait for ACK 1";
            const rStateBefore = rExp === 0 ? "Wait for 0 from below" : "Wait for 1 from below";
            trace.push({
              t: k,
              dir: "S->R",
              status,
              pktVal: pktSeq,
              sState: sStateAfter,
              rState: rStateBefore
            });
            // Receiver processes data packet at arrival
            if (status === "OK" && pktSeq === rExp) {
              delivered++;
              lastAckVal = rExp;
              rExp = 1 - rExp;
            } else {
              lastAckVal = 1 - rExp;
            }
          } else {
            const ackVal = lastAckVal;
            const rStateAfter = rExp === 0 ? "Wait for 0 from below" : "Wait for 1 from below";
            const sStateBefore = sSeq === 0 ? "Wait for ACK 0" : "Wait for ACK 1";
            trace.push({
              t: k,
              dir: "R->S",
              status,
              pktVal: ackVal,
              sState: sStateBefore,
              rState: rStateAfter
            });
            // Sender processes ACK at arrival
            if (status === "OK" && ackVal === sSeq) {
              sSeq = 1 - sSeq;
            }
          }
        }

        const S_OPTS = ["Wait for call 0 from above", "Wait for ACK 0", "Wait for call 1 from above", "Wait for ACK 1"];
        const R_OPTS = ["Wait for 0 from below", "Wait for 1 from below"];

        const arrowRows = trace.map((ev, i) => {
          const y1 = 42 + i * 44;
          const y2 = y1 + 32;
          const isSR = ev.dir === "S->R";
          const x1 = isSR ? 110 : 370;
          const x2 = isSR ? 370 : 110;
          const col = ev.status === "corrupt" ? "#dc2626" : "#15803d";
          const tag = ev.status === "corrupt" ? "corrupt（损坏）" : "OK（正常）";
          const tLbl = i <= 3 ? `t = ${i}` : `第 ${i + 1} 跳`;
          return `
            <text x="16" y="${y1 + 5}" font-size="13" font-weight="700" fill="#334155">${tLbl}</text>
            <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.5" marker-end="url(#arr_${ev.status})"/>
            <rect x="188" y="${(y1 + y2) / 2 - 12}" width="108" height="22" rx="5" fill="#fff" stroke="${col}"/>
            <text x="242" y="${(y1 + y2) / 2 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">${isSR ? "数据" : "ACK"}: ${tag}</text>
          `;
        }).join("");

        const svg = `
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-bottom:12px;">
            <img src="./assets/inter_rdt22_rdt22_sender.png" alt="rdt2.2 发送方 FSM" style="max-width:440px;">
            <img src="./assets/inter_rdt22_rdt22_receiver.png" alt="rdt2.2 接收方 FSM" style="max-width:440px;">
          </div>
          <svg viewBox="0 0 480 375" width="460" height="360" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arr_OK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
              </marker>
              <marker id="arr_corrupt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
              </marker>
            </defs>
            <rect x="68" y="8" width="84" height="26" rx="6" fill="#1e293b"/>
            <text x="110" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">发送方</text>
            <rect x="328" y="8" width="84" height="26" rx="6" fill="#1e293b"/>
            <text x="370" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">接收方</text>
            <line x1="110" y1="34" x2="110" y2="360" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
            <line x1="370" y1="34" x2="370" y2="360" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
            ${arrowRows}
          </svg>`;

        const desc = `考虑教材 3.4.1 节的 <b>rdt2.2</b> 协议（发送方与接收方 FSM 见下图）。信道可能<b>损坏</b>分组但不会丢失或失序。时序图展示了 4 个数据分组与 3 个对应 ACK 的交换过程（标记为 <b>OK</b> 表示完好，<b>corrupt</b> 表示传输受损）。假定初始时发送方位于 <code>Wait for call 0 from above</code>，接收方位于 <code>Wait for 0 from below</code>，在 <i>t</i> = 0 发送方发出第一个分组。`;

        const qs = [];
        for (let t = 0; t <= 3; t++) {
          const ev = trace[t];
          const isData = ev.dir === "S->R";
          qs.push({
            prompt: `在时刻 <i>t</i> = ${t}（${isData ? "发送方刚发出数据分组" : "接收方刚发出 ACK"}），发送方处于什么状态？`,
            type: "choice",
            choices: S_OPTS,
            check: (v) => v === ev.sState,
            answerDisplay: ev.sState,
            hint: isData ? "发送方发出数据分组后会立即进入等待对应序号 ACK 的状态。" : "接收方刚发出 ACK 时，该 ACK 尚未到达发送方，发送方仍停留在等待 ACK 状态。",
            solution: `<i>t</i> = ${t} 时发送方状态为 <b>${ev.sState}</b>。`
          });
          qs.push({
            prompt: `在时刻 <i>t</i> = ${t}，接收方处于什么状态？`,
            type: "choice",
            choices: R_OPTS,
            check: (v) => v === ev.rState,
            answerDisplay: ev.rState,
            hint: isData ? "数据分组刚从发送方发出、尚未到达接收方。" : "接收方刚处理完上一个数据分组：若完好且序号匹配则翻转期望序号，否则保持原状态。",
            solution: `<i>t</i> = ${t} 时接收方状态为 <b>${ev.rState}</b>。`
          });
          qs.push({
            prompt: `在时刻 <i>t</i> = ${t} 发出的分组，其${isData ? "序号（seq #）" : "确认号（ACK #）"}是多少？`,
            type: "choice",
            choices: ["0", "1"],
            check: (v) => v === String(ev.pktVal),
            answerDisplay: String(ev.pktVal),
            hint: isData ? "只有收到正确的 ACK 后发送方才会切换数据序号，否则重传当前序号。" : "在 rdt2.2 中，接收方收到损坏或重复分组时会重发上一个已正确接收分组的 ACK 编号。",
            solution: `<i>t</i> = ${t} 发出的${isData ? "数据分组序号" : "确认分组 ACK 号"}为 <b>${ev.pktVal}</b>。`
          });
        }
        qs.push({
          prompt: "在整个时序图所示的 4 个数据分组全部到达接收方后，接收方总共向应用层交付了多少个有效载荷？",
          type: "text",
          placeholder: "请输入整数（0–4）",
          check: (v) => checkNumeric(v, delivered, 0.001),
          answerDisplay: String(delivered),
          hint: "只有当数据分组标记为 OK 且其序号与接收方当前期望序号一致时，才会向应用层交付 1 次。",
          solution: `逐包追踪 4 个数据分组的到达与接收方期望序号，共成功向上层交付了 <b>${delivered}</b> 个有效载荷。`
        });

        return { desc, svg, questions: qs };
      }
    },

    // 3. rdt3.0
    rdt30: {
      title: "可靠数据传输 rdt3.0（状态转换序列推断）",
      generate() {
        // Bank of authentic, verified rdt3.0 transition sequences matching the exact labels S0..S9, R0..R3 in the PNGs
        const SCENARIOS = [
          {
            seq: ["S0", "R3", "S1", "S2", "R0", "S3", "S5", "R2", "S6", "S7", "R3", "S8"],
            hideIdx: 3,
            reason: "S0 发 pkt0 → 损坏，接收方执行 R3（回 ACK1）→ 发送方收到 ACK1 执行 S1（忽略）→ 随后必须由发送方定时器超时触发 <b>S2</b> 重传 pkt0，接收方才可能正常收到 pkt0 并执行 R0！"
          },
          {
            seq: ["S0", "R0", "S2", "R1", "S3", "S5", "R2", "S8"],
            hideIdx: 3,
            reason: "S0 发 pkt0 → 接收方正常收到执行 R0（转等待 1 并回 ACK0）→ ACK0 丢失或延迟导致发送方超时执行 S2（重传 pkt0）→ 接收方在「等待 1」状态收到重复的 pkt0，执行 <b>R1</b>（重发 ACK0）→ 发送方收到 ACK0 执行 S3。"
          },
          {
            seq: ["S0", "R0", "S3", "S5", "R1", "S6", "S7", "R2", "S8"],
            hideIdx: 4,
            reason: "pkt0 正常完成（S0→R0→S3）后，S5 发 pkt1 → pkt1 损坏，接收方在「等待 1」状态收到损坏分组，执行 <b>R1</b>（回 ACK0）→ 发送方收到 ACK0 执行 S6（忽略），等待超时 S7 重传 pkt1。"
          },
          {
            seq: ["S0", "R0", "S3", "S5", "R2", "S7", "R3", "S8"],
            hideIdx: 6,
            reason: "S5 发 pkt1 → 接收方正常收到执行 R2（转回等待 0 并回 ACK1）→ ACK1 丢失导致发送方超时执行 S7（重传 pkt1）→ 接收方在「等待 0」状态收到重复的 pkt1，执行 <b>R3</b>（重发 ACK1）→ 发送方收到 ACK1 执行 S8。"
          },
          {
            seq: ["S0", "S2", "R0", "S3", "S5", "R2", "S8"],
            hideIdx: 1,
            reason: "S0 发 pkt0 后在信道中丢失，接收方未收到任何分组；因此发送方必须先超时执行 <b>S2</b> 重传 pkt0，之后接收方才收到 pkt0 并执行 R0。"
          },
          {
            seq: ["S0", "R0", "S3", "S5", "S7", "R2", "S8"],
            hideIdx: 4,
            reason: "S5 发 pkt1 后在信道中丢失，发送方在「等待 ACK1」状态发生超时，执行 <b>S7</b> 重传 pkt1，之后接收方收到 pkt1 执行 R2。"
          }
        ];

        const sc = pick(SCENARIOS);
        const ans = sc.seq[sc.hideIdx];
        const masked = sc.seq.map((s, i) => (i === sc.hideIdx ? `<b style="color:#dc2626;font-size:1.15em;">*</b>` : s)).join(", ");

        const desc = `考虑可靠数据传输协议 <b>rdt3.0</b>（信道可能丢包或损坏分组，且往返时延未知）。发送方和接收方的 FSM 状态转换已分别编号为 <code>S0–S9</code> 和 <code>R0–R3</code>（见下图）。在某次包含丢包、超时或损坏的传输中，产生了如下状态转换序列，其中有一处被省略并记为 <code>*</code>：<br><div style="margin-top:8px;padding:8px 12px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;font-family:Consolas,monospace;font-size:1.05rem;">转换序列：${masked}</div>`;

        const svg = `
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
            <img src="./assets/inter_rdt30_rdt_30_sender.png" alt="rdt3.0 发送方 FSM" style="max-width:460px;">
            <img src="./assets/inter_rdt30_rdt_30_receiver.png" alt="rdt3.0 接收方 FSM" style="max-width:460px;">
          </div>`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "序列中缺失的状态转换 <code>*</code> 是哪一个？（请输入 S 或 R 加数字编号，例如 S2 或 R1）",
              type: "text",
              placeholder: "例如 S2",
              check: (v) => String(v || "").trim().toUpperCase() === ans,
              answerDisplay: ans,
              hint: `观察 * 前后的状态转换（${sc.seq[sc.hideIdx - 1]} → * → ${sc.seq[sc.hideIdx + 1]}），结合发送方与接收方当前所处的状态，判断哪一条弧线能衔接前后事件。`,
              solution: `缺失的状态转换是 <b>${ans}</b>。推导：${sc.reason}`
            }
          ]
        };
      }
    },

    // 4. tcp_segloss
    tcp_segloss: {
      title: "TCP 丢包场景下的序号与确认号",
      generate() {
        const initSeq = randInt(100, 900);
        const segLen = randInt(200, 950);
        // Pick 1 or 2 lost segments among indices 0..3 (usually index 1 or 2, or pair [1,2])
        const lostPatterns = [[1], [2], [0], [1, 2], [0, 2], [1, 3]];
        const lostSet = new Set(pick(lostPatterns));

        const seqs = [0, 1, 2, 3].map(i => initSeq + i * segLen);
        // Compute TCP cumulative ACKs (receiver buffers out-of-order segments)
        const received = new Set();
        let nextExpected = initSeq;
        const acks = [];
        for (let i = 0; i < 4; i++) {
          if (lostSet.has(i)) {
            acks.push("x");
          } else {
            received.add(seqs[i]);
            while (received.has(nextExpected)) {
              nextExpected += segLen;
            }
            acks.push(String(nextExpected));
          }
        }

        const seqAns = seqs.join(",");
        const ackAns = acks.join(",");

        const arrows = [0, 1, 2, 3].map(i => {
          const y1 = 44 + i * 42;
          const y2 = y1 + 48;
          const isLost = lostSet.has(i);
          if (isLost) {
            return `
              <text x="16" y="${y1 + 5}" font-size="12" fill="#334155">t=${i + 1}</text>
              <line x1="95" y1="${y1}" x2="235" y2="${(y1 + y2) / 2}" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 4"/>
              <text x="242" y="${(y1 + y2) / 2 + 5}" font-size="14" font-weight="700" fill="#dc2626">✕ 丢失（段 ${i + 1}）</text>
            `;
          }
          const yAckEnd = y2 + 48;
          return `
            <text x="16" y="${y1 + 5}" font-size="12" fill="#334155">t=${i + 1}</text>
            <line x1="95" y1="${y1}" x2="365" y2="${y2}" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrBlue)"/>
            <text x="215" y="${(y1 + y2) / 2 - 4}" text-anchor="middle" font-size="12" fill="#1d4ed8">段 ${i + 1}</text>
            <line x1="365" y1="${y2}" x2="95" y2="${yAckEnd}" stroke="#15803d" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrGreen)"/>
            <text x="380" y="${y2 + 4}" font-size="12" fill="#15803d">发 ACK</text>
          `;
        }).join("");

        const svg = `
          <svg viewBox="0 0 460 300" width="450" height="292" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
              </marker>
              <marker id="arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
              </marker>
            </defs>
            <rect x="52" y="8" width="86" height="26" rx="6" fill="#1e293b"/>
            <text x="95" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">TCP 发送方</text>
            <rect x="322" y="8" width="86" height="26" rx="6" fill="#1e293b"/>
            <text x="365" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">TCP 接收方</text>
            <line x1="95" y1="34" x2="95" y2="288" stroke="#94a3b8" stroke-width="2"/>
            <line x1="365" y1="34" x2="365" y2="288" stroke="#94a3b8" stroke-width="2"/>
            ${arrows}
          </svg>`;

        const desc = `如图所示，TCP 发送方连续发送初始窗口的 <b>4</b> 个报文段。已知初始序号为 <b>${initSeq}</b>，每个报文段均携带 <b>${segLen} 字节</b>应用数据。传输过程中有 <b>${lostSet.size}</b> 个报文段在网络中丢失（红色虚线 ✕）。假定接收方立即发送累积确认并缓存失序到达的报文段。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "请按发送顺序给出这 4 个报文段的序号（用英文逗号分隔，格式如 <code>a,b,c,d</code>）：",
              type: "text",
              placeholder: "例如 438,1277,2116,2955",
              check: (v) => cleanList(v) === seqAns,
              answerDisplay: seqAns,
              hint: `第 1 个报文段序号为 ${initSeq}，此后每个报文段序号递增 ${segLen} 字节。`,
              solution: `4 个报文段序号依次递增 ${segLen}：<b>${seqAns}</b>。`
            },
            {
              prompt: "请按顺序给出接收方针对这 4 个报文段发回的确认号（若某报文段丢失未到达，用 <code>x</code> 表示，格式如 <code>a,x,x,d</code>）：",
              type: "text",
              placeholder: "例如 1277,x,x,1277",
              check: (v) => cleanList(v) === ackAns,
              answerDisplay: ackAns,
              hint: "TCP 使用累积确认：确认号始终等于接收方期望收到的下一个按序字节序号。一旦前面有段丢失，后续到达的段都会触发对缺失段起始序号的冗余 ACK。",
              solution: `接收方逐段回复的确认号为：<b>${ackAns}</b>（丢包处记为 <code>x</code>，失序到达的段回复当前缺失的最小按序字节号）。`
            }
          ]
        };
      }
    },

    // 5. TCP_RTT
    TCP_RTT: {
      title: "TCP 往返时间（RTT）与超时间隔计算",
      generate() {
        const initEst = randInt(12, 30) * 10; // 120..300
        const initDev = randInt(8, 30);
        const samples = [
          randInt(10, 40) * 10,
          randInt(10, 40) * 10,
          randInt(10, 40) * 10
        ];
        const alpha = 0.125;
        const beta = 0.25;

        const steps = [];
        let est = initEst;
        let dev = initDev;
        for (let i = 0; i < 3; i++) {
          const s = samples[i];
          const prevEst = est;
          const prevDev = dev;
          // Standard Kurose-Ross textbook & interactive formula:
          // EstimatedRTT = (1 - alpha)*EstimatedRTT + alpha*SampleRTT
          // DevRTT = (1 - beta)*DevRTT + beta*|SampleRTT - EstimatedRTT_new|
          // Wait: let's check inter_ch2_6.json TCP_RTT example!
          // In inter_ch2_6.json: initEst=260, initDev=18, s1=360:
          // est1 = 0.875*260 + 0.125*360 = 272.5
          // dev1 = 0.75*18 + 0.25*|360 - 260| = 13.5 + 25 = 38.5! (Uses prevEst!)
          // Wait let's check s2=370:
          // est2 = 0.875*272.5 + 0.125*370 = 284.6875 -> 284.69
          // dev2 = 0.75*38.5 + 0.25*|370 - 272.5| = 28.875 + 24.375 = 53.25! (Uses prevEst!)
          // Timeout2 = 284.69 + 4*53.25 = 497.69!
          // Look! Both sm8 P31 AND online TCP_RTT use prevEst in DevRTT, and we can accept either prevEst or newEst within tolerance, while displaying exact textbook formula!
          const newEst = (1 - alpha) * prevEst + alpha * s;
          const newDev = (1 - beta) * prevDev + beta * Math.abs(s - prevEst);
          const timeout = newEst + 4 * newDev;
          steps.push({
            s,
            prevEst,
            prevDev,
            est: round2(newEst),
            dev: round2(newDev),
            timeout: round2(timeout),
            // Also compute alt (using newEst in DevRTT) so student isn't penalized for textbook order ambiguity
            devAlt: round2((1 - beta) * prevDev + beta * Math.abs(s - newEst)),
            timeoutAlt: round2(newEst + 4 * ((1 - beta) * prevDev + beta * Math.abs(s - newEst)))
          });
          est = newEst;
          dev = newDev;
        }

        const desc = `假设 TCP 当前的估计往返时间 <code>EstimatedRTT</code> = <b>${initEst} ms</b>，偏差估计 <code>DevRTT</code> = <b>${initDev} ms</b>。接下来连续测得 3 个样本往返时间：<b>${samples[0]} ms</b>、<b>${samples[1]} ms</b> 和 <b>${samples[2]} ms</b>。<br>请使用 <i>α</i> = 0.125、<i>β</i> = 0.25，按顺序计算每次获得样本后的 <code>EstimatedRTT</code>、<code>DevRTT</code> 和 <code>TimeoutInterval</code>（结果保留两位小数，单位 ms）。`;

        const svg = `
          <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:16px;">
            <img src="./assets/inter_TCP_RTT_TCP_RTT.png" alt="TCP RTT 公式参考" style="max-width:440px;">
            <div style="text-align:left;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:12px 16px;font-size:0.93rem;line-height:1.8;">
              <div><b>公式速查：</b></div>
              <div><code>EstimatedRTT = 0.875 × EstimatedRTT + 0.125 × SampleRTT</code></div>
              <div><code>DevRTT = 0.75 × DevRTT + 0.25 × |SampleRTT − EstimatedRTT|</code></div>
              <div><code>TimeoutInterval = EstimatedRTT + 4 × DevRTT</code></div>
            </div>
          </div>`;

        const qs = [];
        const ord = ["第 1 个", "第 2 个", "第 3 个"];
        steps.forEach((st, idx) => {
          qs.push({
            prompt: `获得${ord[idx]}样本（${st.s} ms）后，新的 <code>EstimatedRTT</code> 是多少（ms）？`,
            type: "text",
            placeholder: "保留两位小数",
            check: (v) => checkNumeric(v, st.est, 0.15),
            answerDisplay: `${st.est} ms`,
            hint: `代入 0.875 × ${round2(st.prevEst)} + 0.125 × ${st.s}。`,
            solution: `第 ${idx + 1} 次 <code>EstimatedRTT</code> = 0.875 × ${round2(st.prevEst)} + 0.125 × ${st.s} = <b>${st.est} ms</b>。`
          });
          qs.push({
            prompt: `获得${ord[idx]}样本（${st.s} ms）后，新的 <code>DevRTT</code> 是多少（ms）？`,
            type: "text",
            placeholder: "保留两位小数",
            check: (v) => checkNumeric(v, st.dev, 0.2) || checkNumeric(v, st.devAlt, 0.2),
            answerDisplay: `${st.dev} ms`,
            hint: `代入 0.75 × ${round2(st.prevDev)} + 0.25 × |${st.s} − ${round2(st.prevEst)}|。`,
            solution: `第 ${idx + 1} 次 <code>DevRTT</code> = 0.75 × ${round2(st.prevDev)} + 0.25 × |${st.s} − ${round2(st.prevEst)}| = <b>${st.dev} ms</b>。`
          });
          qs.push({
            prompt: `获得${ord[idx]}样本（${st.s} ms）后，新的 <code>TimeoutInterval</code> 是多少（ms）？`,
            type: "text",
            placeholder: "保留两位小数",
            check: (v) => checkNumeric(v, st.timeout, 0.5) || checkNumeric(v, st.timeoutAlt, 0.5),
            answerDisplay: `${st.timeout} ms`,
            hint: `代入 EstimatedRTT + 4 × DevRTT = ${st.est} + 4 × ${st.dev}。`,
            solution: `第 ${idx + 1} 次 <code>TimeoutInterval</code> = ${st.est} + 4 × ${st.dev} = <b>${st.timeout} ms</b>。`
          });
        });

        return { desc, svg, questions: qs };
      }
    },

    // 6. tcp_evolution
    tcp_evolution: {
      title: "TCP 拥塞窗口演化（慢启动、拥塞避免与快速恢复）",
      generate() {
        // Simulate 20 rounds of TCP Reno
        const N = 20;
        let cwnd = 1;
        let ssthresh = pick([8, 12, 16]);
        const initSsthresh = ssthresh;

        // Schedule 2 or 3 distinct loss events (mix of timeout and 3dup)
        const loss1 = randInt(5, 7);
        const loss2 = randInt(12, 14);
        const loss3 = randInt(17, 19);
        const types = Math.random() < 0.5 ? ["timeout", "3dup", "timeout"] : ["3dup", "timeout", "3dup"];
        const lossMap = {
          [loss1]: types[0],
          [loss2]: types[1],
          [loss3]: types[2]
        };

        const pts = []; // index 0..N-1 for t=1..N
        const ssTimes = [];
        const caTimes = [];
        const frTimes = [];
        const toTimes = [];
        const dupTimes = [];
        const ssthreshChangeTimes = [];

        let mode = "SS"; // SS, CA, FR
        for (let t = 1; t <= N; t++) {
          if (mode === "SS") ssTimes.push(t);
          else if (mode === "CA") caTimes.push(t);
          else frTimes.push(t);

          const loss = lossMap[t] || null;
          pts.push({ t, cwnd, ssthresh, mode, loss });

          if (loss === "timeout") {
            toTimes.push(t);
            const newSS = Math.max(2, Math.floor(cwnd / 2));
            if (newSS !== ssthresh && t < N) ssthreshChangeTimes.push(t + 1);
            ssthresh = newSS;
            cwnd = 1;
            mode = "SS";
          } else if (loss === "3dup") {
            dupTimes.push(t);
            const newSS = Math.max(2, Math.floor(cwnd / 2));
            if (newSS !== ssthresh && t < N) ssthreshChangeTimes.push(t + 1);
            ssthresh = newSS;
            cwnd = newSS; // abstract model: enters FR for 1 RTT at ssthresh, then CA
            mode = "FR";
          } else {
            if (mode === "SS") {
              cwnd = Math.min(cwnd * 2, ssthresh);
              if (cwnd >= ssthresh) mode = "CA";
            } else if (mode === "FR") {
              cwnd = cwnd + 1;
              mode = "CA";
            } else {
              cwnd = cwnd + 1;
            }
          }
        }

        const maxY = Math.max(16, ...pts.map(p => Math.max(p.cwnd, p.ssthresh))) + 2;
        const W = 600, H = 260, padL = 44, padR = 20, padT = 22, padB = 34;
        const plotW = W - padL - padR;
        const plotH = H - padT - padB;
        const xOf = (t) => padL + ((t - 1) / (N - 1)) * plotW;
        const yOf = (v) => padT + plotH - (v / maxY) * plotH;

        const polyPts = pts.map(p => `${xOf(p.t).toFixed(1)},${yOf(p.cwnd).toFixed(1)}`).join(" ");
        const yTicks = [];
        for (let v = 0; v <= maxY; v += Math.ceil(maxY / 6)) {
          yTicks.push(`
            <line x1="${padL}" y1="${yOf(v).toFixed(1)}" x2="${W - padR}" y2="${yOf(v).toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>
            <text x="${padL - 8}" y="${(yOf(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${v}</text>
          `);
        }
        const xTicks = pts.map(p => `
          <line x1="${xOf(p.t).toFixed(1)}" y1="${padT}" x2="${xOf(p.t).toFixed(1)}" y2="${H - padB}" stroke="#f1f5f9" stroke-width="1"/>
          <text x="${xOf(p.t).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="#475569">${p.t}</text>
        `).join("");

        const dots = pts.map(p => `
          <circle cx="${xOf(p.t).toFixed(1)}" cy="${yOf(p.cwnd).toFixed(1)}" r="4.2" fill="#2563eb"/>
          <text x="${xOf(p.t).toFixed(1)}" y="${(yOf(p.cwnd) - 7).toFixed(1)}" text-anchor="middle" font-size="10" fill="#1e293b">${p.cwnd}</text>
        `).join("");

        // Mark initial ssthresh with red +
        const ssPlus = `<text x="${xOf(1).toFixed(1)}" y="${(yOf(initSsthresh) + 5).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">+</text>`;

        const svg = `
          <svg viewBox="0 0 ${W} ${H}" width="580" height="252" xmlns="http://www.w3.org/2000/svg">
            ${yTicks.join("")}
            ${xTicks}
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#475569" stroke-width="1.5"/>
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#475569" stroke-width="1.5"/>
            <polyline fill="none" stroke="#2563eb" stroke-width="2.4" points="${polyPts}"/>
            ${dots}
            ${ssPlus}
            <text x="${W / 2}" y="${H - 1}" text-anchor="middle" font-size="11" fill="#475569">传输轮次 t（单位：RTT）</text>
            <text x="14" y="${H / 2}" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 14 ${H / 2})">cwnd（MSS）</text>
          </svg>`;

        const desc = `下图展示了 TCP Reno 拥塞窗口 <code>cwnd</code> 随传输轮次 <i>t</i> = 1, 2, …, ${N}（每轮 1 个 RTT）的演化过程。初始时 <code>cwnd = 1</code>，<code>ssthresh = ${initSsthresh}</code>（图中红色 <code>+</code> 处）。在抽象模型中，若在轮次 <i>t</i> 发生 <b>3 个冗余 ACK</b>，则 <code>ssthresh = ⌊cwnd/2⌋</code>，且轮次 <i>t</i>+1 进入<b>快速恢复</b>（<code>cwnd = ssthresh</code>），随后 <i>t</i>+2 起进入拥塞避免；若发生<b>超时</b>，则 <code>ssthresh = ⌊cwnd/2⌋</code>，且轮次 <i>t</i>+1 回到<b>慢启动</b>（<code>cwnd = 1</code>）。`;

        const fmt = (arr) => arr.join(",");

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "列出 TCP 处于<b>慢启动（slow start）</b>阶段的所有轮次 <i>t</i>（用英文逗号分隔，如 <code>1,2,3</code>）：",
              type: "text",
              placeholder: "例如 1,2,3,7,8",
              check: (v) => cleanList(v) === fmt(ssTimes),
              answerDisplay: fmt(ssTimes) || "无",
              hint: "慢启动阶段窗口每轮翻倍（且当前 cwnd < ssthresh）；超时后的下一轮 cwnd 重置为 1 重新进入慢启动。",
              solution: `慢启动轮次为：<b>${fmt(ssTimes)}</b>。`
            },
            {
              prompt: "列出 TCP 处于<b>拥塞避免（congestion avoidance）</b>阶段的所有轮次 <i>t</i>：",
              type: "text",
              placeholder: "例如 4,5,6",
              check: (v) => cleanList(v) === fmt(caTimes),
              answerDisplay: fmt(caTimes) || "无",
              hint: "当 cwnd 达到或超过 ssthresh（且非刚触发 3 个冗余 ACK 的快速恢复轮次）时，每轮线性加 1，处于拥塞避免阶段。",
              solution: `拥塞避免轮次为：<b>${fmt(caTimes)}</b>。`
            },
            {
              prompt: "列出 TCP 处于<b>快速恢复（fast recovery）</b>阶段的所有轮次 <i>t</i>（若无请留空或填 无）：",
              type: "text",
              placeholder: "例如 13",
              check: (v) => {
                const c = cleanList(v);
                if (!frTimes.length) return c === "" || c === "无" || c === "none";
                return c === fmt(frTimes);
              },
              answerDisplay: fmt(frTimes) || "无",
              hint: "在发生 3 个冗余 ACK 丢包的下一轮（cwnd 减半而非降为 1）处于快速恢复阶段。",
              solution: `快速恢复轮次为：<b>${fmt(frTimes) || "无"}</b>。`
            },
            {
              prompt: "列出发生<b>超时丢包（timeout）</b>的轮次 <i>t</i>（即窗口在下一轮跌回 1 的那一轮）：",
              type: "text",
              placeholder: "例如 6,18",
              check: (v) => cleanList(v) === fmt(toTimes),
              answerDisplay: fmt(toTimes) || "无",
              hint: "观察折线图中哪些轮次之后 cwnd 直接骤降到 1。",
              solution: `发生超时丢包的轮次为：<b>${fmt(toTimes)}</b>。`
            },
            {
              prompt: "列出发生 <b>3 个冗余 ACK 丢包</b>的轮次 <i>t</i>（即窗口在下一轮减半而非跌回 1 的那一轮）：",
              type: "text",
              placeholder: "例如 12",
              check: (v) => cleanList(v) === fmt(dupTimes),
              answerDisplay: fmt(dupTimes) || "无",
              hint: "观察折线图中哪些轮次之后 cwnd 减半为 ⌊cwnd/2⌋。",
              solution: `发生 3 个冗余 ACK 丢包的轮次为：<b>${fmt(dupTimes)}</b>。`
            },
            {
              prompt: "列出 <code>ssthresh</code> 发生变化的轮次（若在 <i>t</i> 与 <i>t</i>+1 之间更新，请填写 <i>t</i>+1）：",
              type: "text",
              placeholder: "例如 7,13,19",
              check: (v) => cleanList(v) === fmt(ssthreshChangeTimes),
              answerDisplay: fmt(ssthreshChangeTimes) || "无",
              hint: "每次丢包后 ssthresh 更新为 ⌊cwnd/2⌋，检查更新后的值是否与更新前的 ssthresh 不同。",
              solution: `<code>ssthresh</code> 发生实际数值变化的轮次为：<b>${fmt(ssthreshChangeTimes)}</b>。`
            }
          ]
        };
      }
    },

    // 7. tcp_retrans
    tcp_retrans: {
      title: "TCP 重传与 ACK 丢失分析",
      generate() {
        const initSeq = randInt(100, 600);
        const segLen = randInt(300, 900);
        // Window of 5 segments sent at t=1..5; delay=7 -> arrive at t=8..12 -> ACKs arrive at t=15..19
        // Choose which data segments are lost (e.g. 1 or 2 data segments lost, keeping seg 0 intact so ACK 0 can be lost or arrive)
        const dataLostIdx = pick([[2], [3], [2, 3], [2, 3, 4], [1, 3]]);
        const dataLost = new Set(dataLostIdx);
        // Choose 1 ACK lost among surviving data segments
        const surviving = [0, 1, 2, 3, 4].filter(i => !dataLost.has(i));
        const ackLostIdx = pick(surviving.slice(0, Math.max(1, surviving.length - 1)));

        const seqs = [0, 1, 2, 3, 4].map(i => initSeq + i * segLen);
        // Note: in the official problem, out-of-order segments are discarded ("any out of order segments received are thrown out")
        let rExpected = initSeq;
        const acks = [];
        for (let i = 0; i < 5; i++) {
          if (dataLost.has(i)) {
            acks.push("x");
          } else {
            if (seqs[i] === rExpected) {
              rExpected += segLen;
            }
            acks.push(String(rExpected));
          }
        }

        // At t=15..19, sender receives ACK[i] (if not dataLost and not ackLostIdx)
        // Whenever cumulative ACK advances SendBase by k segments, sender can send k new segments (starting at seq5 = initSeq + 5*segLen)
        // Wait: in official tcp_retrans, at t=15 (i=0) if ACK0 lost -> nothing sent ('x'); at t=16 (i=1) ACK1 arrives with 1768 (advances 2 segs) -> sends seg5 (4267) at t=16 and seg6 (5100) at t=17!
        let sendBase = initSeq;
        let nextToSend = initSeq + 5 * segLen;
        let pendingNew = 0;
        const t15to19 = [];
        for (let i = 0; i < 5; i++) {
          if (!dataLost.has(i) && i !== ackLostIdx) {
            const ackNum = Number(acks[i]);
            if (ackNum > sendBase) {
              const newlyAcked = Math.round((ackNum - sendBase) / segLen);
              sendBase = ackNum;
              pendingNew += newlyAcked;
            }
          }
          if (pendingNew > 0) {
            t15to19.push(String(nextToSend));
            nextToSend += segLen;
            pendingNew--;
          } else {
            t15to19.push("x");
          }
        }

        const rows = [0, 1, 2, 3, 4].map(i => {
          const y1 = 40 + i * 32;
          const y2 = y1 + 52;
          const y3 = y2 + 52;
          const dLost = dataLost.has(i);
          const aLost = !dLost && i === ackLostIdx;
          let html = `<text x="14" y="${y1 + 4}" font-size="11" fill="#334155">t=${i + 1}</text>`;
          if (dLost) {
            html += `<line x1="85" y1="${y1}" x2="220" y2="${(y1 + y2) / 2}" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
                     <text x="226" y="${(y1 + y2) / 2 + 4}" font-size="11" font-weight="700" fill="#dc2626">✕ 段${i + 1}丢失</text>`;
          } else {
            html += `<line x1="85" y1="${y1}" x2="365" y2="${y2}" stroke="#2563eb" stroke-width="2" marker-end="url(#rB)"/>
                     <text x="375" y="${y2 + 4}" font-size="11" fill="#334155">t=${i + 8}</text>`;
            if (aLost) {
              html += `<line x1="365" y1="${y2}" x2="230" y2="${(y2 + y3) / 2}" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
                       <text x="132" y="${(y2 + y3) / 2 + 4}" font-size="11" font-weight="700" fill="#d97706">✕ ACK丢失</text>`;
            } else {
              html += `<line x1="365" y1="${y2}" x2="85" y2="${y3}" stroke="#15803d" stroke-width="1.8" stroke-dasharray="3 3" marker-end="url(#rG)"/>
                       <text x="14" y="${y3 + 4}" font-size="11" fill="#15803d">t=${i + 15}</text>`;
            }
          }
          return html;
        }).join("");

        const svg = `
          <svg viewBox="0 0 440 295" width="430" height="288" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="rB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
              <marker id="rG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/></marker>
            </defs>
            <rect x="44" y="6" width="82" height="24" rx="5" fill="#1e293b"/><text x="85" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">TCP 发送方</text>
            <rect x="324" y="6" width="82" height="24" rx="5" fill="#1e293b"/><text x="365" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">TCP 接收方</text>
            <line x1="85" y1="30" x2="85" y2="285" stroke="#94a3b8" stroke-width="2"/>
            <line x1="365" y1="30" x2="365" y2="285" stroke="#94a3b8" stroke-width="2"/>
            ${rows}
          </svg>`;

        const desc = `TCP 发送方欲发送 10 个报文段，并在 <i>t</i> = 1, 2, 3, 4, 5 连续发送初始窗口的 <b>5</b> 个报文段。已知初始序号为 <b>${initSeq}</b>，每个报文段载荷为 <b>${segLen} 字节</b>，单向传播时延为 7 个时间单位（故 <i>t</i> = 1 发出的段在 <i>t</i> = 8 到达接收方，其 ACK 在 <i>t</i> = 15 返回发送方）。如图所示，部分数据段与 1 个 ACK 在传输中丢失。假定期间无超时，且接收方<b>丢弃失序到达的报文段</b>。`;

        const qs = [];
        for (let i = 0; i < 5; i++) {
          qs.push({
            prompt: `<i>t</i> = ${i + 1} 时发送方发出的报文段序号是多少？`,
            type: "text",
            placeholder: "请输入整数",
            check: (v) => checkNumeric(v, seqs[i], 0.001),
            answerDisplay: String(seqs[i]),
            hint: `初始序号 ${initSeq}，每段递增 ${segLen} 字节。`,
            solution: `<i>t</i> = ${i + 1} 发送的序号 = ${initSeq} + ${i} × ${segLen} = <b>${seqs[i]}</b>。`
          });
        }
        for (let i = 0; i < 5; i++) {
          const ans = acks[i];
          qs.push({
            prompt: `<i>t</i> = ${i + 8} 时接收方发出的 ACK 号是多少？（若对应数据段丢失，请填 <code>x</code>）`,
            type: "text",
            placeholder: "整数或 x",
            check: (v) => cleanList(v) === ans,
            answerDisplay: ans,
            hint: "按序到达时确认号推进至下一期望字节；失序段被丢弃并回复当前期望字节的冗余 ACK；丢失段不发 ACK。",
            solution: ans === "x"
              ? `<i>t</i> = ${i + 8} 对应的数据段已丢失，接收方未发送 ACK，填 <b>x</b>。`
              : `<i>t</i> = ${i + 8} 接收方回复累积确认号 <b>${ans}</b>。`
          });
        }
        for (let i = 0; i < 5; i++) {
          const ans = t15to19[i];
          qs.push({
            prompt: `<i>t</i> = ${i + 15} 时发送方发出的新报文段序号是多少？（若此时无新段可发，请填 <code>x</code>）`,
            type: "text",
            placeholder: "整数或 x",
            check: (v) => cleanList(v) === ans,
            answerDisplay: ans,
            hint: "只有当到达的累积 ACK 推进了发送窗口下界 SendBase 时，窗口空出对应数量的槽位，发送方才按每时间单位 1 个的节奏发送后续新段（从序号 " + (initSeq + 5 * segLen) + " 起）。",
            solution: ans === "x"
              ? `<i>t</i> = ${i + 15} 时无新的可用窗口槽位，不发送新段，填 <b>x</b>。`
              : `<i>t</i> = ${i + 15} 时窗口已推进，发送新报文段，序号为 <b>${ans}</b>。`
          });
        }

        return { desc, svg, questions: qs };
      }
    },

    // 8. UDP_Mux_Demux
    UDP_Mux_Demux: {
      title: "UDP 多路复用与多路分解",
      generate() {
        const pSrv = randInt(5000, 6999);
        const pLeft = randInt(7000, 7999);
        let pRight = randInt(7000, 7999);
        // In Kurose-Ross UDP_Mux_Demux, left and right clients CAN even have the same or different port! Let's make 50% same, 50% different
        if (Math.random() < 0.5) pRight = pLeft;

        // Packets: A (Left->Server), B (Server->Left), C (Right->Server), D (Server->Right)
        const svg = `
          <svg viewBox="0 0 600 265" width="580" height="256" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="uArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
            </defs>
            <rect x="14" y="20" width="155" height="190" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
            <text x="91" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">左客户端（IP: A）</text>
            <rect x="34" y="60" width="115" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
            <text x="91" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">UDP 套接字</text>
            <text x="91" y="96" text-anchor="middle" font-size="12" fill="#1e40af">端口：${pLeft}</text>
            <text x="24" y="132" font-size="11" font-family="Consolas,monospace" fill="#334155">sock = socket(</text>
            <text x="24" y="148" font-size="11" font-family="Consolas,monospace" fill="#334155">  AF_INET,SOCK_DGRAM)</text>
            <text x="24" y="164" font-size="11" font-family="Consolas,monospace" fill="#334155">sock.bind(('',${pLeft}))</text>

            <rect x="222" y="20" width="156" height="190" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="300" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">服务器（IP: S）</text>
            <rect x="242" y="60" width="116" height="44" rx="8" fill="#bbf7d0" stroke="#15803d"/>
            <text x="300" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">共享 UDP 套接字</text>
            <text x="300" y="96" text-anchor="middle" font-size="12" fill="#166534">端口：${pSrv}</text>
            <text x="232" y="132" font-size="11" font-family="Consolas,monospace" fill="#334155">srv = socket(</text>
            <text x="232" y="148" font-size="11" font-family="Consolas,monospace" fill="#334155">  AF_INET,SOCK_DGRAM)</text>
            <text x="232" y="164" font-size="11" font-family="Consolas,monospace" fill="#334155">srv.bind(('',${pSrv}))</text>

            <rect x="431" y="20" width="155" height="190" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
            <text x="508" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">右客户端（IP: B）</text>
            <rect x="451" y="60" width="115" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
            <text x="508" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">UDP 套接字</text>
            <text x="508" y="96" text-anchor="middle" font-size="12" fill="#1e40af">端口：${pRight}</text>
            <text x="441" y="132" font-size="11" font-family="Consolas,monospace" fill="#334155">sock = socket(</text>
            <text x="441" y="148" font-size="11" font-family="Consolas,monospace" fill="#334155">  AF_INET,SOCK_DGRAM)</text>
            <text x="441" y="164" font-size="11" font-family="Consolas,monospace" fill="#334155">sock.bind(('',${pRight}))</text>

            <line x1="169" y1="226" x2="222" y2="226" stroke="#2563eb" stroke-width="2.5" marker-end="url(#uArr)"/>
            <text x="195" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">报文 A →</text>
            <line x1="222" y1="248" x2="169" y2="248" stroke="#15803d" stroke-width="2.5" marker-end="url(#uArr)"/>
            <text x="195" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">← 报文 B</text>

            <line x1="431" y1="226" x2="378" y2="226" stroke="#2563eb" stroke-width="2.5" marker-end="url(#uArr)"/>
            <text x="405" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">← 报文 C</text>
            <line x1="378" y1="248" x2="431" y2="248" stroke="#15803d" stroke-width="2.5" marker-end="url(#uArr)"/>
            <text x="405" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">报文 D →</text>
          </svg>`;

        const desc = `如图所示，左客户端（端口 <b>${pLeft}</b>）与右客户端（端口 <b>${pRight}</b>）使用 UDP 套接字与服务器（端口 <b>${pSrv}</b>）通信，服务器用同一个 UDP 套接字服务两台客户端。其中：<b>报文 A</b>（左客户端 → 服务器）、<b>报文 B</b>（服务器 → 左客户端）、<b>报文 C</b>（右客户端 → 服务器）、<b>报文 D</b>（服务器 → 右客户端）。`;

        const items = [
          ["C", "源端口号", pRight, "右客户端发往服务器，源端口为右客户端端口"],
          ["C", "目的端口号", pSrv, "发往服务器共享 UDP 套接字，目的端口为服务器端口"],
          ["D", "源端口号", pSrv, "服务器发往右客户端，源端口为服务器端口"],
          ["D", "目的端口号", pRight, "发往右客户端，目的端口为右客户端端口"],
          ["A", "源端口号", pLeft, "左客户端发往服务器，源端口为左客户端端口"],
          ["A", "目的端口号", pSrv, "发往服务器共享 UDP 套接字，目的端口为服务器端口"],
          ["B", "源端口号", pSrv, "服务器发往左客户端，源端口为服务器端口"],
          ["B", "目的端口号", pLeft, "发往左客户端，目的端口为左客户端端口"]
        ];

        return {
          desc,
          svg,
          questions: items.map(([pkt, field, val, reason]) => ({
            prompt: `报文 <b>${pkt}</b> 的${field}是多少？`,
            type: "text",
            placeholder: "请输入端口号",
            check: (v) => checkNumeric(v, val, 0.001),
            answerDisplay: String(val),
            hint: `查看报文 ${pkt} 的传输方向，源端口为发送端套接字端口，目的端口为接收端套接字端口。`,
            solution: `报文 ${pkt} 的${field}为 <b>${val}</b>（${reason}）。`
          }))
        };
      }
    },

    // 9. TCP_Mux_Demux
    TCP_Mux_Demux: {
      title: "TCP 多路复用与多路分解",
      generate() {
        const pSrv = randInt(5000, 6999);
        const pLeft = randInt(7000, 7999);
        const pRight1 = randInt(6000, 6499);
        const pRight2 = randInt(6500, 6999);

        // A: Left(pLeft) -> Server(pSrv)
        // B: Server(pSrv) -> Left(pLeft)
        // C: Right sock1(pRight1) -> Server(pSrv)
        // D: Right sock2(pRight2) -> Server(pSrv)
        const svg = `
          <svg viewBox="0 0 600 280" width="580" height="270" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="tArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
            </defs>
            <rect x="12" y="18" width="150" height="196" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
            <text x="87" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">左客户端（IP: A）</text>
            <rect x="28" y="66" width="118" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
            <text x="87" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">TCP 连接套接字</text>
            <text x="87" y="102" text-anchor="middle" font-size="12" fill="#1e40af">端口：${pLeft}</text>

            <rect x="210" y="18" width="180" height="196" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="300" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">TCP 服务器（IP: S, 端口 ${pSrv}）</text>
            <rect x="226" y="52" width="148" height="38" rx="6" fill="#bbf7d0" stroke="#15803d"/>
            <text x="300" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">连接套接字 1 (← A:${pLeft})</text>
            <text x="300" y="84" text-anchor="middle" font-size="11" fill="#166534">本地端口：${pSrv}</text>
            <rect x="226" y="102" width="148" height="38" rx="6" fill="#bbf7d0" stroke="#15803d"/>
            <text x="300" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">连接套接字 2 (← B:${pRight1})</text>
            <text x="300" y="134" text-anchor="middle" font-size="11" fill="#166534">本地端口：${pSrv}</text>
            <rect x="226" y="152" width="148" height="38" rx="6" fill="#bbf7d0" stroke="#15803d"/>
            <text x="300" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">连接套接字 3 (← B:${pRight2})</text>
            <text x="300" y="184" text-anchor="middle" font-size="11" fill="#166534">本地端口：${pSrv}</text>

            <rect x="438" y="18" width="150" height="196" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
            <text x="513" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">右客户端（IP: B）</text>
            <rect x="454" y="64" width="118" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
            <text x="513" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">套接字 C</text>
            <text x="513" y="100" text-anchor="middle" font-size="12" fill="#1e40af">端口：${pRight1}</text>
            <rect x="454" y="132" width="118" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
            <text x="513" y="151" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">套接字 D</text>
            <text x="513" y="168" text-anchor="middle" font-size="12" fill="#1e40af">端口：${pRight2}</text>

            <line x1="162" y1="234" x2="210" y2="234" stroke="#2563eb" stroke-width="2.5" marker-end="url(#tArr)"/>
            <text x="186" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">段 A →</text>
            <line x1="210" y1="258" x2="162" y2="258" stroke="#15803d" stroke-width="2.5" marker-end="url(#tArr)"/>
            <text x="186" y="273" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">← 段 B</text>

            <line x1="438" y1="234" x2="390" y2="234" stroke="#2563eb" stroke-width="2.5" marker-end="url(#tArr)"/>
            <text x="414" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">← 段 C（套接字 C）</text>
            <line x1="438" y1="258" x2="390" y2="258" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#tArr)"/>
            <text x="414" y="273" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">← 段 D（套接字 D）</text>
          </svg>`;

        const desc = `如图所示，TCP 服务器在欢迎端口 <b>${pSrv}</b> 上接受了 3 条 TCP 连接并创建了 3 个独立的连接套接字（均绑定本地端口 <b>${pSrv}</b>，通过四元组区分）：左客户端 1 条（端口 <b>${pLeft}</b>），右客户端 2 条（端口 <b>${pRight1}</b> 和 <b>${pRight2}</b>）。其中：<b>段 A</b>（左客户端 → 服务器）、<b>段 B</b>（服务器 → 左客户端）、<b>段 C</b>（右客户端套接字 C → 服务器）、<b>段 D</b>（右客户端套接字 D → 服务器）。`;

        const items = [
          ["A", "源端口号", pLeft, "左客户端发往服务器"],
          ["A", "目的端口号", pSrv, "服务器所有连接套接字共用目的端口 " + pSrv],
          ["D", "源端口号", pRight2, "右客户端套接字 D 发往服务器"],
          ["D", "目的端口号", pSrv, "发往服务器端口 " + pSrv],
          ["C", "源端口号", pRight1, "右客户端套接字 C 发往服务器"],
          ["C", "目的端口号", pSrv, "发往服务器端口 " + pSrv],
          ["B", "源端口号", pSrv, "服务器发往左客户端，源端口为 " + pSrv],
          ["B", "目的端口号", pLeft, "发往左客户端端口 " + pLeft]
        ];

        return {
          desc,
          svg,
          questions: items.map(([pkt, field, val, reason]) => ({
            prompt: `TCP 报文段 <b>${pkt}</b> 的${field}是多少？`,
            type: "text",
            placeholder: "请输入端口号",
            check: (v) => checkNumeric(v, val, 0.001),
            answerDisplay: String(val),
            hint: "服务器为每条连接创建的连接套接字都共用服务器端口号，但各自对应的客户端 IP/端口四元组不同。",
            solution: `报文段 ${pkt} 的${field}为 <b>${val}</b>（${reason}）。`
          }))
        };
      }
    }
  };

  // =========================================================================
  // Fullscreen helpers (matching Ch01)
  // =========================================================================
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
  const pid = params.get("id") || "internet_checksum";
  const spec = PROBLEMS[pid] || PROBLEMS.internet_checksum;

  let instance = null;
  let curIdx = 0;
  let states = [];

  function init() {
    instance = spec.generate();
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
    if (q.type === "choice") {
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

    document.getElementById("btnNew").onclick = () => init();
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
      if (q.check(val)) {
        states[curIdx].status = "correct";
        render();
        const fb2 = document.getElementById("fb");
        fb2.className = "feedback ok show";
        fb2.innerHTML = `✅ <b>回答正确！</b> ${q.solution}`;
      } else {
        if (!val || !String(val).trim()) {
          fb.className = "feedback hint show";
          fb.innerHTML = "请先输入或选择一个答案后再检查。";
          return;
        }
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

  init();
})();
