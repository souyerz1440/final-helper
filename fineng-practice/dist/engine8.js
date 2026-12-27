// 第八章：期权与期权定价（看涨/看跌损益、二叉树欧式/美式、CRR股指、Black-Scholes、隐含波动率、平价定理与上下限）
const f = (n, d = 4) => Number(n.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d });
const pick = a => a[Math.floor(Math.random() * a.length)];
const step = (title, body) => ({ title, body });
const T = String.raw;
const eq = latex => `<div class="equation">$$${latex}$$</div>`;
const table = (headers, rows) =>
  `<div class="table-wrap"><table><thead><tr>${headers.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// 高精度标准正态累积分布函数 N(x) (Abramowitz & Stegun 7.1.26, 误差 < 1.5e-7)
export function normCDF(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * y);
}

export function bsPrice(S, K, r, sigma, Tm, isCall = true) {
  const srt = sigma * Math.sqrt(Tm);
  const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * Tm) / srt;
  const d2 = d1 - srt;
  const disc = K * Math.exp(-r * Tm);
  const call = S * normCDF(d1) - disc * normCDF(d2);
  const put = disc * normCDF(-d2) - S * normCDF(-d1);
  return { d1, d2, Nd1: normCDF(d1), Nd2: normCDF(d2), call, put, price: isCall ? call : put };
}

export function solveImpliedVol(S, K, r, Tm, marketCall) {
  let lo = 1e-4, hi = 5.0;
  for (let i = 0; i < 100; i++) {
    const mid = 0.5 * (lo + hi);
    if (bsPrice(S, K, r, mid, Tm, true).call > marketCall) hi = mid;
    else lo = mid;
  }
  return 0.5 * (lo + hi);
}

export const templatesCh8 = [
  { id: 'opt_call_put_payoff', name: '看涨 / 看跌期权行权决策与盈亏', chapter: 8, group: '期权基础与损益', level: '基础', source: '第八章 · 例（看涨期权、看跌期权）· PDF 第 6–9 页', formula: T`$$\Pi_{\text{call}} = M[\max(S_T-K,0)-c],\quad \Pi_{\text{put}} = M[\max(K-S_T,0)-p]$$`, kind: 'payoff' },
  { id: 'opt_strangle_plot', name: '宽跨式组合（买看涨 + 买看跌）盈亏分析', chapter: 8, group: '期权基础与损益', level: '基础', source: '第八章 · 作业 1 · PDF 第 54 页', formula: T`$$\Pi = \max(S_T - K_C, 0) + \max(K_P - S_T, 0) - (c + p)$$`, kind: 'payoff' },
  { id: 'opt_binom_1step', name: '单步二叉树欧式期权定价（年复利）', chapter: 8, group: '二叉树期权定价', level: '基础', source: '第八章 · 课堂练习 1 · PDF 第 17–18 页', formula: T`$$p = \frac{(1+r) - d}{u - d},\quad f = \frac{p f_u + (1-p) f_d}{1+r}$$`, kind: 'single' },
  { id: 'opt_binom_2step_eu', name: '两步二叉树欧式看涨 / 看跌期权定价', chapter: 8, group: '二叉树期权定价', level: '基础', source: '第八章 · 课堂练习 2 · PDF 第 20–21 页', formula: T`$$f = \frac{1}{(1+r)^2}\left[p^2 f_{uu} + 2p(1-p)f_{ud} + (1-p)^2 f_{dd}\right]$$`, kind: 'tree' },
  { id: 'opt_binom_am_put', name: '两步二叉树美式看跌期权定价（提前行权检验）', chapter: 8, group: '二叉树期权定价', level: '进阶', source: '第八章 · 例（美式期权定价）、课堂练习 3、作业 5 · PDF 第 24–27、55 页', formula: T`$$f(S_t, t) = \max\left\{e^{-r\Delta T}[pf_u+(1-p)f_d],\; K - S_t\right\}$$`, kind: 'tree' },
  { id: 'opt_binom_crr_index', name: 'CRR 两步二叉树：股指美式看跌期权定价', chapter: 8, group: '二叉树期权定价', level: '进阶', source: '第八章 · 作业 6 · PDF 第 56 页', formula: T`$$u = e^{\sigma\sqrt{\Delta T}},\ d = \frac{1}{u},\ p = \frac{e^{(r-q)\Delta T} - d}{u - d}$$`, kind: 'tree' },
  { id: 'opt_bs_price', name: 'Black-Scholes 公式：欧式看涨 / 看跌期权定价', chapter: 8, group: 'Black-Scholes 定价', level: '进阶', source: '第八章 · 例（BS 公式的应用）、作业 7 · PDF 第 42、56 页', formula: T`$$C_0 = S_0 N(d_1) - K e^{-rT} N(d_2),\quad P_0 = K e^{-rT} N(-d_2) - S_0 N(-d_1)$$`, kind: 'timeline' },
  { id: 'opt_implied_vol', name: '由 Black-Scholes 公式反推隐含波动率', chapter: 8, group: 'Black-Scholes 定价', level: '进阶', source: '第八章 · 例（计算隐含波动率）· PDF 第 43 页', formula: T`$$C_{\text{BS}}(S_0, K, r, T, \sigma_{\text{imp}}) = C_{\text{mkt}}$$`, kind: 'timeline' },
  { id: 'opt_parity_nodiv', name: '欧式期权平价定理（无分红股票）', chapter: 8, group: '期权平价与上下限', level: '基础', source: '第八章 · 例（期权平价定理）、课堂练习 4 · PDF 第 48–51 页', formula: T`$$C - P = S_0 - K e^{-rT}$$`, kind: 'timeline' },
  { id: 'opt_parity_div', name: '欧式期权平价定理（标的股票含分红）', chapter: 8, group: '期权平价与上下限', level: '进阶', source: '第八章 · 例（标的股票含分红）· PDF 第 52–53 页', formula: T`$$C - P = S_0 - D e^{-r t_D} - K e^{-rT}$$`, kind: 'timeline' },
  { id: 'opt_bounds', name: '期权价格下限与美式期权平价上下限', chapter: 8, group: '期权平价与上下限', level: '进阶', source: '第八章 · 作业 3、作业 4 · PDF 第 54–55 页', formula: T`$$C \ge \max(S_0 - K e^{-rT}, 0),\quad S_0 - K \le C_A - P_A \le S_0 - K e^{-rT}$$`, kind: 'timeline' },
  { id: 'opt_theory_bs_ito', name: '美式 vs 欧式、伊藤公式与 BS 微分方程验证', chapter: 8, group: '理论推导与理解', level: '理解', source: '第八章 · 例（伊藤公式、远期满足 BS 方程）、作业 2 · PDF 第 34、39–40、54 页', formula: T`$$\frac{\partial f}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 f}{\partial S^2} + r S \frac{\partial f}{\partial S} - r f = 0$$`, kind: 'text' }
];

export function generateCh8(id, variant, o) {
  if (id === 'opt_call_put_payoff') {
    const isCall = variant ? pick([true, false]) : true;
    const K = isCall ? (variant ? pick([95, 100, 105]) : 100) : (variant ? pick([65, 70, 75]) : 70);
    const S0 = isCall ? K - 2 : K - 5;
    const prem = isCall ? (variant ? pick([4, 5, 6]) : 5) : (variant ? pick([6, 7, 8]) : 7);
    const M = 100;
    const S1 = isCall ? K + 15 : K - 15;
    const S2 = isCall ? K - 5 : K + 15;
    const S3 = isCall ? K + 2 : K - 3;
    const payoff = s => (isCall ? Math.max(s - K, 0) : Math.max(K - s, 0)) - prem;
    const pnl1 = payoff(S1) * M;
    const pnl3 = payoff(S3) * M;
    const cost = prem * M;
    const roi1 = (pnl1 / cost) * 100;
    Object.assign(o, {
      unit: '美元',
      assumption: T`不考虑权利金的时间价值（假设无风险利率为 $0$）；一份期权合约规模 $M = ${M}$ 只股票。`,
      question: isCall
        ? T`买入 $1$ 份股票欧式看涨期权合约：执行价格 $K = ${K}$ 美元，合约规模 $${M}$ 只股票/份，到期日 $4$ 个月后。当前股价 $S_0 = ${S0}$ 美元，每股期权价格为 $${prem}$ 美元（最初投资 $${cost}$ 美元）。分别计算：(1) 到期股价 $S_T = ${S1}$ 美元时的净收益与投资回报率；(2) 到期股价 $S_T = ${S3}$ 美元时是否行权及净收益（$S_T = ${S2}$ 美元时放弃行权，亏损 $${cost}$ 美元）。`
        : T`买入 $1$ 份股票欧式看跌期权合约：执行价格 $K = ${K}$ 美元，合约规模 $${M}$ 只股票/份，到期日 $3$ 个月后。当前股价 $S_0 = ${S0}$ 美元，每股期权价格为 $${prem}$ 美元（最初投资 $${cost}$ 美元）。分别计算：(1) 到期股价 $S_T = ${S1}$ 美元时的净收益与投资回报率；(2) 到期股价 $S_T = ${S3}$ 美元时是否行权及净收益（$S_T = ${S2}$ 美元时放弃行权，亏损 $${cost}$ 美元）。`,
      answers: [
        { label: `情景(1) S_T=${S1} 净收益（美元）`, value: pnl1 },
        { label: `情景(1) 投资回报率（%）`, value: roi1 },
        { label: `情景(2) S_T=${S3} 净收益（美元）`, value: pnl3 }
      ],
      plot: {
        min: K - 25,
        max: K + 25,
        series: [
          { label: `${isCall ? '看涨' : '看跌'}期权多头净收益（美元）`, fn: s => payoff(s) * M },
          { label: '到期行权收益（未扣权利金）', fn: s => (isCall ? Math.max(s - K, 0) : Math.max(K - s, 0)) * M }
        ]
      },
      steps: [
        step('情景 (1)：深度实值行权', T`$S_T = ${S1}$ 美元时，行权每股可获利 $${isCall ? `${S1}-${K}` : `${K}-${S1}`} = 15$ 美元，扣除每股权利金 $${prem}$ 美元：${eq(T`\Pi_1 = (15 - ${prem}) \times ${M} = ${f(pnl1, 2)}\text{ 美元},\quad \text{ROI} = \frac{${f(pnl1, 2)}}{${cost}} = ${f(roi1, 2)}\%`)}`),
        step('情景 (2)：浅度实值仍应行权以减少亏损', T`$S_T = ${S3}$ 美元时，虽然总净收益仍为负，但行权可挽回 $${Math.abs(S3 - K)} \times ${M} = ${Math.abs(S3 - K) * M}$ 美元，优于不行权（亏 $${cost}$ 美元）：${eq(T`\Pi_3 = (${Math.abs(S3 - K)} - ${prem}) \times ${M} = ${f(pnl3, 2)}\text{ 美元}`)}<strong>核心规律</strong>：是否行权只看内在价值（${isCall ? '$S_T > K$' : '$S_T < K$'}），是否净盈利才需覆盖权利金（${isCall ? `$S_T > ${K + prem}$` : `$S_T < ${K - prem}$`}）。`)
      ]
    });
    return true;
  }

  if (id === 'opt_strangle_plot') {
    const Kc = variant ? pick([45, 50, 55]) : 45;
    const Kp = variant ? Kc - pick([5, 6, 8]) : 40;
    const c = variant ? pick([2.5, 3, 3.5]) : 3;
    const p = variant ? pick([3.5, 4, 4.5]) : 4;
    const cost = c + p;
    const beLow = Kp - cost;
    const beHigh = Kc + cost;
    Object.assign(o, {
      unit: '美元',
      assumption: T`不考虑资金时间价值；买入 $1$ 份看涨期权与 $1$ 份同期限看跌期权构成多头宽跨式组合（Long Strangle）。`,
      question: T`某交易员买入 $1$ 份看涨期权与 $1$ 份看跌期权，看涨期权执行价格为 $${Kc}$ 美元，看跌期权执行价格为 $${Kp}$ 美元，两个期权具有相同期限，看涨期权价格为 $${c}$ 美元，看跌期权价格为 $${p}$ 美元。求该组合的最大亏损、较低盈亏平衡点与较高盈亏平衡点，并通过矢量图查看盈利与标的资产价格 $S_T$ 之间的关系图。`,
      answers: [
        { label: '最大净亏损（填负数，美元）', value: -cost },
        { label: '较低盈亏平衡点（美元）', value: beLow },
        { label: '较高盈亏平衡点（美元）', value: beHigh }
      ],
      plot: {
        min: Math.max(0, Kp - 20),
        max: Kc + 20,
        series: [
          { label: '宽跨式组合净盈利（美元）', fn: s => Math.max(s - Kc, 0) + Math.max(Kp - s, 0) - cost },
          { label: '仅看涨多头盈利', fn: s => Math.max(s - Kc, 0) - c }
        ]
      },
      steps: [
        step('分价格区间列出到期净盈利', T`初始总投入（总权利金）$= ${c} + ${p} = ${cost}$ 美元：${table(['到期价格区间', '看涨收益', '看跌收益', '组合净盈利 $\\Pi$'], [
          [`$S_T < ${Kp}$`, '$0$', `$${Kp} - S_T$`, `$${Kp - cost} - S_T$`],
          [`$${Kp} \\le S_T \\le ${Kc}$`, '$0$', '$0$', `$-${cost}$（最大亏损）`],
          [`$S_T > ${Kc}$`, `$S_T - ${Kc}$`, '$0$', `$S_T - ${Kc + cost}$`]
        ])}`),
        step('求解两个盈亏平衡点', T`令净盈利 $\Pi = 0$：${eq(T`S_T^{\text{低}} = K_P - (c+p) = ${Kp} - ${cost} = ${beLow},\qquad S_T^{\text{高}} = K_C + (c+p) = ${Kc} + ${cost} = ${beHigh}`)}标的资产价格大幅向上或向下突破区间 $[${beLow},\; ${beHigh}]$ 时组合盈利，适合预期市场将剧烈波动但方向未明的情形。`)
      ]
    });
    return true;
  }

  if (id === 'opt_binom_1step') {
    const S0 = variant ? pick([80, 100, 120]) : 100;
    const u = variant ? pick([1.2, 1.25]) : 1.2;
    const d = variant ? pick([0.85, 0.9]) : 0.9;
    const K = S0;
    const r = variant ? pick([0.08, 0.10, 0.12]) : 0.10;
    const su = S0 * u, sd = S0 * d;
    const fu = Math.max(su - K, 0), fd = Math.max(sd - K, 0);
    const R = 1 + r;
    const p = (R - d) / (u - d);
    const val = (p * fu + (1 - p) * fd) / R;
    Object.assign(o, {
      unit: '元',
      assumption: T`市场借贷年利率按<strong>年复利</strong>计息，即无风险增长因子 $R = 1 + r$。`,
      question: T`假设当前股票价格为 $${S0}$，一年后可能涨至 $${f(su, 2)}$ 或跌至 $${f(sd, 2)}$。现有 $1$ 份基于该股票的欧式看涨期权，执行价格为 $${K}$，有效期 $1$ 年。市场借贷年利率（年复利）为 $${f(r * 100, 1)}\%$。计算风险中性上涨概率 $p$ 与该期权合约的当前价格。`,
      answers: [
        { label: '风险中性上涨概率 p', value: p },
        { label: '欧式看涨期权当前价格 f', value: val }
      ],
      tree: { stock: [[S0], [su, sd]], value: [[val], [fu, fd]] },
      steps: [
        step('计算风险中性概率 $p$', T`上涨倍数 $u = ${f(su, 2)}/${S0} = ${u}$，下跌倍数 $d = ${f(sd, 2)}/${S0} = ${d}$，无风险增长因子 $R = 1 + ${r} = ${f(R, 4)}$：${eq(T`p = \frac{R - d}{u - d} = \frac{${f(R, 4)} - ${d}}{${u} - ${d}} = ${f(p, 4)}`)}`),
        step('计算到期支付并折现', T`到期看涨期权价值 $f_u = \max(${f(su, 2)} - ${K}, 0) = ${f(fu, 2)}$，$f_d = \max(${f(sd, 2)} - ${K}, 0) = ${f(fd, 2)}$：${eq(T`f = \frac{p f_u + (1-p)f_d}{1+r} = \frac{${f(p, 4)}\times ${f(fu, 2)} + ${f(1 - p, 4)}\times ${f(fd, 2)}}{${f(R, 4)}} = ${f(val, 4)}`)}`)
      ]
    });
    return true;
  }

  if (id === 'opt_binom_2step_eu') {
    const S0 = variant ? pick([80, 100, 120]) : 100;
    const u = variant ? pick([1.2, 1.25]) : 1.2;
    const d = variant ? pick([0.85, 0.9]) : 0.9;
    const K = S0;
    const r = variant ? pick([0.08, 0.10]) : 0.10;
    const su = S0 * u, sd = S0 * d;
    const suu = su * u, sud = su * d, sdd = sd * d;
    const R = 1 + r;
    const p = (R - d) / (u - d);
    const cuu = Math.max(suu - K, 0), cud = Math.max(sud - K, 0), cdd = Math.max(sdd - K, 0);
    const puu = Math.max(K - suu, 0), pud = Math.max(K - sud, 0), pdd = Math.max(K - sdd, 0);
    const cu = (p * cuu + (1 - p) * cud) / R, cd = (p * cud + (1 - p) * cdd) / R;
    const call = (p * cu + (1 - p) * cd) / R;
    const put = (p * p * puu + 2 * p * (1 - p) * pud + (1 - p) * (1 - p) * pdd) / (R * R);
    Object.assign(o, {
      unit: '元',
      assumption: T`每步步长 $1$ 年，共两步；市场借贷年利率为年复利 $r = ${f(r * 100, 1)}\%$；$f_{\text{call}}$ 与 $f_{\text{put}}$ 满足平价关系 $f_{\text{call}} - f_{\text{put}} = S_0 - K/(1+r)^2$。`,
      question: T`假设当前股票价格为 $${S0}$，一年后可能涨至 $${f(su, 2)}$ 或跌至 $${f(sd, 2)}$。对应一年后 $${f(su, 2)}$，两年后的股价可能为 $${f(suu, 2)}$ 或 $${f(sud, 2)}$；对应一年后 $${f(sd, 2)}$，两年后的股价可能为 $${f(sud, 2)}$ 或 $${f(sdd, 2)}$。现有 $1$ 份基于该股票、执行价格为 $${K}$、有效期 $2$ 年的欧式期权，市场借贷年利率（年复利）为 $${f(r * 100, 1)}\%$。分别计算欧式看涨期权与欧式看跌期权的当前价格。`,
      answers: [
        { label: '欧式看涨期权价格 f_call', value: call },
        { label: '欧式看跌期权价格 f_put', value: put }
      ],
      tree: { stock: [[S0], [su, sd], [suu, sud, sdd]], value: [[call], [cu, cd], [cuu, cud, cdd]] },
      steps: [
        step('风险中性概率与期末节点支付', T`$u = ${u},\ d = ${d},\ p = \dfrac{${f(R, 4)} - ${d}}{${u} - ${d}} = ${f(p, 4)}$。期末股价 $(${f(suu, 2)},\ ${f(sud, 2)},\ ${f(sdd, 2)})$ 对应的看涨与看跌支付分别为 $(${f(cuu, 2)},\ ${f(cud, 2)},\ ${f(cdd, 2)})$ 和 $(${f(puu, 2)},\ ${f(pud, 2)},\ ${f(pdd, 2)})$。`),
        step('两步二叉树直接折现', T`${eq(T`f_{\text{call}} = \frac{1}{${f(R, 4)}^2}\left[p^2(${f(cuu, 2)}) + 2p(1-p)(${f(cud, 2)}) + (1-p)^2(${f(cdd, 2)})\right] = ${f(call, 4)}`)}${eq(T`f_{\text{put}} = \frac{1}{${f(R, 4)}^2}\left[p^2(${f(puu, 2)}) + 2p(1-p)(${f(pud, 2)}) + (1-p)^2(${f(pdd, 2)})\right] = ${f(put, 4)}`)}平价校验：$f_{\text{call}} - f_{\text{put}} = ${f(call - put, 4)} = ${S0} - \dfrac{${K}}{${f(R, 4)}^2}$。`)
      ]
    });
    return true;
  }

  if (id === 'opt_binom_am_put') {
    const preset = variant ? pick([
      { S0: 100, K: 100, u: 1.25, d: 0.8, r: 0.05, dt: 0.5, label: '课堂练习 3 变式' },
      { S0: 50, K: 51, u: 1.06, d: 0.95, r: 0.05, dt: 0.25, label: '作业 5 变式' },
      { S0: 60, K: 62, u: 1.2, d: 0.8, r: 0.04, dt: 1.0, label: '随机变式' }
    ]) : { S0: 50, K: 52, u: 1.2, d: 0.8, r: 0.05, dt: 1.0, label: '课件例题原题' };
    const { S0, K, u, d, r, dt } = preset;
    const su = S0 * u, sd = S0 * d;
    const suu = su * u, sud = su * d, sdd = sd * d;
    const disc = Math.exp(-r * dt);
    const p = (Math.exp(r * dt) - d) / (u - d);
    const vuu = Math.max(K - suu, 0), vud = Math.max(K - sud, 0), vdd = Math.max(K - sdd, 0);
    const contU = disc * (p * vuu + (1 - p) * vud);
    const exU = Math.max(K - su, 0);
    const vu = Math.max(contU, exU);
    const contD = disc * (p * vud + (1 - p) * vdd);
    const exD = Math.max(K - sd, 0);
    const vd = Math.max(contD, exD);
    const cont0 = disc * (p * vu + (1 - p) * vd);
    const ex0 = Math.max(K - S0, 0);
    const v0 = Math.max(cont0, ex0);
    const eu0 = disc * disc * (p * p * vuu + 2 * p * (1 - p) * vud + (1 - p) * (1 - p) * vdd);
    const totalT = 2 * dt;
    Object.assign(o, {
      unit: '元',
      assumption: T`无股息股票上的两步二叉树模型，无风险年利率 $r = ${f(r * 100, 1)}\%$ 为<strong>连续复利</strong>，每步步长 $\Delta T = ${f(dt, 2)}$ 年。每个中间节点均需比较持续价值与立即行权价值 $K - S_t$。`,
      question: T`考虑一个期限为 $${f(totalT, 2)}$ 年、执行价格为 $${K}$ 的美式看跌期权，股票当前价格为 $${S0}$。假定股票价格服从步长为 $${f(dt, 2)}$ 年的两步二叉树，每步上涨至原来的 $${u}$ 倍，或下跌至原来的 $${d}$ 倍，无风险年利率为 $${f(r * 100, 1)}\%$（连续复利）。计算风险中性概率 $p$、该美式看跌期权的当前价格，以及对应欧式看跌期权的价格。`,
      answers: [
        { label: '风险中性概率 p', value: p },
        { label: '美式看跌期权当前价格 f_Am', value: v0 },
        { label: '同参数欧式看跌期权价格 f_Eu', value: eu0 }
      ],
      tree: { stock: [[S0], [su, sd], [suu, sud, sdd]], value: [[v0], [vu, vd], [vuu, vud, vdd]] },
      steps: [
        step('计算风险中性概率与各节点股价', T`${eq(T`p = \frac{e^{r\Delta T} - d}{u - d} = \frac{e^{${r}\times ${f(dt, 2)}} - ${d}}{${u} - ${d}} = ${f(p, 4)}`)}股价树：$t=0$ 为 $${S0}$；$t=1$ 为 $(${f(su, 2)},\ ${f(sd, 2)})$；$t=2$ 为 $(${f(suu, 2)},\ ${f(sud, 2)},\ ${f(sdd, 2)})$。`),
        step('倒推各节点持续价值并检验提前行权', T`${table(['节点', '股价 $S$', '行权价值 $K-S$', '持续价值', '节点价值（取较大值）'], [
          ['$t=2$ 上', f(suu, 2), f(K - suu, 2), '—', f(vuu, 4)],
          ['$t=2$ 中', f(sud, 2), f(K - sud, 2), '—', f(vud, 4)],
          ['$t=2$ 下', f(sdd, 2), f(K - sdd, 2), '—', f(vdd, 4)],
          ['$t=1$ 上', f(su, 2), f(K - su, 2), f(contU, 4), `${f(vu, 4)}${exU > contU ? '（提前行权）' : ''}`],
          ['$t=1$ 下', f(sd, 2), f(K - sd, 2), f(contD, 4), `${f(vd, 4)}${exD > contD ? '（<strong>提前行权</strong>）' : ''}`],
          ['$t=0$ 起点', f(S0, 2), f(K - S0, 2), f(cont0, 4), `${f(v0, 4)}${ex0 > cont0 ? '（提前行权）' : ''}`]
        ])}美式看跌期权价值为 $${f(v0, 4)}$，高于同参数欧式看跌期权价值 $${f(eu0, 4)}$，差额 $${f(v0 - eu0, 4)}$ 即为<strong>提前行权溢价</strong>。`)
      ]
    });
    return true;
  }

  if (id === 'opt_binom_crr_index') {
    const S0 = variant ? pick([1200, 1500, 2000]) : 1500;
    const K = variant ? Math.round(S0 * pick([0.98, 1.0, 1.02])) : 1480;
    const sigma = variant ? pick([0.16, 0.18, 0.22]) : 0.18;
    const r = variant ? pick([0.03, 0.04, 0.05]) : 0.04;
    const q = variant ? pick([0.015, 0.02, 0.025]) : 0.025;
    const dt = 0.5;
    const u = Math.exp(sigma * Math.sqrt(dt));
    const d = 1 / u;
    const disc = Math.exp(-r * dt);
    const p = (Math.exp((r - q) * dt) - d) / (u - d);
    const su = S0 * u, sd = S0 * d;
    const suu = su * u, sud = S0, sdd = sd * d;
    const vuu = Math.max(K - suu, 0), vud = Math.max(K - sud, 0), vdd = Math.max(K - sdd, 0);
    const contU = disc * (p * vuu + (1 - p) * vud);
    const vu = Math.max(contU, Math.max(K - su, 0));
    const contD = disc * (p * vud + (1 - p) * vdd);
    const exD = Math.max(K - sd, 0);
    const vd = Math.max(contD, exD);
    const cont0 = disc * (p * vu + (1 - p) * vd);
    const v0 = Math.max(cont0, Math.max(K - S0, 0));
    Object.assign(o, {
      unit: '点',
      assumption: T`采用 Cox-Ross-Rubinstein (1979) 参数化 $u = e^{\sigma\sqrt{\Delta T}},\ d = 1/u$；含连续股息率 $q$ 时风险中性概率为 $p = \dfrac{e^{(r-q)\Delta T} - d}{u - d}$，贴现仍用无风险利率 $e^{-r\Delta T}$。`,
      question: T`一个股指当前取值为 $${f(S0, 0)}$，波动率为 $${f(sigma * 100, 1)}\%$，所有期限的无风险利率均为每年 $${f(r * 100, 1)}\%$（连续复利），股指的股息收益率为 $${f(q * 100, 1)}\%$。采用 $6$ 个月（$\Delta T = 0.5$ 年）的步长，计算参数 $u$、$d$ 和风险中性概率 $p$，并采用两步二叉树计算期限为 $12$ 个月、执行价格为 $${f(K, 0)}$ 的美式看跌期权的价值。`,
      answers: [
        { label: '上涨因子 u', value: u },
        { label: '下跌因子 d', value: d },
        { label: '风险中性概率 p', value: p },
        { label: '12 个月美式看跌期权价值', value: v0 }
      ],
      tree: { stock: [[S0], [su, sd], [suu, sud, sdd]], value: [[v0], [vu, vd], [vuu, vud, vdd]] },
      steps: [
        step('计算 CRR 参数 $u, d$ 与含股息率的风险中性概率 $p$', T`${eq(T`u = e^{${sigma}\sqrt{0.5}} = ${f(u, 4)},\quad d = \frac{1}{u} = ${f(d, 4)}`)}${eq(T`p = \frac{e^{(${r} - ${q})\times 0.5} - ${f(d, 4)}}{${f(u, 4)} - ${f(d, 4)}} = ${f(p, 4)}`)}`),
        step('两步倒推并检验提前行权', T`期末节点股价 $(${f(suu, 2)},\ ${f(sud, 2)},\ ${f(sdd, 2)})$，看跌支付 $(${f(vuu, 2)},\ ${f(vud, 2)},\ ${f(vdd, 2)})$。${table(['中间/起点节点', '股价 $S$', '持续价值', '立即行权 $K-S$', '节点价值'], [
          ['$t=0.5$ 上', f(su, 2), f(contU, 4), f(K - su, 2), f(vu, 4)],
          ['$t=0.5$ 下', f(sd, 2), f(contD, 4), f(K - sd, 2), `${f(vd, 4)}${exD > contD ? '（提前行权）' : ''}`],
          ['$t=0$ 起点', f(S0, 2), f(cont0, 4), f(K - S0, 2), f(v0, 4)]
        ])}因此该股指美式看跌期权的当前价值为 $${f(v0, 4)}$。`)
      ]
    });
    return true;
  }

  if (id === 'opt_bs_price') {
    const preset = variant ? pick([
      { S0: 69, K: 70, r: 0.05, sigma: 0.35, Tm: 0.5 },
      { S0: 50, K: 48, r: 0.06, sigma: 0.25, Tm: 0.5 },
      { S0: 100, K: 105, r: 0.05, sigma: 0.30, Tm: 1.0 }
    ]) : { S0: 42, K: 40, r: 0.10, sigma: 0.20, Tm: 0.5 };
    const { S0, K, r, sigma, Tm } = preset;
    const res = bsPrice(S0, K, r, sigma, Tm, true);
    Object.assign(o, {
      unit: '美元',
      assumption: T`标的股票无分红，无风险利率 $r$ 为连续复利；$N(\cdot)$ 为标准正态分布累积分布函数。`,
      question: T`考虑一份 $${f(Tm * 12, 0)}$ 个月期限的无股息股票欧式期权。股票当前价格 $S_0 = ${S0}$ 美元，执行价格 $K = ${K}$ 美元，无风险利率 $r = ${f(r * 100, 1)}\%$（连续复利），股票年波动率 $\sigma = ${f(sigma * 100, 1)}\%$。用 Black-Scholes 公式计算 $d_1$、$d_2$，以及欧式看涨期权与欧式看跌期权的价格。`,
      answers: [
        { label: 'd₁', value: res.d1 },
        { label: '欧式看涨期权价格 C₀（美元）', value: res.call },
        { label: '欧式看跌期权价格 P₀（美元）', value: res.put }
      ],
      steps: [
        step('计算 $d_1$ 与 $d_2$', T`${eq(T`d_1 = \frac{\ln(${S0}/${K}) + (${r} + \frac{${sigma}^2}{2})\times ${f(Tm, 2)}}{${sigma}\sqrt{${f(Tm, 2)}}} = ${f(res.d1, 4)}`)}${eq(T`d_2 = d_1 - \sigma\sqrt{T} = ${f(res.d1, 4)} - ${f(sigma * Math.sqrt(Tm), 4)} = ${f(res.d2, 4)}`)}查标准正态分布表得：$N(d_1) = ${f(res.Nd1, 4)}$，$N(d_2) = ${f(res.Nd2, 4)}$，$N(-d_1) = ${f(1 - res.Nd1, 4)}$，$N(-d_2) = ${f(1 - res.Nd2, 4)}$。`),
        step('代入 Black-Scholes 定价公式', T`${eq(T`C_0 = ${S0}\times ${f(res.Nd1, 4)} - ${K} e^{-${r}\times ${f(Tm, 2)}}\times ${f(res.Nd2, 4)} = ${f(res.call, 4)}\text{ 美元}`)}${eq(T`P_0 = ${K} e^{-${r}\times ${f(Tm, 2)}}\times ${f(1 - res.Nd2, 4)} - ${S0}\times ${f(1 - res.Nd1, 4)} = ${f(res.put, 4)}\text{ 美元}`)}平价校验：$C_0 - P_0 = ${f(res.call - res.put, 4)} = S_0 - K e^{-rT}$。`)
      ]
    });
    return true;
  }

  if (id === 'opt_implied_vol') {
    const S0 = variant ? pick([40, 45, 50]) : 45;
    const K = variant ? S0 + pick([3, 5]) : 50;
    const r = variant ? pick([0.06, 0.08, 0.10]) : 0.10;
    const Tm = variant ? pick([0.25, 0.5, 1.0]) : 0.5;
    const trueSigma = variant ? pick([0.25, 0.32, 0.40]) : null;
    const C = variant ? Number(bsPrice(S0, K, r, trueSigma, Tm, true).call.toFixed(2)) : 4;
    const imp = solveImpliedVol(S0, K, r, Tm, C);
    const res = bsPrice(S0, K, r, imp, Tm, true);
    Object.assign(o, {
      unit: '%',
      assumption: T`无股息股票欧式看涨期权，无风险利率为连续复利；隐含波动率无解析闭式解，需通过二分法或牛顿迭代法反向求解。`,
      question: T`已知无股息股票当前价格 $S_0 = ${S0}$，无风险利率 $r = ${f(r * 100, 1)}\%$（连续复利），执行价格 $K = ${K}$，执行期 $T = ${f(Tm, 2)}$ 年，市场上该欧式看涨期权的交易价格为 $C = ${C}$。求该期权的隐含波动率 $\sigma_{\text{imp}}$（以 % 表示）。`,
      answers: [
        { label: '隐含波动率 σ_imp（%）', value: imp * 100 }
      ],
      steps: [
        step('建立隐含波动率方程', T`因为欧式看涨期权价格 $C_{\text{BS}}(\sigma)$ 关于波动率 $\sigma$ 严格单调递增（$\text{Vega} = \partial C/\partial\sigma > 0$），方程${eq(T`S_0 N(d_1(\sigma)) - K e^{-rT} N(d_2(\sigma)) = ${C}`)}在满足无套利下限时存在唯一正根 $\sigma_{\text{imp}}$。`),
        step('试算与二分法迭代求解', T`取不同 $\sigma$ 代入 Black-Scholes 公式：${table(['试算波动率 $\\sigma$', '理论看涨价格 $C_{\\text{BS}}$', '与市场价比较'], [
          ['$20\\%$', f(bsPrice(S0, K, r, 0.20, Tm, true).call, 4), bsPrice(S0, K, r, 0.20, Tm, true).call < C ? '偏低，需增大 $\\sigma$' : '偏高，需减小 $\\sigma$'],
          ['$35\\%$', f(bsPrice(S0, K, r, 0.35, Tm, true).call, 4), bsPrice(S0, K, r, 0.35, Tm, true).call < C ? '偏低，需增大 $\\sigma$' : '偏高，需减小 $\\sigma$'],
          ['$50\\%$', f(bsPrice(S0, K, r, 0.50, Tm, true).call, 4), bsPrice(S0, K, r, 0.50, Tm, true).call < C ? '偏低，需增大 $\\sigma$' : '偏高，需减小 $\\sigma$'],
          [`<strong>$${f(imp * 100, 2)}\\%$</strong>`, `<strong>$${f(res.call, 4)}$</strong>`, '与市场价吻合']
        ])}数值求根得 $\sigma_{\text{imp}} \approx ${f(imp * 100, 2)}\%$。`)
      ]
    });
    return true;
  }

  if (id === 'opt_parity_nodiv') {
    const mode = variant ? pick(['callToPut', 'putToCall']) : 'callToPut';
    if (mode === 'callToPut') {
      const S0 = variant ? pick([80, 100, 120]) : 100;
      const K = S0;
      const zcb = variant ? Number((K * Math.exp(-pick([0.04, 0.05, 0.06]))).toFixed(2)) : 95.12;
      const C = variant ? pick([6.2, 6.8, 7.5]) : 6.80;
      const P = C - S0 + zcb;
      Object.assign(o, {
        unit: '元',
        assumption: T`标的股票无分红，期权为欧式期权，且看涨与看跌期权具有相同的标的资产、到期日与执行价格；零息债券价格即 $K e^{-rT}$。`,
        question: T`面值为 $${K}$ 元的一年期零息债券的当前价格为 $${zcb}$ 元。一只无分红股票当前价格为 $${S0}$ 元。以该股票为标的资产、$1$ 年后到期、执行价格为 $${K}$ 元的欧式看涨期权价格为 $${f(C, 2)}$ 元。计算与该期权标的资产、到期日及执行价格均相同的欧式看跌期权的价格。`,
        answers: [{ label: '欧式看跌期权价格 P（元）', value: P }],
        steps: [
          step('写出无分红欧式期权平价定理', T`${eq(T`C - P = S_0 - K e^{-rT}`)}其中面值为 $${K}$ 元的 $1$ 年期零息债券现值恰好等于 $K e^{-rT} = ${zcb}$ 元。`),
          step('代入求解 $P$', T`${eq(T`${f(C, 2)} - P = ${S0} - ${zcb} \implies P = ${f(P, 2)}\text{ 元}`)}`)
        ]
      });
    } else {
      const S0 = variant ? pick([45, 50, 60]) : 45;
      const K = S0 - 3;
      const P = variant ? pick([2.4, 2.71, 3.1]) : 2.71;
      const r = variant ? pick([0.04, 0.05, 0.06]) : 0.05;
      const Tm = 0.25;
      const C = P + S0 - K * Math.exp(-r * Tm);
      Object.assign(o, {
        unit: '元',
        assumption: T`标的股票无分红，无风险年利率为连续复利。`,
        question: T`一只无分红股票的当前价格为 $${S0}$ 元。以该股票为标的资产、$3$ 个月后到期、执行价格为 $${K}$ 元的欧式看跌期权价格为 $${f(P, 2)}$ 元。无风险年利率为 $${f(r * 100, 1)}\%$（连续复利）。计算具有相同标的资产、到期日及执行价格的欧式看涨期权的当前价格。`,
        answers: [{ label: '欧式看涨期权价格 C（元）', value: C }],
        steps: [
          step('应用欧式期权平价定理', T`${eq(T`C - P = S_0 - K e^{-rT}`)}`),
          step('代入数值计算', T`${eq(T`C = ${f(P, 2)} + ${S0} - ${K} e^{-${r}\times 0.25} = ${f(C, 4)}\text{ 元}`)}`)
        ]
      });
    }
    return true;
  }

  if (id === 'opt_parity_div') {
    const S0 = variant ? pick([45, 50, 60]) : 45;
    const K = variant ? S0 - pick([2, 3, 4]) : 42;
    const D = variant ? pick([1, 1.5, 2]) : 1;
    const tD = variant ? pick([1 / 6, 1 / 12]) : 1 / 6;
    const Tm = 0.25;
    const P = variant ? pick([2.5, 2.71, 3.2]) : 2.71;
    const r = variant ? pick([0.04, 0.05, 0.06]) : 0.05;
    const pvD = D * Math.exp(-r * tD);
    const C = P + S0 - pvD - K * Math.exp(-r * Tm);
    Object.assign(o, {
      unit: '元',
      assumption: T`在期权有效期内发放已知现金红利 $D$ 时，平价公式需从股价 $S_0$ 中扣除红利现值 $D e^{-r t_D}$；无风险年利率为连续复利。`,
      question: T`一只当前价格为 $${S0}$ 元的股票在 $${f(tD * 12, 0)}$ 个月后的分红为 $${D}$ 元。以该股票为标的资产、$3$ 个月后到期、执行价格为 $${K}$ 元的欧式看跌期权价格为 $${f(P, 2)}$ 元。无风险年利率为 $${f(r * 100, 1)}\%$（连续复利）。计算与该期权具有相同标的资产、到期日及执行价格的欧式看涨期权的当前价格。`,
      answers: [
        { label: '分红现值 PV(D)（元）', value: pvD },
        { label: '欧式看涨期权价格 C（元）', value: C }
      ],
      steps: [
        step('含已知分红的欧式期权平价定理', T`${eq(T`C - P = S_0 - D e^{-r t_D} - K e^{-rT}`)}其中分红现值 $PV(D) = ${D} e^{-${r}\times \frac{${f(tD * 12, 0)}}{12}} = ${f(pvD, 4)}$ 元。`),
        step('代入求解 $C$', T`${eq(T`C = ${f(P, 2)} + ${S0} - ${f(pvD, 4)} - ${K} e^{-${r}\times 0.25} = ${f(C, 4)}\text{ 元}`)}可见发放现金红利会降低看涨期权价值（对比无分红情形，看涨期权恰好减少了 $PV(D)$）。`)
      ]
    });
    return true;
  }

  if (id === 'opt_bounds') {
    const mode = variant ? pick(['euCallLower', 'amPutBounds']) : 'amPutBounds';
    if (mode === 'euCallLower') {
      const S0 = variant ? pick([78, 80, 85]) : 80;
      const K = variant ? S0 - pick([4, 5, 6]) : 75;
      const r = variant ? pick([0.08, 0.10, 0.12]) : 0.10;
      const Tm = 0.5;
      const lower = Math.max(S0 - K * Math.exp(-r * Tm), 0);
      Object.assign(o, {
        unit: '美元',
        assumption: T`无股息股票上的欧式（及美式）看涨期权，无风险年利率为连续复利。`,
        question: T`无股息股票上看涨期权的期限为 $6$ 个月，执行价格为 $${K}$ 美元，股票当前价格为 $${S0}$ 美元，无风险利率为 $${f(r * 100, 1)}\%$（连续复利）时，该看涨期权价格的下限为多少？`,
        answers: [{ label: '看涨期权价格下限（美元）', value: lower }],
        steps: [
          step('无股息看涨期权价格下限公式', T`${eq(T`C \ge \max\left(S_0 - K e^{-rT},\ 0\right)`)}`),
          step('代入计算', T`${eq(T`S_0 - K e^{-rT} = ${S0} - ${K} e^{-${r}\times 0.5} = ${f(lower, 4)}\text{ 美元}`)}若市场价格低于 $${f(lower, 4)}$ 美元，可通过“买入看涨期权 + 卖空股票 + 将现金按无风险利率存出”实现无风险套利。`)
        ]
      });
    } else {
      const S0 = variant ? pick([31, 41, 52]) : 31;
      const K = S0 - 1;
      const Ca = variant ? pick([3.5, 4, 4.5]) : 4;
      const r = variant ? pick([0.06, 0.08, 0.10]) : 0.08;
      const Tm = 0.25;
      const lower = Ca - (S0 - K * Math.exp(-r * Tm));
      const upper = Ca - (S0 - K);
      Object.assign(o, {
        unit: '美元',
        assumption: T`无股息股票上的美式期权满足平价不等式 $S_0 - K \le C_A - P_A \le S_0 - K e^{-rT}$；无风险年利率为连续复利。`,
        question: T`无股息股票上美式看涨期权的价格为 $${Ca}$ 美元，股票价格为 $${S0}$ 美元，执行价格为 $${K}$ 美元，期限为 $3$ 个月，无风险利率为 $${f(r * 100, 1)}\%$（连续复利）。推导具有相同股票价格、相同执行价格与相同期限的美式看跌期权价格的下限与上限。`,
        answers: [
          { label: '美式看跌期权价格下限（美元）', value: lower },
          { label: '美式看跌期权价格上限（美元）', value: upper }
        ],
        steps: [
          step('写出无股息美式期权平价不等式', T`${eq(T`S_0 - K \le C_A - P_A \le S_0 - K e^{-rT}`)}移项解出 $P_A$ 的上下限：${eq(T`C_A - S_0 + K e^{-rT} \le P_A \le C_A - S_0 + K`)}`),
          step('代入数值', T`下限：$P_{A,\min} = ${Ca} - ${S0} + ${K} e^{-${r}\times 0.25} = ${f(lower, 4)}$ 美元；上限：$P_{A,\max} = ${Ca} - ${S0} + ${K} = ${f(upper, 4)}$ 美元。故美式看跌期权价格位于区间 $[${f(lower, 4)},\; ${f(upper, 4)}]$ 美元内。`)
        ]
      });
    }
    return true;
  }

  if (id === 'opt_theory_bs_ito') {
    Object.assign(o, {
      assumption: T`整理自第八章选学例题与作业 2：含美式与欧式价值关系、伊藤公式应用以及远期合约验证 BS 微分方程。`,
      question: T`结合第八章核心理论回答以下三个问题：(1) 为什么美式期权的价值不低于具有相同期限和执行价格的欧式期权？(2) 若 $dX_t = \mu X_t dt + \sigma X_t dW_t$，如何用伊藤公式推导 $d\log X_t$？(3) 已知无股息股票远期合约多头价值为 $f(t, S_t) = S_t - K e^{-r(T-t)}$，验证其满足 Black-Scholes 偏微分方程。`,
      answers: [],
      steps: [
        step('美式期权价值不低于欧式期权（作业 2）', T`美式期权赋予持有者在到期日及之前<strong>任意时刻</strong>行权的权利，而欧式期权仅能在到期日行权。美式期权的可行策略集合严格包含欧式期权（持有到期不提前行权本身就是美式期权的一个合法选择），由无套利原理，拥有更多选择权的合约价格不可能更低，即 $f_{\text{American}} \ge f_{\text{European}}$。`),
        step('伊藤公式求 $d\log X_t$（选学例题）', T`令 $g(t, x) = \log x$，则 $g_t = 0,\ g_x = \dfrac{1}{x},\ g_{xx} = -\dfrac{1}{x^2}$。由 $(dX_t)^2 = \sigma^2 X_t^2 dt$ 代入伊藤公式：${eq(T`d\log X_t = \frac{1}{X_t}(\mu X_t dt + \sigma X_t dW_t) + \frac{1}{2}\left(-\frac{1}{X_t^2}\right)\sigma^2 X_t^2 dt = \left(\mu - \frac{1}{2}\sigma^2\right)dt + \sigma dW_t`)}`),
        step('验证远期合约价值满足 BS 微分方程（选学例题）', T`对 $f(t, S_t) = S_t - K e^{-r(T-t)}$ 求偏导得 $\dfrac{\partial f}{\partial t} = -r K e^{-r(T-t)},\ \dfrac{\partial f}{\partial S} = 1,\ \dfrac{\partial^2 f}{\partial S^2} = 0$。代入 BS 方程左边：${eq(T`\frac{\partial f}{\partial t} + \frac{1}{2}\sigma^2 S_t^2 \frac{\partial^2 f}{\partial S^2} + r S_t \frac{\partial f}{\partial S} - r f = -r K e^{-r(T-t)} + 0 + r S_t - r\left(S_t - K e^{-r(T-t)}\right) = 0`)}因此无股息股票远期合约价值满足 Black-Scholes 偏微分方程（与预期收益率 $\mu$ 无关）。`)
      ]
    });
    return true;
  }

  return false;
}
