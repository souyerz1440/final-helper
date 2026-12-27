// 第五～七章：股指期货 / 商品期货套期保值 / 利率互换与货币互换
// 公式字符串使用 String.raw，LaTeX 反斜杠无需转义。
const f = (n, d = 4) => Number(n.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d });
const pick = a => a[Math.floor(Math.random() * a.length)];
const step = (title, body) => ({ title, body });
const T = String.raw;
const eq = latex => `<div class="equation">$$${latex}$$</div>`;
const table = (headers, rows) =>
  `<div class="table-wrap"><table><thead><tr>${headers.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sgn = (x, d = 2) => (x >= 0 ? '+' : '−') + f(Math.abs(x), d);

export const templatesExt = [
  // ============ 第五章：股指期货 ============
  { id: 'idx_futures_price', name: '股指期货定价（离散现金红利）', chapter: 5, group: '股指期货定价', level: '基础', source: '第五章 · 例（恒生指数期货定价）· PDF 第 14–15 页', formula: T`$$F = S e^{rT} - \sum_s D_s e^{r(T-s)}$$`, kind: 'timeline' },
  { id: 'idx_futures_cont', name: '股指期货定价（连续股息率）', chapter: 5, group: '股指期货定价', level: '基础', source: '第五章 · 作业 1 · PDF 第 25 页', formula: T`$$F = S e^{(r-q)T},\quad \text{基差} = F - S$$`, kind: 'timeline' },
  { id: 'idx_cash_invest', name: '股指期货 + 国债：合成短期股票投资', chapter: 5, group: '股指期货定价', level: '进阶', source: '第五章 · 例（短期股票市场投资）· PDF 第 16 页', formula: T`$$N = \frac{V}{S\cdot M},\quad \Pi = N M(S_T - F_0) + V\cdot r_{\text{国债}}$$`, kind: 'payoff' },
  { id: 'idx_beta_hedge', name: '股指对冲：β 系数与对冲前后价值', chapter: 5, group: '股指套期保值', level: '进阶', source: '第五章 · 例（利用股指对冲）· PDF 第 19–20 页', formula: T`$$N^* = \beta\frac{V_A}{V_F},\quad r_P = r_f + \beta(r_M - r_f)$$`, kind: 'payoff' },
  { id: 'idx_long_hedge', name: '股指期货多头对冲（锁定买入成本）', chapter: 5, group: '股指套期保值', level: '进阶', source: '第五章 · 课堂练习 1 · PDF 第 21–23 页', formula: T`$$\beta_P = \sum_i w_i\beta_i,\quad N^* = \beta_P\frac{V_A}{F\cdot M},\quad \text{净成本} = \text{现货成本} - N M(I_T - F_0)$$`, kind: 'payoff' },
  { id: 'idx_short_hedge', name: '股票组合空头套期保值（加权 β）', chapter: 5, group: '股指套期保值', level: '进阶', source: '第五章 · 课堂练习 2 · PDF 第 24 页', formula: T`$$\beta_P = \sum_i w_i\beta_i,\quad N^* = \beta_P\frac{V_A}{F\cdot M},\quad V_{\text{对冲后}} = V_T + N M(F_0 - F_T)$$`, kind: 'payoff' },
  { id: 'idx_mini_hedge', name: '小型标普 500 期货对冲策略', chapter: 5, group: '股指套期保值', level: '基础', source: '第五章 · 作业 2 · PDF 第 25 页', formula: T`$$N^* = \beta\frac{V_A}{F\cdot M},\quad \Pi = N M(F_0 - F_T) + n(P_T - P_0)$$`, kind: 'payoff' },
  { id: 'quiz567_hs300_beta', name: '沪深 300 股指期货 β 对冲份数', chapter: 5, group: '股指套期保值', level: '基础', source: '5~7章随堂测试 · 填空第 1 题', formula: T`$$N^* = \beta\frac{V_A}{F \cdot M}$$`, kind: 'timeline' },

  // ============ 第六章：商品期货套期保值与套利 ============
  { id: 'cmdty_long_hedge', name: '商品期货多头对冲与基差', chapter: 6, group: '商品套期保值', level: '基础', source: '第六章 · 例（铜加工企业多头对冲）、课堂练习 1 · PDF 第 11–14 页', formula: T`$$\text{实际买入价} = S_T - (F_T - F_0) = F_0 + b_T,\quad b_T = S_T - F_T$$`, kind: 'payoff' },
  { id: 'cmdty_short_hedge', name: '商品期货空头对冲与基差', chapter: 6, group: '商品套期保值', level: '基础', source: '第六章 · 例（阴极铜空头对冲）、课堂练习 2 · PDF 第 15–18 页', formula: T`$$\text{实际卖出价} = S_T + (F_0 - F_T) = F_0 + b_T$$`, kind: 'payoff' },
  { id: 'min_var_ratio', name: '最小方差对冲比率与套期有效性', chapter: 6, group: '最小方差套保', level: '进阶', source: '第六章 · 作业 5 · PDF 第 40 页', formula: T`$$h^* = \rho\frac{\sigma_S}{\sigma_F},\quad N^* = h^*\frac{Q_A}{Q_F},\quad \text{有效性} = \rho^2$$`, kind: 'payoff' },
  { id: 'min_var_cattle', name: '活牛期货最小方差对冲（多头）', chapter: 6, group: '最小方差套保', level: '基础', source: '第六章 · 作业 3 · PDF 第 39 页', formula: T`$$h^* = \rho\frac{\sigma_S}{\sigma_F},\quad N^* = \frac{h^* Q_A}{Q_F}$$`, kind: 'payoff' },
  { id: 'copper_miner_hedge', name: '铜矿企业卖出套保：数量与盈亏', chapter: 6, group: '最小方差套保', level: '进阶', source: '第六章 · 案例分析（铜矿企业卖出套期保值）· PDF 第 23 页', formula: T`$$h^* = \frac{\mathrm{Cov}(P_2,F_2)}{\mathrm{Var}(F_2)},\quad \rho^2 = \frac{\mathrm{Cov}^2}{\mathrm{Var}(P)\mathrm{Var}(F)}$$`, kind: 'payoff' },
  { id: 'cmdty_carry_end', name: '商品期货定价（期末支付储存费）', chapter: 6, group: '商品期货定价', level: '基础', source: '第六章 · 课堂练习 3(1)、作业 1 · PDF 第 34–35、38 页', formula: T`$$F = S e^{rT} + U_T,\quad F = (S + U_0)e^{rT},\ U_0 = U_T e^{-rT}$$`, kind: 'timeline' },
  { id: 'cmdty_carry_adv', name: '商品期货定价（分期预付储存费）', chapter: 6, group: '商品期货定价', level: '进阶', source: '第六章 · 课堂练习 3(2) · PDF 第 34–35 页', formula: T`$$F = (S + U)e^{rT},\quad U = \sum_k u_k e^{-r t_k}$$`, kind: 'timeline' },
  { id: 'convenience_yield', name: '便利收益率反推', chapter: 6, group: '商品期货定价', level: '基础', source: '第六章 · 持有成本与便利收益知识点 · PDF 第 32–36 页', formula: T`$$F = S e^{(r+u-y)T}\ \Rightarrow\ y = r + u - \frac{1}{T}\ln\frac{F}{S}$$`, kind: 'timeline' },
  { id: 'gold_lease', name: '黄金借贷利率与持有成本', chapter: 6, group: '商品期货定价', level: '进阶', source: '第六章 · 作业 4 · PDF 第 39 页', formula: T`$$\text{对冲后黄金借款成本} = (1+\ell)e^{(r+u)T} - 1,\quad \ell^* = (1+R_{\text{现金}})e^{-(r+u)T} - 1$$`, kind: 'timeline' },
  { id: 'calendar_spread_cu', name: '跨期套利：上海期铜（买近卖远）', chapter: 6, group: '套利交易', level: '基础', source: '第六章 · 例（跨期套利，上海期铜）· PDF 第 25–26 页', formula: T`$$\Pi = N_{\text{手}}\cdot m\,[(P^{\text{近}}_{\text{平}} - P^{\text{近}}_{\text{开}}) + (P^{\text{远}}_{\text{开}} - P^{\text{远}}_{\text{平}})]$$`, kind: 'payoff' },
  { id: 'calendar_spread_wheat', name: '跨期套利：小麦价差回归', chapter: 6, group: '套利交易', level: '基础', source: '第六章 · 例（商品期货跨期套利，小麦）· PDF 第 28–29 页', formula: T`$$\Pi/\text{吨} = (P^{1}_{\text{平}} - P^{1}_{\text{开}}) + (P^{5}_{\text{开}} - P^{5}_{\text{平}}) = \Delta\text{价差}$$`, kind: 'payoff' },
  { id: 'spread_cross_market', name: '跨市套利：沪伦铜价差折算', chapter: 6, group: '套利交易', level: '基础', source: '第六章 · 例（跨市套利，期铜）· PDF 第 30–31 页', formula: T`$$P^{\text{LME}}_{\text{元}} = P^{\text{LME}}_{\text{USD}}\times E,\quad \text{价差} = P^{\text{SHFE}} - P^{\text{LME}}_{\text{元}}$$`, kind: 'timeline' },
  { id: 'rolling_hedge', name: '滚动套期保值：展期操作与风险', chapter: 6, group: '套利交易', level: '理解', source: '第六章 · 例（滚动套期保值）· PDF 第 37 页', formula: T`$$\text{展期} = \text{平掉近月} + \text{开立远月},\quad \text{展期盈亏} \approx \text{基差 / 价差变动}$$`, kind: 'text' },
  { id: 'quiz567_min_var_cov', name: '由方差与协方差求最小风险对冲比与套期有效性', chapter: 6, group: '最小方差套保', level: '基础', source: '5~7章随堂测试 · 填空第 2 题', formula: T`$$h^* = \frac{\mathrm{Cov}(\Delta S, \Delta F)}{\mathrm{Var}(\Delta F)},\quad \rho^2 = \frac{\mathrm{Cov}^2}{\mathrm{Var}(\Delta S)\mathrm{Var}(\Delta F)}$$`, kind: 'timeline' },
  { id: 'quiz567_copper_hedge', name: '上期所铜期货多头套保盈利与净成本', chapter: 6, group: '商品套期保值', level: '基础', source: '5~7章随堂测试 · 填空第 3 题', formula: T`$$\Pi_{\text{期货}} = Q(F_T - F_0),\quad \text{净成本} = Q S_T - \Pi_{\text{期货}}$$`, kind: 'payoff' },
  { id: 'quiz567_carry_semiannual', name: '半年复利与每半年预付储存费的商品期货定价', chapter: 6, group: '商品期货定价', level: '进阶', source: '5~7章随堂测试 · 填空第 4 题', formula: T`$$F = (S_0 + U)\left(1+\frac{r}{2}\right)^2,\quad U = u_0 + \frac{u_1}{1+r/2}$$`, kind: 'timeline' },

  // ============ 第七章：利率互换与货币互换 ============
  { id: 'swap_vanilla', name: '标准利率互换：现金流与日计数', chapter: 7, group: '利率互换', level: '基础', source: '第七章 · 例（标准利率互换）· PDF 第 7–9 页', formula: T`$$\text{支付额} = N\times R\times\frac{\text{实际天数}}{360}$$`, kind: 'timeline' },
  { id: 'swap_comparative', name: '比较优势互换（无中介）', chapter: 7, group: '利率互换', level: '基础', source: '第七章 · 例（基于比较优势的利率互换）· PDF 第 10–12 页', formula: T`$$G = (f_B - f_A) - (s_B - s_A),\quad G = G_A + G_B$$`, kind: 'timeline' },
  { id: 'swap_intermediary', name: '互换设计：含金融中介的收益分配', chapter: 7, group: '利率互换', level: '进阶', source: '第七章 · 作业 1 · PDF 第 13、24 页', formula: T`$$G = (f_B - f_A)-(s_B - s_A),\quad G_A = G_B = \frac{G - m}{2}$$`, kind: 'timeline' },
  { id: 'swap_cashflow_value', name: '利率互换估值（FRA 组合法）', chapter: 7, group: '互换估值与定价', level: '进阶', source: '第七章 · 例（利率互换的现金流与估值）· PDF 第 15–16 页', formula: T`$$V = \sum_i (CF^{\text{固}}_i - CF^{\text{浮}}_i)e^{-r_i t_i} = B_{\text{fix}} - B_{\text{fl}}$$`, kind: 'timeline' },
  { id: 'swap_rate', name: '互换利率（平价互换利率）定价', chapter: 7, group: '互换估值与定价', level: '进阶', source: '第七章 · 例（对利率互换定价）· PDF 第 17–18 页', formula: T`$$X = m\,\frac{1 - d_N}{\sum_{i=1}^N d_i},\quad d_i = e^{-r_i t_i}$$`, kind: 'timeline' },
  { id: 'currency_swap_value', name: '货币互换估值（债券组合法）', chapter: 7, group: '互换估值与定价', level: '进阶', source: '第七章 · 例（货币互换合约的价值）· PDF 第 21–23 页', formula: T`$$V_{\text{swap}} = S_0 B_F - B_D$$`, kind: 'bond' },
  { id: 'swap_diagnosis', name: '比较优势与互换：该负责人忽略了什么', chapter: 7, group: '互换估值与定价', level: '理解', source: '第七章 · 作业 2 · PDF 第 24 页', formula: T`$$\text{固定成本} = (L + s) + (\text{互换固定利率} - L) = s + R_{\text{swap}}$$`, kind: 'text' }
];

export function generateExt(id, variant, o) {
  // ===================== CHAPTER 5 =====================
  if (id === 'idx_futures_price') {
    const S = variant ? pick([25000, 26544.29, 28100.5, 30200]) : 26544.29;
    const r = variant ? pick([0.025, 0.028, 0.032]) : 0.028;
    const days = variant ? pick([21, 30, 45, 60]) : 21;
    const D = variant ? pick([9.8, 12, 15.5]) : 9.8;
    const M = 50, Tm = days / 366;
    const F = S * Math.exp(r * Tm) - D;
    Object.assign(o, {
      unit: '点',
      assumption: T`股指合约乘数为 $50$ 港元/点；现金红利折算为指数点数 $D$，在交割日收到（$s = T$），无需再投资；沿用课件口径，一年按 $366$ 天（闰年）计。`,
      question: T`某年 8 月 28 日，香港恒生指数为 $${f(S, 2)}$ 点，无风险年利率为 $${f(r * 100, 1)}\%$（连续复利）。一份 $${days}$ 天后到期的恒生指数期货，在交割日共收到股票现金红利 $${f(D, 1)}\times 50$ 港元（即 $${f(D, 1)}$ 点）。求该期货当日的理论价格，以及一份合约的价值。`,
      answers: [
        { label: '理论期货价格 F（点）', value: F },
        { label: '一份合约价值 F×50（港元）', value: F * M }
      ],
      steps: [
        step('用持有成本法构造无套利组合', T`借入 $S\cdot M$ 现金买入指数成分股，同时卖出一份期货。到期时：偿还借款本息、收到现金红利、交割股票换回期货价。无套利要求净现金流为 $0$：${eq(T`-S e^{rT} + F + D e^{r(T-s)} = 0\ \Rightarrow\ F = S e^{rT} - D e^{r(T-s)}`)}红利在交割日收到，$s = T$，所以 $e^{r(T-s)} = 1$。`),
        step('代入数据', T`${eq(T`F = ${f(S, 2)}\times e^{${r}\times\frac{${days}}{366}} - ${f(D, 1)} = ${f(S * Math.exp(r * Tm), 4)} - ${f(D, 1)} = ${f(F, 4)}\text{ 点}`)}一份合约价值 $= ${f(F, 4)}\times 50 = ${f(F * M, 2)}$ 港元。`),
        step('套利方向判断', T`若市场报价 $F_{\text{mkt}} > F$：借钱买股票、卖期货（正向套利 / cash-and-carry）；若 $F_{\text{mkt}} < F$：卖空股票、买期货（反向套利）。注意：<strong>现金红利使期货价格低于 $S e^{rT}$</strong>。`)
      ]
    });
    return true;
  }
  if (id === 'idx_futures_cont') {
    const S = variant ? pick([1250, 1300, 1420]) : 1300;
    const r = variant ? pick([0.04, 0.05, 0.06]) : 0.05;
    const q = variant ? pick([0.01, 0.02, 0.03]) : 0.01;
    const Tm = variant ? pick([0.25, 0.5, 1 / 6]) : 0.25;
    const M = 250;
    const F = S * Math.exp((r - q) * Tm);
    Object.assign(o, {
      unit: '点',
      assumption: T`构成股指的股票按连续股息率 $q$ 支付红利；标普 500 期货合约乘数为 $250$ 美元/点。`,
      question: T`考虑标普 500 上 $${f(Tm * 12, 0)}$ 个月期的期货合约。假定构成股指的股票提供 $${f(q * 100, 1)}\%$ 的年收益率，股指当前价格为 $${f(S, 0)}$，按连续复利的无风险利率为每年 $${f(r * 100, 1)}\%$。计算期货价格、基差，以及一份合约的价值。`,
      answers: [
        { label: '期货价格 F（点）', value: F },
        { label: '基差 F − S（点）', value: F - S },
        { label: '一份合约价值（美元，乘数 250）', value: F * M }
      ],
      steps: [
        step('连续股息率下的持有成本公式', T`股息率相当于“持有指数的便利收益”，持有成本为 $r - q$：${eq(T`F = S e^{(r-q)T}`)}`),
        step('代入数值', T`${eq(T`F = ${f(S, 0)}\times e^{(${f(r, 4)}-${f(q, 4)})\times ${f(Tm, 4)}} = ${f(F, 4)}`)}基差 $F - S = ${f(F - S, 4)}$ 点（${r > q ? 'r > q，期货升水，基差为正' : 'r < q，期货贴水'}），一份合约价值 $= ${f(F, 4)}\times 250 = ${f(F * M, 2)}$ 美元。`)
      ]
    });
    return true;
  }
  if (id === 'idx_cash_invest') {
    const M = 250;
    const S = variant ? pick([800, 1200, 1250, 1500, 1600]) : 1000;
    const N = variant ? pick([100, 150, 250, 300, 400]) : 200;
    const V = N * S * M;
    const rate = variant ? pick([0.003, 0.004, 0.006, 0.008]) : 0.005;
    const F = variant ? Math.round(S * (1 + rate + pick([-0.003, 0, 0.004]))) : 1005;
    const ST = variant ? Math.round(S * (1 + pick([-0.06, -0.03, 0.03, 0.05, 0.08]))) : 1030;
    const fut = N * M * (ST - F), interest = V * rate;
    const total = fut + interest, direct = V * (ST / S - 1), diff = total - direct;
    Object.assign(o, {
      assumption: T`忽略股票红利；到期时期货价格收敛于现货指数 $F_T = S_T$；国债投资 $1$ 个月收益率 $r$（非年化）。`,
      question: T`投资者想在股票市场作 $1$ 个月的短期投资，资金 $${f(V / 1e4, 0)}$ 万美元。为避免直接买卖股票的高交易费用，他买入 S&P 500 股指期货并将资金投资国债。当前 S&P 500 指数为 $${f(S, 0)}$ 点，合约乘子 $250$ 美元/点，$1$ 个月期期货价格为 $${f(F, 0)}$ 点，国债 $1$ 个月投资回报率为 $${f(rate * 100, 1)}\%$。求应买入的合约份数；假设 $1$ 个月后指数为 $${ST}$ 点，求该组合的总盈亏，并与直接投资股票组合（指数收益）比较。`,
      answers: [
        { label: '应买入期货合约份数', value: N },
        { label: '组合总盈亏（美元）', value: total },
        { label: '组合盈亏 − 直接买股票盈亏（美元）', value: diff }
      ],
      steps: [
        step('确定合约份数（等价于全额持有指数）', T`${eq(T`N = \frac{V}{S\cdot M} = \frac{${f(V, 0)}}{${f(S, 0)}\times 250} = ${f(N, 0)}`)}`),
        step('期货盈亏 + 国债收益', T`${eq(T`\Pi_{\text{期货}} = N M (S_T - F_0) = ${f(N, 0)}\times 250\times(${ST}-${F}) = ${f(fut, 2)}`)}${eq(T`\Pi_{\text{国债}} = ${f(V, 0)}\times ${f(rate * 100, 1)}\% = ${f(interest, 2)}`)}合计 $\Pi = ${f(total, 2)}$ 美元。`),
        step('与直接投资股票比较', T`直接持有指数组合的盈亏为 $V(S_T/S_0 - 1) = ${f(direct, 2)}$ 美元，差额 $= ${f(diff, 2)}$。${Math.abs(diff) < 1e-6 ? `本题 $F_0 = S_0(1+r)$ 恰好成立（$${F} = ${S}\\times ${f(1 + rate, 4)}$），两者完全一致：<strong>期货 + 国债 = 合成股票</strong>。` : '差额来自期货价格偏离无套利水平：$V r - N M(F_0 - S_0) \\ne 0$，此时存在套利机会。'}`)
      ]
    });
    return true;
  }
  if (id === 'idx_beta_hedge') {
    const S0 = variant ? pick([800, 1200, 1400, 1600]) : 1000;
    const F0 = variant ? S0 + pick([8, 12, 15, 20]) : 1010;
    const M = 250;
    const V = variant ? pick([4000000, 6000000, 8000000, 10000000]) : 5050000;
    const beta = variant ? pick([0.8, 1.2, 1.4, 1.8]) : 1.5;
    const ST = variant ? Math.round(S0 * pick([0.85, 0.9, 0.94, 1.06, 1.1])) : 900;
    const FT = ST + 2;
    const rf = 0.01, dq = 0.0025;
    const N = beta * V / (F0 * M);
    const value = x => V * (1 + rf + beta * ((x - S0) / S0 + dq - rf));
    const retIdx = (ST - S0) / S0 + dq;
    const retP = rf + beta * (retIdx - rf);
    const VT = value(ST), futs = N * M * (F0 - FT);
    Object.assign(o, {
      assumption: T`$4$ 个月期期货当前价 $${F0}$ 点，乘子 $250$ 美元/点；$3$ 个月后期货价格 $=$ 指数 $+2$ 点；利率与股息率均按季度复利：$r_f = 1\%$/季，$q = 0.25\%$/季。`,
      question: T`用 $4$ 个月期的 S&P 500 期货对冲组合今后 $3$ 个月的价值。S&P 500 即期 $${S0}$、期货 $${F0}$（$250$ 美元/点），组合当前价值 $${f(V, 0)}$ 美元，无风险利率 $4\%$/年、股指收益率 $1\%$/年（均每年复利 $4$ 次），组合 $\beta = ${beta}$。$3$ 个月后指数为 $${ST}$，期货价格为 $${FT}$。求应卖出的合约份数、期货盈亏及对冲后组合的总价值。`,
      answers: [
        { label: '应卖出期货份数 N*', value: N },
        { label: '期货空头盈亏（美元）', value: futs },
        { label: '对冲后组合总价值（美元）', value: VT + futs }
      ],
      plot: {
        min: Math.round(S0 * 0.8), max: Math.round(S0 * 1.15), K: S0,
        series: [
          { label: '未对冲组合价值', fn: x => value(x) },
          { label: '对冲后总价值', fn: x => value(x) + N * M * (F0 - (x + 2)) }
        ]
      },
      steps: [
        step('计算所需空头合约数', T`${eq(T`N^* = \beta\frac{V_A}{V_F} = ${beta}\times\frac{${f(V, 0)}}{${f(F0, 0)}\times 250} = ${f(N, 4)}`)}`),
        step('用 CAPM 计算组合 3 个月预期价值', T`指数 $3$ 个月总收益率 $= \frac{${ST}-${S0}}{${S0}} + 0.25\% = ${f(retIdx * 100, 2)}\%$：${eq(T`r_P = r_f + \beta(r_M - r_f) = 1\% + ${beta}\times(${f(retIdx * 100, 2)}\% - 1\%) = ${f(retP * 100, 3)}\%`)}${eq(T`V_T = ${f(V, 0)}\times(1 + ${f(retP, 5)}) = ${f(VT, 2)}`)}`),
        step('期货空头盈亏与对冲后价值', T`${eq(T`\Pi_F = N M (F_0 - F_T) = ${f(N, 2)}\times 250\times(${F0} - ${FT}) = ${f(futs, 2)}`)}${eq(T`V_{\text{对冲后}} = ${f(VT, 2)} + ${f(futs, 2)} = ${f(VT + futs, 2)}`)}对冲后的价值近似为 $V(1 + r_f)$ 附近（约 $${f(V * 1.01, 0)}$ 美元），即<strong>把系统性风险对冲掉，只剩无风险收益</strong>。`)
      ]
    });
    return true;
  }
  if (id === 'idx_long_hedge') {
    const scale = variant ? pick([0.6, 0.8, 1.2, 1.5, 2]) : 1;
    const P0 = [5, 10, 20], shares = [200000, 100000, 50000].map(x => Math.round(x * scale)), betas = [1.5, 1.2, 0.9];
    const F0 = variant ? pick([1180, 1250, 1400, 1550, 1680]) : 1322, M = 300;
    const Iend = variant ? Math.round(F0 * (1 + pick([-0.12, -0.06, 0.08, 0.12, 0.18]))) : 1520;
    const g = Iend / F0 - 1;
    const P1 = P0.map((p, i) => Math.round(p * (1 + betas[i] * g) * 100) / 100);
    const V = P0.reduce((a, p, i) => a + p * shares[i], 0);
    const bp = P0.reduce((a, p, i) => a + betas[i] * p * shares[i] / V, 0);
    const Nraw = bp * V / (F0 * M), N = Math.round(Nraw);
    const cost1 = P1.reduce((a, p, i) => a + p * shares[i], 0);
    const futs = N * M * (Iend - F0), net = cost1 - futs;
    Object.assign(o, {
      assumption: T`沪深 300 期货乘数 $300$ 元/点；合约份数按四舍五入取整；期货在 12 月 10 日平仓，期货价格视作与指数同点。`,
      question: T`10 月 8 日，机构得到承诺 12 月 10 日有 $${f(V / 1e4, 0)}$ 万元资金到账，看中 A、B、C 三只股票（当前价 $5$、$10$、$20$ 元），打算每只投资 $${f(V / 3e4, 0)}$ 万元（即买 $${f(shares[0] / 1e4, 0)}$ 万、$${f(shares[1] / 1e4, 0)}$ 万、$${f(shares[2] / 1e4, 0)}$ 万股）。为锁定成本，买入 12 月沪深 300 期货（报价 $${F0}$ 点）。三只股票 $\beta$ 分别为 $1.5$、$1.2$、$0.9$。12 月 10 日期指变为 $${Iend}$ 点，三只股票价格分别为 $${f(P1[0], 2)}$、$${f(P1[1], 2)}$、$${f(P1[2], 2)}$ 元。求应买入的期货份数、期货盈亏以及对冲后的实际买入成本。`,
      answers: [
        { label: '应买入期货份数（取整）', value: N },
        { label: '期货多头盈亏（元）', value: futs },
        { label: '对冲后实际买入成本（元）', value: net }
      ],
      steps: [
        step('计算组合 β 与合约份数', T`各只股票权重均为 $1/3$：${eq(T`\beta_P = \tfrac13(1.5 + 1.2 + 0.9) = ${f(bp, 4)}`)}${eq(T`N^* = \beta_P\frac{V_A}{F\cdot M} = ${f(bp, 4)}\times\frac{${f(V, 0)}}{${F0}\times 300} = ${f(Nraw, 4)} \approx ${N}\text{ 份（买入）}`)}担心踏空（买入价上涨），所以做<strong>多头对冲</strong>。`),
        step('期货盈亏', T`${eq(T`\Pi_F = N M (I_T - F_0) = ${N}\times 300\times(${Iend} - ${F0}) = ${f(futs, 2)}\text{ 元}`)}`),
        step('实际买入成本与对冲效果', T`${table(['股票', '股数', '12 月价格', '买入金额（元）'], P1.map((p, i) => ['ABC'[i], f(shares[i], 0), f(p, 2), f(p * shares[i], 2)]))}不对冲成本 $= ${f(cost1, 2)}$ 元，较计划 $${f(V, 0)}$ 元变动 $${f(cost1 - V, 2)}$ 元；计入期货盈亏 $${f(futs, 2)}$ 元后，净成本 $= ${f(net, 2)}$ 元，与计划相差 $${f(net - V, 2)}$ 元。对冲<strong>大幅降低</strong>了价格波动风险，剩余差异来自取整、$\beta$ 估计误差与基差。`)
      ]
    });
    return true;
  }
  if (id === 'idx_short_hedge') {
    const betas = [1.22, 1.43, 0.96, 1.15, 1.42, 1.5, 1.0, 1.25, 1.33, 1.4];
    const w = [12, 11, 8, 14, 7, 6.5, 10, 12.8, 8.3, 10.4];
    const V0 = variant ? pick([400000, 600000, 800000, 1000000]) : 500000;
    const F0 = variant ? pick([210.5, 240.2, 260.8, 285.4]) : 225.65, M = 500;
    const drop = variant ? pick([-0.14, -0.1, -0.07, 0.06]) : null;
    const VT = variant ? Math.round(V0 * (1 + drop * 1.25)) : 437500;
    const FT = variant ? +(F0 * (1 + drop)).toFixed(2) : 203.1;
    const bp = betas.reduce((a, b, i) => a + b * w[i] / 100, 0);
    const Nraw = bp * V0 / (F0 * M), N = Math.round(Nraw);
    const futs = N * M * (F0 - FT);
    Object.assign(o, {
      assumption: T`课件未给出合约乘数，按教材惯例取 S&P 500 期货 $500$ 美元/点；合约份数四舍五入取整。`,
      question: T`某投资者持有市值 $${f(V0 / 1e4, 0)}$ 万美元的 $10$ 种股票组合，担心今后 $3$ 个月市场下跌，决定用 S&P 500 股指期货（标价 $${f(F0, 2)}$ 点）做空头套保。这 $10$ 种股票的 $\beta$ 依次为 $1.22, 1.43, 0.96, 1.15, 1.42, 1.50, 1.00, 1.25, 1.33, 1.40$，占组合比重（%）依次为 $12, 11, 8, 14, 7, 6.5, 10, 12.8, 8.3, 10.4$。到 12 月 12 日，组合市值变为 $${f(VT, 0)}$ 美元，12 月 S&P 500 期货标价为 $${f(FT, 2)}$ 点。求组合 $\beta$、应卖出合约份数以及对冲后的组合总价值。`,
      answers: [
        { label: '组合 β', value: bp },
        { label: '应卖出期货份数（取整）', value: N },
        { label: '对冲后组合总价值（美元）', value: VT + futs }
      ],
      steps: [
        step('加权计算组合 β', T`${table(['股票', ...betas.map((_, i) => String(i + 1))], [['β', ...betas.map(b => f(b, 2))], ['权重 %', ...w.map(x => f(x, 1))]])}${eq(T`\beta_P = \sum_i w_i\beta_i = ${f(bp, 4)}`)}`),
        step('确定空头合约份数', T`${eq(T`N^* = \beta_P\frac{V_A}{F_0\cdot M} = ${f(bp, 4)}\times\frac{${f(V0, 0)}}{${f(F0, 2)}\times 500} = ${f(Nraw, 4)} \approx ${N}\text{ 份（卖出）}`)}`),
        step('保值效果', T`${eq(T`\Pi_F = N M(F_0 - F_T) = ${N}\times 500\times(${f(F0, 2)} - ${f(FT, 2)}) = ${f(futs, 2)}`)}${eq(T`V_{\text{对冲后}} = ${f(VT, 0)} + ${f(futs, 2)} = ${f(VT + futs, 2)}`)}与不对冲相比，组合市值变动 $${f(VT - V0, 0)}$ 美元，期货盈亏 $${f(futs, 2)}$ 美元，<strong>${VT + futs >= V0 ? '完全对冲甚至略有盈余' : '大部分损失被补偿'}</strong>。`)
      ]
    });
    return true;
  }
  if (id === 'idx_mini_hedge') {
    const shares = variant ? pick([20000, 30000, 40000, 60000, 80000]) : 50000;
    const P0 = variant ? pick([20, 25, 35, 40, 50]) : 30;
    const F0 = variant ? pick([1200, 1400, 1600, 1800, 2000]) : 1500;
    const M = 50;
    const beta = variant ? pick([0.9, 1.1, 1.2, 1.4, 1.6]) : 1.3;
    const drop = variant ? pick([-0.1, -0.06, -0.04, 0.05, 0.08]) : -0.05;
    const FT = +(F0 * (1 + drop)).toFixed(1);
    const PT = variant ? +(P0 * (1 + beta * drop * pick([0.85, 1, 1.15]))).toFixed(2) : +(P0 * (1 + beta * drop)).toFixed(2);
    const V = shares * P0;
    const Nraw = beta * V / (F0 * M), N = Math.round(Nraw);
    const futs = N * M * (F0 - FT), spot = shares * (PT - P0), net = futs + spot;
    Object.assign(o, {
      assumption: T`忽略基差与手续费；$1$ 个月后期货价格与指数同比例变动（$F_T/F_0 = 1 ${drop >= 0 ? '+' : ''}${f(drop * 100, 0)}\%$）。`,
      question: T`某投资者在 $7$ 月 $1$ 日持有 $${f(shares, 0)}$ 股某股票，每股 $${P0}$ 美元，想在今后 $1$ 个月内对冲，采用 $9$ 月份小型标普 500 期货（当前 $${F0}$ 点，一份合约为 $50$ 美元×指数），股票 $\beta = ${beta}$。应卖出多少份合约？若 $1$ 个月后期货为 $${f(FT, 1)}$ 点（${drop >= 0 ? '上涨' : '下跌'} $${f(Math.abs(drop) * 100, 0)}\%$），股价为 $${f(PT, 2)}$ 美元，求期货盈亏与对冲后的净盈亏。`,
      answers: [
        { label: '应卖出期货份数（取整）', value: N },
        { label: '期货空头盈亏（美元）', value: futs },
        { label: '对冲后净盈亏（美元）', value: net }
      ],
      steps: [
        step('确定合约份数', T`${eq(T`N^* = \beta\frac{V_A}{F\cdot M} = ${beta}\times\frac{${f(shares, 0)}\times ${P0}}{${F0}\times 50} = ${f(Nraw, 4)}\approx ${N}\text{ 份（卖出）}`)}`),
        step('分别计算现货与期货盈亏', T`${eq(T`\Pi_{\text{股}} = ${f(shares, 0)}\times(${f(PT, 2)} - ${P0}) = ${f(spot, 2)}`)}${eq(T`\Pi_{\text{期}} = ${N}\times 50\times(${F0} - ${f(FT, 1)}) = ${f(futs, 2)}`)}净盈亏 $= ${f(net, 2)}$ 美元。`),
        step('何时盈利？', T`空头对冲在<strong>指数下跌</strong>时期货盈利。净盈亏 $= N M(F_0 - F_T) + n(P_T - P_0)$：当股价实际变动幅度优于 $\beta$ 预测值（跌得更少或涨得更多）时净盈利，反之净亏损；对冲的目的是削减波动，而不是保证盈利。`)
      ]
    });
    return true;
  }

  // ===================== CHAPTER 6 =====================
  if (id === 'cmdty_long_hedge') {
    const Q = variant ? pick([40, 60, 80, 100, 120]) : 50;
    const S0 = variant ? pick([15500, 16200, 17800, 18500, 19200]) : 17000;
    const F0 = variant ? S0 + pick([80, 120, 160, -80]) : 17100;
    const ST = variant ? S0 + pick([-600, -300, 400, 700, 950]) : 17400;
    const b1 = variant ? pick([-140, -100, -60, -20, 40]) : -100;
    const FT = ST - b1;
    const b0 = S0 - F0;
    const pnl = (FT - F0) * Q, eff = ST - (FT - F0), total = eff * Q;
    Object.assign(o, {
      unit: '元',
      assumption: T`忽略保证金利息与交易成本；期货价格 $=$ 现货价格 $-$ 基差，基差 $b = S - F$；每吨铜购入 $1$ 次。`,
      question: T`$3$ 月 $1$ 日，某铜加工企业 $1$ 个月后需用 $${Q}$ 吨铜作原材料。此时铜现货每吨 $${f(S0, 0)}$ 元。为锁定成本，企业当日买进 $4$ 月份交割的铜期货 $${Q}$ 吨，价格每吨 $${f(F0, 0)}$ 元。$4$ 月 $1$ 日现货涨（跌）至 $${f(ST, 0)}$ 元，期货价格为 $${f(FT, 0)}$ 元，企业买入现货并卖出期货平仓。求期货盈亏、实际每吨采购成本和总采购成本。`,
      answers: [
        { label: '期货多头盈亏（元）', value: pnl },
        { label: '实际每吨采购成本（元/吨）', value: eff },
        { label: '实际总采购成本（元）', value: total }
      ],
      plot: {
        min: S0 - 1000, max: S0 + 1200, K: F0,
        series: [
          { label: '不对冲：每吨成本 = S_T', fn: x => x },
          { label: '多头对冲：每吨成本 = F₀ + b_T', fn: () => F0 + b1 }
        ]
      },
      steps: [
        step('判断对冲方向', T`未来要买入铜、担心价格上涨，应<strong>买入期货</strong>（多头对冲）。期初基差 $b_0 = ${f(S0, 0)} - ${f(F0, 0)} = ${f(b0, 0)}$。`),
        step('期货盈亏与实际成本', T`${eq(T`\Pi_F = (F_T - F_0)\times Q = (${f(FT, 0)} - ${f(F0, 0)})\times ${Q} = ${f(pnl, 0)}\text{ 元}`)}${eq(T`\text{实际成本} = S_T - (F_T - F_0) = ${f(ST, 0)} - ${f(FT - F0, 0)} = ${f(eff, 0)}\text{ 元/吨}`)}总成本 $= ${f(eff, 0)}\times ${Q} = ${f(total, 0)}$ 元。`),
        step('基差解释', T`${eq(T`\text{实际成本} = F_0 + b_T = ${f(F0, 0)} + (${f(b1, 0)}) = ${f(eff, 0)}`)}期末基差 $b_T = ${f(b1, 0)}$，${b1 === b0 ? '与期初基差相同（基差不变），实现<strong>完全对冲</strong>。' : '与期初基差 ' + f(b0, 0) + ' 不同，剩余的是<strong>基差风险</strong>：基差变大（走强）→ 多头对冲成本增加。'}`)
      ]
    });
    return true;
  }
  if (id === 'cmdty_short_hedge') {
    const Q = variant ? pick([4000, 6000, 8000, 12000]) : 10000;
    const S0 = variant ? pick([13000, 13600, 14800, 15600]) : 14200;
    const F0 = variant ? S0 - pick([80, 120, 150, -60]) : 14100;
    const ST = variant ? S0 + pick([-900, -500, 400, 700]) : 13700;
    const b1 = variant ? pick([40, 80, 120, 160, -40]) : 100;
    const FT = ST - b1;
    const pnl = (F0 - FT) * Q, eff = ST + (F0 - FT), total = eff * Q;
    Object.assign(o, {
      unit: '元',
      assumption: T`忽略保证金利息与交易成本；基差 $b = S - F$；$6$ 个月后同时卖出现货并平掉期货。`,
      question: T`某公司 $6$ 个月后将生产出阴极铜 $${f(Q, 0)}$ 吨。当前市场价格为 $${f(S0, 0)}$ 元/吨，$6$ 个月后交割的期货合约目前价格为 $${f(F0, 0)}$ 元/吨。公司现在卖出对应数量的期货。$6$ 个月后现货价格为 $${f(ST, 0)}$ 元/吨，期货价格为 $${f(FT, 0)}$ 元/吨，平仓。求期货盈亏、实际每吨卖出价格与总销售收入。`,
      answers: [
        { label: '期货空头盈亏（元）', value: pnl },
        { label: '实际每吨卖出价格（元/吨）', value: eff },
        { label: '实际总收入（元）', value: total }
      ],
      plot: {
        min: S0 - 1500, max: S0 + 600, K: F0,
        series: [
          { label: '不对冲：每吨收入 = S_T', fn: x => x },
          { label: '空头对冲：每吨收入 = F₀ + b_T', fn: () => F0 + b1 }
        ]
      },
      steps: [
        step('判断对冲方向', T`未来要卖出铜、担心价格下跌，应<strong>卖出期货</strong>（空头对冲）。期初基差 $b_0 = ${f(S0, 0)} - ${f(F0, 0)} = ${f(S0 - F0, 0)}$。`),
        step('期货盈亏与实际售价', T`${eq(T`\Pi_F = (F_0 - F_T)\times Q = (${f(F0, 0)} - ${f(FT, 0)})\times ${f(Q, 0)} = ${f(pnl, 0)}\text{ 元}`)}${eq(T`\text{实际售价} = S_T + (F_0 - F_T) = ${f(ST, 0)} + ${f(F0 - FT, 0)} = ${f(eff, 0)}\text{ 元/吨}`)}总收入 $= ${f(total, 0)}$ 元。`),
        step('基差解释', T`${eq(T`\text{实际售价} = F_0 + b_T = ${f(F0, 0)} + ${f(b1, 0)} = ${f(eff, 0)}`)}${b1 === S0 - F0 ? '基差不变，对冲完全有效。' : '期末基差与期初不同，剩余<strong>基差风险</strong>：基差变大（走强）对空头对冲有利，变小（走弱）不利。'}`)
      ]
    });
    return true;
  }
  if (id === 'min_var_ratio') {
    const Q = variant ? pick([40000, 60000, 75000, 85000, 100000]) : 55000;
    const size = 5000;
    const S = variant ? pick([22, 25, 32, 36, 42]) : 28;
    const F = variant ? S + pick([-2, -1, 1, 2]) : 27;
    const sS = variant ? pick([0.36, 0.48, 0.54, 0.62]) : 0.43;
    const sF = variant ? pick([0.35, 0.42, 0.48, 0.52]) : 0.40;
    const rho = variant ? pick([0.75, 0.82, 0.88, 0.92]) : 0.95;
    const h = rho * sS / sF, Nraw = h * Q / size;
    Object.assign(o, {
      assumption: T`套保期内价格变化的标准差按题设；合约份数不取整时仅作理论值，实际取整为 $${Math.round(Nraw)}$ 份。`,
      question: T`某交易员持有 $${f(Q, 0)}$ 单位的某种资产，想用另一种相关期货对冲，每份期货为 $5{,}000$ 单位。资产每单位即期价格 $${S}$ 美元，对冲期限内价格变化标准差 $${f(sS, 2)}$ 美元；期货价格 $${F}$ 美元，期货价格变化标准差 $${f(sF, 2)}$ 美元；即期价格与期货价格变化的相关系数 $${f(rho, 2)}$。求最小方差对冲比率 $h^*$、最优期货合约数（不取整）和套期有效性指标。应采用多头还是空头？`,
      answers: [
        { label: '最小方差对冲比率 h*', value: h },
        { label: '最优合约数 N*（不取整）', value: Nraw },
        { label: '套期有效性 ρ²', value: rho * rho }
      ],
      steps: [
        step('最小方差对冲比率', T`${eq(T`h^* = \rho\frac{\sigma_S}{\sigma_F} = ${f(rho, 2)}\times\frac{${f(sS, 2)}}{${f(sF, 2)}} = ${f(h, 5)}`)}`),
        step('最优合约数与方向', T`${eq(T`N^* = h^*\frac{Q_A}{Q_F} = ${f(h, 5)}\times\frac{${f(Q, 0)}}{5{,}000} = ${f(Nraw, 4)}\approx ${Math.round(Nraw)}`)}交易员<strong>持有资产（现货多头）</strong>，应采用<strong>空头</strong>对冲（卖出期货）。`),
        step('套期有效性', T`${eq(T`\text{有效性} = \rho^2 = ${f(rho, 2)}^2 = ${f(rho * rho, 4)}`)}表示最优对冲消除了现货价格变动方差的 $${f(rho * rho * 100, 2)}\%$；$\rho$ 越接近 $\pm 1$ 套保越有效。`)
      ]
    });
    return true;
  }
  if (id === 'min_var_cattle') {
    const Q = variant ? pick([200000, 400000]) : 200000, size = 40000;
    const sS = variant ? pick([1.2, 1.5]) : 1.2, sF = variant ? pick([1.4, 1.6]) : 1.4, rho = variant ? pick([0.6, 0.7, 0.8]) : 0.7;
    const h = rho * sS / sF, Nraw = h * Q / size;
    Object.assign(o, {
      assumption: T`价格变化为每月价格变化；合约数最终取整到最近整数。`,
      question: T`活牛市场价格每月变化的标准差为每磅 $${f(sS, 1)}$ 美分，活牛期货价格每月变化的标准差为每磅 $${f(sF, 1)}$ 美分，两者价格变化的相关系数为 $${f(rho, 1)}$。$10$ 月 $15$ 日，一位牛肉商需在 $11$ 月 $15$ 日买入 $${f(Q, 0)}$ 磅活牛，准备用 $12$ 月到期的期货合约对冲，每份合约 $40{,}000$ 磅。求最小方差对冲比率、应持有的合约份数及方向。`,
      answers: [
        { label: '最小方差对冲比率 h*', value: h },
        { label: '应持有合约份数（取整）', value: Math.round(Nraw) }
      ],
      steps: [
        step('计算对冲比率', T`${eq(T`h^* = \rho\frac{\sigma_S}{\sigma_F} = ${f(rho, 1)}\times\frac{${f(sS, 1)}}{${f(sF, 1)}} = ${f(h, 4)}`)}`),
        step('合约份数与方向', T`${eq(T`N^* = \frac{h^* Q_A}{Q_F} = \frac{${f(h, 4)}\times ${f(Q, 0)}}{40{,}000} = ${f(Nraw, 4)}\approx ${Math.round(Nraw)}`)}牛肉商未来要买入活牛、担心涨价，应<strong>买入 ${Math.round(Nraw)} 份期货（多头）</strong>。注意：最优比率 $h^*$ 通常不是 $1$。`)
      ]
    });
    return true;
  }
  if (id === 'copper_miner_hedge') {
    const cov = 49151.61, vF = 61898.31, vP = 59285.92;
    const Q = variant ? pick([4000, 6000, 8000, 10000]) : 5000;
    const S0 = variant ? pick([16200, 16800, 17600, 18400]) : 17180;
    const F0 = variant ? S0 + pick([500, 750, 900]) : 17930;
    const h = cov / vF, hq = h * Q, eff2 = cov * cov / (vP * vF);
    const Qf = variant ? Math.round(hq / 500) * 500 : 4000;
    const ST = variant ? S0 + pick([-1800, -1200, -600, 800]) : 15780;
    const FT = ST;
    const futs = (F0 - FT) * Qf, spot = (ST - S0) * Q, net = futs + spot;
    Object.assign(o, {
      unit: '元',
      assumption: T`期末现货与期货价格相同（基差为 $0$）；方差、协方差为价格变化的样本估计量；忽略保证金与交易费用。`,
      question: T`$2001$ 年 $2$ 月 $15$ 日铜现货价格 $${f(S0, 0)}$ 元/吨，某铜矿公司预计 $6$–$7$ 月生产铜 $${f(Q, 0)}$ 吨，认为铜价下跌可能性较大，将卖出套保。已知 $\mathrm{Cov}(P_2,F_2) = 49{,}151.61$，$\mathrm{Var}(F_2) = 61{,}898.31$，$\mathrm{Var}(P_2) = 59{,}285.92$。（1）理论最优套保数量是多少吨？（2）若公司以 $${f(F0, 0)}$ 元/吨卖出 $${f(Qf, 0)}$ 吨铜期货，$7$ 月 $17$ 日现货与期货价格均为 $${f(ST, 0)}$ 元/吨，求该公司现货与期货合计的总盈亏。`,
      answers: [
        { label: '最优套保比率 h*', value: h },
        { label: '最优套保数量（吨）', value: hq },
        { label: '现货 + 期货合计盈亏（元）', value: net }
      ],
      steps: [
        step('最小方差套保比率', T`${eq(T`h^* = \frac{\mathrm{Cov}(P_2,F_2)}{\mathrm{Var}(F_2)} = \frac{49{,}151.61}{61{,}898.31} = ${f(h, 5)}`)}${eq(T`\text{套保数量} = h^*\times ${f(Q, 0)} = ${f(hq, 2)}\text{ 吨}\approx ${f(Qf, 0)}\text{ 吨（取整）}`)}套期有效性 $\rho^2 = \frac{\mathrm{Cov}^2}{\mathrm{Var}(P)\mathrm{Var}(F)} = ${f(eff2, 4)}$。`),
        step('期货空头盈亏', T`${eq(T`\Pi_F = (F_0 - F_T)\times ${f(Qf, 0)} = (${f(F0, 0)} - ${f(FT, 0)})\times ${f(Qf, 0)} = ${f(futs, 0)}\text{ 元}`)}`),
        step('现货盈亏与合计', T`${eq(T`\Pi_S = (${f(ST, 0)} - ${f(S0, 0)})\times ${f(Q, 0)} = ${f(spot, 0)}\text{ 元}`)}${eq(T`\Pi = ${f(spot, 0)} + ${f(futs, 0)} = ${f(net, 0)}\text{ 元}`)}${net >= 0 ? '期货盈利覆盖现货下跌损失。' : '损失未被完全覆盖，因套保数量不足或价格走势不同。'}`)
      ]
    });
    return true;
  }
  if (id === 'cmdty_carry_end') {
    const pr = variant ? [pick([320, 380, 520, 80, 60, 120, 200, 95]), pick([1.5, 2, 3, 4, 5]), pick([0.04, 0.05, 0.06, 0.08]), pick([0.5, 1, 1.5, 2])] : [450, 2, 0.07, 1];
    const [S, u, r, Tm] = pr;
    const U0 = u * Math.exp(-r * Tm);
    const F = S * Math.exp(r * Tm) + u;
    Object.assign(o, {
      assumption: T`商品不提供中间收入；储存费在期末（交割日）一次性支付；$r$ 为连续复利。`,
      question: T`考虑某商品上的 $${f(Tm, 1)}$ 年期期货合约。该商品不提供中间收入，贮存单位商品的费用为每年 $${f(u, 2)}$ 美元，在期末支付。商品即期价格为 $${f(S, 2)}$ 美元，对应所有期限的无风险连续利率均为每年 $${f(r * 100, 1)}\%$。计算储存费现值和期货合约的理论价格。`,
      answers: [
        { label: '储存费现值 U₀（美元）', value: U0 },
        { label: '期货理论价格 F（美元）', value: F }
      ],
      steps: [
        step('储存费折现', T`${eq(T`U_0 = u\,e^{-rT} = ${f(u, 2)}\,e^{-${f(r, 4)}\times ${f(Tm, 2)}} = ${f(U0, 4)}`)}`),
        step('持有成本法定价', T`${eq(T`F = (S + U_0)e^{rT} = (${f(S, 2)} + ${f(U0, 4)})\times e^{${f(r, 4)}\times ${f(Tm, 2)}} = ${f(F, 4)}\text{ 美元}`)}等价地：$F = S e^{rT} + u = ${f(S * Math.exp(r * Tm), 4)} + ${f(u, 2)}$（期末支付的储存费直接加在终值上）。`)
      ]
    });
    return true;
  }
  if (id === 'cmdty_carry_adv') {
    const S = variant ? pick([25, 30, 18]) : 25;
    const uYear = variant ? pick([0.24, 0.36, 0.2]) : 0.24;
    const r = variant ? pick([0.04, 0.05, 0.06]) : 0.05;
    const months = variant ? pick([9, 6]) : 9;
    const Tm = months / 12;
    const times = []; for (let t = 0; t < Tm - 1e-9; t += 0.25) times.push(t);
    const uq = uYear / 4;
    const U = times.reduce((a, t) => a + uq * Math.exp(-r * t), 0);
    const F = (S + U) * Math.exp(r * Tm);
    Object.assign(o, {
      assumption: T`储存费每季度<strong>预付</strong>一次（期初支付），连续复利，所有期限利率相同。`,
      question: T`白银现价为每盎司 $${f(S, 2)}$ 美元，每年贮存费用为每盎司 $${f(uYear, 2)}$ 美元，贮存费用每季度预付一次，假设所有期限的利率均为每年 $${f(r * 100, 1)}\%$（连续复利）。计算 $${months}$ 个月后交割的期货价格。`,
      answers: [
        { label: '储存费现值 U（美元）', value: U },
        { label: '期货理论价格 F（美元）', value: F }
      ],
      steps: [
        step('列出每季度预付储存费的支付时点', T`每季度支付 $${f(uq, 4)}$ 美元，支付时点 $t = ${times.map(t => f(t, 2)).join(', ')}$ 年（期初即付第一笔）。`),
        step('储存费现值', T`${eq(T`U = ${f(uq, 4)}\left(${times.map(t => `e^{-${f(r, 3)}\\times ${f(t, 2)}}`).join(' + ')}\right) = ${f(U, 5)}`)}`),
        step('持有成本法定价', T`${eq(T`F = (S + U)e^{rT} = (${f(S, 2)} + ${f(U, 5)})\times e^{${f(r, 3)}\times ${f(Tm, 2)}} = ${f(F, 4)}\text{ 美元}`)}`)
      ]
    });
    return true;
  }
  if (id === 'convenience_yield') {
    const S = variant ? pick([100, 450, 80]) : 100;
    const r = variant ? pick([0.04, 0.05, 0.06]) : 0.05;
    const u = variant ? pick([0.01, 0.02, 0.03]) : 0.02;
    const Tm = variant ? pick([0.5, 1]) : 0.5;
    const F = variant ? +(S * Math.exp(pick([0.02, 0.04, 0.06]) * Tm)).toFixed(2) : 102;
    const y = r + u - Math.log(F / S) / Tm;
    const Ftheory = S * Math.exp((r + u) * Tm);
    Object.assign(o, {
      assumption: T`储存费按价值比例 $u$ 年率连续计提；所有利率连续复利；本题为消费性商品，$y$ 为便利收益率。`,
      question: T`某消费性商品现价为 $${f(S, 2)}$，$${f(Tm * 12, 0)}$ 个月期期货价格为 $${f(F, 2)}$。无风险利率为每年 $${f(r * 100, 1)}\%$，储存成本率为每年 $${f(u * 100, 1)}\%$（均为连续复利）。求不考虑便利收益时的期货理论价格及隐含便利收益率 $y$。`,
      answers: [
        { label: '无便利收益时的理论价 F*', value: Ftheory },
        { label: '隐含便利收益率 y（%）', value: y * 100 }
      ],
      steps: [
        step('持有成本模型（含便利收益）', T`${eq(T`F = S e^{(r + u - y)T}`)}若 $y = 0$：$F^* = ${f(S, 2)}\,e^{(${f(r, 3)} + ${f(u, 3)})\times ${f(Tm, 2)}} = ${f(Ftheory, 4)}$。`),
        step('反解便利收益率', T`${eq(T`y = r + u - \frac{1}{T}\ln\frac{F}{S} = ${f(r + u, 3)} - \frac{1}{${f(Tm, 2)}}\ln\frac{${f(F, 2)}}{${f(S, 2)}} = ${f(y * 100, 4)}\%`)}${y > 0 ? '实际期货价格低于 $F^*$，持有实物的“便利”（保障生产、避免缺货）被市场定价为 $y>0$。' : '$y \\le 0$：持有实物无额外便利。'}`)
      ]
    });
    return true;
  }
  if (id === 'gold_lease') {
    const cash = variant ? pick([0.11, 0.1, 0.12]) : 0.11;
    const lease = variant ? pick([0.02, 0.01, 0.03]) : 0.02;
    const r = variant ? pick([0.0925, 0.08, 0.1]) : 0.0925;
    const u = variant ? pick([0.005, 0.01]) : 0.005;
    const carry = Math.exp(r + u);
    const hedged = (1 + lease) * carry - 1;
    const fair = (1 + cash) / carry - 1;
    Object.assign(o, {
      assumption: T`现金贷款与黄金贷款利率均为每年复利一次；无风险利率 $r$ 与储存费用率 $u$ 为连续复利；黄金到期用远期（期货）价格 $F = S e^{(r+u)T}$ 锁定还款成本。`,
      question: T`某银行向客户提供两种选择：以 $${f(cash * 100, 1)}\%$ 的利率借入现金，或以 $${f(lease * 100, 1)}\%$ 的利率借入黄金（借入黄金须以黄金形式支付利息：借 $100$ 盎司，$1$ 年后须偿还 $${f(100 * (1 + lease), 0)}$ 盎司）。无风险利率为每年 $${f(r * 100, 2)}\%$，储存费用率为每年 $${f(u * 100, 1)}\%$。同现金贷款相比，借入黄金的利率是太高还是太低？求对冲价格风险后的黄金借款等价现金成本，以及“公平”的黄金借款利率。`,
      answers: [
        { label: '黄金借款等价现金年成本（%）', value: hedged * 100 },
        { label: '公平黄金借款利率 ℓ*（%）', value: fair * 100 }
      ],
      steps: [
        step('把黄金借款折算成现金成本', T`借 $1$ 单位黄金（价值 $S$），$1$ 年后须还 $(1+\ell)$ 单位黄金；用远期锁定购金成本 $F = S e^{(r+u)T}$：${eq(T`\text{现金成本} = \frac{(1+\ell)F}{S} - 1 = (1+${f(lease, 3)})e^{${f(r + u, 4)}} - 1 = ${f(hedged * 100, 4)}\%`)}`),
        step('与现金贷款利率比较', T`黄金借款等价成本 $${f(hedged * 100, 3)}\%$ ${hedged > cash ? '>' : '<'} 现金贷款 $${f(cash * 100, 2)}\%$：借黄金的利率相对<strong>${hedged > cash ? '太高' : '太低'}</strong>。令二者相等得公平利率：${eq(T`\ell^* = (1+R_{\text{现金}})e^{-(r+u)T} - 1 = ${f(1 + cash, 3)}e^{-${f(r + u, 4)}} - 1 = ${f(fair * 100, 4)}\%`)}`)
      ]
    });
    return true;
  }
  if (id === 'calendar_spread_cu') {
    const lots = variant ? pick([10, 15, 25, 30, 40]) : 20, m = 5;
    const n0 = variant ? pick([19800, 20500, 22400, 23600]) : 21190;
    const f0 = variant ? n0 + pick([280, 360, 440, 520]) : 21510;
    const nC = variant ? n0 + pick([-1100, -500, 300, 700]) : 20080;
    const fC = variant ? nC + pick([20, 80, 140, 220]) : 20090;
    const pNear = nC - n0, pFar = f0 - fC, unit = pNear + pFar, total = unit * lots * m;
    Object.assign(o, {
      unit: '元',
      assumption: T`每手 $5$ 吨；买入近月（$312$）、卖出远月（$402$）建立价差套利；忽略手续费。`,
      question: T`某客户认为 $2003$ 年 $11$ 月 $3$ 日上海期铜 $312$ 合约 $${f(n0, 0)}$ 元/吨与 $402$ 合约 $${f(f0, 0)}$ 元/吨的价差偏大。若他在 $11$ 月 $21$ 日以 $${f(nC, 0)}$ 元/吨价格卖出 $${lots}$ 手 $312$ 合约，以 $${f(fC, 0)}$ 元/吨价格买入 $${lots}$ 手 $402$ 合约，计算每吨盈亏、价差变化与总盈亏。`,
      answers: [
        { label: '平仓价差（402 − 312，元/吨）', value: fC - nC },
        { label: '每吨净盈亏（元）', value: unit },
        { label: '总盈亏（元）', value: total }
      ],
      steps: [
        step('建仓方向', T`开仓价差 $= ${f(f0, 0)} - ${f(n0, 0)} = ${f(f0 - n0, 0)}$ 元/吨，认为偏大，预计回归：<strong>买入近月 312、卖出远月 402</strong>（买近卖远）。`),
        step('分别计算两腿盈亏', T`${eq(T`\Pi_{312} = ${f(nC, 0)} - ${f(n0, 0)} = ${f(pNear, 0)}\text{ 元/吨}`)}${eq(T`\Pi_{402} = ${f(f0, 0)} - ${f(fC, 0)} = ${f(pFar, 0)}\text{ 元/吨}`)}每吨净盈亏 $= ${f(unit, 0)}$ 元；平仓价差 $= ${f(fC - nC, 0)}$，价差由 $${f(f0 - n0, 0)}$ 变化 $${f((fC - nC) - (f0 - n0), 0)}$。`),
        step('总盈亏', T`${eq(T`\Pi = ${f(unit, 0)}\times ${lots}\times 5 = ${f(total, 0)}\text{ 元}`)}跨期套利赚取的是<strong>价差变化</strong>，与价格总体涨跌基本无关。`)
      ]
    });
    return true;
  }
  if (id === 'calendar_spread_wheat') {
    const near0 = variant ? pick([1080, 1200, 1320, 1450]) : 1140;
    const far0 = variant ? near0 + pick([90, 120, 150, 180]) : 1245;
    const nearC = variant ? near0 + pick([-40, -15, 20, 45]) : 1120;
    const farC = variant ? nearC + pick([35, 50, 70, 95]) : 1180;
    const pn = nearC - near0, pf = far0 - farC, unit = pn + pf;
    Object.assign(o, {
      unit: '元',
      assumption: T`$10$ 月 $30$ 日买入 $1$ 月合约、卖出 $5$ 月合约；$12$ 月 $31$ 日在临近 $1$ 月合约交割前同时平仓；忽略交易费用和持仓成本。`,
      question: T`某商品交易所 $1$ 月小麦合约价格为 $${f(near0, 0)}$ 元/吨，$5$ 月合约为 $${f(far0, 0)}$ 元/吨。公司认为这一不正常价差会随交割临近回归，于 $10$ 月 $30$ 日买进 $1$ 月合约、卖出 $5$ 月合约；$12$ 月 $31$ 日 $1$ 月合约价格为 $${f(nearC, 0)}$ 元/吨、$5$ 月合约为 $${f(farC, 0)}$ 元/吨，公司同时平仓。求平仓价差及每吨盈亏。`,
      answers: [
        { label: '平仓时价差（5月 − 1月，元/吨）', value: farC - nearC },
        { label: '每吨净盈亏（元）', value: unit }
      ],
      steps: [
        step('分析价差', T`开仓价差 $= ${f(far0, 0)} - ${f(near0, 0)} = ${f(far0 - near0, 0)}$ 元/吨，认为偏大，故<strong>买近卖远</strong>。`),
        step('平仓盈亏', T`${eq(T`\Pi_{1\text{月}} = ${f(nearC, 0)} - ${f(near0, 0)} = ${f(pn, 0)}`)}${eq(T`\Pi_{5\text{月}} = ${f(far0, 0)} - ${f(farC, 0)} = ${f(pf, 0)}`)}净盈亏 $= ${f(unit, 0)}$ 元/吨，恰等于价差缩小量 $${f(far0 - near0, 0)} - ${f(farC - nearC, 0)} = ${f((far0 - near0) - (farC - nearC), 0)}$。`),
        step('补充：若持有至实物交割', T`买入 $1$ 月合约持有至交割，则需承担<strong>仓储与资金成本</strong>，再在 $5$ 月合约上卖出；盈利 $=$ 价差扣除持有成本，只有当价差大于完全持有成本（$cost\ of\ carry$）时才存在套利。`)
      ]
    });
    return true;
  }
  if (id === 'spread_cross_market') {
    const shfe = variant ? pick([15200, 16800, 18500, 21400, 24800]) : 17360;
    const lme = variant ? pick([1520, 1780, 2100, 2450, 2800]) : 1640;
    const E = variant ? pick([7.15, 7.25, 7.8, 8.1, 8.28]) : 8.28;
    const lmeCny = lme * E, gap = shfe - lmeCny;
    Object.assign(o, {
      unit: '元/吨',
      assumption: T`忽略运输费、关税、增值税、仓储与资金成本、交割月份差异；实际套利需价差覆盖全部成本。`,
      question: T`$2000$ 年 $4$ 月 $17$ 日，某投机商发现上海期货交易所 $8$ 月交割期铜价格为 $${f(shfe, 0)}$ 元/吨，伦敦 LME $7$ 月交割期铜价格为 $${f(lme, 0)}$ 美元/吨，当时汇率 $1$ 美元 $= ${f(E, 2)}$ 元。将 LME 价格折算为人民币，求跨市价差，并说明套利方向。`,
      answers: [
        { label: 'LME 折合人民币价（元/吨）', value: lmeCny },
        { label: '沪 − 伦价差（元/吨）', value: gap }
      ],
      steps: [
        step('统一计价单位', T`${eq(T`P^{\text{LME}}_{\text{元}} = ${f(lme, 0)}\times ${f(E, 2)} = ${f(lmeCny, 2)}\text{ 元/吨}`)}`),
        step('比较价差并给出方向', T`${eq(T`\text{价差} = ${f(shfe, 0)} - ${f(lmeCny, 2)} = ${f(gap, 2)}\text{ 元/吨}`)}${gap > 0 ? '上海价格<strong>高于</strong>伦敦折算价：在 LME <strong>买入</strong>期铜、在 SHFE <strong>卖出</strong>期铜，待价差缩小或实物交割时获利。' : '上海价格低于伦敦折算价：在 SHFE 买入、在 LME 卖出。'}若价差大于运输、关税、增值税、资金与仓储等<strong>全部成本</strong>，才有利可图。`)
      ]
    });
    return true;
  }
  if (id === 'rolling_hedge') {
    const qty = variant ? pick([60000, 80000, 120000, 150000, 200000]) : 100000;
    const y0 = variant ? pick([2019, 2020, 2021, 2022]) : 2018;
    const lots = qty / 1000;
    Object.assign(o, {
      assumption: T`每手合约规模按 $1{,}000$ 桶计；不考虑保证金利息；合约月份按题设。`,
      question: T`$${y0}$ 年 $8$ 月，一家中国公司预计 $${y0 + 2}$ 年 $6$ 月卖出 $${f(qty, 0)}$ 桶原油，决定用上海国际能源交易中心的原油期货做空头套保。$${y0 + 2}$ 年 $9$ 月到期的合约几乎没有成交量，公司采用滚动套期保值：$${y0}.8$ 卖出 $${y0}.12$ 合约 → $${y0}.11$ 买入平仓并卖出 $${y0 + 1}.06$ 合约 → $${y0 + 1}.5$ 买入平仓并卖出 $${y0 + 2}.12$ 合约 → $${y0 + 2}.9$ 买入平仓。请写出每一步的合约数量与操作方向，并说明滚动套保的主要风险。`,
      steps: [
        step('确定所需合约份数', T`${eq(T`N = \frac{${f(qty, 0)}}{1{,}000} = ${lots}\text{ 手}`)}方向为<strong>卖出（空头对冲）</strong>：担心未来卖出时油价下跌。`),
        step('逐次展期的操作', table(['时点', '平仓（买入）', '开仓（卖出）', '数量'], [[`${y0}.8`, '—', `${y0}.12 合约`, `${lots} 手`], [`${y0}.11 展期 1`, `${y0}.12 合约`, `${y0 + 1}.06 合约`, `${lots} 手`], [`${y0 + 1}.5 展期 2`, `${y0 + 1}.06 合约`, `${y0 + 2}.12 合约`, `${lots} 手`], [`${y0 + 2}.9 结束`, `${y0 + 2}.12 合约`, '—', `${lots} 手`]]) + T`<p>每次展期是“买近卖远”的组合，保持空头头寸总量不变，把近月即将到期的风险转移至更远月份。</p>`),
        step('滚动套保的主要风险', T`① <strong>展期风险 / 价差风险</strong>：展期时新旧合约价差（期限结构）变化会带来盈亏；② <strong>基差风险</strong>：最终平仓时现货与期货价格不收敛于完全对冲；③ <strong>现金流风险</strong>：中间各期期货盯市亏损需追加保证金，而现货盈利要到期末才实现（如德国金属公司 MG 事件）；④ <strong>流动性风险</strong>：远月合约成交量小，冲击成本高。`)
      ]
    });
    return true;
  }

  // ===================== CHAPTER 7 =====================
  if (id === 'swap_vanilla') {
    const Nn = variant ? pick([100000000, 50000000, 200000000]) : 100000000;
    const fixed = variant ? pick([0.028, 0.03, 0.025]) : 0.028;
    const r1 = variant ? pick([0.0218906, 0.025, 0.02]) : 0.0218906;
    const d1 = variant ? pick([90, 91, 92]) : 92;
    const d2 = variant ? pick([90, 91, 92]) : 90;
    const fx1 = Nn * fixed * d1 / 360, fx2 = Nn * fixed * d2 / 360, fl1 = Nn * r1 * d1 / 360, net1 = fx1 - fl1;
    Object.assign(o, {
      unit: '美元',
      assumption: T`计息基准为实际天数/$360$；浮动利率为首期已确定的初始利率（已含利差）；不考虑节假日顺延之外的调整。`,
      question: T`标准利率互换：名义本金 $${f(Nn / 1e8, 2)}$ 亿美元，期限 $3$ 年，每 $3$ 个月支付一次。金融机构 A 支付固定利率 $${f(fixed * 100, 2)}\%$，金融机构 B 支付浮动利率（USD-LIBOR $+$ 利差）。第 $1$ 个计息期（$2010.10.21$—$2011.1.21$）实际天数为 $${d1}$ 天，浮动利率初始值 $${f(r1 * 100, 5)}\%$；第 $2$ 个计息期（$2011.1.21$—$2011.4.21$）实际天数为 $${d2}$ 天。求：A 第 $1$、$2$ 期应付固定利息，B 第 $1$ 期应付浮动利息，以及第 $1$ 期净额结算（A 净付给 B）的金额。`,
      answers: [
        { label: 'A 第 1 期固定利息（美元）', value: fx1 },
        { label: 'A 第 2 期固定利息（美元）', value: fx2 },
        { label: 'B 第 1 期浮动利息（美元）', value: fl1 },
        { label: '第 1 期 A 净付 B（美元）', value: net1 }
      ],
      steps: [
        step('固定利息', T`${eq(T`C^{\text{固}}_k = N\times R\times\frac{d_k}{360}`)}${eq(T`C^{\text{固}}_1 = ${f(Nn, 0)}\times ${f(fixed * 100, 2)}\%\times\frac{${d1}}{360} = ${f(fx1, 2)}`)}${eq(T`C^{\text{固}}_2 = ${f(Nn, 0)}\times ${f(fixed * 100, 2)}\%\times\frac{${d2}}{360} = ${f(fx2, 2)}`)}`),
        step('浮动利息（期初重置、期末支付）', T`${eq(T`C^{\text{浮}}_1 = ${f(Nn, 0)}\times ${f(r1 * 100, 5)}\%\times\frac{${d1}}{360} = ${f(fl1, 2)}`)}利率在计息期前两个工作日重置，付款时已知。`),
        step('净额结算', T`利率互换只交换<strong>利息差额</strong>，不交换本金：${eq(T`${f(fx1, 2)} - ${f(fl1, 2)} = ${f(net1, 2)}\text{（A 净付 B）}`)}`)
      ]
    });
    return true;
  }
  if (id === 'swap_comparative') {
    const fA = variant ? pick([7, 6.5, 5.5]) : 7;
    const fB = variant ? pick([8.5, 8, 7.2]) : 8.5;
    const sA = variant ? pick([0.4, 0.3, 0.2]) : 0.4;
    const sB = variant ? pick([0.7, 0.9, 0.8]) : 0.7;
    const G = (fB - fA) - (sB - sA);
    const gA = variant ? G / 2 : 0.8, gB = G - gA;
    const aNet = sA - gA, bNet = fB - gB;
    Object.assign(o, {
      unit: '%',
      assumption: T`无中介；AAA 想要浮动利率贷款，BBB 想要固定利率贷款；$G_A$ 为 AAA 获得的节省，$G_B$ 为 BBB 获得的节省（课件中 $G_A = ${f(0.8, 1)}\%$）。名义本金 $100$ 万美元。`,
      question: T`AAACorp 与 BBBCorp 的信用评级分别为 AAA 与 BBB。长期固定利率融资成本分别为 $${f(fA, 1)}\%$ 与 $${f(fB, 1)}\%$；短期浮动利率融资成本分别为 LIBOR $+${f(sA, 1)}\%$ 与 LIBOR $+${f(sB, 1)}\%$。通过利率互换，AAACorp 以 LIBOR $+${f(sA - gA, 2)}\%$ 的浮动利率向 BBBCorp 付息（即 AAACorp 节省 $${f(gA, 2)}\%$）。求互换总收益、AAACorp 实际浮动融资的利差、BBBCorp 实际固定融资成本。`,
      answers: [
        { label: '互换总收益 G（%）', value: G },
        { label: 'AAACorp 实际浮动利差 s（LIBOR + s，%）', value: aNet },
        { label: 'BBBCorp 实际固定成本（%）', value: bNet }
      ],
      steps: [
        step('识别比较优势', T`固定市场利差 $f_B - f_A = ${f(fB - fA, 2)}\%$，浮动市场利差 $s_B - s_A = ${f(sB - sA, 2)}\%$。AAACorp 在<strong>固定</strong>市场绝对利差更大（${f(fB - fA, 2)}% > ${f(sB - sA, 2)}%），故在<strong>固定利率</strong>有比较优势；BBBCorp 在浮动市场有比较优势。`),
        step('总收益', T`${eq(T`G = (f_B - f_A) - (s_B - s_A) = ${f(fB - fA, 2)}\% - ${f(sB - sA, 2)}\% = ${f(G, 2)}\%`)}`),
        step('现金流与实际融资成本', T`AAACorp：向外部贷款人付 ${f(fA, 2)}%，从 BBB 收 ${f(fA, 2)}%，向 BBB 付 LIBOR+${f(aNet, 2)}%，实际成本 LIBOR+${f(aNet, 2)}%（节省 ${f(gA, 2)}%）。BBBCorp：向贷款人付 LIBOR+${f(sB, 2)}%，从 AAA 收 LIBOR+${f(aNet, 2)}%，向 AAA 付 ${f(fA, 2)}%，实际固定成本 $= ${f(fA, 2)}\% + ${f(sB - aNet, 2)}\% = ${f(bNet, 2)}\%$（节省 ${f(gB, 2)}%）。${eq(T`G_A + G_B = ${f(gA, 2)}\% + ${f(gB, 2)}\% = ${f(G, 2)}\%`)}`)
      ]
    });
    return true;
  }
  if (id === 'swap_intermediary') {
    const fA = variant ? pick([5.0, 4.8, 5.4]) : 5.0;
    const fB = variant ? pick([6.4, 6.2, 6.8]) : 6.4;
    const sA = variant ? pick([0.1, 0.2]) : 0.1;
    const sB = variant ? pick([0.6, 0.7, 0.9]) : 0.6;
    const m = variant ? pick([0.1, 0.2]) : 0.1;
    const G = (fB - fA) - (sB - sA), each = (G - m) / 2;
    const aSpread = sA - each, bFixed = fB - each;
    const YA = fA - sA + each, YB = fB - each - sB;
    Object.assign(o, {
      unit: '%',
      assumption: T`名义本金 $2{,}000$ 万美元、$5$ 年期；A 想要浮动利率贷款、B 想要固定利率贷款；银行净收益为 $m$，两家公司平分剩余收益。设计形式：A 向银行付 LIBOR 并收固定 $Y_A$，B 向银行付固定 $Y_B$ 并收 LIBOR。`,
      question: T`公司 A 和 B 均需借入 $2{,}000$ 万美元 $5$ 年期贷款。A、B 的固定利率分别为 $${f(fA, 1)}\%$ 与 $${f(fB, 1)}\%$，浮动利率分别为 LIBOR$+${f(sA, 1)}\%$ 与 LIBOR$+${f(sB, 1)}\%$。A 需要浮动利率贷款，B 需要固定利率贷款。设计一个利率互换，使作为中介的银行净收益为 $${f(m, 1)}\%$，并且互换对两家公司具有相同吸引力。求：银行付给 A 的固定利率 $Y_A$、B 付给银行的固定利率 $Y_B$、A 最终的浮动利差、B 最终的固定成本。`,
      answers: [
        { label: '银行付 A 的固定利率 Y_A（%）', value: YA },
        { label: 'B 付银行的固定利率 Y_B（%）', value: YB },
        { label: 'A 最终浮动利差 s（LIBOR + s，%）', value: aSpread },
        { label: 'B 最终固定成本（%）', value: bFixed }
      ],
      steps: [
        step('计算总收益并扣除中介费用', T`${eq(T`G = (${f(fB, 1)}\% - ${f(fA, 1)}\%) - (${f(sB, 1)}\% - ${f(sA, 1)}\%) = ${f(G, 2)}\%`)}${eq(T`G_A = G_B = \frac{G - m}{2} = \frac{${f(G, 2)}\% - ${f(m, 2)}\%}{2} = ${f(each, 3)}\%`)}`),
        step('确定 A、B 的最终融资成本', T`A 的浮动成本 $= (L + ${f(sA, 2)}\%) - ${f(each, 3)}\% = L ${aSpread >= 0 ? '+' : '-'} ${f(Math.abs(aSpread), 3)}\%$；B 的固定成本 $= ${f(fB, 2)}\% - ${f(each, 3)}\% = ${f(bFixed, 3)}\%$。`),
        step('反推互换现金流', T`A：付贷款人 $${f(fA, 2)}\%$，从银行收 $Y_A$、向银行付 LIBOR，成本 $= ${f(fA, 2)}\% - Y_A + L = L ${aSpread >= 0 ? '+' : '-'} ${f(Math.abs(aSpread), 3)}\%$ ⇒ $Y_A = ${f(YA, 3)}\%$。B：付贷款人 $L + ${f(sB, 2)}\%$，从银行收 $L$、向银行付 $Y_B$，成本 $= ${f(sB, 2)}\% + Y_B = ${f(bFixed, 3)}\%$ ⇒ $Y_B = ${f(YB, 3)}\%$。银行净收益 $Y_B - Y_A = ${f(YB - YA, 3)}\% = m$ ✓（每年约 ${f(20000000 * m / 100, 0)} 美元）。`)
      ]
    });
    return true;
  }
  if (id === 'swap_cashflow_value') {
    const A = 100;
    const c = variant ? pick([0.03, 0.035, 0.025]) : 0.03;
    const L0 = variant ? pick([0.029, 0.025, 0.032]) : 0.029;
    const shift = variant ? pick([-0.003, 0, 0.003, 0.005]) : 0;
    const t = [0.25, 0.75, 1.25];
    const rs = [0.028, 0.032, 0.034].map(x => x + shift);
    const d = t.map((ti, i) => Math.exp(-rs[i] * ti));
    const fixedCF = A * c / 2;
    const fl = [A * L0 / 2];
    const fwd = [null];
    for (let i = 1; i < 3; i++) {
      const fc = (rs[i] * t[i] - rs[i - 1] * t[i - 1]) / (t[i] - t[i - 1]);
      fwd.push(fc);
      fl.push(A * (Math.exp(fc * 0.5) - 1));
    }
    const net = fl.map(x => fixedCF - x);
    const pv = net.map((x, i) => x * d[i]);
    const V = pv.reduce((a, b) => a + b, 0);
    const Bfix = d.reduce((a, di) => a + fixedCF * di, 0) + A * d[2];
    const Bfl = (A + fl[0]) * d[0];
    Object.assign(o, {
      unit: '百万美元',
      assumption: T`名义本金 $1$ 亿美元（以百万美元计 $A = 100$）；固定利率每半年复利一次，LIBOR 零息利率为连续复利；首期浮动利息已按 $3$ 个月前的 $6$ 个月 LIBOR 确定。`,
      question: T`某金融机构在利率互换中同意支付 $6$ 个月期 LIBOR，并同时收入每年 $${f(c * 100, 2)}\%$（每半年复利一次）的固定利率。互换本金 $1$ 亿美元，剩余期限 $1.25$ 年。对应期限为 $3$、$9$、$15$ 个月的 LIBOR 利率（连续复利）分别为 $${f(rs[0] * 100, 2)}\%$、$${f(rs[1] * 100, 2)}\%$、$${f(rs[2] * 100, 2)}\%$。$3$ 个月前的 $6$ 个月期 LIBOR 为 $${f(L0 * 100, 2)}\%$（每半年复利一次）。计算第 $2$ 期（$9$ 个月末）的浮动利息现金流与该互换对金融机构的当前价值（单位：百万美元）。`,
      answers: [
        { label: '第 2 期浮动利息现金流（百万美元）', value: fl[1] },
        { label: '互换当前价值 V（百万美元）', value: V }
      ],
      steps: [
        step('确定各期浮动利息', T`第 $1$ 期（已知）：$100\times ${f(L0 * 100, 2)}\%\times 0.5 = ${f(fl[0], 4)}$。后续期由远期 LIBOR 决定：${eq(T`e^{r_{i-1}t_{i-1}}e^{f_i\Delta t} = e^{r_i t_i}\ \Rightarrow\ f_i = \frac{r_i t_i - r_{i-1}t_{i-1}}{t_i - t_{i-1}}`)}第 $2$ 期：$f_2 = ${f(fwd[1], 5)}$（连续复利），半年期利息 $= 100(e^{f_2/2} - 1) = ${f(fl[1], 4)}$；第 $3$ 期：$f_3 = ${f(fwd[2], 5)}$，利息 $= ${f(fl[2], 4)}$。`),
        step('逐期净现金流与现值', table(['时间 t', '固定现金流', '浮动现金流', '净现金流', '贴现因子', '现值'], t.map((ti, i) => [f(ti, 2), f(fixedCF, 4), f(-fl[i], 4), f(net[i], 4), f(d[i], 5), f(pv[i], 4)])) + T`<p>合计 $V = ${f(V, 4)}$ 百万美元。</p>`),
        step('用债券组合法交叉验证', T`${eq(T`B_{\text{fix}} = \sum 1.5\,d_i + 100\,d_3 = ${f(Bfix, 4)},\quad B_{\text{fl}} = (100 + ${f(fl[0], 2)})\,d_1 = ${f(Bfl, 4)}`)}${eq(T`V = B_{\text{fix}} - B_{\text{fl}} = ${f(Bfix - Bfl, 4)}`)}浮动利率债券在每个重置日估值为面值，所以只需把首期现金流和本金贴现。机构<strong>收固定、付浮动</strong>，价值为${V < 0 ? '负：当前远期浮动利率高于固定利率' : '正：当前远期浮动利率低于固定利率'}。`)
      ]
    });
    return true;
  }
  if (id === 'swap_rate') {
    const shift = variant ? pick([-0.008, -0.005, -0.002, 0.003, 0.006, 0.01]) : 0;
    const slope = variant ? pick([-0.001, 0, 0.001, 0.002]) : 0;
    const rs = [0.028, 0.032, 0.034].map((x, i) => x + shift + i * slope);
    const t = [0.5, 1, 1.5];
    const A = 100;
    const d = t.map((ti, i) => Math.exp(-rs[i] * ti));
    const X = 2 * (1 - d[2]) / (d[0] + d[1] + d[2]);
    const fl = [A * (Math.exp(rs[0] * 0.5) - 1)];
    for (let i = 1; i < 3; i++) {
      const fc = (rs[i] * t[i] - rs[i - 1] * t[i - 1]) / 0.5;
      fl.push(A * (Math.exp(fc * 0.5) - 1));
    }
    Object.assign(o, {
      unit: '%',
      assumption: T`互换利率 $X$ 为每年复利两次的名义年利率；互换使双方初始价值为 $0$；LIBOR 零息利率为连续复利。`,
      question: T`在利率互换中，某金融机构同意支付 $6$ 个月期 LIBOR，并同时收入每年 $X\%$（每半年复利一次）的固定利率。互换本金 $1$ 亿美元，期限 $1.5$ 年。对应期限 $6$、$12$、$18$ 个月的 LIBOR 利率（连续复利）分别为 $${f(rs[0] * 100, 2)}\%$、$${f(rs[1] * 100, 2)}\%$、$${f(rs[2] * 100, 2)}\%$。求该互换的互换利率 $X$（%）。`,
      answers: [
        { label: '互换利率 X（%）', value: X * 100 }
      ],
      steps: [
        step('求各期浮动利息（远期 LIBOR）', table(['时间', '浮动现金流（百万美元）', '贴现因子 d'], t.map((ti, i) => [f(ti, 2), f(fl[i], 4), f(d[i], 5)]))),
        step('令固定端现值 = 浮动端现值', T`${eq(T`\sum_{i=1}^3 \frac{X}{2}\,d_i + 100\,d_3 = \sum_{i=1}^3 FL_i\,d_i + 100\,d_3`)}利用浮动端“重置日价值 $=$ 面值”：浮动端 PV $= 100(1 - d_3) + 100\,d_3$，化简得：${eq(T`X = 2\times\frac{1 - d_3}{d_1 + d_2 + d_3} = 2\times\frac{1 - ${f(d[2], 5)}}{${f(d[0] + d[1] + d[2], 5)}} = ${f(X * 100, 4)}\%`)}`),
        step('解释', T`$X$ 是使互换初始价值为 $0$ 的“平价”固定利率，相当于该期限<strong>平价收益率（par yield）</strong>在半年复利下的形式。`)
      ]
    });
    return true;
  }
  if (id === 'currency_swap_value') {
    const rj = variant ? pick([0.04, 0.03, 0.05]) : 0.04;
    const ru = variant ? pick([0.09, 0.08, 0.1]) : 0.09;
    const cj = variant ? pick([0.05, 0.04, 0.06]) : 0.05;
    const cu = variant ? pick([0.08, 0.07, 0.09]) : 0.08;
    const S0 = variant ? pick([100, 110, 120]) : 110;
    const Pu = 10, Pj = 1200, Tn = 3;
    const BD = [1, 2, 3].reduce((a, tt) => a + cu * Pu * Math.exp(-ru * tt), 0) + Pu * Math.exp(-ru * Tn);
    const BF = [1, 2, 3].reduce((a, tt) => a + cj * Pj * Math.exp(-rj * tt), 0) + Pj * Math.exp(-rj * Tn);
    const V = BF / S0 - BD;
    const rows = [1, 2, 3].map(tt => [String(tt), f(cu * Pu, 2), f(cu * Pu * Math.exp(-ru * tt), 4), f(cj * Pj, 0), f(cj * Pj * Math.exp(-rj * tt), 2)]);
    rows.push(['3（本金）', f(Pu, 0), f(Pu * Math.exp(-ru * 3), 4), f(Pj, 0), f(Pj * Math.exp(-rj * 3), 2)]);
    Object.assign(o, {
      unit: '百万美元',
      assumption: T`货币互换每年支付一次；利息现金流按各自本金与互换约定利率计算；两种货币利率均为连续复利；汇率为每 $1$ 美元兑多少日元。`,
      question: T`日元利率为每年 $${f(rj * 100, 1)}\%$，美元利率为每年 $${f(ru * 100, 1)}\%$（均为连续复利）。某金融机构此前进入一笔货币互换：在互换中收入 $${f(cj * 100, 1)}\%$ 的日元利率，付出 $${f(cu * 100, 1)}\%$ 的美元利率，每年支付一次。两个货币的本金分别为 $1{,}000$ 万美元和 $12$ 亿日元。当前互换剩余期限 $3$ 年，汇率为 $1$ 美元 $= ${S0}$ 日元。求美元债券价值 $B_D$（百万美元）、日元债券价值 $B_F$（百万日元）及货币互换当前价值（百万美元）。`,
      answers: [
        { label: '美元债券 B_D（百万美元）', value: BD },
        { label: '日元债券 B_F（百万日元）', value: BF },
        { label: '互换价值 V（百万美元）', value: V }
      ],
      steps: [
        step('把互换拆成两只债券', T`收日元利息 $=$ 持有日元债券（多头），付美元利息 $=$ 发行美元债券（空头）：${eq(T`V_{\text{swap}} = S_0 B_F - B_D,\quad S_0 = \frac{1}{${S0}}\text{ 美元/日元}`)}`),
        step('分别计算两只债券的现值', table(['时间', '美元现金流', '美元现值', '日元现金流', '日元现值'], rows) + T`<p>$B_D = ${f(BD, 4)}$ 百万美元，$B_F = ${f(BF, 2)}$ 百万日元。</p>`),
        step('计算互换价值', T`${eq(T`V_{\text{swap}} = \frac{${f(BF, 2)}}{${S0}} - ${f(BD, 4)} = ${f(V, 4)}\text{ 百万美元}`)}${V >= 0 ? '价值为正：对收日元、付美元的一方有利。' : '价值为负：对收日元、付美元的一方不利。'}注：课件表中 $B_D$ 的合计 $9.6349$ 与逐项相加不一致（逐项相加应为 $9.6439$），最终价值 $1.5430$ 对应 $9.6439$。`)
      ]
    });
    return true;
  }
  if (id === 'swap_diagnosis') {
    const tenor = variant ? pick([3, 4, 7, 10]) : 5;
    const spread = variant ? pick([1.1, 1.3, 1.7, 2.0]) : 1.5;
    const swapFix = variant ? pick([3.2, 3.5, 4.0, 4.3]) : 3.7;
    const totalFix = +(spread + swapFix).toFixed(1);
    Object.assign(o, {
      assumption: T`请先独立写出论述要点，再对照解析。`,
      question: T`某公司资金部负责人表示，他刚以 $${f(totalFix, 1)}\%$ 的固定利率签署了一个 $${tenor}$ 年期贷款。他的做法是：以 $6$ 个月 LIBOR$+${f(spread, 1)}\%$ 借入资金，同时进入一个“LIBOR 与固定利率 $${f(swapFix, 1)}\%$”的互换（支付 $${f(swapFix, 1)}\%$、收取 LIBOR）。他这么做的原因是公司在浮动利率市场有相对优势。该负责人忽略了什么？`,
      steps: [
        step('算清实际融资成本', T`${eq(T`\text{净成本} = (L + ${f(spread, 1)}\%) - L + ${f(swapFix, 1)}\% = ${f(totalFix, 1)}\%`)}即把浮动贷款通过互换转换成了固定贷款，融资成本 $= ${f(swapFix, 1)}\% + ${f(spread, 1)}\% = ${f(totalFix, 1)}\%$。`),
        step('忽略点 1：比较优势必须看“相对”利差', T`$${f(spread, 1)}\%$ 是公司在浮动市场相对 LIBOR 的<strong>信用利差</strong>。只有当它在固定市场的信用利差<strong>大于</strong> $${f(spread, 1)}\%$（即直接发行固定债的成本高于 $${f(totalFix, 1)}\%$）时，才有比较优势可言。若公司直接借固定利率只需 $${f(totalFix, 1)}\%$ 或更低，则互换没有带来任何节省；负责人应拿 $${f(totalFix, 1)}\%$ 和自己<strong>直接固定借款</strong>的利率比较。`),
        step('忽略点 2：信用利差与互换的风险', T`① 互换固定利率 $${f(swapFix, 1)}\%$ 是互换市场利率，公司的 $${f(spread, 1)}\%$ 浮动利差在 $${tenor}$ 年内是<strong>固定</strong>的还是会随公司信用变化？若浮动贷款利差上升，成本将高于 $${f(totalFix, 1)}\%$；② 互换存在<strong>交易对手信用风险</strong>与提前终止（标记市值）风险；③ 贷款与互换的现金流需<strong>期限、重置频率、本金完全匹配</strong>，否则有基差风险。`),
        step('结论', T`“在某市场有优势”必须是相对于<strong>另一市场的信用利差之差</strong>；仅看浮动贷款利差低并不能证明互换更便宜。互换总节省 $=$ 两个市场利差之差，需与直接融资成本对比。`)
      ]
    });
    return true;
  }
  if (id === 'quiz567_hs300_beta') {
    const V = variant ? pick([1500, 2000, 2400, 3000]) : 2000; // 万元
    const beta = variant ? pick([1.2, 1.4, 1.5, 1.8]) : 1.5;
    const F = variant ? pick([4000, 4500, 5000]) : 5000;
    const M = 300;
    const N = beta * (V * 1e4) / (F * M);
    Object.assign(o, {
      unit: '份',
      assumption: T`完全对冲股票组合的系统性风险，沪深 300 股指期货合约乘数为 $${M}$ 元/点。`,
      question: T`某公司持有价值为 $${f(V / 1000, 2)}$ 千万元（即 $${V}$ 万元）、$\beta$ 值为 $${beta}$ 的股票组合。该公司准备利用沪深 300 股指期货合约对冲风险。股指期货的当前水平为 $${F}$，合约乘子为 $${M}$ 元。该公司需要投资多少份沪深 300 股指期货合约（空头）？`,
      answers: [{ label: '所需期货合约份数 N*', value: N }],
      steps: [
        step('计算单份合约价值', T`${eq(T`V_F = F \times M = ${F} \times ${M} = ${f(F * M, 0)}\text{ 元} = ${f(F * M / 1e4, 2)}\text{ 万元}`)}`),
        step('按 β 对冲公式求合约份数', T`${eq(T`N^* = \beta \frac{V_A}{V_F} = ${beta} \times \frac{${V}}{${f(F * M / 1e4, 2)}} = ${f(N, 2)}\text{ 份}`)}持有股票现货，因此应<strong>卖出（空头）</strong> $${f(N, 2)}$ 份沪深 300 股指期货合约。`)
      ]
    });
    return true;
  }
  if (id === 'quiz567_min_var_cov') {
    const varS = variant ? pick([36, 49, 64]) : 49;
    const varF = variant ? pick([49, 64, 81]) : 64;
    const maxCov = Math.floor(Math.sqrt(varS * varF) * 0.85);
    const cov = variant ? Math.max(10, Math.round(maxCov * pick([0.75, 0.85, 0.9]))) : 42;
    const h = cov / varF;
    const eff = (cov * cov) / (varS * varF);
    Object.assign(o, {
      unit: '',
      assumption: T`已知现货与期货价格变化的方差与协方差，直接代入最小方差对冲比与决定系数 $\rho^2$ 公式。`,
      question: T`某投资人准备采用期货合约来对冲某种资产的现货价格波动的风险。在对冲期限内，该资产的现货价格变化的方差为 $${varS}$，期货价格变化的方差为 $${varF}$，现货价格与期货价格的协方差为 $${cov}$。求该投资人的最小风险对冲比，以及在最小方差对冲比之下的套期有效性指标。`,
      answers: [
        { label: '最小风险对冲比 h*', value: h },
        { label: '套期有效性指标 ρ²', value: eff }
      ],
      steps: [
        step('计算最小风险（最小方差）对冲比', T`${eq(T`h^* = \frac{\mathrm{Cov}(\Delta S, \Delta F)}{\mathrm{Var}(\Delta F)} = \frac{${cov}}{${varF}} = ${f(h, 5)}`)}`),
        step('计算套期有效性指标 $\\rho^2$', T`${eq(T`\rho^2 = \frac{[\mathrm{Cov}(\Delta S, \Delta F)]^2}{\mathrm{Var}(\Delta S)\mathrm{Var}(\Delta F)} = \frac{${cov}^2}{${varS} \times ${varF}} = ${f(eff, 4)}`)}即对冲后现货价格变化方差被消除了 $${f(eff * 100, 2)}\%$。`)
      ]
    });
    return true;
  }
  if (id === 'quiz567_copper_hedge') {
    const hands = variant ? pick([8, 10, 12]) : 10;
    const size = 5;
    const Q = hands * size;
    const F0 = variant ? pick([68000, 69550, 71200]) : 69550;
    const ST = variant ? F0 + pick([230, 500, -400]) : 69780;
    const FT = variant ? F0 + pick([970, 800, -150]) : 70520;
    const futPnl = Q * (FT - F0) / 1e4; // 万元
    const netCost = (Q * ST - Q * (FT - F0)) / 1e4; // 万元
    Object.assign(o, {
      unit: '万元',
      assumption: T`上海期货交易所铜期货每手 $${size}$ 吨；多头平仓盈利按 $(F_T - F_0)\times Q$ 计算，净成本 $=$ 现货购入支出 $-$ 期货盈利。`,
      question: T`某公司在 6 月 5 日预计在 7–8 月需要买入 $${Q}$ 吨铜。公司决定利用上海期货交易所的 9 月份铜期货进行套期保值，并进入了 $${hands}$ 手 9 月份合约的多头（合约规模 $${size}$ 吨/手），此时的铜期货价格是 $${F0}$ 元/吨。公司在 8 月 10 日将期货合约平仓并且买入铜现货，现货价格和期货价格分别为 $${ST}$ 元/吨和 $${FT}$ 元/吨。求该公司平仓后的盈利（万元）与购买 $${Q}$ 吨铜的净成本（万元）。`,
      answers: [
        { label: '期货平仓盈利（万元）', value: futPnl },
        { label: `购买 ${Q} 吨铜的净成本（万元）`, value: netCost }
      ],
      steps: [
        step('计算期货多头平仓盈亏', T`合约总吨数 $Q = ${hands} \times ${size} = ${Q}$ 吨：${eq(T`\Pi_{\text{期货}} = ${Q} \times (${FT} - ${F0}) = ${f(Q * (FT - F0), 0)}\text{ 元} = ${f(futPnl, 4)}\text{ 万元}`)}`),
        step('计算购买现货的净成本', T`现货采购支出 $= ${Q} \times ${ST} = ${f(Q * ST / 1e4, 4)}$ 万元，扣减期货盈利：${eq(T`\text{净成本} = ${f(Q * ST / 1e4, 4)} - (${f(futPnl, 4)}) = ${f(netCost, 4)}\text{ 万元}`)}折合每吨实际净成本为 $${f(netCost * 1e4 / Q, 2)}$ 元/吨（$= F_0 + (S_T - F_T)$）。`)
      ]
    });
    return true;
  }
  if (id === 'quiz567_carry_semiannual') {
    const S0 = variant ? pick([400, 500, 600]) : 500;
    const annualStore = variant ? pick([6, 8, 10]) : 8;
    const halfStore = annualStore / 2;
    const r = variant ? pick([0.04, 0.06, 0.08]) : 0.04;
    const halfR = r / 2;
    const U = halfStore + halfStore / (1 + halfR);
    const F = (S0 + U) * Math.pow(1 + halfR, 2);
    Object.assign(o, {
      unit: '元',
      assumption: T`每年复利两次的名义利率为 $${f(r * 100, 1)}\%$，即每半年实际利率为 $${f(halfR * 100, 1)}\%$；贮存费每年 $${annualStore}$ 元、每半年预付一次，即在 $t=0$ 与 $t=0.5$ 各支付 $${halfStore}$ 元。`,
      question: T`考虑某商品上的 $1$ 年期期货合约。假设该商品不提供中间收入，但贮存单位商品的费用为每年 $${annualStore}$ 元，每半年预付一次。当前该商品的即期价格为 $${S0}$ 元，每年复利两次的名义利率为 $${f(r * 100, 1)}\%$。计算贮存费现值 $U$ 与该期货合约的理论价格。`,
      answers: [
        { label: '贮存费现值 U（元）', value: U },
        { label: '期货合约理论价格 F（元）', value: F }
      ],
      steps: [
        step('计算每半年预付贮存费的现值 $U$', T`半年期利率 $r/2 = ${f(halfR * 100, 1)}\%$，在 $t=0$ 和 $t=0.5$ 年各支付 $${halfStore}$ 元：${eq(T`U = ${halfStore} + \frac{${halfStore}}{1 + ${halfR}} = ${f(U, 4)}\text{ 元}`)}`),
        step('计算 1 年期期货理论价格', T`${eq(T`F = (S_0 + U)\left(1 + \frac{r}{2}\right)^2 = (${S0} + ${f(U, 4)})\times ${f(1 + halfR, 4)}^2 = ${f(F, 4)}\text{ 元}`)}也可直接将各笔现金流复利至 $t=1$：$F = ${S0}\times ${f(1 + halfR, 4)}^2 + ${halfStore}\times ${f(1 + halfR, 4)}^2 + ${halfStore}\times ${f(1 + halfR, 4)} = ${f(F, 4)}$ 元。`)
      ]
    });
    return true;
  }
  return false;
}
