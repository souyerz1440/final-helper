(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function fmtFixed(val, d) {
    return Number(val.toFixed(d === undefined ? 2 : d));
  }
  function checkNumeric(userStr, expected, relTol, absTol) {
    const cleaned = String(userStr || "").trim().replace(/,/g, "").replace(/\s+/g, "");
    if (!cleaned) return false;
    const num = Number(cleaned);
    if (!Number.isFinite(num)) return false;
    if (expected === 0) return Math.abs(num) <= (absTol || 0.005);
    const tol = Math.max(Math.abs(expected) * (relTol || 0.025), absTol || 0.015);
    return Math.abs(num - expected) <= tol;
  }
  function checkYesNo(userStr, expectedYes) {
    const s = String(userStr || "").trim().toLowerCase();
    const isYes = ["yes", "y", "是", "可以", "能", "会", "true", "对"].includes(s);
    const isNo = ["no", "n", "否", "不可以", "不能", "不会", "false", "错"].includes(s);
    return expectedYes ? isYes : isNo;
  }
  function normBits(s) {
    return String(s || "").replace(/\s+/g, "");
  }
  function normAddr(s) {
    return String(s || "").trim().toUpperCase().replace(/:/g, "-").replace(/\s+/g, "");
  }
  function randHexByte() {
    return randInt(0, 255).toString(16).toUpperCase().padStart(2, "0");
  }
  function randMac() {
    return Array.from({ length: 6 }, randHexByte).join("-");
  }
  function randBitGrid(rows, cols) {
    return Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => randInt(0, 1))
    );
  }
  function compute2DParity(grid) {
    const R = grid.length;
    const C = grid[0].length;
    const rowP = grid.map(row => row.reduce((a, b) => a ^ b, 0));
    const colP = Array.from({ length: C }, (_, c) =>
      grid.reduce((acc, row) => acc ^ row[c], 0)
    );
    const corner = rowP.reduce((a, b) => a ^ b, 0);
    return { rowP, colP, corner };
  }
  function fmtBitRow(arr) {
    const s = arr.join("");
    return s.length === 16 ? s.slice(0, 8) + "  " + s.slice(8) : s;
  }
  function crcCompute(dStr, gStr) {
    const r = gStr.length - 1;
    const bits = dStr.split("").map(Number).concat(Array(r).fill(0));
    const g = gStr.split("").map(Number);
    const q = [];
    for (let i = 0; i < dStr.length; i++) {
      if (bits[i] === 1) {
        q.push("1");
        for (let j = 0; j < g.length; j++) bits[i + j] ^= g[j];
      } else {
        q.push("0");
      }
    }
    const rem = bits.slice(bits.length - r).join("");
    return { quotient: q.join(""), rem };
  }

  // Dual-switch topology helper (exact match to official diagram)
  // Switch 1 (Right): ports 1..6 -> A..F, port 7 -> Switch 2
  // Switch 2 (Left):  ports 10..15 -> G..L, port 8 -> Switch 1
  const SW_HOSTS = {
    A: { sw: 1, port: 1 },
    B: { sw: 1, port: 2 },
    C: { sw: 1, port: 3 },
    D: { sw: 1, port: 4 },
    E: { sw: 1, port: 5 },
    F: { sw: 1, port: 6 },
    G: { sw: 2, port: 10 },
    H: { sw: 2, port: 11 },
    I: { sw: 2, port: 12 },
    J: { sw: 2, port: 13 },
    K: { sw: 2, port: 14 },
    L: { sw: 2, port: 15 }
  };

  function simulateDualSwitches(events) {
    const t1 = {}; // mac -> { port, time }
    const t2 = {};
    const stepLogs = [];

    function sendFrame(src, dst, time) {
      const sInfo = SW_HOSTS[src];
      const dInfo = SW_HOSTS[dst];
      const out = { s1: null, s2: null }; // 'NEW:X,p' | 'EXISTS' | 'NA'

      if (sInfo.sw === 1) {
        // Arrives at Switch 1 on sInfo.port
        if (!t1[src]) {
          t1[src] = { port: sInfo.port, time };
          out.s1 = { status: "new", text: `${src},${sInfo.port}` };
        } else {
          out.s1 = { status: "exists", text: "exists" };
        }
        // Does Switch 1 forward to port 7 (Switch 2)?
        // Yes if dst not in t1 OR t1[dst].port === 7
        const crosses = !t1[dst] || t1[dst].port === 7;
        if (crosses) {
          if (!t2[src]) {
            t2[src] = { port: 8, time };
            out.s2 = { status: "new", text: `${src},8` };
          } else {
            out.s2 = { status: "exists", text: "exists" };
          }
        } else {
          out.s2 = { status: "na", text: "n/a" };
        }
      } else {
        // Arrives at Switch 2 on sInfo.port
        if (!t2[src]) {
          t2[src] = { port: sInfo.port, time };
          out.s2 = { status: "new", text: `${src},${sInfo.port}` };
        } else {
          out.s2 = { status: "exists", text: "exists" };
        }
        const crosses = !t2[dst] || t2[dst].port === 8;
        if (crosses) {
          if (!t1[src]) {
            t1[src] = { port: 7, time };
            out.s1 = { status: "new", text: `${src},7` };
          } else {
            out.s1 = { status: "exists", text: "exists" };
          }
        } else {
          out.s1 = { status: "na", text: "n/a" };
        }
      }
      return out;
    }

    events.forEach((ev, idx) => {
      const t = idx + 1;
      const fwd = sendFrame(ev.src, ev.dst, t);
      const rep = sendFrame(ev.dst, ev.src, t);
      stepLogs.push({ t, src: ev.src, dst: ev.dst, fwd, rep });
    });

    return { t1, t2, stepLogs };
  }

  function renderDualSwitchSvg() {
    const s2x = 185, s2y = 140;
    const s1x = 435, s1y = 140;
    const leftNodes = [
      ["G", 185, 38, 10, 198, 86],
      ["H", 285, 52, 11, 240, 96],
      ["I", 275, 232, 12, 236, 190],
      ["J", 185, 244, 13, 198, 196],
      ["K", 72, 206, 14, 122, 178],
      ["L", 72, 74, 15, 122, 102]
    ];
    const rightNodes = [
      ["A", 435, 38, 1, 448, 86],
      ["B", 548, 74, 2, 496, 102],
      ["C", 548, 206, 3, 496, 178],
      ["D", 435, 244, 4, 448, 196],
      ["E", 345, 232, 5, 382, 190],
      ["F", 345, 52, 6, 382, 96]
    ];

    const drawNodes = (list, sx, sy) =>
      list.map(([lbl, nx, ny, port, px, py]) => `
        <line x1="${sx}" y1="${sy}" x2="${nx}" y2="${ny}" stroke="#64748b" stroke-width="2.2"/>
        <text x="${px}" y="${py}" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">${port}</text>
        <rect x="${nx - 18}" y="${ny - 15}" width="36" height="30" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
        <text x="${nx}" y="${ny + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">${lbl}</text>
      `).join("");

    return `
      <svg viewBox="0 0 620 282" width="600" height="270" xmlns="http://www.w3.org/2000/svg">
        <line x1="${s2x}" y1="${s2y}" x2="${s1x}" y2="${s1y}" stroke="#0f172a" stroke-width="3.2"/>
        <text x="${s2x + 48}" y="${s2y - 10}" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">8</text>
        <text x="${s1x - 48}" y="${s1y - 10}" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">7</text>
        ${drawNodes(leftNodes, s2x, s2y)}
        ${drawNodes(rightNodes, s1x, s1y)}
        <rect x="${s2x - 36}" y="${s2y - 22}" width="72" height="44" rx="8" fill="#1e293b"/>
        <text x="${s2x}" y="${s2y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">交换机 2</text>
        <rect x="${s1x - 36}" y="${s1y - 22}" width="72" height="44" rx="8" fill="#1e293b"/>
        <text x="${s1x}" y="${s1y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">交换机 1</text>
      </svg>`;
  }

  // =========================================================================
  // 7 Interactive Problem Generators for Chapter 6
  // =========================================================================
  const PROBLEMS = {
    "2d_parity": {
      title: "二维奇偶校验（2D Parity）",
      hasPreset: true,
      presetLabel: "载入官网示例数据",
      generate(usePreset) {
        // Fig 1: 5 rows x 16 cols
        const g1 = usePreset
          ? [
              "1100010100000100",
              "0111011101011011",
              "1111111010100101",
              "1111011100101101",
              "0011010110010011"
            ].map(s => s.split("").map(Number))
          : randBitGrid(5, 16);
        const p1 = compute2DParity(g1);

        // Fig 2: 5x16 + parity, 1 flipped bit in payload
        const g2Base = usePreset
          ? [
              "0011110111001101",
              "0110111010000100",
              "1111101000011010",
              "0010101110010110",
              "1101011010011001"
            ].map(s => s.split("").map(Number))
          : randBitGrid(5, 16);
        const p2 = compute2DParity(g2Base);
        const flipCol2 = usePreset ? 9 : randInt(0, 15);
        const flipRow2 = usePreset ? 1 : randInt(0, 4);
        const g2Recv = g2Base.map(r => r.slice());
        g2Recv[flipRow2][flipCol2] ^= 1;

        // Fig 3: 5x16 + parity, 1 or 2 flipped bits
        const g3Base = randBitGrid(5, 16);
        const p3 = compute2DParity(g3Base);
        const twoFlips = usePreset ? true : Math.random() < 0.65;
        const g3Recv = g3Base.map(r => r.slice());
        const r3a = randInt(0, 4), c3a = randInt(0, 15);
        g3Recv[r3a][c3a] ^= 1;
        let r3b = r3a, c3b = c3a;
        if (twoFlips) {
          while (r3b === r3a && c3b === c3a) {
            r3b = randInt(0, 4);
            c3b = randInt(0, 15);
          }
          g3Recv[r3b][c3b] ^= 1;
        }

        const renderMat = (grid, par, showPar) => {
          const rowsHtml = grid.map((row, r) => {
            const left = row.slice(0, 8).join("");
            const right = row.slice(8).join("");
            return `<div><span class="mono">${left}  ${right}</span>${showPar ? ` <span class="mono" style="color:#2563eb;font-weight:700;">${par.rowP[r]}</span>` : ""}</div>`;
          }).join("");
          const botHtml = showPar
            ? `<div style="border-top:1px solid #cbd5e1;margin-top:3px;padding-top:3px;"><span class="mono" style="color:#2563eb;font-weight:700;">${par.colP.slice(0, 8).join("")}  ${par.colP.slice(8).join("")} ${par.corner}</span></div>`
            : "";
          return `<div style="display:inline-block;text-align:left;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;font-size:13.5px;line-height:1.6;">${rowsHtml}${botHtml}</div>`;
        };

        const diagramHtml = `
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;text-align:center;">
            <div>
              <div style="font-weight:700;margin-bottom:6px;color:#0f172a;">图 1（仅 5×16 载荷）</div>
              ${renderMat(g1, p1, false)}
            </div>
            <div>
              <div style="font-weight:700;margin-bottom:6px;color:#0f172a;">图 2（含偶校验位，恰有 1 比特翻转）</div>
              ${renderMat(g2Recv, p2, true)}
            </div>
            <div>
              <div style="font-weight:700;margin-bottom:6px;color:#0f172a;">图 3（含偶校验位，有 1 或 2 比特翻转）</div>
              ${renderMat(g3Recv, p3, true)}
            </div>
          </div>`;

        const colStr = p1.colP.join("");
        const rowStr = p1.rowP.join("");

        return {
          desc: "假定某分组载荷包含 10 个 8 比特字节，排列成 <b>5 行 × 16 列</b> 的二维比特矩阵，采用<b>偶校验（even parity）</b>方案（每行、每列中 1 的总个数含校验位均为偶数）。蓝色数字表示对应的行/列校验比特。",
          svg: diagramHtml,
          questions: [
            {
              prompt: "对于<b>图 1</b>，计算 16 列对应的二维偶校验比特，按从左到右拼接为 1 个 16 位二进制串（可不加空格）。",
              type: "text",
              placeholder: "例如 1000111001000100",
              check: (v) => normBits(v) === colStr,
              answerDisplay: colStr.slice(0, 8) + " " + colStr.slice(8),
              hint: "逐列统计 5 行中 1 的个数：奇数个 1 则该列偶校验位为 1，偶数个 1 则为 0。",
              solution: `图 1 的 16 列偶校验位自左至右为 <b><span class="mono">${colStr.slice(0, 8)} ${colStr.slice(8)}</span></b>。`
            },
            {
              prompt: "对于<b>图 1</b>，计算 5 行对应的二维偶校验比特，按从上到下拼接为 1 个 5 位二进制串。",
              type: "text",
              placeholder: "例如 11110",
              check: (v) => normBits(v) === rowStr,
              answerDisplay: rowStr,
              hint: "逐行统计 16 位中 1 的个数：奇数个 1 则行偶校验位为 1，偶数个 1 则为 0。",
              solution: `图 1 的 5 行偶校验位自上而下为 <b><span class="mono">${rowStr}</span></b>。`
            },
            {
              prompt: "对于<b>图 1</b>，计算第 1 问所得 16 位列校验行的偶校验比特（即右下角总校验位）。",
              type: "text",
              placeholder: "0 或 1",
              check: (v) => normBits(v) === String(p1.corner),
              answerDisplay: String(p1.corner),
              hint: "统计列校验行（或行校验列）中 1 的个数，使其总和为偶数。",
              solution: `列校验行中 1 的个数为 ${p1.colP.reduce((a, b) => a + b, 0)}，因此右下角偶校验位为 <b>${p1.corner}</b>（与行校验列的偶校验结果一致）。`
            },
            {
              prompt: "对于<b>图 2</b>，找出发生比特翻转的位置坐标（格式为 <code>列,行</code>，即 <code>x,y</code>，其中左上角第 1 列第 1 行为 <code>0,0</code>，列范围 0–15，行范围 0–4）。",
              type: "text",
              placeholder: "例如 9,1",
              check: (v) => {
                const m = String(v || "").trim().replace(/[()（）\s]/g, "").split(/[,，]/);
                return m.length === 2 && Number(m[0]) === flipCol2 && Number(m[1]) === flipRow2;
              },
              answerDisplay: `${flipCol2},${flipRow2}`,
              hint: "分别检查图 2 的 5 行和 16 列，找出唯一偶校验失败的行 y 与列 x。",
              solution: `在图 2 中，第 ${flipRow2} 行（0-based）与第 ${flipCol2} 列（0-based）的偶校验均失败，因此翻转比特坐标为 <b>(${flipCol2}, ${flipRow2})</b>。`
            },
            {
              prompt: "对于<b>图 3</b>，利用二维奇偶校验能否既<b>检测又唯一纠正</b>其中发生的比特翻转？",
              type: "yesno",
              check: (v) => checkYesNo(v, !twoFlips),
              answerDisplay: !twoFlips ? "是（Yes）" : "否（No）",
              hint: "检查图 3 中有多少行、多少列偶校验失败。单比特翻转总能定位纠正；双比特翻转可以检测，但无法唯一纠正。",
              solution: twoFlips
                ? `<b>否（No）</b>。图 3 中实际发生了 2 处比特翻转：(${c3a}, ${r3a}) 与 (${c3b}, ${r3b})。二维奇偶校验能检测到 2 比特差错，但无法唯一确定它们的准确位置以进行纠正。`
                : `<b>是（Yes）</b>。图 3 中仅发生了 1 处比特翻转：(${c3a}, ${r3a})，恰有 1 行 1 列校验出错，因此既可检测又可精确纠正。`
            }
          ]
        };
      }
    },

    CRC: {
      title: "循环冗余检测（CRC）",
      hasPreset: true,
      presetLabel: "载入官网示例数据",
      generate(usePreset) {
        const gList = ["1001", "1011", "1101", "10011"];
        const G = usePreset ? "1001" : pick(gList);
        const r = G.length - 1;
        const dLen = usePreset ? 8 : (r === 3 ? 8 : 10);
        const D = usePreset
          ? "10011100"
          : "1" + Array.from({ length: dLen - 1 }, () => randInt(0, 1)).join("");
        const { quotient, rem } = crcCompute(D, G);
        const padded = D + "0".repeat(r);
        const frame = D + rem;

        const svg = `
          <svg viewBox="0 0 540 130" width="520" height="125" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="18" width="230" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
            <text x="135" y="36" text-anchor="middle" font-size="12" fill="#1d4ed8" font-weight="700">数据载荷 D（${D.length} 比特）</text>
            <text x="135" y="54" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#0f172a">${D}</text>

            <rect x="256" y="18" width="110" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
            <text x="311" y="36" text-anchor="middle" font-size="12" fill="#b45309" font-weight="700">CRC 校验位 R（${r} 比特）</text>
            <text x="311" y="54" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#92400e">${"?".repeat(r)}</text>

            <rect x="384" y="18" width="136" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
            <text x="452" y="36" text-anchor="middle" font-size="12" fill="#15803d" font-weight="700">生成多项式 G（${G.length} 比特）</text>
            <text x="452" y="54" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#0f172a">${G}</text>

            <text x="270" y="96" text-anchor="middle" font-size="13.5" fill="#334155">计算公式：R = remainder( D · 2<tspan dy="-4" font-size="11">${r}</tspan><tspan dy="4"> / G )（模 2 除法）</tspan></text>
            <text x="270" y="118" text-anchor="middle" font-size="13" font-family="monospace" fill="#475569">被除数 D·2^${r} = ${padded}</text>
          </svg>`;

        return {
          desc: `考虑教材 6.2.3 节的循环冗余检测（CRC）算法。给定 ${G.length} 比特生成多项式 <b>G = <span class="mono">${G}</span></b>（因此校验位长度 <b><i>r</i> = ${r}</b>），数据载荷为 <b>D = <span class="mono">${D}</span></b>。`,
          svg,
          questions: [
            {
              prompt: `求与数据载荷 D 对应的 ${r} 比特 CRC 校验码 <b>R</b>（二进制串，需保留前导 0）。`,
              type: "text",
              placeholder: `请输入 ${r} 位二进制数`,
              check: (v) => normBits(v) === rem,
              answerDisplay: rem,
              hint: `先在 D 末尾补 ${r} 个 0 得到 ${padded}，再用模 2 长除法（逐位异或 XOR，不借位）除以 G = ${G}，取最后 ${r} 位余数。`,
              solution: `将 <span class="mono">${padded}</span> 以模 2 除法除以 <span class="mono">${G}</span>，得商 <span class="mono">${quotient}</span>，${r} 比特余数 <b>R = <span class="mono">${rem}</span></b>。`
            },
            {
              prompt: `发送端最终在链路上传输的完整 ${D.length + r} 比特帧（即 D 与 R 拼接）是什么？`,
              type: "text",
              placeholder: `请输入 ${D.length + r} 位二进制串`,
              check: (v) => normBits(v) === frame,
              answerDisplay: frame,
              hint: "将原始数据载荷 D 直接拼接在 CRC 余数 R 之前即可。",
              solution: `完整发送帧为 D || R = <b><span class="mono">${frame}</span></b>（接收端用该帧除以 G = <span class="mono">${G}</span>，若无差错则余数必为 ${"0".repeat(r)}）。`
            }
          ]
        };
      }
    },

    aloha: {
      title: "ALOHA 随机接入协议效率",
      hasPreset: false,
      generate() {
        const N = randInt(3, 8);
        const p = Number((randInt(10, 40) / 100).toFixed(2));
        const pSingleSlotted = p * Math.pow(1 - p, N - 1);
        const effSlotted = N * pSingleSlotted;
        const pOptSlotted = 1 / N;
        const effPure = N * p * Math.pow(1 - p, 2 * (N - 1));
        const pOptPure = 1 / (2 * N - 1);

        // Build SVG plot of Slotted vs Pure ALOHA efficiency for current N
        const W = 500, H = 200, padL = 46, padR = 20, padT = 20, padB = 34;
        const pw = W - padL - padR, ph = H - padT - padB;
        const maxY = 0.5;
        const ptsS = [], ptsP = [];
        for (let i = 0; i <= 100; i++) {
          const xVal = i / 100;
          const yS = N * xVal * Math.pow(1 - xVal, N - 1);
          const yP = N * xVal * Math.pow(1 - xVal, 2 * (N - 1));
          const sx = padL + xVal * pw;
          const syS = padT + ph - (Math.min(yS, maxY) / maxY) * ph;
          const syP = padT + ph - (Math.min(yP, maxY) / maxY) * ph;
          ptsS.push(`${sx.toFixed(1)},${syS.toFixed(1)}`);
          ptsP.push(`${sx.toFixed(1)},${syP.toFixed(1)}`);
        }
        const curX = padL + p * pw;

        const svg = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <line x1="${padL}" y1="${padT + ph}" x2="${W - padR}" y2="${padT + ph}" stroke="#334155" stroke-width="1.5"/>
            <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}" stroke="#334155" stroke-width="1.5"/>
            <line x1="${curX.toFixed(1)}" y1="${padT}" x2="${curX.toFixed(1)}" y2="${padT + ph}" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.5"/>
            <polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="${ptsS.join(" ")}"/>
            <polyline fill="none" stroke="#ea580c" stroke-width="2.5" points="${ptsP.join(" ")}"/>
            <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12" fill="#334155">传输概率 p（虚线标注当前 p = ${p}）</text>
            <text x="14" y="${H / 2}" text-anchor="middle" font-size="12" fill="#334155" transform="rotate(-90 14 ${H / 2})">信道效率</text>
            <text x="${padL - 6}" y="${padT + 6}" text-anchor="end" font-size="11" fill="#64748b">0.50</text>
            <text x="${padL - 6}" y="${padT + ph / 2 + 4}" text-anchor="end" font-size="11" fill="#64748b">0.25</text>
            <text x="${padL - 6}" y="${padT + ph + 4}" text-anchor="end" font-size="11" fill="#64748b">0</text>
            <rect x="${W - 185}" y="${padT + 4}" width="160" height="44" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
            <line x1="${W - 175}" y1="${padT + 19}" x2="${W - 150}" y2="${padT + 19}" stroke="#2563eb" stroke-width="2.5"/>
            <text x="${W - 144}" y="${padT + 23}" font-size="11.5" fill="#1e293b">时隙 ALOHA (N=${N})</text>
            <line x1="${W - 175}" y1="${padT + 37}" x2="${W - 150}" y2="${padT + 37}" stroke="#ea580c" stroke-width="2.5"/>
            <text x="${W - 144}" y="${padT + 41}" font-size="11.5" fill="#1e293b">纯 ALOHA (N=${N})</text>
          </svg>`;

        return {
          desc: `假定广播信道上有 <b><i>N</i> = ${N}</b> 个活跃节点，每个节点都有无穷多固定长度的帧待发送，且每个节点以概率 <b><i>p</i> = ${p}</b> 尝试发送帧。请计算下列各指标（保留 2–3 位小数即可）。`,
          svg,
          questions: [
            {
              prompt: `在<b>时隙 ALOHA</b> 协议下，某个特定节点（例如节点 1）在任意给定单个时隙中成功传输的概率是多少？`,
              type: "text",
              placeholder: "例如 0.08",
              check: (v) => checkNumeric(v, pSingleSlotted, 0.03, 0.01),
              answerDisplay: String(fmtFixed(pSingleSlotted, 4)),
              hint: "特定节点成功 = 该节点发送（概率 p）且其余 N−1 个节点均不发送（概率 (1−p)^(N−1)）。",
              solution: `单个特定节点成功概率 = <i>p</i>(1 − <i>p</i>)<sup><i>N</i>−1</sup> = ${p} × ${(1 - p).toFixed(2)}<sup>${N - 1}</sup> ≈ <b>${fmtFixed(pSingleSlotted, 4)}</b>。`
            },
            {
              prompt: `在<b>时隙 ALOHA</b> 协议下，当 <i>p</i> = ${p} 时，该 ${N} 节点系统的总效率是多少？`,
              type: "text",
              placeholder: "例如 0.35",
              check: (v) => checkNumeric(v, effSlotted, 0.03, 0.01),
              answerDisplay: String(fmtFixed(effSlotted, 4)),
              hint: "N 个节点成功事件互斥，总效率 = N · p(1−p)^(N−1)。",
              solution: `时隙 ALOHA 总效率 = <i>N</i> · <i>p</i>(1 − <i>p</i>)<sup><i>N</i>−1</sup> = ${N} × ${fmtFixed(pSingleSlotted, 4)} ≈ <b>${fmtFixed(effSlotted, 4)}</b>。`
            },
            {
              prompt: `对于 <i>N</i> = ${N} 个节点，使<b>时隙 ALOHA</b> 效率达到最大值的最优传输概率 <i>p</i>* 是多少？`,
              type: "text",
              placeholder: "例如 0.25",
              check: (v) => checkNumeric(v, pOptSlotted, 0.03, 0.01),
              answerDisplay: String(fmtFixed(pOptSlotted, 4)),
              hint: "对 Np(1−p)^(N−1) 求导并令导数为 0，解得 p* = 1/N。",
              solution: `时隙 ALOHA 最优概率 <i>p</i>* = 1 / <i>N</i> = 1 / ${N} ≈ <b>${fmtFixed(pOptSlotted, 4)}</b>。`
            },
            {
              prompt: `在<b>纯 ALOHA</b> 协议下，当 <i>p</i> = ${p} 时，该 ${N} 节点系统的总效率是多少？`,
              type: "text",
              placeholder: "例如 0.16",
              check: (v) => checkNumeric(v, effPure, 0.03, 0.01),
              answerDisplay: String(fmtFixed(effPure, 4)),
              hint: "纯 ALOHA 易损期长度为 2 个帧时间，总效率公式为 N · p(1−p)^(2(N−1))。",
              solution: `纯 ALOHA 总效率 = <i>N</i> · <i>p</i>(1 − <i>p</i>)<sup>2(<i>N</i>−1)</sup> = ${N} × ${p} × ${(1 - p).toFixed(2)}<sup>${2 * (N - 1)}</sup> ≈ <b>${fmtFixed(effPure, 4)}</b>。`
            },
            {
              prompt: `对于 <i>N</i> = ${N} 个节点，使<b>纯 ALOHA</b> 效率达到最大值的最优传输概率 <i>p</i>* 是多少？`,
              type: "text",
              placeholder: "例如 0.11",
              check: (v) => checkNumeric(v, pOptPure, 0.03, 0.01),
              answerDisplay: String(fmtFixed(pOptPure, 4)),
              hint: "对 Np(1−p)^(2N−2) 求导并令导数为 0，解得 p* = 1 / (2N − 1)。",
              solution: `纯 ALOHA 最优概率 <i>p</i>* = 1 / (2<i>N</i> − 1) = 1 / ${2 * N - 1} ≈ <b>${fmtFixed(pOptPure, 4)}</b>。`
            }
          ]
        };
      }
    },

    collisions: {
      title: "多路访问协议碰撞分析",
      hasPreset: true,
      presetLabel: "载入官网示例数据",
      generate(usePreset) {
        let times;
        if (usePreset) {
          times = [0.1, 0.6, 0.8, 1.5, 2.3, 2.7, 2.9, 3.7, 4.8];
        } else {
          const count = randInt(7, 9);
          const pool = new Set();
          while (pool.size < count) {
            pool.add(Number((randInt(1, 58) / 10).toFixed(1)));
          }
          times = Array.from(pool).sort((a, b) => a - b);
        }

        // Pure ALOHA: frame i sent on [t_i, t_i + 1). Collides iff exists j != i with |t_i - t_j| < 1
        const pureCollided = times.map((t, i) =>
          times.some((t2, j) => i !== j && Math.abs(t - t2) < 1 - 1e-9)
        );
        const pureColCount = pureCollided.filter(Boolean).length;
        const pureOkCount = times.length - pureColCount;

        // Slotted ALOHA: arrival in [m, m+1) transmitted in slot m+1 -> [m+1, m+2)
        const slotMap = {};
        times.forEach((t, idx) => {
          const slot = Math.floor(t + 1e-9) + 1;
          if (!slotMap[slot]) slotMap[slot] = [];
          slotMap[slot].push(idx);
        });
        const slottedCollided = times.map((t) => {
          const slot = Math.floor(t + 1e-9) + 1;
          return slotMap[slot].length > 1;
        });
        const slottedColCount = slottedCollided.filter(Boolean).length;
        const slottedOkCount = times.length - slottedColCount;

        const maxT = Math.ceil(times[times.length - 1]) + 2;
        const W = 560, H = 135, padL = 30, padR = 20;
        const scale = (W - padL - padR) / maxT;

        let ticks = "";
        for (let k = 0; k <= maxT; k++) {
          const x = padL + k * scale;
          ticks += `<line x1="${x}" y1="24" x2="${x}" y2="98" stroke="#e2e8f0" stroke-dasharray="3 3"/>`;
          ticks += `<line x1="${x}" y1="94" x2="${x}" y2="102" stroke="#334155" stroke-width="1.5"/>`;
          ticks += `<text x="${x}" y="118" text-anchor="middle" font-size="12" fill="#334155">${k}</text>`;
        }
        const arrows = times.map((t, idx) => {
          const x = padL + t * scale;
          const yTop = idx % 2 === 0 ? 34 : 52;
          return `
            <line x1="${x.toFixed(1)}" y1="${yTop}" x2="${x.toFixed(1)}" y2="94" stroke="#2563eb" stroke-width="2"/>
            <circle cx="${x.toFixed(1)}" cy="94" r="3.5" fill="#2563eb"/>
            <text x="${x.toFixed(1)}" y="${yTop - 5}" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">${t}</text>`;
        }).join("");

        const svg = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            ${ticks}
            <line x1="${padL}" y1="98" x2="${W - padR}" y2="98" stroke="#0f172a" stroke-width="2"/>
            ${arrows}
            <text x="${W / 2}" y="132" text-anchor="middle" font-size="11.5" fill="#64748b">时间轴 t（每个分组传输耗时恰好为 1 个时间单位）</text>
          </svg>`;

        const cmpAns = slottedOkCount > pureOkCount ? "时隙 ALOHA 更多" : slottedOkCount < pureOkCount ? "纯 ALOHA 更多" : "两者相等";

        return {
          desc: `如下图所示，共有 <b>${times.length}</b> 个分组分别在时刻 <b><i>t</i> = &lt;${times.join(", ")}&gt;</b> 到达不同的多路访问节点准备发送，每个分组的传输时长恰好为 <b>1 个时间单位</b>（忽略传播时延）。假设在时隙 ALOHA 中，落在区间 [<i>m</i>, <i>m</i>+1) 内到达的分组会在下一个整数时隙起点 <i>t</i> = <i>m</i>+1 开始发送。`,
          svg,
          questions: [
            {
              prompt: "在<b>纯 ALOHA</b> 协议下，这批分组中共有多少个分组发生了<b>碰撞</b>？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, pureColCount, 0.001, 0.001),
              answerDisplay: String(pureColCount),
              hint: "在纯 ALOHA 中，只要某个分组与相邻到达的另一分组时间间隔严格小于 1，两者在传输区间 [t, t+1) 上就会重叠并碰撞。",
              solution: `纯 ALOHA 下发生碰撞的分组到达时刻为：${times.filter((_, i) => pureCollided[i]).join(", ") || "无"}，共 <b>${pureColCount}</b> 个。`
            },
            {
              prompt: "在<b>纯 ALOHA</b> 协议下，共有多少个分组<b>成功传输</b>（未发生碰撞）？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, pureOkCount, 0.001, 0.001),
              answerDisplay: String(pureOkCount),
              hint: "成功分组数 = 总分组数 − 碰撞分组数。",
              solution: `纯 ALOHA 下成功传输的分组到达时刻为：${times.filter((_, i) => !pureCollided[i]).join(", ") || "无"}，共 <b>${pureOkCount}</b> 个。`
            },
            {
              prompt: "在<b>时隙 ALOHA</b> 协议下，共有多少个分组发生了<b>碰撞</b>？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, slottedColCount, 0.001, 0.001),
              answerDisplay: String(slottedColCount),
              hint: "统计每个单位区间 [0,1)、[1,2)、[2,3)... 内到达的分组数：若某区间内有 ≥2 个分组，则它们在下一整数时隙同时发送并全部碰撞。",
              solution: `时隙 ALOHA 下落入同一时隙（≥2 个分组）而碰撞的分组共 <b>${slottedColCount}</b> 个（对应到达时刻：${times.filter((_, i) => slottedCollided[i]).join(", ") || "无"}）。`
            },
            {
              prompt: "在<b>时隙 ALOHA</b> 协议下，共有多少个分组<b>成功传输</b>？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, slottedOkCount, 0.001, 0.001),
              answerDisplay: String(slottedOkCount),
              hint: "恰有 1 个分组落入的单位区间，在下一时隙均可无碰撞成功发送。",
              solution: `时隙 ALOHA 下成功传输的分组共 <b>${slottedOkCount}</b> 个（对应到达时刻：${times.filter((_, i) => !slottedCollided[i]).join(", ") || "无"}）。`
            },
            {
              prompt: "对于当前这组到达序列，纯 ALOHA 与时隙 ALOHA 哪种协议成功传输的分组更多？",
              type: "choice",
              choices: ["时隙 ALOHA 更多", "纯 ALOHA 更多", "两者相等"],
              check: (v) => v === cmpAns,
              answerDisplay: cmpAns,
              hint: "比较第 2 问与第 4 问的成功传输分组数。",
              solution: `纯 ALOHA 成功 ${pureOkCount} 个，时隙 ALOHA 成功 ${slottedOkCount} 个，因此答案为 <b>${cmpAns}</b>。`
            }
          ]
        };
      }
    },

    link_layer_addressing: {
      title: "链路层与网络层寻址及转发",
      hasPreset: true,
      presetLabel: "载入官网示例数据",
      generate(usePreset) {
        const A = usePreset
          ? { name: "A", ip: "128.119.199.101", mac: "AA-11-22-33-44-55" }
          : { name: "A", ip: `128.119.199.${randInt(10, 99)}`, mac: randMac() };
        const B = usePreset
          ? { name: "B", ip: "128.119.199.198", mac: "5C-38-47-2F-3C-31" }
          : { name: "B", ip: `128.119.199.${randInt(110, 220)}`, mac: randMac() };
        const R1 = usePreset
          ? { name: "R(左口)", ip: "128.119.199.1", mac: "CE-D3-6C-3B-B8-7F" }
          : { name: "R(左口)", ip: "128.119.199.1", mac: randMac() };
        const R2 = usePreset
          ? { name: "R(右口)", ip: "128.119.125.1", mac: "04-20-97-2D-AC-9C" }
          : { name: "R(右口)", ip: "128.119.125.1", mac: randMac() };
        const C = usePreset
          ? { name: "C", ip: "128.119.125.64", mac: "1D-D5-4A-8D-A6-FA" }
          : { name: "C", ip: `128.119.125.${randInt(10, 99)}`, mac: randMac() };
        const D = usePreset
          ? { name: "D", ip: "128.119.125.188", mac: "9A-7B-5C-3D-1E-2F" }
          : { name: "D", ip: `128.119.125.${randInt(110, 220)}`, mac: randMac() };

        // Pick direction: right-to-left (C/D -> A/B) or left-to-right (A/B -> C/D)
        const dirR2L = usePreset ? true : Math.random() < 0.5;
        const src = dirR2L ? (usePreset ? C : pick([C, D])) : pick([A, B]);
        const dst = dirR2L ? (usePreset ? B : pick([A, B])) : pick([C, D]);
        const ptStart = src.name === "A" ? 1 : src.name === "B" ? 2 : src.name === "D" ? 5 : 6;
        const ptSameSw = dirR2L ? 4 : 3;
        const ptAfterR = dirR2L ? 3 : 4;
        const firstHopDstMac = dirR2L ? R2.mac : R1.mac;
        const secondHopSrcMac = dirR2L ? R1.mac : R2.mac;

        const svg = `
          <svg viewBox="0 0 620 245" width="600" height="238" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="10" width="235" height="225" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="5 4"/>
            <text x="125" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">左子网 128.119.199.0/24</text>
            <rect x="377" y="10" width="235" height="225" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="5 4"/>
            <text x="494" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">右子网 128.119.125.0/24</text>

            <!-- Links -->
            <line x1="88" y1="68" x2="178" y2="122" stroke="#475569" stroke-width="2.2"/>
            <line x1="88" y1="178" x2="178" y2="122" stroke="#475569" stroke-width="2.2"/>
            <line x1="178" y1="122" x2="310" y2="122" stroke="#2563eb" stroke-width="2.6"/>
            <line x1="310" y1="122" x2="442" y2="122" stroke="#2563eb" stroke-width="2.6"/>
            <line x1="442" y1="122" x2="532" y2="68" stroke="#475569" stroke-width="2.2"/>
            <line x1="442" y1="122" x2="532" y2="178" stroke="#475569" stroke-width="2.2"/>

            <!-- Observation Points 1..6 -->
            ${[[133, 94, "1"], [133, 152, "2"], [244, 108, "3"], [376, 108, "4"], [487, 94, "5"], [487, 152, "6"]].map(([x, y, n]) => `
              <circle cx="${x}" cy="${y}" r="11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
              <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">${n}</text>
            `).join("")}

            <!-- Hosts -->
            ${[[A, 68, 68], [B, 68, 178], [D, 552, 68], [C, 552, 178]].map(([h, x, y]) => `
              <rect x="${x - 54}" y="${y - 26}" width="108" height="52" rx="7" fill="${h.name === src.name ? '#dbeafe' : h.name === dst.name ? '#dcfce7' : '#fff'}" stroke="${h.name === src.name ? '#2563eb' : h.name === dst.name ? '#16a34a' : '#64748b'}" stroke-width="1.8"/>
              <text x="${x}" y="${y - 10}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">主机 ${h.name}</text>
              <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#1e40af">${h.ip}</text>
              <text x="${x}" y="${y + 18}" text-anchor="middle" font-size="8.8" font-family="monospace" fill="#334155">${h.mac}</text>
            `).join("")}

            <!-- Switches -->
            <rect x="150" y="104" width="56" height="36" rx="7" fill="#334155"/>
            <text x="178" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">交换机 S1</text>
            <rect x="414" y="104" width="56" height="36" rx="7" fill="#334155"/>
            <text x="442" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">交换机 S2</text>

            <!-- Router -->
            <circle cx="310" cy="122" r="24" fill="#1e293b"/>
            <text x="310" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">路由器 R</text>
            <rect x="248" y="154" width="124" height="72" rx="6" fill="#fff" stroke="#cbd5e1"/>
            <text x="310" y="170" text-anchor="middle" font-size="9.2" font-family="monospace" fill="#1e40af">左: ${R1.ip}</text>
            <text x="310" y="182" text-anchor="middle" font-size="8.6" font-family="monospace" fill="#334155">${R1.mac}</text>
            <text x="310" y="200" text-anchor="middle" font-size="9.2" font-family="monospace" fill="#1e40af">右: ${R2.ip}</text>
            <text x="310" y="212" text-anchor="middle" font-size="8.6" font-family="monospace" fill="#334155">${R2.mac}</text>
          </svg>`;

        return {
          desc: `考虑下图所示的网络，其中两台交换机分别连接两个子网，中间由路由器 R 互联。现在<b>主机 ${src.name}</b> 向 <b>主机 ${dst.name}</b> 发送一个 IP 数据报（假设所有 ARP 表均已完备）。请回答该数据报经过图中各观测点（黄色圆圈 1–6）时的地址信息。`,
          svg,
          questions: [
            {
              prompt: `在观测点 <b>${ptStart}</b> 处，封装该数据报的以太网帧的<b>源 MAC 地址</b>是什么？`,
              type: "text",
              placeholder: "例如 XX-XX-XX-XX-XX-XX",
              check: (v) => normAddr(v) === src.mac,
              answerDisplay: src.mac,
              hint: `观测点 ${ptStart} 紧邻发送主机 ${src.name}。`,
              solution: `源 MAC 地址为主机 ${src.name} 的 MAC 地址：<b><span class="mono">${src.mac}</span></b>。`
            },
            {
              prompt: `在观测点 <b>${ptStart}</b> 处，该以太网帧的<b>目的 MAC 地址</b>是什么？`,
              type: "text",
              placeholder: "例如 XX-XX-XX-XX-XX-XX",
              check: (v) => normAddr(v) === firstHopDstMac,
              answerDisplay: firstHopDstMac,
              hint: "目的主机在另一子网，因此主机必须把帧发往本子网默认网关（路由器 R 靠近本子网的接口）。",
              solution: `目的主机 ${dst.name} 与 ${src.name} 不在同一子网，故第一跳目的 MAC 为路由器面向本子网的接口 MAC：<b><span class="mono">${firstHopDstMac}</span></b>。`
            },
            {
              prompt: `在观测点 <b>${ptStart}</b> 处，该帧中封装的 IP 数据报的<b>源 IP 地址</b>是什么？`,
              type: "text",
              placeholder: "例如 128.119.x.x",
              check: (v) => String(v || "").trim() === src.ip,
              answerDisplay: src.ip,
              hint: `源 IP 地址始终为发送主机 ${src.name} 的 IP 地址。`,
              solution: `源 IP 地址为主机 ${src.name} 的 IP：<b><span class="mono">${src.ip}</span></b>。`
            },
            {
              prompt: `在观测点 <b>${ptStart}</b> 处，该帧中封装的 IP 数据报的<b>目的 IP 地址</b>是什么？`,
              type: "text",
              placeholder: "例如 128.119.x.x",
              check: (v) => String(v || "").trim() === dst.ip,
              answerDisplay: dst.ip,
              hint: `目的 IP 地址始终为最终接收主机 ${dst.name} 的 IP 地址。`,
              solution: `目的 IP 地址为主机 ${dst.name} 的 IP：<b><span class="mono">${dst.ip}</span></b>。`
            },
            {
              prompt: `帧经过本子网交换机到达观测点 <b>${ptSameSw}</b> 时，源 MAC 地址和目的 MAC 地址会发生变化吗？`,
              type: "yesno",
              check: (v) => checkYesNo(v, false),
              answerDisplay: "否（No）",
              hint: "链路层交换机是透明的二层设备，只查表转发帧，不修改帧头中的 MAC 地址。",
              solution: "<b>否（No）</b>。交换机工作在链路层，透明转发帧，不会修改源或目的 MAC 地址。"
            },
            {
              prompt: `数据报经过路由器 R 转发到达观测点 <b>${ptAfterR}</b> 时，源 MAC 地址和目的 MAC 地址会发生变化吗？`,
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "路由器工作在网络层，会拆封旧帧并在出接口子网重新封装新以太网帧。",
              solution: "<b>是（Yes）</b>。路由器跨越了不同子网，会用出接口的 MAC 作为新源 MAC、下一跳（此处即目标主机）的 MAC 作为新目的 MAC 重新封装帧。"
            },
            {
              prompt: `在观测点 <b>${ptAfterR}</b> 处，新以太网帧的<b>源 MAC 地址</b>是什么？`,
              type: "text",
              placeholder: "例如 XX-XX-XX-XX-XX-XX",
              check: (v) => normAddr(v) === secondHopSrcMac,
              answerDisplay: secondHopSrcMac,
              hint: `观测点 ${ptAfterR} 位于路由器 R 面向目标子网的一侧。`,
              solution: `源 MAC 地址更新为路由器面向目标子网的接口 MAC：<b><span class="mono">${secondHopSrcMac}</span></b>。`
            },
            {
              prompt: `在观测点 <b>${ptAfterR}</b> 处，新以太网帧的<b>目的 MAC 地址</b>是什么？`,
              type: "text",
              placeholder: "例如 XX-XX-XX-XX-XX-XX",
              check: (v) => normAddr(v) === dst.mac,
              answerDisplay: dst.mac,
              hint: `目标主机 ${dst.name} 就在该直连子网内。`,
              solution: `目的 MAC 地址更新为最终目标主机 ${dst.name} 的 MAC 地址：<b><span class="mono">${dst.mac}</span></b>。`
            }
          ]
        };
      }
    },

    learning_switch_basic: {
      title: "自学习交换机基础（Learning Switches - Basic）",
      hasPreset: true,
      presetLabel: "载入官网示例数据",
      generate(usePreset) {
        let events;
        if (usePreset) {
          events = [
            { src: "I", dst: "J" },
            { src: "C", dst: "D" },
            { src: "L", dst: "A" },
            { src: "H", dst: "D" }
          ];
        } else {
          const left = ["G", "H", "I", "J", "K", "L"];
          const right = ["A", "B", "C", "D", "E", "F"];
          const all = left.concat(right);
          // Ensure varied events: 1 within S2, 1 within S1, 2 cross-switch
          const l1 = pick(left), l2 = pick(left.filter(x => x !== l1));
          const r1 = pick(right), r2 = pick(right.filter(x => x !== r1));
          const x1 = pick(left), y1 = pick(right);
          const x2 = pick(left.filter(x => x !== x1)), y2 = r2; // reuse r2 to test 'exists'
          events = [
            { src: l1, dst: l2 },
            { src: r1, dst: r2 },
            { src: x1, dst: y1 },
            { src: x2, dst: y2 }
          ];
        }

        const sim = simulateDualSwitches(events);
        const evListHtml = events.map((e, i) => `<li><b>t = ${i + 1}</b>：${e.src} → ${e.dst}（随后 ${e.dst} 立即回复 ${e.src}）</li>`).join("");

        const normSwAns = (s) => {
          const t = String(s || "").trim().toLowerCase().replace(/\s+/g, "").replace(/，/g, ",");
          if (["na", "n/a", "无", "未收到", "不经过"].includes(t)) return "n/a";
          if (["exists", "exist", "已存在", "已有"].includes(t)) return "exists";
          return t.toUpperCase();
        };

        const qs = [];
        sim.stepLogs.forEach((log) => {
          // For each step t=1..4, ask Switch 1 & Switch 2 learning for src->dst and dst->src
          const items = [
            { swName: "交换机 1", role: `源帧 (${log.src}→${log.dst})`, res: log.fwd.s1 },
            { swName: "交换机 1", role: `回复帧 (${log.dst}→${log.src})`, res: log.rep.s1 },
            { swName: "交换机 2", role: `源帧 (${log.src}→${log.dst})`, res: log.fwd.s2 },
            { swName: "交换机 2", role: `回复帧 (${log.dst}→${log.src})`, res: log.rep.s2 }
          ];
          // Include 2 key questions per step (total 8 questions) covering all interesting behaviors
          const picks = [items[0], items[1], items[2], items[3]];
          picks.forEach((it, idx) => {
            // Keep all 4 for t=1 and t=4, and 2 for t=2 and t=3 -> 12 questions? Better: keep 2 per step (8 questions) or all 12? Let's keep 8 well-selected questions:
            if ((log.t === 1 && (idx === 0 || idx === 1 || idx === 2)) ||
                (log.t === 2 && (idx === 0 || idx === 3)) ||
                (log.t === 3 && (idx === 0 || idx === 3)) ||
                (log.t === 4 && (idx === 1 || idx === 2))) {
              const expected = it.res.text;
              qs.push({
                prompt: `在 <b>t = ${log.t}</b> 时刻，当 <b>${it.role}</b> 传输时，<b>${it.swName}</b> 转发表新增的表项是什么？（格式：<code>主机字母,端口号</code>，如 <code>I,7</code>；若未收到该帧填 <code>n/a</code>；若表项已存在填 <code>exists</code>）`,
                type: "text",
                placeholder: "例如 I,7 或 n/a 或 exists",
                check: (v) => normSwAns(v) === normSwAns(expected),
                answerDisplay: expected,
                hint: `先判断该帧是否会到达${it.swName}（同侧交换机已学到目的端口时会过滤而不跨链路转发）；若到达，再看源主机是否已在${it.swName}表中。`,
                solution: expected === "n/a"
                  ? `t = ${log.t} 时，${it.swName} <b>未观察到</b> ${it.role}（已被对侧交换机本地过滤转发），故填 <b>n/a</b>。`
                  : expected === "exists"
                  ? `t = ${log.t} 时，${it.swName} 收到 ${it.role}，但该源主机的表项<b>此前已存在于表中</b>，故无需新增，填 <b>exists</b>。`
                  : `t = ${log.t} 时，${it.swName} 收到 ${it.role}，学习并新增表项 <b>(${expected})</b>。`
              });
            }
          });
        });

        return {
          desc: `下图展示了由两台自学习以太网交换机互联的 12 台主机（A–L）。在 <i>t</i> = 0 时两台交换机的转发表均为空。随后在 <i>t</i> = 1, 2, 3, 4 时刻依次发生如下通信（每次发送后，目的主机都会在同一时刻内立即回复一帧）：<ul style="margin:6px 0 0;padding-left:20px;">${evListHtml}</ul>`,
          svg: renderDualSwitchSvg(),
          questions: qs
        };
      }
    },

    learning_switch: {
      title: "自学习交换机进阶（逆向推断通信节点）",
      hasPreset: false,
      generate() {
        const left = ["G", "H", "I", "J", "K", "L"];
        const right = ["A", "B", "C", "D", "E", "F"];
        const all = left.concat(right);

        // Generate 6 distinct transmission events
        const events = [];
        for (let i = 0; i < 6; i++) {
          const s = pick(all);
          const d = pick(all.filter(x => x !== s));
          events.push({ src: s, dst: d });
        }

        const sim = simulateDualSwitches(events);

        // Build HTML tables of Switch 1 and Switch 2 showing (MAC, Port, Learned at t)
        const buildTable = (title, tbl) => {
          const rows = Object.entries(tbl)
            .sort((a, b) => a[1].time - b[1].time || a[0].localeCompare(b[0]))
            .map(([mac, info]) => `<tr><td style="padding:4px 10px;border:1px solid #cbd5e1;font-weight:700;">${mac}</td><td style="padding:4px 10px;border:1px solid #cbd5e1;">${info.port}</td><td style="padding:4px 10px;border:1px solid #cbd5e1;color:#2563eb;font-weight:700;">t = ${info.time}</td></tr>`)
            .join("");
          return `
            <div style="min-width:220px;">
              <div style="font-weight:700;margin-bottom:4px;color:#0f172a;">${title} 转发表</div>
              <table style="width:100%;border-collapse:collapse;font-size:13px;background:#fff;">
                <thead><tr style="background:#f1f5f9;"><th style="padding:4px 10px;border:1px solid #cbd5e1;">MAC</th><th style="padding:4px 10px;border:1px solid #cbd5e1;">端口</th><th style="padding:4px 10px;border:1px solid #cbd5e1;">学习时刻</th></tr></thead>
                <tbody>${rows || '<tr><td colspan="3" style="padding:6px;border:1px solid #cbd5e1;">（空）</td></tr>'}</tbody>
              </table>
            </div>`;
        };

        const visual = `
          <div>
            ${renderDualSwitchSvg()}
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:20px;margin-top:10px;">
              ${buildTable("交换机 2（左侧）", sim.t2)}
              ${buildTable("交换机 1（右侧）", sim.t1)}
            </div>
          </div>`;

        // For each t = 1..6, deduce which node(s) newly appeared in t1 or t2 at time t
        const deduced = [];
        for (let t = 1; t <= 6; t++) {
          const set = new Set();
          Object.entries(sim.t1).forEach(([mac, info]) => { if (info.time === t) set.add(mac); });
          Object.entries(sim.t2).forEach(([mac, info]) => { if (info.time === t) set.add(mac); });
          const sorted = Array.from(set).sort();
          deduced.push({ t, nodes: sorted, ans: sorted.length ? sorted.join(",") : "n/a", actual: events[t - 1] });
        }

        // Pick 4 time steps to ask (t=2, 3, 4, 5 or 1, 3, 4, 6)
        const askSteps = [1, 2, 3, 4, 5, 6].slice(1, 5);
        const normNodes = (s) => {
          const t = String(s || "").trim().toLowerCase().replace(/\s+/g, "").replace(/，/g, ",");
          if (["n/a", "na", "无", "无法确定"].includes(t)) return "n/a";
          return t.toUpperCase().split(",").filter(Boolean).sort().join(",");
        };

        const qs = askSteps.map(tVal => {
          const d = deduced[tVal - 1];
          return {
            prompt: `根据上方两台交换机的转发表，在 <b>t = ${tVal}</b> 时刻，你能确定有哪些节点参与了通信？（按字母顺序填写如 <code>A,J</code>；若只能确定 1 个节点则填单字母如 <code>B</code>；若无法确定任何节点则填 <code>n/a</code>）`,
            type: "text",
            placeholder: "例如 A,J 或 B 或 n/a",
            check: (v) => normNodes(v) === normNodes(d.ans),
            answerDisplay: d.ans,
            hint: `在交换机 1 和交换机 2 的转发表中，找出所有“学习时刻 = t = ${tVal}”的 MAC 地址并去重。`,
            solution: `在两张转发表中，学习时刻为 t = ${tVal} 的节点集合为 <b>${d.ans}</b>（实际通信事件为 ${d.actual.src} ↔ ${d.actual.dst}，其中此前已被两台交换机学过的节点不会产生新时间戳）。`
          };
        });

        return {
          desc: "考虑与上一题相同的双交换机 12 主机局域网。初始 <i>t</i> = 0 时两表为空；随后在 <i>t</i> = 1, 2, 3, 4, 5, 6 时刻各发生一对“发送 + 立即回复”的通信。下方给出了 <i>t</i> = 6 结束后两台交换机的转发表（含每条表项的<b>首次学习时刻</b>），请逆向推断指定时刻的通信节点！",
          svg: visual,
          questions: qs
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
  const pid = params.get("id") || "2d_parity";
  const spec = PROBLEMS[pid] || PROBLEMS["2d_parity"];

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
