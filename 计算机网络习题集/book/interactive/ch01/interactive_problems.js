(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function nCk(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    k = Math.min(k, n - k);
    let res = 1;
    for (let i = 1; i <= k; i++) {
      res = (res * (n - k + i)) / i;
    }
    return res;
  }
  function fmtSig(val, sig) {
    if (val === 0) return "0";
    if (Math.abs(val) < 1e-3 || Math.abs(val) >= 1e6) {
      return Number(val.toPrecision(sig || 3)).toExponential();
    }
    return String(Number(val.toPrecision(sig || 3)));
  }
  function checkNumeric(userStr, expected, relTol) {
    const cleaned = String(userStr || "").trim().replace(/,/g, "").replace(/\s+/g, "");
    if (!cleaned) return false;
    const num = Number(cleaned);
    if (!Number.isFinite(num)) return false;
    if (expected === 0) return Math.abs(num) < 1e-6;
    const tol = relTol || 0.025;
    return Math.abs(num - expected) <= Math.max(Math.abs(expected) * tol, 1e-7);
  }
  function checkYesNo(userStr, expectedYes) {
    const s = String(userStr || "").trim().toLowerCase();
    const isYes = ["yes", "y", "是", "可以", "能", "会", "true", "对"].includes(s);
    const isNo = ["no", "n", "否", "不可以", "不能", "不会", "false", "错"].includes(s);
    return expectedYes ? isYes : isNo;
  }

  // =========================================================================
  // 8 Interactive Problem Generators for Chapter 1
  // =========================================================================
  const PROBLEMS = {
    circuit_switching: {
      title: "电路交换（Circuit Switching）",
      hasPreset: true,
      presetLabel: "载入 C1-Exercise 原题数据",
      generate(usePreset) {
        const ab = usePreset ? 11 : randInt(8, 20);
        const bc = usePreset ? 18 : randInt(8, 20);
        const cd = usePreset ? 16 : randInt(8, 20);
        const da = usePreset ? 19 : randInt(8, 20);
        const max1Hop = ab + bc + cd + da;
        const max2Hop = Math.min(ab + cd, bc + da);
        const acReq = usePreset ? 19 : randInt(Math.max(4, Math.floor(max2Hop * 0.35)), Math.min(ab + da, bc + cd, Math.floor(max2Hop * 0.75)));
        const bdReq = usePreset ? 11 : randInt(Math.max(4, Math.floor(max2Hop * 0.35)), Math.min(ab + bc, cd + da, Math.floor(max2Hop * 0.75)));

        // Exact feasibility check for routing acReq (A<->C via B or D) and bdReq (B<->D via A or C)
        let feasible = false;
        let solPlan = null;
        for (let xABC = 0; xABC <= acReq; xABC++) {
          const xADC = acReq - xABC;
          if (xABC > ab || xABC > bc || xADC > cd || xADC > da) continue;
          const remAB = ab - xABC;
          const remBC = bc - xABC;
          const remCD = cd - xADC;
          const remDA = da - xADC;
          const maxBAD = Math.min(remAB, remDA);
          const maxBCD = Math.min(remBC, remCD);
          if (maxBAD + maxBCD >= bdReq) {
            feasible = true;
            const xBAD = Math.min(maxBAD, bdReq);
            const xBCD = bdReq - xBAD;
            solPlan = { xABC, xADC, xBAD, xBCD };
            break;
          }
        }

        const svg = `
          <svg viewBox="0 0 420 260" width="400" height="245" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="sh" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="1" stdDeviation="2" flood-opacity="0.12"/>
              </filter>
            </defs>
            <line x1="95" y1="55" x2="325" y2="55" stroke="#2563eb" stroke-width="5"/>
            <line x1="325" y1="55" x2="325" y2="205" stroke="#2563eb" stroke-width="5"/>
            <line x1="325" y1="205" x2="95" y2="205" stroke="#2563eb" stroke-width="5"/>
            <line x1="95" y1="205" x2="95" y2="55" stroke="#2563eb" stroke-width="5"/>
            <rect x="165" y="22" width="90" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="210" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">${ab} 条电路</text>
            <rect x="336" y="117" width="76" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="374" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">${bc} 条电路</text>
            <rect x="165" y="214" width="90" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="210" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">${cd} 条电路</text>
            <rect x="8" y="117" width="76" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="46" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">${da} 条电路</text>
            ${[["A", 95, 55], ["B", 325, 55], ["C", 325, 205], ["D", 95, 205]].map(([lbl, x, y]) => `
              <circle cx="${x}" cy="${y}" r="24" fill="#1e293b" filter="url(#sh)"/>
              <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#ffffff">${lbl}</text>
            `).join("")}
          </svg>`;

        const desc = `考虑下图所示的电路交换网络，其中包含 4 台电路交换机 A、B、C 和 D。假定 A 与 B 之间有 <b>${ab}</b> 条电路，B 与 C 之间有 <b>${bc}</b> 条电路，C 与 D 之间有 <b>${cd}</b> 条电路，D 与 A 之间有 <b>${da}</b> 条电路。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "在任意时刻，该网络中能够同时进行的最大连接数是多少？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, max1Hop, 0.001),
              answerDisplay: String(max1Hop),
              hint: "若每条连接仅占用相邻交换机之间的 1 跳链路，4 条链路上的所有电路都可同时被利用。",
              solution: `任意时刻的最大连接数等于 4 条链路上的电路总数之和：${ab} + ${bc} + ${cd} + ${da} = <b>${max1Hop}</b> 条（每条连接均在相邻交换机之间建立）。`
            },
            {
              prompt: "假定上述最大数量的连接都在进行中。此时若网络又收到一个新的呼叫连接请求，它会被接受吗？",
              type: "yesno",
              check: (v) => checkYesNo(v, false),
              answerDisplay: "否（No）",
              hint: "电路交换需要为每条呼叫预留专用电路资源。",
              solution: "<b>否（No）</b>。所有链路上的电路资源均已占满，没有空闲电路可供预留，新呼叫将被阻塞拒绝。"
            },
            {
              prompt: "假定每条连接必须经过连续 2 跳（且沿顺时针方向建立，例如 A→C、B→D、C→A、D→B）。在此约束下，网络中任意时刻能够同时进行的最大连接数是多少？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, max2Hop, 0.001),
              answerDisplay: String(max2Hop),
              hint: "每条 2 跳连接必定同时占用 {AB, CD} 中的 1 条电路和 {BC, DA} 中的 1 条电路，因此上限为 min(AB+CD, BC+DA)。",
              solution: `每条 2 跳连接都恰好消耗对边组 (AB, CD) 中的 1 条电路与 (BC, DA) 中的 1 条电路，故最大 2 跳连接数为 min(${ab}+${cd}, ${bc}+${da}) = min(${ab + cd}, ${bc + da}) = <b>${max2Hop}</b> 条。`
            },
            {
              prompt: `假定需要在 A 与 C 之间建立 ${acReq} 条连接，同时在 B 与 D 之间建立 ${bdReq} 条连接。我们能否通过这 4 条链路为全部 ${acReq + bdReq} 条连接规划路由？`,
              type: "yesno",
              check: (v) => checkYesNo(v, feasible),
              answerDisplay: feasible ? "是（Yes）" : "否（No）",
              hint: `首先检查总需求 ${acReq + bdReq} 是否超过 2 跳最大容量 ${max2Hop}，再检查 A↔C（经 B 或 D）与 B↔D（经 A 或 C）能否同时满足各链路容量约束。`,
              solution: feasible
                ? `<b>是（Yes）</b>。总需求 ${acReq + bdReq} ≤ ${max2Hop}，且存在可行路由方案：A↔C 走 A–B–C 分配 ${solPlan.xABC} 条、走 A–D–C 分配 ${solPlan.xADC} 条；B↔D 走 B–A–D 分配 ${solPlan.xBAD} 条、走 B–C–D 分配 ${solPlan.xBCD} 条，各链路占用均不超过容量。`
                : `<b>否（No）</b>。总需求为 ${acReq} + ${bdReq} = ${acReq + bdReq} 条（或受单侧瓶颈约束），无法在不超出链路电路数的前提下同时容纳全部连接（2 跳最大总容量为 ${max2Hop} 条）。`
            }
          ]
        };
      }
    },

    ps_versus_cs: {
      title: "分组交换与电路交换的定量对比",
      hasPreset: true,
      presetLabel: "载入 C1-Exercise 原题数据",
      generate(usePreset) {
        const cap = usePreset ? 100 : pick([100, 150, 200]);
        const rate = usePreset ? 10 : pick([10, 20, 25].filter(r => cap % r === 0 && cap / r >= 5 && cap / r <= 12));
        const ncs = cap / rate;
        const pct = usePreset ? 20 : pick([10, 15, 20, 25]);
        const p = pct / 100;
        const nps = usePreset ? 19 : randInt(ncs + 4, ncs + 12);

        const pSpecificOne = p * Math.pow(1 - p, nps - 1);
        const pAnyOne = nps * pSpecificOne;
        const fracOne = rate / cap;
        const pExactNcs = nCk(nps, ncs) * Math.pow(p, ncs) * Math.pow(1 - p, nps - ncs);
        let pMoreThanNcs = 0;
        for (let i = ncs + 1; i <= nps; i++) {
          pMoreThanNcs += nCk(nps, i) * Math.pow(p, i) * Math.pow(1 - p, nps - i);
        }

        const svg = `
          <svg viewBox="0 0 540 160" width="520" height="155" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="14" width="245" height="132" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="132" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">场景一：电路交换</text>
            <text x="132" y="64" text-anchor="middle" font-size="13" fill="#334155">共享链路容量：${cap} Mbps</text>
            <text x="132" y="88" text-anchor="middle" font-size="13" fill="#334155">每用户预留带宽：${rate} Mbps</text>
            <rect x="45" y="104" width="175" height="26" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="132" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">固定独占带宽</text>

            <rect x="285" y="14" width="245" height="132" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="407" y="38" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">场景二：分组交换</text>
            <text x="407" y="64" text-anchor="middle" font-size="13" fill="#334155">共享链路容量：${cap} Mbps（共 ${nps} 户）</text>
            <text x="407" y="88" text-anchor="middle" font-size="13" fill="#334155">传输时速率 ${rate} Mbps，活跃占比 ${pct}%</text>
            <rect x="320" y="104" width="175" height="26" rx="6" fill="#f0fdf4" stroke="#86efac"/>
            <text x="407" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">统计按需复用（p = ${p}）</text>
          </svg>`;

        const desc = `考虑以下两个共享一条 <b>${cap} Mbps</b> 链路的场景：<br>
        • <b>电路交换</b>：<i>N</i><sub>cs</sub> 个用户共享链路，每个用户固定需要 <b>${rate} Mbps</b> 带宽。<br>
        • <b>分组交换</b>：<i>N</i><sub>ps</sub> = ${nps} 个用户共享同一条 ${cap} Mbps 链路，每个用户仅在传输时需要 <b>${rate} Mbps</b>，且只在 <b>${pct}%</b> 的时间内处于传输状态（各用户相互独立）。<br>
        <span style="color:#475569;font-size:0.9rem;">（小数答案可保留 2–4 位有效数字，或使用科学计数法如 1.3e-3）</span>`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "采用电路交换时，最多能支持多少个用户？",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, ncs, 0.001),
              answerDisplay: String(ncs),
              hint: "链路总容量除以单个用户所需的预留带宽。",
              solution: `${cap} Mbps ÷ ${rate} Mbps = <b>${ncs}</b> 个用户。`
            },
            {
              prompt: `采用分组交换时共有 ${nps} 个用户。如果改用电路交换，能支持这么多用户吗？`,
              type: "yesno",
              check: (v) => checkYesNo(v, false),
              answerDisplay: "否（No）",
              hint: `比较 ${nps} 个用户所需总预留带宽与 ${cap} Mbps。`,
              solution: `<b>否（No）</b>。电路交换支持 ${nps} 个用户需要 ${nps} × ${rate} = ${nps * rate} Mbps > ${cap} Mbps，超出了链路容量。`
            },
            {
              prompt: `分组交换下，某一个<b>指定（特定）</b>用户正在传输、而其余 ${nps - 1} 个用户都不传输的概率是多少？`,
              type: "text",
              placeholder: "例如 0.0036",
              check: (v) => checkNumeric(v, pSpecificOne, 0.04),
              answerDisplay: fmtSig(pSpecificOne, 3),
              hint: `公式为 p × (1 - p)^(N_ps - 1) = ${p} × ${(1 - p).toFixed(2)}^${nps - 1}。`,
              solution: `指定用户活跃的概率为 ${p}，其余 ${nps - 1} 个用户均空闲的概率为 ${(1 - p).toFixed(2)}<sup>${nps - 1}</sup>，故概率为 ${p} × ${(1 - p).toFixed(2)}<sup>${nps - 1}</sup> ≈ <b>${fmtSig(pSpecificOne, 4)}</b>。`
            },
            {
              prompt: `分组交换下，${nps} 个用户中恰有<b>任意 1 个</b>用户正在传输、其余 ${nps - 1} 个用户都不传输的概率是多少？`,
              type: "text",
              placeholder: "例如 0.068",
              check: (v) => checkNumeric(v, pAnyOne, 0.04),
              answerDisplay: fmtSig(pAnyOne, 3),
              hint: `共有 ${nps} 种选择哪 1 个用户正在传输，乘以上一问的结果。`,
              solution: `共有 C(${nps}, 1) = ${nps} 种互斥情形，故概率为 ${nps} × ${fmtSig(pSpecificOne, 4)} ≈ <b>${fmtSig(pAnyOne, 4)}</b>。`
            },
            {
              prompt: "当只有 1 个用户正在传输时，该用户使用了链路总容量的几分之几？（请以小数作答）",
              type: "text",
              placeholder: "例如 0.1",
              check: (v) => checkNumeric(v, fracOne, 0.02),
              answerDisplay: String(Number(fracOne.toFixed(4))),
              hint: "单用户传输速率除以链路总容量。",
              solution: `单用户速率 ${rate} Mbps 占总容量 ${cap} Mbps 的比例为 ${rate} / ${cap} = <b>${Number(fracOne.toFixed(4))}</b>。`
            },
            {
              prompt: `在全部 ${nps} 个用户中，恰有任意 <b>${ncs}</b> 个用户正在传输、其余 ${nps - ncs} 个用户未传输的概率是多少？`,
              type: "text",
              placeholder: "请输入小数或科学计数法",
              check: (v) => checkNumeric(v, pExactNcs, 0.05),
              answerDisplay: fmtSig(pExactNcs, 3),
              hint: `使用二项分布公式 C(${nps}, ${ncs}) × ${p}^${ncs} × ${(1 - p).toFixed(2)}^${nps - ncs}。`,
              solution: `由二项分布：C(${nps}, ${ncs}) × ${p}<sup>${ncs}</sup> × ${(1 - p).toFixed(2)}<sup>${nps - ncs}</sup> ≈ <b>${fmtSig(pExactNcs, 4)}</b>。`
            },
            {
              prompt: `有<b>多于 ${ncs} 个</b>用户（即至少 ${ncs + 1} 个用户）同时传输的概率是多少？`,
              type: "text",
              placeholder: "请输入小数或科学计数法",
              check: (v) => checkNumeric(v, pMoreThanNcs, 0.06),
              answerDisplay: fmtSig(pMoreThanNcs, 3),
              hint: `对 i = ${ncs + 1} 到 ${nps} 的二项概率求和：Σ C(${nps}, i) p^i (1-p)^(${nps}-i)。`,
              solution: `对 i = ${ncs + 1} … ${nps} 求二项分布之和，得 P(X > ${ncs}) ≈ <b>${fmtSig(pMoreThanNcs, 4)}</b>。可见分组交换在支持远超电路交换上限（${ncs} 户）的 ${nps} 个用户时，过载概率依然很小。`
            }
          ]
        };
      }
    },

    caravan: {
      title: "车队类比（Car - Caravan Analogy）",
      hasPreset: false,
      generate() {
        const cars = randInt(4, 10);
        const srv = randInt(1, 5);
        const speed = pick([10, 20, 25]);
        const prop = randInt(8, 25);
        const dist = speed * prop;
        const caravanSrv = cars * srv;
        const firstEnterNext = (cars - 1) * srv + prop;

        const svg = `
          <svg viewBox="0 0 560 130" width="540" height="125" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="72" width="520" height="16" rx="4" fill="#e2e8f0"/>
            <rect x="90" y="34" width="58" height="44" rx="6" fill="#1e293b"/>
            <text x="119" y="54" text-anchor="middle" font-size="11" fill="#fff">收费站 1</text>
            <text x="119" y="69" text-anchor="middle" font-size="11" fill="#93c5fd">${srv}s/车</text>

            <rect x="420" y="34" width="58" height="44" rx="6" fill="#1e293b"/>
            <text x="449" y="54" text-anchor="middle" font-size="11" fill="#fff">收费站 2</text>
            <text x="449" y="69" text-anchor="middle" font-size="11" fill="#93c5fd">${srv}s/车</text>

            <line x1="155" y1="56" x2="412" y2="56" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4"/>
            <text x="284" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">距离 ${dist} km · 车速 ${speed} km/s</text>
            <text x="284" y="112" text-anchor="middle" font-size="13" fill="#475569">车队共 ${cars} 辆车（整队到齐后才能进入收费站 2 服务）</text>
          </svg>`;

        const desc = `参考教材图 1-17 的车队类比：假定车队共有 <b>${cars} 辆车</b>，每个收费站每 <b>${srv} 秒</b>服务（放行）1 辆车。离开收费站后，车辆以 <b>${speed} km/s</b> 的速度驶向相距 <b>${dist} km</b> 的下一个收费站。按存储转发规则，第一辆车到达下一个收费站后必须等待整个车队的全部 ${cars} 辆车都到齐，才能开始接受服务。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "一辆车进入收费站开始接受服务后，需要多长时间（秒）才能离开该收费站？",
              type: "text",
              placeholder: "单位：秒",
              check: (v) => checkNumeric(v, srv, 0.01),
              answerDisplay: `${srv}`,
              hint: "即单辆车的服务时间。",
              solution: `单辆车的服务时间为 <b>${srv} 秒</b>。`
            },
            {
              prompt: `整个车队（全部 ${cars} 辆车）在第一个收费站接受服务共需多长时间（秒）？（从第 1 辆车进入服务到最后 1 辆车离开服务）`,
              type: "text",
              placeholder: "单位：秒",
              check: (v) => checkNumeric(v, caravanSrv, 0.01),
              answerDisplay: `${caravanSrv}`,
              hint: "类比分组传输时延：车辆数 × 每车服务时间。",
              solution: `${cars} 辆 × ${srv} 秒/辆 = <b>${caravanSrv} 秒</b>。`
            },
            {
              prompt: "第 1 辆车离开第一个收费站后，需要多长时间（秒）才能到达下一个收费站？",
              type: "text",
              placeholder: "单位：秒",
              check: (v) => checkNumeric(v, prop, 0.01),
              answerDisplay: `${prop}`,
              hint: "类比传播时延：距离 ÷ 速度。",
              solution: `${dist} km ÷ ${speed} km/s = <b>${prop} 秒</b>。`
            },
            {
              prompt: "最后 1 辆车离开第一个收费站后，需要多长时间（秒）才能到达下一个收费站？",
              type: "text",
              placeholder: "单位：秒",
              check: (v) => checkNumeric(v, prop, 0.01),
              answerDisplay: `${prop}`,
              hint: "每辆车的行驶距离和速度都相同。",
              solution: `与第 1 辆车相同，行驶时间同样为 ${dist} ÷ ${speed} = <b>${prop} 秒</b>。`
            },
            {
              prompt: "第 1 辆车离开第一个收费站后，需要多长时间（秒）才能在第二个收费站开始接受服务？",
              type: "text",
              placeholder: "单位：秒",
              check: (v) => checkNumeric(v, firstEnterNext, 0.01),
              answerDisplay: `${firstEnterNext}`,
              hint: `第 1 辆车离开后，还需等剩余 ${cars - 1} 辆车离开收费站 1，且最后 1 辆车行驶到达收费站 2。`,
              solution: `第 1 辆车离开后，其余 ${cars - 1} 辆车离开收费站 1 需 (${cars} - 1) × ${srv} = ${(cars - 1) * srv} 秒，最后 1 辆车再行驶 ${prop} 秒到达收费站 2，故总计 ${(cars - 1) * srv} + ${prop} = <b>${firstEnterNext} 秒</b>。`
            },
            {
              prompt: "是否会出现两辆车同时在接受服务（一辆在收费站 1，另一辆在收费站 2）的情况？",
              type: "yesno",
              check: (v) => checkYesNo(v, false),
              answerDisplay: "否（No）",
              hint: "回顾存储转发前提：整支车队必须全部到达收费站 2 之后，收费站 2 才会开始服务。",
              solution: "<b>否（No）</b>。因为收费站 2 必须等到最后 1 辆车离开收费站 1 并到达收费站 2 后才开始服务。"
            },
            {
              prompt: "是否会出现没有任何车辆在接受服务的时刻（即车队已全部离开收费站 1，但尚未全部到达收费站 2）？",
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "考虑最后 1 辆车刚刚离开收费站 1、正在公路上驶向收费站 2 的这段时间。",
              solution: `<b>是（Yes）</b>。当最后 1 辆车离开收费站 1 并在路上行驶的 ${prop} 秒期间，收费站 1 已空闲，而收费站 2 仍在等待最后 1 辆车到达，此时没有任何车辆在接受服务。`
            }
          ]
        };
      }
    },

    one_hop_delay: {
      title: "单跳传输时延（One-hop Transmission Delay）",
      hasPreset: false,
      generate() {
        const L = pick([4000, 8000, 10000, 12000, 15000, 16000]);
        const R = pick([10, 20, 50, 100, 200]);
        const dtrans = L / (R * 1e6);
        const pps = Math.floor((R * 1e6) / L);

        const svg = `
          <svg viewBox="0 0 520 115" width="500" height="110" xmlns="http://www.w3.org/2000/svg">
            <rect x="26" y="34" width="90" height="46" rx="10" fill="#1e293b"/>
            <text x="71" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">路由器 A</text>
            <line x1="116" y1="57" x2="404" y2="57" stroke="#2563eb" stroke-width="5"/>
            <rect x="190" y="18" width="140" height="28" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="260" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">链路速率 R = ${R} Mbps</text>
            <rect x="196" y="70" width="128" height="26" rx="6" fill="#f0fdf4" stroke="#86efac"/>
            <text x="260" y="88" text-anchor="middle" font-size="13" fill="#15803d">分组长 L = ${L} bit</text>
            <rect x="404" y="34" width="90" height="46" rx="10" fill="#1e293b"/>
            <text x="449" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">路由器 B</text>
          </svg>`;

        const desc = `如图所示，一台路由器经由一条传输速率为 <b>R = ${R} Mbps</b> 的单跳链路向另一台路由器发送长度为 <b>L = ${L} bit</b> 的分组。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "该分组的传输时延是多少？（单位：秒，可用小数或科学计数法如 1.2e-4）",
              type: "text",
              placeholder: "例如 0.00012",
              check: (v) => checkNumeric(v, dtrans, 0.02),
              answerDisplay: `${fmtSig(dtrans, 4)} 秒`,
              hint: `d_trans = L / R = ${L} / (${R} × 10^6)。`,
              solution: `传输时延 d<sub>trans</sub> = L / R = ${L} bit / (${R} × 10<sup>6</sup> bps) = <b>${fmtSig(dtrans, 4)} 秒</b>（即 ${(dtrans * 1000).toFixed(4)} ms）。`
            },
            {
              prompt: "该链路每秒最多能够传输多少个这样的分组？（取整数）",
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, pps, 0.01),
              answerDisplay: `${pps} 个/秒`,
              hint: "每秒最大分组数 = R / L。",
              solution: `每秒可传输分组数 = R / L = ${R * 1e6} / ${L} ≈ <b>${pps}</b> 个/秒。`
            }
          ]
        };
      }
    },

    qdelay: {
      title: "排队时延（Queuing Delay）",
      hasPreset: false,
      generate() {
        const R = pick([500000, 1000000, 2000000]);
        const L = pick([5000, 6000, 8000, 10000]);
        const maxA = Math.floor(R / L);
        const a1 = randInt(Math.max(5, Math.floor(maxA * 0.3)), Math.floor(maxA * 0.55));
        const a2 = randInt(Math.floor(maxA * 0.65), Math.floor(maxA * 0.85));
        const I1 = (L * a1) / R;
        const I2 = (L * a2) / R;
        const q1ms = ((I1 * (L / R)) / (1 - I1)) * 1000;
        const q2ms = ((I2 * (L / R)) / (1 - I2)) * 1000;
        const capPktsPerSec = Math.floor(R / L);
        const burstArr = randInt(capPktsPerSec + 80, capPktsPerSec + 300);
        const leftAfter1s = Math.max(0, burstArr - capPktsPerSec);
        const bufSize = randInt(Math.floor(burstArr * 0.6), Math.floor(burstArr * 1.15));
        const dropped = Math.max(0, burstArr - bufSize);

        const svg = `
          <svg viewBox="0 0 540 120" width="520" height="115" xmlns="http://www.w3.org/2000/svg">
            <text x="58" y="45" text-anchor="middle" font-size="13" fill="#334155">到达率 a</text>
            <line x1="20" y1="60" x2="110" y2="60" stroke="#0f172a" stroke-width="2.5"/>
            <polygon points="110,55 120,60 110,65" fill="#0f172a"/>
            <rect x="125" y="34" width="210" height="52" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
            ${[0,1,2,3,4,5].map(i => `<rect x="${137 + i*32}" y="42" width="24" height="36" rx="4" fill="${i > 1 ? '#bfdbfe' : '#e2e8f0'}" stroke="#60a5fa"/>`).join("")}
            <text x="230" y="105" text-anchor="middle" font-size="12.5" fill="#475569">路由器输出缓存（L = ${L} bit）</text>
            <line x1="335" y1="60" x2="500" y2="60" stroke="#2563eb" stroke-width="5"/>
            <text x="418" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">出链路 R = ${R / 1000} kbps</text>
          </svg>`;

        const desc = `考虑路由器输出缓存中的排队时延。假定链路传输速率恒为 <b>R = ${R} bps</b>，分组长度恒为 <b>L = ${L} bit</b>，<i>a</i> 为平均分组到达率（分组/秒），流量强度 <i>I</i> = <i>La</i>/<i>R</i>。当 <i>I</i> &lt; 1 时，采用教科书习题 P14 的排队时延近似模型：<b><i>d</i><sub>queue</sub> = <i>I</i> · (<i>L</i> / <i>R</i>) / (1 − <i>I</i>)</b>。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "在实际网络运行中，排队时延通常会剧烈波动变化吗？",
              type: "yesno",
              check: (v) => checkYesNo(v, true),
              answerDisplay: "是（Yes）",
              hint: "排队时延取决于瞬时流量负载和突发到达情况。",
              solution: "<b>是（Yes）</b>。实际网络流量具有高度突发性，排队时延会随时间显著变化；上述公式只是稳态平均值的简化估计。"
            },
            {
              prompt: `当平均到达率 a = ${a1} 分组/秒时，排队时延是多少？（单位：毫秒 ms，保留 2 位小数）`,
              type: "text",
              placeholder: "单位：ms",
              check: (v) => checkNumeric(v, q1ms, 0.03),
              answerDisplay: `${q1ms.toFixed(2)} ms`,
              hint: `先算流量强度 I = ${L}×${a1}/${R} = ${I1.toFixed(4)}，再代入 I·(L/R)/(1-I)×1000。`,
              solution: `I = ${L}×${a1}/${R} = ${I1.toFixed(4)}，L/R = ${((L / R) * 1000).toFixed(3)} ms，故排队时延 = ${I1.toFixed(4)} × ${((L / R) * 1000).toFixed(3)} / (1 - ${I1.toFixed(4)}) ≈ <b>${q1ms.toFixed(2)} ms</b>。`
            },
            {
              prompt: `当平均到达率增大到 a = ${a2} 分组/秒时，排队时延变为多少？（单位：毫秒 ms，保留 2 位小数）`,
              type: "text",
              placeholder: "单位：ms",
              check: (v) => checkNumeric(v, q2ms, 0.03),
              answerDisplay: `${q2ms.toFixed(2)} ms`,
              hint: `此时 I = ${I2.toFixed(4)}，观察流量强度增大时排队时延的非线性飙升。`,
              solution: `I = ${L}×${a2}/${R} = ${I2.toFixed(4)}，排队时延 = ${I2.toFixed(4)} × ${((L / R) * 1000).toFixed(3)} / (1 - ${I2.toFixed(4)}) ≈ <b>${q2ms.toFixed(2)} ms</b>。`
            },
            {
              prompt: `假定路由器缓存无限大、初始为空，某一时刻突然同时到达 ${burstArr} 个分组。1 秒之后，缓存中还剩多少个分组未发送完？（链路每秒可发 ⌊R/L⌋ = ${capPktsPerSec} 个分组）`,
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, leftAfter1s, 0.01),
              answerDisplay: `${leftAfter1s} 个`,
              hint: "剩余分组数 = 到达分组数 - 1 秒内链路最多可发送的分组数。",
              solution: `1 秒内链路最多发送 ⌊${R}/${L}⌋ = ${capPktsPerSec} 个分组，因此 1 秒后缓存中剩余 ${burstArr} - ${capPktsPerSec} = <b>${leftAfter1s}</b> 个分组。`
            },
            {
              prompt: `若路由器缓存最大容量为 ${bufSize} 个分组，上述瞬间同时到达的 ${burstArr} 个分组中，有多少个会在到达时因缓存溢出被丢弃？`,
              type: "text",
              placeholder: "请输入整数",
              check: (v) => checkNumeric(v, dropped, 0.001),
              answerDisplay: `${dropped} 个`,
              hint: "若到达数不超过缓存容量，丢包数为 0；否则为 到达数 - 缓存容量。",
              solution: dropped > 0
                ? `由于 ${burstArr} > ${bufSize}，溢出被丢弃的分组数为 ${burstArr} - ${bufSize} = <b>${dropped}</b> 个。`
                : `由于 ${burstArr} ≤ ${bufSize}，缓存足以容纳全部突发分组，丢包数为 <b>0</b> 个。`
            }
          ]
        };
      }
    },

    end_end_delay: {
      title: "端到端时延（传输时延与传播时延）",
      hasPreset: false,
      generate() {
        const L = pick([4000, 8000, 12000]);
        const s = 3e8;
        const R1 = pick([100, 1000]);
        const d1 = pick([2, 3, 5]);
        const R2 = pick([1, 10]);
        const d2 = pick([1000, 2000, 3000, 5000]);
        const R3 = pick([100, 1000]);
        const d3 = pick([1, 3, 5]);

        const dt1 = L / (R1 * 1e6), dp1 = (d1 * 1000) / s, tot1 = dt1 + dp1;
        const dt2 = L / (R2 * 1e6), dp2 = (d2 * 1000) / s, tot2 = dt2 + dp2;
        const dt3 = L / (R3 * 1e6), dp3 = (d3 * 1000) / s, tot3 = dt3 + dp3;
        const grand = tot1 + tot2 + tot3;

        const svg = `
          <svg viewBox="0 0 600 125" width="580" height="120" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="42" width="66" height="40" rx="8" fill="#1e293b"/>
            <text x="45" y="67" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">源主机</text>
            <line x1="78" y1="62" x2="188" y2="62" stroke="#2563eb" stroke-width="4"/>
            <text x="133" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">链路 1</text>
            <text x="133" y="84" text-anchor="middle" font-size="11.5" fill="#334155">${R1} Mbps · ${d1} km</text>

            <circle cx="212" cy="62" r="22" fill="#334155"/>
            <text x="212" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">R1</text>
            <line x1="234" y1="62" x2="366" y2="62" stroke="#2563eb" stroke-width="4"/>
            <text x="300" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">链路 2</text>
            <text x="300" y="84" text-anchor="middle" font-size="11.5" fill="#334155">${R2} Mbps · ${d2} km</text>

            <circle cx="390" cy="62" r="22" fill="#334155"/>
            <text x="390" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">R2</text>
            <line x1="412" y1="62" x2="522" y2="62" stroke="#2563eb" stroke-width="4"/>
            <text x="467" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">链路 3</text>
            <text x="467" y="84" text-anchor="middle" font-size="11.5" fill="#334155">${R3} Mbps · ${d3} km</text>

            <rect x="522" y="42" width="66" height="40" rx="8" fill="#1e293b"/>
            <text x="555" y="67" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">目的主机</text>
          </svg>`;

        const desc = `如图所示，一个长度为 <b>L = ${L} bit</b> 的分组经由 3 段存储转发链路从源主机传送到目的主机。假定各链路的信号传播速率均为 <b>s = 3 × 10<sup>8</sup> m/s</b>，忽略排队与处理时延。<br>
        <span style="color:#475569;font-size:0.9rem;">（所有答案单位均为<b>秒</b>，支持小数或科学计数法，例如 4e-6 或 0.004）</span>`;

        const makeLinkQs = (idx, R, d, dt, dp, tot) => [
          {
            prompt: `链路 ${idx} 的传输时延是多少？（秒）`,
            type: "text",
            placeholder: "如 4e-6",
            check: (v) => checkNumeric(v, dt, 0.03),
            answerDisplay: `${fmtSig(dt, 3)} s`,
            hint: `L / R_${idx} = ${L} / (${R} × 10^6)。`,
            solution: `链路 ${idx} 传输时延 = ${L} / (${R} × 10<sup>6</sup>) = <b>${fmtSig(dt, 3)} s</b>。`
          },
          {
            prompt: `链路 ${idx} 的传播时延是多少？（秒）`,
            type: "text",
            placeholder: "如 6.67e-6",
            check: (v) => checkNumeric(v, dp, 0.03),
            answerDisplay: `${fmtSig(dp, 3)} s`,
            hint: `d_${idx} / s = (${d} × 1000) / (3 × 10^8)。`,
            solution: `链路 ${idx} 传播时延 = (${d} × 1000) / (3 × 10<sup>8</sup>) = <b>${fmtSig(dp, 3)} s</b>。`
          },
          {
            prompt: `链路 ${idx} 的总时延（传输 + 传播）是多少？（秒）`,
            type: "text",
            placeholder: "如 1.07e-5",
            check: (v) => checkNumeric(v, tot, 0.03),
            answerDisplay: `${fmtSig(tot, 3)} s`,
            hint: "将前两问结果相加。",
            solution: `链路 ${idx} 总时延 = ${fmtSig(dt, 3)} + ${fmtSig(dp, 3)} = <b>${fmtSig(tot, 3)} s</b>。`
          }
        ];

        return {
          desc,
          svg,
          questions: [
            ...makeLinkQs(1, R1, d1, dt1, dp1, tot1),
            ...makeLinkQs(2, R2, d2, dt2, dp2, tot2),
            ...makeLinkQs(3, R3, d3, dt3, dp3, tot3),
            {
              prompt: "三段链路的端到端总时延是多少？（秒）",
              type: "text",
              placeholder: "如 0.021",
              check: (v) => checkNumeric(v, grand, 0.03),
              answerDisplay: `${fmtSig(grand, 3)} s`,
              hint: "将链路 1、2、3 的总时延相加（长距离低速骨干链路 2 往往占主导）。",
              solution: `端到端总时延 = ${fmtSig(tot1, 3)} + ${fmtSig(tot2, 3)} + ${fmtSig(tot3, 3)} = <b>${fmtSig(grand, 3)} s</b>。`
            }
          ]
        };
      }
    },

    end_end_throughput: {
      title: "端到端吞吐量与瓶颈链路",
      hasPreset: true,
      presetLabel: "载入 C1-Exercise 原题数据",
      generate(usePreset) {
        let R, Rs, Rc;
        if (usePreset) {
          R = 400; Rs = 80; Rc = 70;
        } else {
          // Ensure a unique bottleneck so question 2 is unambiguous
          do {
            R = pick([100, 160, 200, 240, 320, 400]);
            Rs = pick([20, 40, 50, 60, 80, 100]);
            Rc = pick([20, 40, 50, 70, 80, 100]);
          } while (Rs === Rc || Rs === R / 4 || Rc === R / 4);
        }
        const rShare = R / 4;
        const thr = Math.min(Rs, Rc, rShare);
        const bottleneck = thr === Rs ? "Rs" : (thr === Rc ? "Rc" : "R");
        const uRs = thr / Rs;
        const uRc = thr / Rc;
        const uR = thr / rShare;

        const svg = `
          <svg viewBox="0 0 580 190" width="560" height="185" xmlns="http://www.w3.org/2000/svg">
            ${[0,1,2,3].map(i => {
              const y = 26 + i * 44;
              return `
                <rect x="14" y="${y-13}" width="66" height="26" rx="6" fill="#1e293b"/>
                <text x="47" y="${y+5}" text-anchor="middle" font-size="11.5" fill="#fff">服务器 ${i+1}</text>
                <line x1="80" y1="${y}" x2="195" y2="95" stroke="#3b82f6" stroke-width="2.5"/>
                <line x1="385" y1="95" x2="500" y2="${y}" stroke="#10b981" stroke-width="2.5"/>
                <rect x="500" y="${y-13}" width="66" height="26" rx="6" fill="#0f766e"/>
                <text x="533" y="${y+5}" text-anchor="middle" font-size="11.5" fill="#fff">客户 ${i+1}</text>
              `;
            }).join("")}
            <circle cx="205" cy="95" r="20" fill="#334155"/>
            <text x="205" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">R1</text>
            <line x1="225" y1="95" x2="355" y2="95" stroke="#ef4444" stroke-width="6"/>
            <circle cx="375" cy="95" r="20" fill="#334155"/>
            <text x="375" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">R2</text>

            <rect x="92" y="158" width="94" height="24" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
            <text x="139" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">R_S = ${Rs} Mbps</text>
            <rect x="230" y="54" width="120" height="26" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
            <text x="290" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">共享 R = ${R} Mbps</text>
            <rect x="394" y="158" width="94" height="24" rx="5" fill="#f0fdf4" stroke="#86efac"/>
            <text x="441" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">R_C = ${Rc} Mbps</text>
          </svg>`;

        const desc = `如图所示，4 对不同的服务器与客户机经由 4 条三跳路径通信，并共享中间的核心链路。共享链路的传输容量为 <b>R = ${R} Mbps</b>，每条服务器接入链路容量为 <b>R<sub>S</sub> = ${Rs} Mbps</b>，每条客户接入链路容量为 <b>R<sub>C</sub> = ${Rc} Mbps</b>。假定共享链路在 4 对连接之间公平平分带宽。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: "每对客户-服务器能够达到的最大端到端吞吐量是多少？（单位：Mbps）",
              type: "text",
              placeholder: "请输入数值",
              check: (v) => checkNumeric(v, thr, 0.01),
              answerDisplay: `${thr} Mbps`,
              hint: "计算 min(R_S, R_C, R/4)。",
              solution: `每对连接分得共享链路 R/4 = ${R}/4 = ${rShare} Mbps，故最大吞吐量 = min(${Rs}, ${Rc}, ${rShare}) = <b>${thr} Mbps</b>。`
            },
            {
              prompt: "哪一段链路是瓶颈链路？（请填写 Rs、Rc 或 R）",
              type: "choice",
              choices: ["Rs", "Rc", "R"],
              check: (v) => String(v || "").trim().toLowerCase() === bottleneck.toLowerCase(),
              answerDisplay: bottleneck,
              hint: `比较 R_S = ${Rs}、R_C = ${Rc}、R/4 = ${rShare} 中最小的一项。`,
              solution: `在 R_S (${Rs})、R_C (${Rc}) 与 R/4 (${rShare}) 中最小的是 <b>${bottleneck}</b>，故瓶颈链路为 <b>${bottleneck}</b>。`
            },
            {
              prompt: "假定各服务器均以最大可能速率发送，服务器接入链路（R_S）的链路利用率是多少？（小数表示）",
              type: "text",
              placeholder: "例如 0.875",
              check: (v) => checkNumeric(v, uRs, 0.025),
              answerDisplay: Number(uRs.toFixed(4)).toString(),
              hint: "利用率 = 实际吞吐量 / R_S。",
              solution: `服务器链路利用率 = ${thr} / ${Rs} = <b>${Number(uRs.toFixed(4))}</b>。`
            },
            {
              prompt: "假定各服务器均以最大可能速率发送，客户接入链路（R_C）的链路利用率是多少？（小数表示）",
              type: "text",
              placeholder: "例如 1",
              check: (v) => checkNumeric(v, uRc, 0.025),
              answerDisplay: Number(uRc.toFixed(4)).toString(),
              hint: "利用率 = 实际吞吐量 / R_C。",
              solution: `客户链路利用率 = ${thr} / ${Rc} = <b>${Number(uRc.toFixed(4))}</b>。`
            },
            {
              prompt: "假定各服务器均以最大可能速率发送，中间共享链路（R）的链路利用率是多少？（小数表示）",
              type: "text",
              placeholder: "例如 0.7",
              check: (v) => checkNumeric(v, uR, 0.025),
              answerDisplay: Number(uR.toFixed(4)).toString(),
              hint: "利用率 = (4 × 实际吞吐量) / R = 实际吞吐量 / (R/4)。",
              solution: `共享链路总流量为 4 × ${thr} = ${4 * thr} Mbps，利用率 = ${4 * thr} / ${R} = <b>${Number(uR.toFixed(4))}</b>。`
            }
          ]
        };
      }
    },

    layers: {
      title: "IP 协议栈与协议分层（The IP Stack and Protocol Layering）",
      hasPreset: false,
      generate() {
        const LAYER_OPTS = ["应用层", "运输层", "网络层", "链路层", "物理层"];
        const phrases = [
          { text: "负责交付来自应用层的报文段（segment），可提供可靠或不可靠服务", ans: "运输层" },
          { text: "负责在相邻节点之间经由某种物理媒介传递帧（frame）", ans: "链路层" },
          { text: "比特（bits）在线路或无线媒介上传输", ans: "物理层" },
          { text: "处理来自各种网络应用程序的报文（message）", ans: "应用层" },
          { text: "负责将数据报（datagram）从源主机移动到目的主机", ans: "网络层" }
        ].sort(() => Math.random() - 0.5);

        // Boxes 1..15 in inter_layers.png:
        // Left host (top->bottom): 1=App, 2=Trans, 3=Net, 4=Link, 5=Phys
        // Switch (bottom->top): 6=Phys, 7=Link
        // Router (bottom->top): 8=Phys, 9=Link, 10=Net
        // Right host (bottom->top): 11=Phys, 12=Link, 13=Net, 14=Trans, 15=App
        const boxAns = [
          "应用层", "运输层", "网络层", "链路层", "物理层",
          "物理层", "链路层",
          "物理层", "链路层", "网络层",
          "物理层", "链路层", "网络层", "运输层", "应用层"
        ];

        const svg = `<img src="./assets/inter_layers.png" alt="IP 协议栈与协议分层示意图（方框 1–15）" style="max-width:560px;">`;
        const desc = `在下图所示的场景中，设想你正在向网络中的另一台主机发送一个 HTTP 请求，分组依次经过源主机（方框 1–5）、链路层交换机（方框 6–7）、路由器（方框 8–10）并最终到达目的主机（方框 11–15）。请判断每句功能描述及图中各个编号方框分别对应因特网协议栈的哪一层。`;

        const qs = [];
        phrases.forEach((ph) => {
          qs.push({
            prompt: `因特网协议栈中的哪一层最符合以下描述：“${ph.text}”？`,
            type: "choice",
            choices: LAYER_OPTS,
            check: (v) => v === ph.ans,
            answerDisplay: ph.ans,
            hint: "回顾 5 层协议栈（应用层/报文、运输层/报文段、网络层/数据报、链路层/帧、物理层/比特）。",
            solution: `该描述对应 <b>${ph.ans}</b>。`
          });
        });
        boxAns.forEach((ans, idx) => {
          const boxNum = idx + 1;
          const device = boxNum <= 5 ? "源主机（自顶向下封装）" : boxNum <= 7 ? "链路层交换机（仅含第 1–2 层）" : boxNum <= 10 ? "路由器（仅含第 1–3 层）" : "目的主机（自底向上解封装）";
          qs.push({
            prompt: `图中编号为「${boxNum}」的方框对应哪一层？`,
            type: "choice",
            choices: LAYER_OPTS,
            check: (v) => v === ans,
            answerDisplay: ans,
            hint: `方框 ${boxNum} 位于${device}。`,
            solution: `方框 ${boxNum} 位于${device}，对应 <b>${ans}</b>。`
          });
        });

        return { desc, svg, questions: qs };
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
  const pid = params.get("id") || "circuit_switching";
  const spec = PROBLEMS[pid] || PROBLEMS.circuit_switching;

  let instance = null;
  let curIdx = 0;
  let states = []; // { status: 'unanswered'|'correct'|'wrong'|'skipped', value: '' }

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

    // Bind events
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
