export const fmt = (n, d = 4) => Number(n.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d });
const f = fmt, pick = a => a[Math.floor(Math.random() * a.length)];

export function replicate(s, su, sd, fu, fd, R) {
  const delta = (fu - fd) / (su - sd);
  const cash = (fd - delta * sd) / R;
  return { delta, cash, value: delta * s + cash };
}

const table = (headers, rows) =>
  `<div class="table-wrap"><table><thead><tr>${headers.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export { table };

const step = (title, body) => ({ title, body });
const eq = latex => `<div class="equation">$$${latex}$$</div>`;

function solveContinuousYtm(cfs, times, price) {
  let lo = -0.2, hi = 1.0;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    let pv = 0;
    for (let k = 0; k < cfs.length; k++) pv += cfs[k] * Math.exp(-mid * times[k]);
    if (pv > price) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

function parse32(str) {
  const [w, frac] = str.split('-').map(Number);
  return w + (frac || 0) / 32;
}

function format32(val) {
  const w = Math.floor(val);
  const t = Math.round((val - w) * 32);
  if (t === 32) return `${w + 1}-00`;
  return `${w}-${String(t).padStart(2, '0')}`;
}

function arb(value, market, delta, cash, su, sd, fu, fd, R, fee = 0) {
  const sign = market > value ? 1 : -1;
  const profit = Math.abs(market - value) - fee * (1 + Math.abs(delta));
  return {
    profit,
    html: profit <= 1e-8
      ? `<p>价差 $${f(Math.abs(market - value))}$ 不超过建仓交易费用 $${f(fee * (1 + Math.abs(delta)))}$，该复制交易不能产生套利。</p>`
      : `<p>${sign === 1 ? '卖空证券 B，买入复制组合' : '买入证券 B，卖空复制组合'}。现金账户可自由借贷；费用仅在证券建仓交易时收取，到期交割不另收费用。</p>${table(
          ['交易策略', '$t = 0$', '上涨状态', '下跌状态'],
          [
            [`${sign === 1 ? '卖空' : '买入'} 1 份 B`, f(sign * market), f(-sign * fu), f(-sign * fd)],
            [`$${f(sign * delta)}$ 份 A`, f(-sign * (value - cash)), f(sign * delta * su), f(sign * delta * sd)],
            [`${sign * cash >= 0 ? '存入' : '借入'}现金 $${f(Math.abs(cash))}$`, f(-sign * cash), f(sign * cash * R), f(sign * cash * R)],
            ['建仓费用', f(-fee * (1 + Math.abs(delta))), 0, 0],
            ['合计', `+${f(profit)}`, 0, 0]
          ]
        )}<p class="note">也可将初始净收入 $${f(profit)}$ 存入无风险账户，得到零初始投入、到期确定获利 $${f(profit * R)}$ 的策略。</p>`
  };
}

import { templatesExt, generateExt } from './engine567.js';
import { templatesCh8, generateCh8 } from './engine8.js';

const baseTemplates = [
  // ============ 第一章：金融工程概述 ============
  { id: 'payoff', name: '期权行权与盈亏曲线', chapter: 1, group: '期权与对冲', level: '基础', source: '第一章 · 作业 14、15 · PDF 第 76 页', formula: '$$\\pi_{\\text{call}} = \\max(S_T - K, 0) - c,\\quad \\pi_{\\text{short put}} = p - \\max(K - S_T, 0)$$', kind: 'payoff' },
  { id: 'invest', name: '股票与期权 · 投机比较', chapter: 1, group: '期权与对冲', level: '基础', source: '第一章 · 作业 13 · PDF 第 75 页', formula: '$$\\Pi_S = N_S(S_T - S_0),\\quad \\Pi_C = N_C\\max(S_T - K, 0) - B$$', kind: 'payoff' },
  { id: 'hedge', name: '远期外汇 · 对冲方向', chapter: 1, group: '期权与对冲', level: '基础', source: '第一章 · 例 2、3 · PDF 第 58–59 页', formula: '$$\\text{多头收益} = N(S_T - K),\\quad \\text{锁定本币支付} = NK$$', kind: 'payoff' },
  { id: 'compound', name: '复利与连续复利', chapter: 1, group: '利率计算', level: '基础', source: '第一章 · 课堂练习 2 · PDF 第 73 页', formula: '$$A_T = A_0\\left(1 + \\frac{r}{m}\\right)^{mT},\\quad A_T = A_0 e^{rT}$$', kind: 'timeline' },
  { id: 'quiz12_combo_return', name: '看涨多头 + 看跌空头组合收益率', chapter: 1, group: '期权与对冲', level: '基础', source: '1~2章随堂测试 · 填空第 3 题', formula: '$$N = \\frac{V_0}{c - p},\\quad r = \\frac{N[(S_T - K) - (c - p)]}{V_0}$$', kind: 'payoff' },

  // ============ 第二章：无套利定价原理 ============
  { id: 'put', name: '单步二叉树 · 看跌期权', chapter: 2, group: '二叉树定价', level: '基础', source: '第二章 · 作业 1 · PDF 第 49 页', formula: '$$\\Delta = \\frac{f_u - f_d}{S_u - S_d},\\quad f_0 = \\Delta S_0 + B_0$$', kind: 'single' },
  { id: 'call', name: '单步二叉树 · 看涨期权', chapter: 2, group: '二叉树定价', level: '基础', source: '第二章 · 作业 2 · PDF 第 49 页', formula: '$$q = \\frac{e^{rT} - d}{u - d},\\quad f_0 = e^{-rT}[qf_u + (1-q)f_d]$$', kind: 'single' },
  { id: 'riskfree', name: '构造无风险投资组合', chapter: 2, group: '二叉树定价', level: '基础', source: '第二章 · 课堂练习 2 · PDF 第 38–39 页', formula: '$$\\Delta S_u - f_u = \\Delta S_d - f_d,\\quad f_0 = \\Delta S_0 - \\Pi_T e^{-rT}$$', kind: 'single' },
  { id: 'twostep', name: '两步二叉树 · 逆向定价', chapter: 2, group: '动态复制', level: '进阶', source: '第二章 · 课堂练习 3 · PDF 第 40–41 页', formula: '$$f = \\frac{qf_u + (1-q)f_d}{R}\\quad\\text{（从到期节点逐步回推）}$$', kind: 'tree' },
  { id: 'dynamic', name: '动态复制与自融资套利', chapter: 2, group: '动态复制', level: '进阶', source: '第二章 · 作业 5 · PDF 第 51 页', formula: '$$\\Delta_t = \\frac{V_u - V_d}{S_u - S_d},\\quad B_t = \\frac{V_d - \\Delta_t S_d}{R}$$', kind: 'tree' },
  { id: 'static', name: '两状态证券 · 静态复制', chapter: 2, group: '复制与套利', level: '基础', source: '第二章 · 作业 4 · PDF 第 50 页', formula: '$$p_B = \\Delta p_A + B_0,\\quad C = c(1 + |\\Delta|)$$', kind: 'replica' },
  { id: 'law', name: '一价定律与交易费用', chapter: 2, group: '复制与套利', level: '基础', source: '第二章 · 例 1、4、5、6 · PDF 第 12、25、29、33 页', formula: '$$|p_A - p_B| \\le c_{\\text{buy}} + c_{\\text{sell}}$$', kind: 'bond' },
  { id: 'coupon', name: '息票债券 · 现金流复制', chapter: 2, group: '复制与套利', level: '基础', source: '第二章 · 例 2 · PDF 第 14–16 页', formula: '$$P = \\frac{c}{100}Z_1 + \\frac{c}{100}Z_2 + \\frac{100+c}{100}Z_3$$', kind: 'bond' },
  { id: 'roll', name: '零息债券 · 滚动复制', chapter: 2, group: '动态复制', level: '进阶', source: '第二章 · 例 3 · PDF 第 19–22 页', formula: '$$Z_{0,2} = \\frac{Z_{0,1} \\times Z_{1,2}}{\\text{面值}}$$', kind: 'bond' },
  { id: 'forward', name: '远期利率与套利（Ch.2）', chapter: 2, group: '复制与套利', level: '进阶', source: '第二章 · 课堂练习 1 · PDF 第 17–18 页', formula: '$$f_{1,2} = \\frac{r_2 T_2 - r_1 T_1}{T_2 - T_1}$$', kind: 'timeline' },
  { id: 'discussion', name: '套利与商业价差 · 论述', chapter: 2, group: '复制与套利', level: '理解', source: '第二章 · 作业 3 · PDF 第 49 页', formula: '$$V_0 \\le 0,\\; V_T(\\omega) \\ge 0\\;(\\forall\\omega),\\; \\exists\\omega^*: V_T(\\omega^*) > 0$$', kind: 'text' },
  { id: 'quiz12_asym_fee_arb', name: '非对称交易费用下的无套利价格区间', chapter: 2, group: '复制与套利', level: '进阶', source: '1~2章随堂测试 · 填空第 4 题', formula: '$$P_B^* = \\Delta P_A + \\frac{C}{\\left(1+r/2\\right)^2},\\quad [P_B^* - c_{\\text{总}},\\; P_B^* + c_{\\text{总}}]$$', kind: 'replica' },
  { id: 'quiz12_put_simple', name: '单利计息下的单步二叉树看跌期权定价', chapter: 2, group: '二叉树定价', level: '基础', source: '1~2章随堂测试 · 填空第 5 题', formula: '$$q = \\frac{S_0(1+rT) - S_d}{S_u - S_d},\\quad f_0 = \\frac{qf_u + (1-q)f_d}{1+rT}$$', kind: 'single' },

  // ============ 第三章：远期外汇与外汇期货 ============
  { id: 'margin_fixed', name: '保证金运作 · 固定金额（逐日盯市）', chapter: 3, group: '保证金与结算', level: '基础', source: '第三章 · 例 1、里拉期货例 · PDF 第 19–20、46–48 页', formula: '$$\\text{日盈亏} = (F_t - F_{t-1})\\cdot N\\cdot M,\\quad \\text{余额} < M_{\\text{maint}} \\Rightarrow \\text{补至 } M_{\\text{init}}$$', kind: 'margin' },
  { id: 'margin_ratio', name: '保证金运作 · 固定比率（股指期货）', chapter: 3, group: '保证金与结算', level: '基础', source: '第三章 · 例 2 · PDF 第 21–22 页', formula: '$$\\text{保证金占用} = F_t \\cdot N \\cdot M \\cdot \\rho,\\quad \\text{可用资金} = \\text{余额} - \\text{占用}$$', kind: 'margin' },
  { id: 'fx_forward', name: '远期汇率与远期点（离散利率平价）', chapter: 3, group: '远期外汇定价', level: '基础', source: '第三章 · 例（日元/美元）、瑞安公司例、课堂练习 1 · PDF 第 37–41 页', formula: '$$F = S\\frac{1 + \\frac{D}{B_q}i_q}{1 + \\frac{D}{B_b}i_b},\\quad W = F - S$$', kind: 'fx' },
  { id: 'fx_arb', name: '外汇远期定价与套利（连续复利）', chapter: 3, group: '远期外汇定价', level: '进阶', source: '第三章 · 课堂练习 2、作业 6 · PDF 第 57、59 页', formula: '$$F = S e^{(r_d - r_f)T},\\quad \\text{套利利润} = N|F_{\\text{mkt}} - F|$$', kind: 'fx' },
  { id: 'fx_implied', name: '由远期汇率推算隐含外币利率', chapter: 3, group: '远期外汇定价', level: '基础', source: '第三章 · 作业 5 · PDF 第 59 页', formula: '$$r_f = r_d - \\frac{1}{T}\\ln\\left(\\frac{F}{S}\\right)$$', kind: 'fx' },
  { id: 'fx_futures_hedge', name: '外汇期货对冲与基差效果', chapter: 3, group: '外汇期货对冲', level: '基础', source: '第三章 · 例（巴西资产、日元期货对冲）· PDF 第 50–51、55–56 页', formula: '$$\\text{净收入} = Q S_T + Q(F_0 - F_T) = Q[F_0 + (S_T - F_T)]$$', kind: 'payoff' },
  { id: 'fx_quote_compare', name: '远期与期货报价换算及每日结算', chapter: 3, group: '外汇期货对冲', level: '基础', source: '第三章 · 作业 3、4 · PDF 第 58 页', formula: '$$F_{\\text{USD/CHF}} = \\frac{1}{F_{\\text{CHF/USD}}}$$', kind: 'fx' },
  { id: 'quiz34_jpy_hedge', name: '日元期货空头对冲盈利计算', chapter: 3, group: '外汇期货对冲', level: '基础', source: '3~4章随堂测试 · 填空第 2 题', formula: '$$\\Pi = Q(F_0 - F_T)$$', kind: 'payoff' },

  // ============ 第四章：远期利率与利率期货 ============
  { id: 'bond_price', name: '附息债券定价、YTM 与平价收益率', chapter: 4, group: '债券定价与收益率', level: '基础', source: '第四章 · 例（附息债券定价）、作业 3 · PDF 第 5–7、64 页', formula: '$$P_0 = \\sum_{k=1}^N CF_k e^{-R_k t_k} = \\sum_{k=1}^N CF_k e^{-y t_k},\\quad c = \\frac{m(1 - d_N)}{\\sum_{k=1}^N d_k}$$', kind: 'bond' },
  { id: 'bootstrap', name: '券息剥离法（Bootstrap）求零息利率', chapter: 4, group: '债券定价与收益率', level: '进阶', source: '第四章 · 例（国债零息利率）· PDF 第 9–10 页', formula: '$$d_N = \\frac{P_N - \\sum_{i=1}^{N-1} CF_i d_i}{CF_N},\\quad R_N = -\\frac{\\ln d_N}{t_N}$$', kind: 'curve' },
  { id: 'fwd_rate_ch4', name: '远期利率（单利 / 连续复利）与套利', chapter: 4, group: '远期利率与FRA', level: '基础', source: '第四章 · 课堂练习 1、作业 1 · PDF 第 12–14、63 页', formula: '$$R_F^{\\text{cont}} = \\frac{R_2 T_2 - R_1 T_1}{T_2 - T_1},\\quad R_F^{\\text{simp}} = \\frac{\\frac{1+R_2 T_2}{1+R_1 T_1}-1}{T_2 - T_1}$$', kind: 'timeline' },
  { id: 'fra_settle', name: '远期利率协议（FRA）交割额计算', chapter: 4, group: '远期利率与FRA', level: '基础', source: '第四章 · 课堂练习 2 · PDF 第 25 页', formula: '$$L = \\frac{A|R_f - r|(T_2 - T_1)}{1 + r(T_2 - T_1)}$$', kind: 'timeline' },
  { id: 'fra_value', name: '远期利率协议（FRA）估值', chapter: 4, group: '远期利率与FRA', level: '进阶', source: '第四章 · 作业 1、2 · PDF 第 63 页', formula: '$$V_{\\text{FRA}} = A(R_M - R_K)(T_2 - T_1)e^{-R_2 T_2}$$', kind: 'timeline' },
  { id: 'tbill_quote', name: '短期国债贴现报价与实际年收益率', chapter: 4, group: '短期利率期货', level: '基础', source: '第四章 · 例、课堂练习 3 · PDF 第 37–38 页', formula: '$$Y = \\frac{360}{n}(100 - P),\\quad y_{\\text{actual}} = \\frac{100 - P}{P}\\cdot\\frac{360}{n}$$', kind: 'bond' },
  { id: 'stir_futures', name: '短期利率期货定价（国债期货报价）', chapter: 4, group: '短期利率期货', level: '进阶', source: '第四章 · 例（短期利率期货定价）· PDF 第 42 页', formula: '$$d = \\frac{1 - e^{-r_f\\cdot \\frac{n}{360}}}{n/360},\\quad F = 100 - 100d$$', kind: 'timeline' },
  { id: 'conv_factor', name: '长期国债期货转换因子（CF）计算', chapter: 4, group: '长期国债期货', level: '进阶', source: '第四章 · 例 1、例 2、作业 4 · PDF 第 50–51、65 页', formula: '$$CF = \\sum_{i=1}^{N}\\frac{c/2}{1.03^i} + \\frac{1}{1.03^N}\\;\\text{（3月余数需再折算并扣应计息）}$$', kind: 'bond' },
  { id: 'ctd_bond', name: '最便宜可交割债券（CTD）选择', chapter: 4, group: '长期国债期货', level: '基础', source: '第四章 · 课堂练习 4、作业 5、例 · PDF 第 53–56、65 页', formula: '$$\\text{CTD} = \\arg\\min_i\\left(P_i - FP_0 \\times CF_i\\right)$$', kind: 'bond' },
  { id: 'tbond_futures', name: '长期国债期货理论价格（现金持有法）', chapter: 4, group: '长期国债期货', level: '进阶', source: '第四章 · 课堂练习 5、作业 6 · PDF 第 59–60、66 页', formula: '$$FP_0 = \\frac{(P_0 + ACC_0)e^{rT} - \\sum c_k e^{r(T-t_k)} - ACC_T}{CF_0}$$', kind: 'bond' },
  { id: 'quiz34_fra_6x9', name: '6×9 远期利率协议（FRA）交割额计算', chapter: 4, group: '远期利率与FRA', level: '基础', source: '3~4章随堂测试 · 填空第 3 题', formula: '$$L = \\frac{A(r_M - r_K)\\tau}{1 + r_M \\tau}$$', kind: 'timeline' },
  { id: 'quiz34_tbond_delivery', name: '国债期货实物交割价格计算', chapter: 4, group: '长期国债期货', level: '基础', source: '3~4章随堂测试 · 填空第 4 题', formula: '$$\\text{交割价格} = FP \\times CF + ACC_T$$', kind: 'bond' }
];
export const templates = [...baseTemplates, ...templatesExt, ...templatesCh8];

const lastVariant = {};
export function generate(id, variant = false) {
  if (!variant) return generateOnce(id, false);
  const base = generateOnce(id, false).question;
  let o;
  for (let i = 0; i < 60; i++) {
    o = generateOnce(id, true);
    if (o.question !== base && o.question !== lastVariant[id]) break;
  }
  lastVariant[id] = o.question;
  return o;
}

function generateOnce(id, variant = false) {
  const t = templates.find(x => x.id === id);
  const o = {
    ...t,
    variant,
    steps: [],
    answers: [],
    unit: '元',
    assumption: '允许卖空及无风险借贷；除题设明确给出的交易费用外，不计其他费用及违约。'
  };
  const k = variant ? pick([0.5, 0.6, 0.75, 0.8, 1.25, 1.5, 1.8, 2, 2.5, 3]) : 1;
  if (generateExt(id, variant, o)) return o;
  if (generateCh8(id, variant, o)) return o;

  // ===================== CHAPTER 1 & 2 =====================
  if (['put', 'call', 'riskfree'].includes(id)) {
    o.assumption += ' 股票不支付红利。';
    let s, su, sd, K, r, T;
    if (id === 'put') [s, su, sd, K, r, T] = [50, 53, 48, 49, 0.1, 2 / 12];
    else if (id === 'call') [s, su, sd, K, r, T] = [80, 85, 75, 80, 0.05, 4 / 12];
    else [s, su, sd, K, r, T] = [20, 22, 18, 21, 0.12, 0.25];
    [s, su, sd, K] = [s, su, sd, K].map(x => x * k);
    if (variant) r = pick([0.04, 0.06, 0.08]);
    const put = id === 'put';
    const fu = Math.max(put ? K - su : su - K, 0);
    const fd = Math.max(put ? K - sd : sd - K, 0);
    const R = Math.exp(r * T);
    const a = replicate(s, su, sd, fu, fd, R);
    const q = (R * s - sd) / (su - sd);
    const pi = a.delta * su - fu;
    Object.assign(o, {
      s, su, sd, K, fu, fd, R, a, q,
      tree: { stock: [[s], [su, sd]], value: [[a.value], [fu, fd]] },
      question: `股票的当前价格为 $${f(s)}$ 美元，${f(T * 12)} 个月后可能变为 $${f(su)}$ 美元或 $${f(sd)}$ 美元。无风险年利率为 $${f(r * 100)}\\%$（连续复利）。执行价格为 $${f(K)}$ 美元、期限为 ${f(T * 12)} 个月的欧式看${put ? '跌' : '涨'}期权价值是多少？${id === 'riskfree' ? '请先构造股票多头与期权空头组成的无风险组合。' : ''}`,
      answers: [{ label: '期权价值 $f_0$', value: a.value }, { label: '对冲比率 $\\Delta$', value: a.delta }],
      unit: '美元',
      steps: [
        step('计算到期期权收益', `$f_u = ${f(fu)}$，$f_d = ${f(fd)}$。${put ? '看跌期权取 $\\max(K - S_T, 0)$' : '看涨期权取 $\\max(S_T - K, 0)$'}。`),
        step('构造无风险投资组合', `持有 $\\Delta$ 股股票，卖空 $1$ 份期权。令两状态组合价值相等：${eq(`${f(su)}\\Delta - ${f(fu)} = ${f(sd)}\\Delta - ${f(fd)}`)}解得 $\\Delta = ${f(a.delta)}$；到期组合价值 $\\Pi_T = ${f(pi)}$。$\\Delta$ 为负时表示卖空股票（即看跌期权需与股票同多或同空）。`),
        step('贴现并反求期权价格', `${eq(`${f(s)} \\times (${f(a.delta)}) - f_0 = ${f(pi)} \\times e^{-${f(r)} \\times ${f(T)}}`)}因此 $f_0 = \\mathbf{${f(a.value)}}$ 美元。复制组合现金账户 $B_0 = ${f(a.cash)}$。`),
        step('风险中性概率交叉验证', `${eq(`q = \\frac{e^{rT} - d}{u - d} = \\frac{${f(R)} - ${f(sd / s)}}{${f(su / s)} - ${f(sd / s)}} = ${f(q)}`)}代入定价式：$f_0 = e^{-rT}[q f_u + (1-q)f_d] = ${f(a.value)}$。注意 $q$ 是定价权重，不是股票真实上涨概率。`)
      ]
    });
  } else if (id === 'static') {
    const s = 100 * k, su = 110 * k, sd = 90 * k, fu = 125 * k, fd = 105 * k, R = 1.08;
    const market = (variant ? pick([100, 130]) : 100) * k;
    const a = replicate(s, su, sd, fu, fd, R);
    Object.assign(o, {
      s, su, sd, fu, fd, R, a, market,
      tree: { stock: [[s], [su, sd]], value: [[a.value], [fu, fd]] },
      question: `市场的无风险年借贷利率为 $8\\%$（年复利）。证券 A 当前价格为 $${f(s)}$ 元，一年后两状态价格为 $${f(su)}$、$${f(sd)}$ 元；证券 B 到期支付分别为 $${f(fu)}$、$${f(fd)}$ 元。① B 的合理价格是多少？② 若 B 的市场价格为 $${f(market)}$ 元，如何套利？③ 若每份证券每次买卖费用均为 $1$ 元，结论如何？`,
      answers: [{ label: 'B 的合理价格 $p_B$', value: a.value }],
      steps: [
        step('匹配两种状态的现金流', `解联立方程：${eq(`\\begin{cases} ${f(su)}\\Delta + 1.08 B_0 = ${f(fu)} \\\\ ${f(sd)}\\Delta + 1.08 B_0 = ${f(fd)} \\end{cases}`)}得到 $\\Delta = ${f(a.delta)}$，$B_0 = ${f(a.cash)}$。`),
        step('计算复制成本', `${eq(`p_B = ${f(s)} \\times ${f(a.delta)} + ${f(a.cash)} = ${f(a.value)}\\text{ 元}`)}`),
        step('构造套利现金流', arb(a.value, market, a.delta, a.cash, su, sd, fu, fd, R).html),
        step('计入交易费用', arb(a.value, market, a.delta, a.cash, su, sd, fu, fd, R, 1).html)
      ]
    });
  } else if (['twostep', 'dynamic'].includes(id)) {
    const dyn = id === 'dynamic';
    const s = (dyn ? 100 : 20) * k;
    const stepPct = dyn ? (variant ? pick([0.05, 0.08, 0.1]) : 0.05) : (variant ? pick([0.08, 0.1, 0.12, 0.15]) : 0.1);
    const u = 1 + stepPct, d = 1 - stepPct;
    const rCont = variant ? pick([0.04, 0.06, 0.08, 0.1, 0.14]) : 0.12;
    const R = dyn ? (variant ? pick([1.02, 1.03, 1.04]) : 1.04) : Math.exp(rCont * 0.25);
    const K = (variant ? pick([19, 20, 21, 22]) : 21) * k;
    const stock = [[s], [s * u, s * d], [s * u * u, s * u * d, s * d * d]];
    const end = dyn ? [125 * k, 112.5 * k, 109 * k] : stock[2].map(x => Math.max(x - K, 0));
    const up = replicate(stock[1][0], stock[2][0], stock[2][1], end[0], end[1], R);
    const down = replicate(stock[1][1], stock[2][1], stock[2][2], end[1], end[2], R);
    const root = replicate(s, ...stock[1], up.value, down.value, R);
    const market = (variant ? pick([95, 100, 115, 120]) : 100) * k, sign = market > root.value ? 1 : -1;
    Object.assign(o, {
      tree: { stock, value: [[root.value], [up.value, down.value], end] },
      root, up, down, R,
      answers: [{ label: dyn ? '证券 B 价值 $p_B$' : '期权价值 $f_0$', value: root.value }],
      question: dyn
        ? `无风险半年复利率为 $${f((R - 1) * 100)}\\%$（每期）。证券 A 当前价格为 $${f(s)}$，每期上涨 $${f(stepPct * 100, 0)}\\%$ 或下跌 $${f(stepPct * 100, 0)}\\%$，共两期。证券 B 在上上、上下（或下上）、下下状态的支付分别为 ${end.map(x => `$${f(x)}$`).join('、')}。① 用动态复制给 B 定价。② 若市场价格为 $${f(market)}$ 元，如何构造自融资套利？`
        : `股票初始价格为 $${f(s)}$ 美元，每一步（$3$ 个月）上涨 $${f(stepPct * 100, 0)}\\%$ 或下跌 $${f(stepPct * 100, 0)}\\%$。无风险年利率为 $${f(rCont * 100, 1)}\\%$（连续复利）。求期限为 $6$ 个月、执行价格为 $${f(K)}$ 美元的欧式看涨期权价格。`,
      steps: [
        step('从到期支付开始', `到期三个节点支付依次为 ${end.map(x => `$${f(x)}$`).join('、')}。每期无风险增长因子 $R = ${f(R)}$，满足 $d < R < u$。`),
        step('在中间节点分别复制', table(['节点', '$\\Delta$', '现金账户 $B$', '节点价值'], [['上涨节点', f(up.delta), f(up.cash), f(up.value)], ['下跌节点', f(down.delta), f(down.cash), f(down.value)]])),
        step('回推到初始节点', `${eq(`\\Delta_0 = \\frac{${f(up.value)} - ${f(down.value)}}{${f(stock[1][0])} - ${f(stock[1][1])}} = ${f(root.delta)}`)}现金账户 $B_0 = ${f(root.cash)}$，初始价值 $= \\Delta_0 S_0 + B_0 = \\mathbf{${f(root.value)}}$。`),
        ...(dyn ? [
          step('初始套利交易', arb(root.value, market, root.delta, root.cash, ...stock[1], up.value, down.value, R).html),
          step('一期后按状态调仓，保持自融资', table(
            ['状态', '目标股票持仓', '调仓股票现金', '新现金账户', '外部注资'],
            [
              ['上涨', f(sign * up.delta), f(sign * (up.delta - root.delta) * stock[1][0]), f(sign * up.cash), '0'],
              ['下跌', f(sign * down.delta), f(sign * (down.delta - root.delta) * stock[1][1]), f(sign * down.cash), '0']
            ]
          ) + `<p>校验自融资条件：$B_1 = B_0 R - (\\Delta_1 - \\Delta_0)S_1$ 在上下两节点均严格成立，套利初始收入 $${f(Math.abs(root.value - market))}$ 可单独存入无风险账户。</p>`)
        ] : [])
      ]
    });
  } else if (id === 'law') {
    const A = 98 * k, B = (variant ? pick([96, 97.5, 100]) : 97.5) * k, buy = 0.5, sell = 1;
    const profit = Math.abs(A - B) - buy - sell;
    Object.assign(o, {
      question: `零息债券 A、B 均在一年后的同一天支付 $${100 * k}$ 元，A 现价 $${f(A)}$ 元。每份买入费用 $${buy}$ 元、卖出或卖空费用 $${sell}$ 元，不考虑违约。① B 的无套利价格区间是多少？② 若 B 现价 $${f(B)}$ 元，能否套利？`,
      answers: [{ label: '价格下限', value: A - buy - sell }, { label: '价格上限', value: A + buy + sell }],
      steps: [
        step('比较两种交易方向', `买入较便宜债券，卖空较贵债券；到期收入与偿付完全抵消。每组套利总成本为 $c_{\\text{buy}} + c_{\\text{sell}} = ${buy + sell}$ 元。`),
        step('确定无套利区间', `${eq(`|p_B - ${f(A)}| \\le ${buy + sell} \\implies p_B \\in [${f(A - buy - sell)},\\; ${f(A + buy + sell)}]`)}端点处净套利收益为 $0$，仍属于无套利。`),
        step('检查给定报价', `净收入 $= |${f(A)} - ${f(B)}| - ${buy + sell} = ${f(profit)}$。${profit > 0 ? '存在套利：买入低价债券，卖空高价债券。' : '该价差不能覆盖交易费用，不存在此类套利。'}`)
      ]
    });
  } else if (id === 'coupon') {
    const c = variant ? pick([4, 5, 6, 8, 12, 15]) : 10;
    const z = variant ? pick([[99, 97, 94], [97, 94, 90], [96, 92, 88], [98, 95, 91]]) : [98, 96, 93];
    const value = c * z[0] / 100 + c * z[1] / 100 + (100 + c) * z[2] / 100;
    const market = variant ? pick([108, 112, 118, 125, 130]) : 120;
    Object.assign(o, {
      question: `面值均为 $100$ 元的 $1$、$2$、$3$ 年期零息债券现价分别为 $${z[0]}$、$${z[1]}$、$${z[2]}$ 元。另一只面值 $100$ 元的三年期债券每年付息一次，息票率 $${c}\\%$。① 合理价格是多少？② 若其市场价格为 $${market}$ 元，如何套利？`,
      answers: [{ label: '息票债券合理价格 $P$', value }],
      steps: [
        step('逐期匹配现金流', `买入 $${c / 100}$ 份一年期、$${c / 100}$ 份两年期、$${(100 + c) / 100}$ 份三年期零息债券。`),
        step('计算复制成本', `${eq(`P = ${c / 100}\\times ${z[0]} + ${c / 100}\\times ${z[1]} + ${(100 + c) / 100}\\times ${z[2]} = ${f(value)}\\text{ 元}`)}`),
        step('列出套利现金流', (() => {
          const sign = market > value ? 1 : -1;
          return table(['交易', '$t=0$', '一年后', '两年后', '三年后'], [
            ['复制组合', f(-sign * value), sign * c, sign * c, sign * (100 + c)],
            ['息票债券', sign * market, -sign * c, -sign * c, -sign * (100 + c)],
            ['合计', f(Math.abs(market - value)), 0, 0, 0]
          ]);
        })())
      ]
    });
  } else if (id === 'roll') {
    const z = variant ? pick([90, 92, 94, 95, 96, 97, 99]) : 98, value = z * z / 100;
    const market = variant ? pick([Math.round(value) - 2, Math.round(value) + 2, Math.round(value) + 4]) : 97;
    Object.assign(o, {
      assumption: '未来一年期零息债券的买入价格已经确定或可在现在锁定；允许卖空，无费用及违约。',
      question: `面值 $100$ 元的一年期零息债券当前价格为 $${z}$ 元；已知一年后可按 $${z}$ 元买入同面值、再一年到期的零息债券。① 两年期零息债券合理价格是多少？② 若其报价 $${market}$ 元，如何套利？`,
      answers: [{ label: '两年期零息债券价格 $Z_{0,2}$', value }],
      steps: [
        step('设计滚动投资', `现在买入 $${z / 100}$ 份一年期零息债券，成本 $Z_{0,2} = \\frac{${z}\\times ${z}}{100} = ${f(value)}$ 元。一年后收到 $${z}$ 元，恰好买入 $1$ 份新的一年期债券，两年后收到 $100$ 元。`),
        step('比较市场价格', `合理价格 $${f(value)}$ 元；${market > value ? '卖空两年期债券，建立滚动投资' : '买入两年期债券，反向建立滚动组合'}，初始确定获利 $${f(Math.abs(market - value))}$ 元。`),
        step('检查中途资金', table(['时点', '滚动策略（正向）', '两年期债券（卖空）'], [['现在', `$-${f(value)}$`, `$+${market}$`], ['一年后', `收 $${z}$，再投 $${z}$，净额 $0$`, '$0$'], ['两年后', '$+100$', '$-100$']]) + `<p>表格展示正向复制；若市场低于理论价，所有头寸反向。若未来再投资利率未锁定，则不构成无风险套利。</p>`)
      ]
    });
  } else if (id === 'forward') {
    const r1 = variant ? pick([0.05, 0.06, 0.08, 0.1]) : 0.1;
    const r2 = variant ? pick([0.07, 0.09, 0.11, 0.13, 0.14]) : 0.12;
    const T1 = 0.5, T2 = 1;
    const F = variant ? pick([0.08, 0.1, 0.12, 0.15]) : 0.11;
    const fair = (r2 * T2 - r1 * T1) / (T2 - T1), high = F > fair, A = 100;
    const mid = A * Math.exp(r1 * T1), end = mid * Math.exp(F * (T2 - T1)), long = A * Math.exp(r2 * T2), profit = Math.abs(end - long);
    Object.assign(o, {
      question: `$6$ 个月即期年利率为 $${f(r1 * 100)}\\%$，$1$ 年即期年利率为 $${f(r2 * 100)}\\%$，均为连续复利。市场把今后 $6$ 个月至 $1$ 年的远期年利率定为 $${f(F * 100)}\\%$。是否存在套利？请写出完整策略与现金流（以初始本金 $100$ 元计）。`,
      answers: [{ label: '合理远期利率 $f_{0.5,1}$（%）', value: fair * 100 }],
      steps: [
        step('计算无套利远期利率', `${eq(`f_{0.5,1} = \\frac{${r2}\\times 1 - ${r1}\\times 0.5}{1 - 0.5} = ${f(fair * 100)}\\%`)}市场报价 $${f(F * 100)}\\%$ ${high ? '高于' : '低于'}合理利率。`),
        step('锁定远期交易方向', high ? '借入一年期资金，投资六个月；同时签订远期出借合约，锁定后六个月高息投资。' : '借入六个月资金，同时锁定后六个月的低息远期借款；将最初资金投资一年。'),
        step('按时间列出现金流', table(['交易', '现在', '6 个月后', '1 年后'], high
          ? [['借款一年', '+100', 0, `-${f(long)}`], ['投资六个月', '-100', `+${f(mid)}`, 0], ['远期出借', 0, `-${f(mid)}`, `+${f(end)}`], ['合计', 0, 0, `+${f(profit)}`]]
          : [['借款六个月', '+100', `-${f(mid)}`, 0], ['投资一年', '-100', 0, `+${f(long)}`], ['远期借款', 0, `+${f(mid)}`, `-${f(end)}`], ['合计', 0, 0, `+${f(profit)}`]]))
      ]
    });
  } else if (id === 'payoff') {
    const put = variant ? Math.random() > 0.5 : false;
    const months = variant ? pick([3, 6, 9]) : (put ? 3 : 6);
    const K = variant ? pick([40, 45, 55, 65, 75, 80, 100]) : (put ? 60 : 50);
    const c = variant ? pick([2, 3, 3.5, 4.5, 5, 6]) : (put ? 4 : 2.5);
    const be = put ? K - c : K + c;
    Object.assign(o, {
      question: put
        ? `一份 $${months}$ 个月到期、执行价格为 $${f(K)}$ 美元的欧式看跌期权价格为 $${f(c)}$ 美元。① 持有者何时盈利、何时行权？② 画出期权空头的到期净盈利曲线。`
        : `一份 $${months}$ 个月到期、执行价格为 $${f(K)}$ 美元的欧式看涨期权价格为 $${f(c)}$ 美元，持有至到期。① 持有者何时盈利、何时行权？② 画出多头到期净盈利曲线。`,
      assumption: '忽略交易费用及期权费的资金时间价值；每份期权对应 $1$ 股。',
      answers: [{ label: '盈亏平衡股价', value: be }],
      plot: { min: K * 0.5, max: K * 1.5, series: [{ label: put ? '看跌空头净盈利' : '看涨多头净盈利', fn: x => put ? c - Math.max(K - x, 0) : Math.max(x - K, 0) - c }], K },
      steps: [
        step('区分行权收益与净盈利', put ? `看跌持有者在 $S_T < ${f(K)}$ 时行权，净盈利 $\\pi = \\max(${f(K)} - S_T, 0) - ${f(c)}$，在 $S_T < ${f(be)}$ 时严格盈利。` : `看涨持有者在 $S_T > ${f(K)}$ 时行权，净盈利 $\\pi = \\max(S_T - ${f(K)}, 0) - ${f(c)}$，在 $S_T > ${f(be)}$ 时严格盈利。`),
        step('写出所要求头寸的曲线', put ? `${eq(`\\pi_{\\text{short put}} = ${f(c)} - \\max(${f(K)} - S_T, 0)`)}$S_T < ${f(be)}$ 亏损，$S_T > ${f(be)}$ 盈利，最大盈利为权利金 $${f(c)}$ 美元。` : `${eq(`\\pi_{\\text{long call}} = \\max(S_T - ${f(K)}, 0) - ${f(c)}`)}最大损失 $${f(c)}$ 美元，上涨盈利无上限。`),
        step('边界与易错点', put ? `在执行价格处行权收益为 $0$；“是否行权”与“是否净盈利”是不同问题：看跌多头在 $${f(be)} < S_T < ${f(K)}$ 时仍应行权以减少净亏损。` : `在执行价格处行权收益为 $0$；“是否行权”与“是否净盈利”是不同问题：看涨多头在 $${f(K)} < S_T < ${f(be)}$ 时仍应行权以减少净亏损。`)
      ]
    });
  } else if (id === 'invest') {
    const s = 29 * k, K = 30 * k, c = 2.9 * k, budget = 5800 * k, ns = budget / s, nc = budget / c;
    Object.assign(o, {
      assumption: '允许按股数连续分割进行理论比较；忽略费用、利息与分红；每份期权对应 $1$ 股。',
      question: `你认为某股票会上涨，现价 $${f(s)}$ 美元；$3$ 个月到期、执行价 $${f(K)}$ 美元的看涨期权价格为 $${f(c)}$ 美元。你有 $${f(budget)}$ 美元，可全部购买股票或看涨期权。比较两种策略的潜在收益、损失及盈亏平衡点。`,
      answers: [{ label: '股票购买数量 $N_S$', value: ns }, { label: '期权对应股数 $N_C$', value: nc }],
      plot: { min: s * 0.5, max: s * 1.5, K, series: [{ label: '股票盈利', fn: x => ns * (x - s) }, { label: '期权盈利', fn: x => nc * Math.max(x - K, 0) - budget }] },
      steps: [
        step('分配同等预算', `${eq(`N_S = \\frac{${f(budget)}}{${f(s)}} = ${f(ns)},\\quad N_C = \\frac{${f(budget)}}{${f(c)}} = ${f(nc)}`)}若每张合约对应 $100$ 股，则期权合约数为 $${f(nc / 100)}$ 份。`),
        step('写出收益函数', `股票净盈利 $= ${f(ns)}(S_T - ${f(s)})$；期权净盈利 $= ${f(nc)}\\max(S_T - ${f(K)}, 0) - ${f(budget)}$。盈亏平衡点分别为 $${f(s)}$ 与 $${f(K + c)}$ 美元。`),
        step('比较杠杆与风险', `两者最坏可损失全部本金 $${f(budget)}$ 美元。期权在 $S_T \\le ${f(K)}$ 时到期价值归零；大涨时期权杠杆放大收益，但温和上涨时仍可能亏损。`)
      ]
    });
  } else if (id === 'hedge') {
    const n = (variant ? pick([5, 8, 12, 15, 20]) : 10) * 1000000;
    const K = variant ? pick([1.085, 1.124, 1.162, 1.215, 1.248]) : 1.1852;
    const st = variant ? +(K + pick([-0.06, -0.035, 0.04, 0.07])).toFixed(4) : 1.15;
    Object.assign(o, {
      assumption: '汇率报价为美元/欧元，远期合约初始价值为零，忽略交易费用。',
      question: `一家美国进口公司在 $3$ 个月后需支付 $${f(n)}$ 欧元，银行 $3$ 个月欧元远期卖出价为 $${K}$ 美元/欧元。① 应买入还是卖出远期？② 若到期即期汇率为 $${st}$，对冲与不对冲各需支付多少美元？`,
      answers: [{ label: '对冲后美元支出', value: n * K }],
      plot: { min: +(K - 0.18).toFixed(2), max: +(K + 0.18).toFixed(2), K, series: [{ label: '未对冲支出', fn: x => n * x }, { label: '对冲后支出', fn: () => n * K }] },
      steps: [
        step('先识别风险敞口', '未来需要买入欧元，担心欧元升值，因此建立<strong>欧元远期多头</strong>，按银行卖出价锁定购汇成本。'),
        step('计算锁定支出', `${eq(`\\text{对冲支出} = ${f(n)}\\times ${K} = ${f(n * K)}\\text{ 美元},\\quad \\text{未对冲支出} = ${f(n * st)}\\text{ 美元}`)}`),
        step('解释远期损益', `远期多头到期收益 $= N(S_T - K) = ${f(n * (st - K))}$ 美元。现货支出减去远期收益恒等于 $NK$。对冲锁定成本，不保证事后比不对冲更便宜。`)
      ]
    });
  } else if (id === 'compound') {
    const A = variant ? pick([50, 200, 500, 1000, 2500]) : 100;
    const r = variant ? pick([0.04, 0.06, 0.08, 0.12, 0.15]) : 0.1;
    const T = variant ? pick([1, 2, 3, 5]) : 1;
    const ms = [1, 2, 4, 12, 365], end = A * Math.exp(r * T);
    Object.assign(o, {
      question: `银行名义年利率为 $${f(r * 100, 1)}\\%$，现在存入 $${f(A)}$ 元。分别按每年复利 $1$ 次、$2$ 次、$4$ 次、$12$ 次、$365$ 次以及连续复利，计算 $${T}$ 年后的终值。`,
      answers: [{ label: '连续复利终值 $A_T$', value: end }],
      steps: [
        step('离散复利终值', `由 $A_T = A_0\\left(1 + \\frac{r}{m}\\right)^{mT}$ 计算，随计息频率 $m$ 增大，有效年利率单调递增并收敛于连续复利。${table(['每年计息次数 $m$', `${T} 年后终值`], ms.map(m => [m, f(A * (1 + r / m) ** (m * T))]))}`),
        step('连续复利终值', `${eq(`A_T = ${f(A)} \\times e^{${r}\\times ${T}} = ${f(end)}\\text{ 元}`)}`)
      ]
    });
  } else if (id === 'discussion') {
    const prompts = [
      '试分析金融市场中的套利与日常生活中商业贸易价差盈利的关系。为何套利概念在金融市场中如此重要？',
      '为什么说“存在交易费用时，一价定律不再是等式而是无套利区间”？结合日常商业贸易中的运输与仓储成本说明无风险套利的严格条件。',
      '某同学认为“低买高卖赚取差价就是无风险套利”，请结合严格套利定义（零初始净投入、全状态非负、至少一态严格为正）辨析商业贸易价差与金融无套利定价的关系。'
    ];
    Object.assign(o, {
      assumption: '围绕理论上的无风险套利作答。',
      question: variant ? pick(prompts.slice(1)) : prompts[0],
      steps: [
        step('先定义无风险套利', '零初始净投入（$V_0 \\le 0$），未来所有状态下净收益非负（$V_T(\\omega) \\ge 0$），且至少存在一种状态严格为正；等价于立即锁定正现金流且未来无净负债。'),
        step('比较商业贸易价差', '两者均利用不同市场或时点的价差；但一般商业贸易须承担运输、库存、质量、需求波动与交割违约等风险。只有扣除全部成本并排除状态风险后，才属于严格意义的无风险套利。'),
        step('说明定价核心地位', '由“一价定律”，同现金流资产必同价。套利者的交易推动失衡价格回归均衡，使得复制组合的成本直接成为衍生品的理论定价依据；存在摩擦时则导出无套利价格区间。')
      ]
    });

  // ===================== CHAPTER 3: 远期外汇与外汇期货 =====================
  } else if (id === 'margin_fixed') {
    const lots = variant ? pick([1, 2, 3, 4]) : 2;
    const size = 100;
    const initPer = variant ? pick([5000, 6000, 7000, 8000]) : 6000;
    const maintPer = variant ? initPer - 1500 : 4500;
    const init = lots * initPer, maint = lots * maintPer;
    const baseOff = variant ? pick([-100, -50, 60, 120, 180]) : 0;
    const startPrice = 1250 + baseOff;
    const basePrices = [1241.0, 1238.3, 1244.6, 1241.3, 1240.1, 1236.2, 1229.9];
    const shift = variant ? pick([-4.5, -3.0, -1.8, -0.8]) : 0;
    const prices = basePrices.map((p, idx) => +(p + baseOff + (idx === 6 ? shift : variant ? pick([-1.2, -0.5, 0.5, 1.0]) : 0)).toFixed(2));
    let bal = init, cum = 0, prev = startPrice;
    const rows = [['0（开仓）', f(startPrice, 2), '—', '—', '—', f(init, 2), '—']];
    const pts = [{ x: 'D0', y: init }];
    let lastBal = init, lastCall = 0;
    prices.forEach((p, i) => {
      const pnl = (p - prev) * lots * size;
      cum += pnl;
      bal += pnl;
      const call = bal < maint ? init - bal : 0;
      rows.push([`第 ${i + 1} 日`, '—', f(p, 2), f(pnl, 2), f(cum, 2), f(bal, 2), call > 0 ? f(call, 2) : '—']);
      pts.push({ x: `D${i + 1}`, y: bal });
      lastBal = bal;
      lastCall = call;
      if (call > 0) bal = init;
      prev = p;
    });
    Object.assign(o, {
      assumption: '忽略手续费与保证金利息；当日收盘余额低于维持保证金时，需在次日补足至初始保证金水平。',
      question: `投资者买入 $${lots}$ 份 COMEX 黄金期货合约（每份 $${size}$ 盎司），开仓成交价 $${f(startPrice, 2)}$ 美元/盎司。每份合约初始保证金 $${f(initPer, 0)}$ 美元（合计 $${f(init, 0)}$ 美元），维持保证金 $${f(maintPer, 0)}$ 美元（合计 $${f(maint, 0)}$ 美元）。随后 $7$ 个交易日结算价依次为：${prices.map(p => `$${f(p, 2)}$`).join('、')} 美元/盎司。求第 $7$ 日收盘后的保证金余额以及触发的催付保证金金额。`,
      answers: [
        { label: '第 7 日收盘保证金余额（美元）', value: lastBal },
        { label: '需追加保证金金额（美元）', value: lastCall }
      ],
      unit: '美元',
      chart: { title: '保证金账户余额逐日盯市轨迹（美元）', points: pts, refs: [{ label: '初始保证金', value: init, color: '#607858' }, { label: '维持保证金', value: maint, color: '#c06a38' }] },
      steps: [
        step('确认逐日盯市计算口径', `每份合约变动 $1$ 美元/盎司对应盈亏 $${size}$ 美元；$${lots}$ 份多头当日盈亏：${eq(`\\text{日盈亏}_t = (F_t - F_{t-1}) \\times ${lots} \\times ${size}`)}当余额低于总维持保证金 $${f(maint, 0)}$ 美元时触发追保，须补回总初始保证金 $${f(init, 0)}$ 美元。`),
        step('逐日计算保证金账户明细', table(['交易日', '交易价', '结算价', '日收益', '累积收益', '保证金余额', '催付保证金'], rows)),
        step('核对第 7 日追保金额', `第 $7$ 日结算价跌至 $${f(prices[6], 2)}$，余额降至 $${f(lastBal, 2)} < ${f(maint, 0)}$ 美元，触发追保：${eq(`\\text{追加保证金} = ${f(init, 0)} - ${f(lastBal, 2)} = ${f(lastCall, 2)}\\text{ 美元}`)}`)
      ]
    });
  } else if (id === 'margin_ratio') {
    const equity0 = variant ? pick([400000, 600000, 800000, 1000000]) : 500000;
    const lots = variant ? pick([3, 4, 6, 8]) : 5;
    const mult = 300, openPx = variant ? pick([2900, 3400, 3600, 3800]) : 3200, feePerLot = variant ? pick([10, 15, 20]) : 10;
    const ratio = variant ? pick([0.08, 0.1, 0.12]) : 0.08;
    const s1 = variant ? openPx - pick([5, 10, 15]) : 3195;
    const s2 = variant ? openPx - pick([80, 100, 120, 150]) : 3100;
    const pnl1 = (s1 - openPx) * lots * mult;
    const fee1 = feePerLot * lots;
    const bal1 = equity0 + pnl1 - fee1;
    const occ1 = s1 * lots * mult * ratio;
    const avail1 = bal1 - occ1;
    const pnl2 = (s2 - s1) * lots * mult;
    const bal2 = bal1 + pnl2;
    const occ2 = s2 * lots * mult * ratio;
    const avail2 = bal2 - occ2;
    Object.assign(o, {
      assumption: '单边开仓收取手续费，次日无新交易故不收手续费；保证金占用按当日结算价计算。',
      question: `某客户账户原有保证金 $${f(equity0, 0)}$ 元。第 $1$ 日开仓买进沪深 300 股指期货 $${lots}$ 手，均价 $${openPx}$ 点（每点 $${mult}$ 元），单边手续费每手 $${feePerLot}$ 元，保证金比例 $${f(ratio * 100, 1)}\\%$，当日结算价 $${s1}$ 点。第 $2$ 日无交易，当日结算价降至 $${s2}$ 点。求第 $2$ 日的保证金余额和可交易资金余额。`,
      answers: [
        { label: '第 2 日保证金余额（元）', value: bal2 },
        { label: '第 2 日可交易资金余额（元）', value: avail2 }
      ],
      steps: [
        step('计算第 1 日结算账户', `当日持仓盈亏 $=(${s1} - ${openPx})\\times ${lots}\\times ${mult} = ${f(pnl1, 2)}$ 元，手续费 $${fee1}$ 元，余额 $${f(bal1, 2)}$ 元；保证金占用 $= ${s1}\\times ${lots}\\times ${mult}\\times ${f(ratio * 100, 1)}\\% = ${f(occ1, 2)}$ 元，可用资金 $${f(avail1, 2)}$ 元。`),
        step('计算第 2 日结算账户', `次日持仓盈亏 $=(${s2} - ${s1})\\times ${lots}\\times ${mult} = ${f(pnl2, 2)}$ 元，余额降至 $${f(bal2, 2)}$ 元；占用保证金随结算价同步调整为 $${f(occ2, 2)}$ 元。`),
        step('两日明细对照表', table(['项目', '第 1 日（元）', '第 2 日（元）'], [
          ['当日持仓盈亏', f(pnl1, 2), f(pnl2, 2)],
          ['手续费', f(fee1, 2), '0'],
          ['当日保证金余额', f(bal1, 2), f(bal2, 2)],
          ['保证金占用', f(occ1, 2), f(occ2, 2)],
          ['可交易资金 / 资金余额', f(avail1, 2), f(avail2, 2)]
        ]) + `<p class="note">${avail2 < 0 ? `第 2 日可用资金为负（$${f(avail2, 2)}$ 元），说明保证金不足，须在次日开盘前至少补足 $${f(-avail2, 2)}$ 元或减仓。` : '第 2 日可用资金仍为正，暂无需追加保证金。'}</p>`)
      ]
    });
  } else if (id === 'fx_forward') {
    const S = variant ? pick([110.5, 112.54, 119.72, 145.2]) : 112.54;
    const ib = variant ? pick([0.02, 0.03, 0.045]) : 0.03;
    const iq = variant ? pick([0.005, 0.01, 0.04]) : 0.01;
    const D = variant ? pick([90, 180, 270]) : 180;
    const B = 360;
    const F = S * (1 + (D / B) * iq) / (1 + (D / B) * ib);
    const W = F - S;
    const state = Math.abs(W) < 1e-9 ? '平价' : W > 0 ? '升水' : '贴水';
    Object.assign(o, {
      assumption: '报价单位为日元/美元（基准货币 $b$ 为美元，报价货币 $q$ 为日元）；按离散单利与 $360$ 天惯例计算。',
      question: `当前即期汇率 $S = ${f(S, 2)}$ 日元/美元，美元年利率 $i_b = ${f(ib * 100, 2)}\\%$，日元年利率 $i_q = ${f(iq * 100, 2)}\\%$，两种货币一年计息天数均为 $B_b = B_q = 360$ 天。求 $D = ${D}$ 天的无套利远期汇率 $F$ 以及远期点 $W = F - S$，并判断美元远期升贴水。`,
      answers: [
        { label: '远期汇率 $F$（日元/美元）', value: F },
        { label: '远期点 $W = F - S$', value: W }
      ],
      unit: '日元/美元',
      steps: [
        step('确认基准货币与报价货币', `汇率单位为 $\\text{JPY/USD}$，故基准货币（$1$ 单位）为美元（$i_b = ${f(ib * 100, 2)}\\%$），报价货币为日元（$i_q = ${f(iq * 100, 2)}\\%$）。`),
        step('代入抛补利率平价公式', `${eq(`F = S \\frac{1 + \\frac{D}{B_q}i_q}{1 + \\frac{D}{B_b}i_b} = ${f(S, 2)} \\times \\frac{1 + \\frac{${D}}{360}\\times ${f(iq * 100, 2)}\\%}{1 + \\frac{${D}}{360}\\times ${f(ib * 100, 2)}\\%} = ${f(F)}`)}`),
        step('计算远期点与判断升贴水', `${eq(`W = F - S = S\\frac{\\frac{D}{B}(i_q - i_b)}{1 + \\frac{D}{B}i_b} = ${f(W)}`)}因 $i_q ${iq > ib ? '>' : iq < ib ? '<' : '='} i_b$，故 $W ${W > 0 ? '> 0' : W < 0 ? '< 0' : '= 0'}$，美元远期相对日元呈<strong>${state}</strong>。`)
      ]
    });
  } else if (id === 'fx_arb') {
    const S = variant ? pick([0.72, 0.75, 0.8]) : 0.75;
    const rf = variant ? pick([0.025, 0.03, 0.04]) : 0.03;
    const rd = variant ? pick([0.01, 0.015, 0.02]) : 0.01;
    const T = variant ? pick([1, 2]) : 2;
    const F = S * Math.exp((rd - rf) * T);
    const Fmkt = variant ? +(F + pick([-0.025, 0.035])).toFixed(4) : 0.76;
    const high = Fmkt > F;
    const N = 1000;
    const f0Amt = N * Math.exp(-rf * T);
    const d0Amt = f0Amt * S;
    const dTAmt = d0Amt * Math.exp(rd * T); // equals N * F
    const profit = N * Math.abs(Fmkt - F);
    Object.assign(o, {
      assumption: '连续复利；无交易费用与买卖价差；按到期交割 $1{,}000$ 澳元规模构造零初始投入套利。',
      question: `假定澳元和美元的 $${T}$ 年期无风险利率分别为 $${f(rf * 100, 2)}\\%$ 和 $${f(rd * 100, 2)}\\%$（连续复利），当前即期汇率 $S = ${f(S, 4)}$ 美元/澳元。① 计算 $${T}$ 年期澳元理论远期汇率 $F$。② 若市场 $${T}$ 年期远期汇率为 $${f(Fmkt, 4)}$ 美元/澳元，如何构造每 $1{,}000$ 澳元到期规模的无风险套利？到期确定获利多少美元？`,
      answers: [
        { label: '理论远期汇率 $F$（美元/澳元）', value: F },
        { label: '每 1,000 澳元到期套利利润（美元）', value: profit }
      ],
      unit: '美元',
      steps: [
        step('用连续复利利率平价求理论远期汇率', `${eq(`F = S e^{(r_d - r_f)T} = ${f(S, 4)} \\times e^{(${f(rd, 4)} - ${f(rf, 4)})\\times ${T}} = ${f(F)}\\text{ 美元/澳元}`)}`),
        step('比较市场报价并确定套利方向', `市场远期报价 $F_{\\text{mkt}} = ${f(Fmkt, 4)}$ ${high ? '高于' : '低于'}理论价 $${f(F)}$（远期澳元被${high ? '高估' : '低估'}）。因此应<strong>${high ? '卖出远期澳元' : '买入远期澳元'}</strong>，并在现货与货币市场构造相反的复制头寸。`),
        step('零初始投入套利现金流（到期交割 1,000 澳元）', table(['交易操作', '$t = 0$（美元 / 澳元）', `$t = ${T}$ 年（美元 / 澳元）`], high
          ? [
              ['借入美元并即期换汇', `借 $+${f(d0Amt, 2)}$ USD，换 $+${f(f0Amt, 2)}$ AUD`, `偿还 $-${f(dTAmt, 2)}$ USD`],
              ['澳元无风险存款', `存入 $-${f(f0Amt, 2)}$ AUD`, `收回 $+1{,}000.00$ AUD`],
              [`签订 ${T} 年期澳元远期空头`, '$0$', `交 $-1{,}000.00$ AUD，收 $+${f(N * Fmkt, 2)}$ USD`],
              ['净现金流合计', '$0$', `$+${f(profit, 2)}$ USD（澳元归零）`]
            ]
          : [
              ['借入澳元并即期换汇', `借 $+${f(f0Amt, 2)}$ AUD，换 $+${f(d0Amt, 2)}$ USD`, `偿还 $-1{,}000.00$ AUD`],
              ['美元无风险存款', `存入 $-${f(d0Amt, 2)}$ USD`, `收回 $+${f(dTAmt, 2)}$ USD`],
              [`签订 ${T} 年期澳元远期多头`, '$0$', `付 $-${f(N * Fmkt, 2)}$ USD，收 $+1{,}000.00$ AUD`],
              ['净现金流合计', '$0$', `$+${f(profit, 2)}$ USD（澳元归零）`]
            ]))
      ]
    });
  } else if (id === 'fx_implied') {
    const S = variant ? pick([1.15, 1.2, 1.25]) : 1.2;
    const T = variant ? pick([0.5, 1]) : 0.5;
    const rd = variant ? pick([0.01, 0.02, 0.03]) : 0.01;
    const F = variant ? +(S * Math.exp((rd - pick([0.018, 0.025, 0.035])) * T)).toFixed(4) : 1.195;
    const rf = rd - Math.log(F / S) / T;
    Object.assign(o, {
      assumption: '连续复利；无套利条件下满足抛补利率平价 $F = S e^{(r_d - r_f)T}$。',
      question: `当前即期汇率为每欧元兑 $${f(S, 4)}$ 美元，${f(T * 12)} 个月期远期汇率为 $${f(F, 4)}$ 美元/欧元，${f(T * 12)} 个月期美元无风险利率为每年 $${f(rd * 100, 2)}\\%$（连续复利）。估计同期限的欧元连续复利年利率。`,
      answers: [{ label: '隐含欧元年利率 $r_f$（%）', value: rf * 100 }],
      unit: '%',
      steps: [
        step('写出连续复利利率平价关系', `${eq(`F = S e^{(r_d - r_f)T} \\implies \\ln\\left(\\frac{F}{S}\\right) = (r_d - r_f)T`)}`),
        step('反解隐含外币利率 $r_f$', `${eq(`r_f = r_d - \\frac{1}{T}\\ln\\left(\\frac{F}{S}\\right) = ${f(rd, 4)} - \\frac{1}{${T}}\\ln\\left(\\frac{${f(F, 4)}}{${f(S, 4)}}\\right) = ${f(rf * 100)}\\%`)}因远期汇率 ${F < S ? '低于' : '高于'}即期汇率，欧元处于${F < S ? '贴水' : '升水'}，故欧元利率${F < S ? '高于' : '低于'}美元利率。`)
      ]
    });
  } else if (id === 'fx_futures_hedge') {
    const lots = variant ? pick([3, 4, 5]) : 4;
    const size = 12500000;
    const totalJpy = lots * size;
    const F0 = variant ? pick([0.76, 0.78, 0.8]) : 0.78;
    const ST = variant ? pick([0.7, 0.72, 0.75]) : 0.72;
    const FT = +(ST + 0.005).toFixed(4);
    const locked = F0 * totalJpy / 100;
    const spotRev = ST * totalJpy / 100;
    const futPnl = (F0 - FT) * totalJpy / 100;
    const totalRev = spotRev + futPnl;
    const basis = ST - FT;
    Object.assign(o, {
      assumption: '报价单位为美分/日元（换算为美元需除以 $100$）；忽略保证金利息与手续费。',
      question: `3 月 1 日，一家美国公司预计将在 7 月底收入 $${f(totalJpy, 0)}$ 日元。CME 日元期货交割月为 3、6、9、12 月，每份合约规模为 $${f(size, 0)}$ 日元，9 月合约当前价格为 $F_0 = ${f(F0, 4)}$ 美分/日元。7 月底收到日元时，现货汇率为 $S_T = ${f(ST, 4)}$ 美分/日元，9 月期货价格为 $F_T = ${f(FT, 4)}$ 美分/日元，公司平仓期货并结汇。求应建空头合约份数及对冲后的总美元收入。`,
      answers: [
        { label: '应建空头合约份数', value: lots },
        { label: '对冲后总美元收入（美元）', value: totalRev }
      ],
      unit: '美元',
      plot: {
        min: F0 - 0.12, max: F0 + 0.12, K: F0,
        series: [
          { label: '未对冲美元收入', fn: x => x * totalJpy / 100 },
          { label: '期货对冲总收入（含基差）', fn: x => (x + (F0 - (x - basis))) * totalJpy / 100 }
        ]
      },
      steps: [
        step('确定对冲方向、交割月与合约份数', `未来将收到日元、担心日元贬值，应采取<strong>空头对冲</strong>；选择略晚于 7 月底的 <strong>9 月合约</strong>；所需合约份数 $N = \\frac{${f(totalJpy, 0)}}{${f(size, 0)}} = ${lots}$ 份。按开仓期货价折算目标收入为 $${f(locked, 2)}$ 美元。`),
        step('计算现货结汇收入与期货平仓盈亏', `${eq(`\\text{现货收入} = \\frac{${f(ST, 4)}}{100}\\times ${f(totalJpy, 0)} = ${f(spotRev, 2)}\\text{ 美元}`)}${eq(`\\text{期货空头收益} = \\frac{${f(F0, 4)} - ${f(FT, 4)}}{100}\\times ${f(totalJpy, 0)} = ${f(futPnl, 2)}\\text{ 美元}`)}`),
        step('汇总对冲净收入并解释基差影响', `合计收入 $= ${f(spotRev, 2)} + ${f(futPnl, 2)} = \\mathbf{${f(totalRev, 2)}}$ 美元，较目标收入相差 $${f(totalRev - locked, 2)}$ 美元，正是由平仓时的基差 $b_T = S_T - F_T = ${f(basis, 4)}$ 美分/日元所引起。`)
      ]
    });
  } else if (id === 'fx_quote_compare') {
    const fwdChfPerUsd = variant ? pick([1.04, 1.06, 1.08, 1.12, 1.15, 1.18]) : 1.1;
    const futUsdPerChf = variant ? pick([0.855, 0.875, 0.895, 0.915, 0.935]) : 0.9;
    const fwdUsdPerChf = 1 / fwdChfPerUsd;
    const notional = variant ? pick([500000, 800000, 1200000, 1500000, 2000000]) : 1000000;
    const fwdRecv = notional * fwdUsdPerChf;
    const futRecv = notional * futUsdPerChf;
    const diff = Math.abs(fwdRecv - futRecv);
    const fwdBetter = fwdUsdPerChf > futUsdPerChf;
    Object.assign(o, {
      assumption: '瑞士法郎在现货/远期市场采用“法郎/美元”报价，而在涉及美元的 CME 外汇期货市场采用“美元/法郎”报价。',
      question: `45 天后交割的瑞士法郎远期汇率报价为 $${f(fwdChfPerUsd, 4)}$（法郎/美元），同期瑞士法郎期货合约报价为 $${f(futUsdPerChf, 4)}$（美元/法郎）。某投资者计划在 45 天后<strong>卖出 $${f(notional / 10000, 0)}$ 万瑞士法郎换取美元</strong>。① 将远期报价换算为“美元/法郎”。② 哪种合约对卖出法郎更有利？可多获得多少美元？`,
      answers: [
        { label: '远期折合报价（美元/法郎）', value: fwdUsdPerChf },
        { label: '较优合约多得（美元）', value: diff }
      ],
      unit: '美元',
      steps: [
        step('统一汇率报价口径', `远期报价 $${f(fwdChfPerUsd, 4)}$ 表示 $1$ 美元 $= ${f(fwdChfPerUsd, 4)}$ 瑞士法郎，取倒数换算为“美元/法郎”：${eq(`F_{\\text{USD/CHF}} = \\frac{1}{${f(fwdChfPerUsd, 4)}} = ${f(fwdUsdPerChf)}\\text{ 美元/法郎}`)}期货报价已为 $${f(futUsdPerChf, 4)}$ 美元/法郎。`),
        step(`比较卖出 ${f(notional / 10000, 0)} 万法郎所得美元`, table(['合约类型', '统一报价（美元/法郎）', `卖出 ${f(notional / 10000, 0)} 万法郎所得（美元）`], [
          ['远期合约', f(fwdUsdPerChf), f(fwdRecv, 2)],
          ['期货合约', f(futUsdPerChf, 4), f(futRecv, 2)],
          ['较优方案优势', fwdBetter ? '远期更优' : '期货更优', `+${f(diff, 2)}`]
        ])),
        step('延伸：每日结算对远期与期货盈利的影响（作业 4）', '若交易员分别持有相同交割价的期货多头与远期多头，当汇率<strong>先急剧下跌、临近到期再反弹上涨</strong>时：不计每日结算两者总盈利相同；但计入每日结算后，期货多头前期须追加保证金并承担资金利息成本，因此<strong>远期多头盈利更大</strong>。')
      ]
    });

  // ===================== CHAPTER 4: 远期利率与利率期货 =====================
  } else if (id === 'bond_price') {
    const face = 100;
    const cRate = variant ? pick([0.04, 0.06, 0.08]) : 0.06;
    const shift = variant ? pick([-0.005, 0, 0.005, 0.01]) : 0;
    const times = [0.5, 1.0, 1.5, 2.0];
    const zeros = [0.05, 0.058, 0.064, 0.068].map(r => +(r + shift).toFixed(4));
    const cp = face * cRate / 2;
    const cfs = [cp, cp, cp, face + cp];
    const pvs = cfs.map((cf, i) => cf * Math.exp(-zeros[i] * times[i]));
    const price = pvs.reduce((a, b) => a + b, 0);
    const ytm = solveContinuousYtm(cfs, times, price);
    const dfs = times.map((t, i) => Math.exp(-zeros[i] * t));
    const parYield = 2 * (1 - dfs[3]) / dfs.reduce((a, b) => a + b, 0);
    Object.assign(o, {
      assumption: '所有零息利率与到期收益率（YTM）均按连续复利计；债券每半年付息一次。',
      question: `一只 $2$ 年期附息债券面值 $100$ 元，年息票率 $${f(cRate * 100, 1)}\\%$，每半年付息一次。各期限连续复利零息利率为：$0.5$ 年 $${f(zeros[0] * 100, 2)}\\%$、$1.0$ 年 $${f(zeros[1] * 100, 2)}\\%$、$1.5$ 年 $${f(zeros[2] * 100, 2)}\\%$、$2.0$ 年 $${f(zeros[3] * 100, 2)}\\%$。求：① 债券理论价格 $P_0$；② 连续复利到期收益率 YTM；③ $2$ 年期平价收益率（每半年付息）。`,
      answers: [
        { label: '债券理论价格 $P_0$', value: price },
        { label: '到期收益率 YTM（%）', value: ytm * 100 },
        { label: '平价收益率 $c$（%）', value: parYield * 100 }
      ],
      steps: [
        step('用各期限零息利率逐笔贴现求理论价格', `${eq(`P_0 = \\sum_{k=1}^4 CF_k e^{-R_k t_k} = ${f(price)}\\text{ 元}`)}${table(['期限 $t_k$', '现金流 $CF_k$', '零息利率 $R_k$', '贴现因子 $d_k$', '现值'], times.map((t, i) => [t, f(cfs[i], 2), `${f(zeros[i] * 100, 2)}\\%`, f(dfs[i]), f(pvs[i])]))}`),
        step('求解连续复利到期收益率 YTM', `令单一连续复利率 $y$ 满足所有现金流现值之和等于 $P_0$：${eq(`${f(cp, 2)}e^{-0.5y} + ${f(cp, 2)}e^{-y} + ${f(cp, 2)}e^{-1.5y} + ${f(face + cp, 2)}e^{-2y} = ${f(price)}`)}数值求解得 $y = \\mathbf{${f(ytm * 100)}\\%}$。`),
        step('求解平价收益率（Par Yield）', `令理论价格等于面值 $100$ 元，解得年息票率 $c$：${eq(`c = \\frac{2(1 - d_4)}{d_1 + d_2 + d_3 + d_4} = \\frac{2(1 - ${f(dfs[3])})}{${f(dfs.reduce((a, b) => a + b, 0))}} = ${f(parYield * 100)}\\%`)}`)
      ]
    });
  } else if (id === 'bootstrap') {
    const dlt = variant ? pick([-1.2, -0.8, -0.4, 0.3, 0.6, 0.9]) : 0;
    const tilt = variant ? pick([-0.3, 0, 0.3, 0.5]) : 0;
    const p025 = +(99.6 + dlt * 0.2).toFixed(2);
    const p05 = +(99.0 + dlt * 0.45).toFixed(2);
    const p1 = +(97.8 + dlt * 0.9).toFixed(2);
    const p15 = +(102.5 + dlt + tilt).toFixed(2);
    const p2 = +(105.0 + dlt * 1.2 + tilt * 1.5).toFixed(2);
    const d025 = p025 / 100, r025 = -Math.log(d025) / 0.25;
    const d05 = p05 / 100, r05 = -Math.log(d05) / 0.5;
    const d1 = p1 / 100, r1 = -Math.log(d1) / 1.0;
    const d15 = (p15 - 2 * d05 - 2 * d1) / 102, r15 = -Math.log(d15) / 1.5;
    const d2 = (p2 - 2.5 * (d05 + d1 + d15)) / 102.5, r2 = -Math.log(d2) / 2.0;
    Object.assign(o, {
      assumption: '所有国债面值 $100$ 元，附息国债每半年付息一次；所求零息利率均为连续复利年利率。',
      question: `已知 $5$ 只面值 $100$ 元国债的当前价格：$0.25$ 年期零息债 $${p025}$、$0.5$ 年期零息债 $${p05}$、$1.0$ 年期零息债 $${p1}$、$1.5$ 年期（年息票率 $4\\%$）附息债 $${p15}$、$2.0$ 年期（年息票率 $5\\%$）附息债 $${p2}$。用券息剥离法（Bootstrap）计算 $1.5$ 年期和 $2.0$ 年期的连续复利零息利率。`,
      answers: [
        { label: '1.5 年期零息利率 $r_{1.5}$（%）', value: r15 * 100 },
        { label: '2.0 年期零息利率 $r_2$（%）', value: r2 * 100 }
      ],
      unit: '%',
      chart: {
        title: '剥离得到的连续复利零息利率曲线（%）',
        points: [
          { x: '0.25Y', y: +(r025 * 100).toFixed(3) },
          { x: '0.5Y', y: +(r05 * 100).toFixed(3) },
          { x: '1.0Y', y: +(r1 * 100).toFixed(3) },
          { x: '1.5Y', y: +(r15 * 100).toFixed(3) },
          { x: '2.0Y', y: +(r2 * 100).toFixed(3) }
        ]
      },
      steps: [
        step('先由三只零息国债直接求前三个期限的零息利率', table(['期限（年）', '价格 $P$', '贴现因子 $d_t = P/100$', '连续复利零息利率 $r_t = -\\frac{\\ln d_t}{t}$'], [
          ['0.25', p025, f(d025), `${f(r025 * 100)}\\%`],
          ['0.50', p05, f(d05), `${f(r05 * 100)}\\%`],
          ['1.00', p1, f(d1), `${f(r1 * 100)}\\%`]
        ])),
        step('剥离 1.5 年期附息国债（每半年付息 2 元）', `${eq(`${p15} = 2 d_{0.5} + 2 d_1 + 102 d_{1.5} \\implies d_{1.5} = \\frac{${p15} - 2(${f(d05)}) - 2(${f(d1)})}{102} = ${f(d15)}`)}从而 $r_{1.5} = -\\frac{\\ln(${f(d15)})}{1.5} = \\mathbf{${f(r15 * 100)}\\%}$。`),
        step('剥离 2.0 年期附息国债（每半年付息 2.5 元）', `${eq(`${p2} = 2.5(d_{0.5} + d_1 + d_{1.5}) + 102.5 d_2 \\implies d_2 = ${f(d2)}`)}从而 $r_2 = -\\frac{\\ln(${f(d2)})}{2} = \\mathbf{${f(r2 * 100)}\\%}$。`)
      ]
    });
  } else if (id === 'fwd_rate_ch4') {
    const r1 = variant ? pick([0.04, 0.045, 0.0525]) : 0.0525;
    const r2 = variant ? +(r1 + pick([0.005, 0.008, 0.01])).toFixed(4) : 0.0575;
    const T1 = 0.25, T2 = 1.0, dt = T2 - T1;
    const rfSimp = ((1 + r2 * T2) / (1 + r1 * T1) - 1) / dt;
    const rfCont = (r2 * T2 - r1 * T1) / dt;
    const mkt = variant ? pick([0.05, 0.065]) : 0.06;
    const high = mkt > rfCont;
    const A = 100, mid = A * Math.exp(r1 * T1), endFwd = mid * Math.exp(mkt * dt), endLong = A * Math.exp(r2 * T2), prof = Math.abs(endFwd - endLong);
    Object.assign(o, {
      question: `$3$ 个月和 $1$ 年的即期年利率分别为 $${f(r1 * 100, 2)}\\%$ 和 $${f(r2 * 100, 2)}\\%$。① 分别按<strong>单利</strong>和<strong>连续复利</strong>计算 $3$ 个月后开始、期限为 $9$ 个月的远期利率 $R_F$。② 若市场连续复利远期利率报价为 $${f(mkt * 100, 2)}\\%$，如何以 $100$ 元本金套利？`,
      answers: [
        { label: '单利远期利率（%）', value: rfSimp * 100 },
        { label: '连续复利远期利率（%）', value: rfCont * 100 }
      ],
      unit: '%',
      steps: [
        step('按单利计算远期利率', `由 $(1 + R_1 T_1)(1 + R_F^{\\text{simp}}(T_2 - T_1)) = 1 + R_2 T_2$ 得：${eq(`R_F^{\\text{simp}} = \\frac{\\frac{1 + ${f(r2 * 100, 2)}\\%\\times 1}{1 + ${f(r1 * 100, 2)}\\%\\times 0.25} - 1}{0.75} = ${f(rfSimp * 100)}\\%`)}`),
        step('按连续复利计算远期利率', `${eq(`R_F^{\\text{cont}} = \\frac{R_2 T_2 - R_1 T_1}{T_2 - T_1} = \\frac{${f(r2 * 100, 2)}\\%\\times 1 - ${f(r1 * 100, 2)}\\%\\times 0.25}{0.75} = ${f(rfCont * 100)}\\%`)}`),
        step('市场报价偏离时的套利现金流（连续复利口径）', `市场报价 $${f(mkt * 100, 2)}\\%$ ${high ? '高于' : '低于'}理论值 $${f(rfCont * 100)}\\%$，故${high ? '借长投短 + 远期出借' : '借短投长 + 远期借款'}：${table(['操作', '$t=0$', '$t=0.25$ 年', '$t=1$ 年'], high
          ? [['借入 1 年期资金', '+100', '0', `-${f(endLong)}`], ['投资 3 个月', '-100', `+${f(mid)}`, '0'], [`签订远期出借（${f(mkt * 100, 2)}%）`, '0', `-${f(mid)}`, `+${f(endFwd)}`], ['净现金流', '0', '0', `+${f(prof)}`]]
          : [['借入 3 个月资金', '+100', `-${f(mid)}`, '0'], ['投资 1 年期', '-100', '0', `+${f(endLong)}`], [`签订远期借款（${f(mkt * 100, 2)}%）`, '0', `+${f(mid)}`, `-${f(endFwd)}`], ['净现金流', '0', '0', `+${f(prof)}`]])}`)
      ]
    });
  } else if (id === 'fra_settle') {
    const A = variant ? pick([5000000, 10000000, 20000000]) : 10000000;
    const Rf = variant ? pick([0.08, 0.095, 0.105]) : 0.105;
    const r = variant ? +(Rf + pick([-0.015, 0.015, 0.02])).toFixed(4) : 0.125;
    const days = variant ? pick([90, 180]) : 90;
    const labelTenor = days === 90 ? '3\\times 6' : '6\\times 12';
    const dt = days / 360;
    const L = A * Math.abs(r - Rf) * dt / (1 + r * dt);
    const buyerWins = r > Rf;
    Object.assign(o, {
      assumption: '协议利率与参考利率均为单利，一年按 $360$ 天计算；交割日在协议期初 $T_1$，名义本金无需交割。',
      question: `某公司买入一份 $${labelTenor}$ FRA，名义本金为 $${f(A / 10000, 0)}$ 万元人民币，协议利率 $R_f = ${f(Rf * 100, 2)}\\%$，基准日确定的市场参考利率为 $r = ${f(r * 100, 2)}\\%$（协议期限 $${days}$ 天，年计息天数 $360$ 天）。求交割日支付的交割额及支付方向。`,
      answers: [{ label: '交割日贴现交割额（元）', value: L }],
      steps: [
        step('解析合约期限与交割方向', `$${labelTenor}$ FRA 对应协议期限 $T_2 - T_1 = \\frac{${days}}{360} = ${f(dt)}$ 年。买方锁定支付固定利率 $R_f = ${f(Rf * 100, 2)}\\%$、收取浮动参考利率 $r = ${f(r * 100, 2)}\\%$。因 $r ${buyerWins ? '>' : '<'} R_f$，由<strong>${buyerWins ? '卖方向买方（公司）' : '买方（公司）向卖方'}</strong>支付交割额。`),
        step('将到期利息差额贴现回交割日 $T_1$', `${eq(`L = \\frac{A |r - R_f|(T_2 - T_1)}{1 + r(T_2 - T_1)} = \\frac{${f(A, 0)} \\times |${f(r * 100, 2)}\\% - ${f(Rf * 100, 2)}\\%| \\times \\frac{${days}}{360}}{1 + ${f(r * 100, 2)}\\%\\times \\frac{${days}}{360}} = ${f(L, 2)}\\text{ 元}`)}`)
      ]
    });
  } else if (id === 'fra_value') {
    const A = variant ? pick([1000000, 2000000, 5000000]) : 1000000;
    const Rk = variant ? pick([0.045, 0.05, 0.052]) : 0.05;
    const Rm = variant ? +(Rk + pick([0.005, 0.008, -0.004])).toFixed(4) : 0.055;
    const R3 = variant ? pick([0.032, 0.037, 0.042]) : 0.037;
    const T2 = 3, dt = 1;
    const cfEnd = A * (Rm - Rk) * dt;
    const val = cfEnd * Math.exp(-R3 * T2);
    Object.assign(o, {
      assumption: '协议利率与远期 LIBOR 为年复利，贴现使用第 $3$ 年期连续复利无风险零息利率 $R_3$。',
      question: `一份 FRA 约定在第 $3$ 年内（$T_1 = 2,\\; T_2 = 3$）支付固定利率 $R_K = ${f(Rk * 100, 2)}\\%$（年复利）并收取 LIBOR，名义本金为 $${f(A / 10000, 0)}$ 万美元。已知第 $3$ 年的远期 LIBOR 为 $R_M = ${f(Rm * 100, 2)}\\%$（年复利），$3$ 年期无风险零息利率为 $R_3 = ${f(R3 * 100, 2)}\\%$（连续复利）。求该 FRA 第 $3$ 年末的预期利差现金流及其当前价值。`,
      answers: [
        { label: '第 3 年末利差现金流（美元）', value: cfEnd },
        { label: 'FRA 当前价值（美元）', value: val }
      ],
      unit: '美元',
      steps: [
        step('计算第 3 年末的利差现金流', `将远期 LIBOR 作为第 $3$ 年末参考利率的确定性等价代入：${eq(`CF_3 = A(R_M - R_K)(T_2 - T_1) = ${f(A, 0)}\\times(${f(Rm * 100, 2)}\\% - ${f(Rk * 100, 2)}\\%)\\times 1 = ${f(cfEnd, 2)}\\text{ 美元}`)}`),
        step('按 3 年期零息利率贴现至当前时刻', `${eq(`V_{\\text{FRA}} = CF_3 \\cdot e^{-R_3 T_2} = ${f(cfEnd, 2)}\\times e^{-${f(R3, 4)}\\times 3} = ${f(val, 2)}\\text{ 美元}`)}若 $V_{\\text{FRA}} > 0$，表示对“收浮动、付固定”的多头方当前具有正价值。`)
      ]
    });
  } else if (id === 'tbill_quote') {
    const n = variant ? pick([60, 90, 91, 120, 180, 270]) : 90;
    const P = variant ? pick([95.5, 96.2, 97.0, 97.8, 98.4, 99.2]) : 99;
    const Y = (360 / n) * (100 - P);
    const yActual = ((100 - P) / P) * (360 / n) * 100;
    Object.assign(o, {
      assumption: '美国短期国债按面值 $100$ 美元、一年 $360$ 天贴现报价惯例计算。',
      question: `一只期限为 $n = ${n}$ 天的美国短期国债当前现金价格为 $P = ${f(P, 2)}$ 美元（面值 $100$ 美元）。求该国债的贴现报价 $Y$ 与实际年收益率。`,
      answers: [
        { label: '贴现报价 $Y$', value: Y },
        { label: '实际年收益率（%）', value: yActual }
      ],
      steps: [
        step('计算短期国债贴现报价 $Y$', `由 $100 - P = 100 \\times Y\\% \\times \\frac{n}{360}$ 反解：${eq(`Y = \\frac{360}{${n}}(100 - ${f(P, 2)}) = ${f(Y)}`)}`),
        step('计算实际年收益率', `以实际投入本金 $P = ${f(P, 2)}$ 为分母计算年化回报：${eq(`y_{\\text{actual}} = \\frac{100 - ${f(P, 2)}}{${f(P, 2)}} \\times \\frac{360}{${n}} = ${f(yActual)}\\%`)}可见贴现报价 $Y\\%$ 总是小于实际年收益率。`)
      ]
    });
  } else if (id === 'stir_futures') {
    const t1 = variant ? pick([90, 140, 180]) : 140;
    const n = 90, t2 = t1 + n;
    const r1 = variant ? pick([0.06, 0.07, 0.08]) : 0.08;
    const r2 = variant ? +(r1 + pick([0.0025, 0.004, 0.005])).toFixed(4) : 0.0825;
    const rf = (r2 * (t2 / 360) - r1 * (t1 / 360)) / (n / 360);
    const d = (1 - Math.exp(-rf * (n / 360))) / (n / 360);
    const F = 100 - 100 * d;
    Object.assign(o, {
      assumption: '连续复利即期利率，一年按 $360$ 天折算；到期交割标的为 $90$ 天期、面值 $100$ 美元短期国债。',
      question: `假设 $${t1}$ 天即期利率为 $${f(r1 * 100, 2)}\\%$，$${t2}$ 天即期利率为 $${f(r2 * 100, 2)}\\%$（均为连续复利）。计算 $${t1}$ 天后到期、标的为 $90$ 天期面值 $100$ 美元短期国债的期货报价 $F$。`,
      answers: [
        { label: '90 天远期利率 $r_f$（%）', value: rf * 100 },
        { label: '短期国债期货报价 $F$', value: F }
      ],
      steps: [
        step('由即期利率推导远期利率 $r_f$', `${eq(`r_f = \\frac{${f(r2 * 100, 2)}\\%\\times\\frac{${t2}}{360} - ${f(r1 * 100, 2)}\\%\\times\\frac{${t1}}{360}}{\\frac{90}{360}} = ${f(rf * 100)}\\%`)}`),
        step('将连续复利远期利率转换为贴现率 $d$', `由 $P_F = 100 e^{-r_f\\cdot 90/360} = 100\\left(1 - d\\cdot\\frac{90}{360}\\right)$ 得：${eq(`d = \\frac{1 - e^{-${f(rf, 6)}\\times 90/360}}{90/360} = ${f(d, 6)}`)}`),
        step('计算短期利率期货报价', `${eq(`F = 100 - 100d = 100 - ${f(100 * d)} = ${f(F)}`)}`)
      ]
    });
  } else if (id === 'conv_factor') {
    const cases = [
      { coupon: 0.1, years: 20, months: 2 },
      { coupon: 0.08, years: 18, months: 4 },
      { coupon: 0.09, years: 15, months: 5 },
      { coupon: 0.07, years: 12, months: 7 },
      { coupon: 0.05, years: 16, months: 10 },
      { coupon: 0.11, years: 22, months: 3 },
      { coupon: 0.065, years: 14, months: 1 },
      { coupon: 0.075, years: 19, months: 8 },
      { coupon: 0.085, years: 17, months: 11 }
    ];
    const cfg = variant ? pick(cases.slice(1)) : cases[0];
    const totalQ = Math.floor((cfg.years * 12 + cfg.months) / 3);
    const adjY = Math.floor(totalQ / 4), adjM = (totalQ % 4) * 3;
    const is6m = (totalQ % 2) === 0;
    const c = cfg.coupon / 2;
    let cf, N, detailEq;
    if (is6m) {
      N = totalQ / 2;
      cf = c * (1 - Math.pow(1.03, -N)) / 0.03 + Math.pow(1.03, -N);
      detailEq = `CF = \\sum_{i=1}^{${N}} \\frac{${f(c, 4)}}{1.03^i} + \\frac{1}{1.03^{${N}}} = ${f(cf)}`;
    } else {
      N = (totalQ - 1) / 2;
      const pv3m = c + c * (1 - Math.pow(1.03, -N)) / 0.03 + Math.pow(1.03, -N);
      cf = pv3m / Math.sqrt(1.03) - c / 2;
      detailEq = `CF = \\frac{${f(c, 4)} + \\sum_{i=1}^{${N}}\\frac{${f(c, 4)}}{1.03^i} + \\frac{1}{1.03^{${N}}}}{\\sqrt{1.03}} - ${f(c / 2, 4)} = ${f(cf)}`;
    }
    Object.assign(o, {
      assumption: '遵循 CME 规则：标准券年息票率 $6\\%$（每半年复利，每期 $3\\%$），面值 $1$ 美元，剩余期限向下取整至 $3$ 个月整数倍。',
      question: `某可交割长期国债的年息票率为 $${f(cfg.coupon * 100, 1)}\\%$（每半年付息一次），在交割月第一天的剩余期限为 $${cfg.years}$ 年 $${cfg.months}$ 个月。计算该债券的 CME 转换因子 $CF$。`,
      answers: [{ label: '转换因子 $CF$', value: cf }],
      steps: [
        step('剩余期限向下取整至 3 个月的整数倍', `将 $${cfg.years}$ 年 $${cfg.months}$ 个月下调至 <strong>$${adjY}$ 年 $${adjM}$ 个月</strong>。${is6m ? `该期限恰为 $6$ 个月的整数倍，首次付息在 $6$ 个月后，共 $N = ${N}$ 期半年付息，应计利息为 $0$。` : `该期限不是 $6$ 个月整数倍，故首次付息在 $3$ 个月后（此后仍有 $N = ${N}$ 期半年付息），交割月首日已累积 $3$ 个月应计利息 $\\frac{c}{4} = ${f(c / 2, 4)}$ 美元。`}`),
        step('按 6% 半年复利贴现并扣除应计利息', `${eq(detailEq)}`),
        step('如何使用转换因子', `国债期货空头交割时，买方实际支付的全价为 $FP_0 \\times CF + ACC_T$。由于本券票息 ${cfg.coupon > 0.06 ? '高于' : '低于'} $6\\%$，故 $CF ${cf > 1 ? '> 1' : '< 1'}$。`)
      ]
    });
  } else if (id === 'ctd_bond') {
    const useHw5 = variant ? Math.random() > 0.5 : false;
    let fpStr, bonds;
    if (!useHw5) {
      fpStr = variant ? pick(['91-16', '92-24', '94-16', '95-08', '96-20']) : '93-08';
      const dp = variant ? pick([-2.5, -1.25, 1.5, 2.75]) : 0;
      bonds = [
        { id: 1, p: +(99.5 + dp).toFixed(2), cf: 1.0382 },
        { id: 2, p: +(143.5 + dp * 1.4).toFixed(2), cf: 1.5188 },
        { id: 3, p: +(119.75 + dp * 1.1).toFixed(2), cf: 1.2615 }
      ].map(b => ({ ...b, qStr: b.p.toFixed(2) }));
    } else {
      fpStr = pick(['98-16', '100-08', '101-12', '103-04']);
      const dt = pick([-32, -16, 0, 24]);
      const shift32 = str => { const v = parse32(str) + dt / 32; return { qStr: format32(v), p: v }; };
      bonds = [
        { id: 1, ...shift32('125-05'), cf: 1.2131 },
        { id: 2, ...shift32('142-15'), cf: 1.3792 },
        { id: 3, ...shift32('115-31'), cf: 1.1149 },
        { id: 4, ...shift32('144-02'), cf: 1.4026 }
      ];
    }
    const fp = parse32(fpStr);
    const evals = bonds.map(b => ({ ...b, recv: fp * b.cf, cost: b.p - fp * b.cf }));
    const best = evals.reduce((a, b) => a.cost < b.cost ? a : b);
    Object.assign(o, {
      assumption: '报价格式 <code>美元-1/32美元</code> 需先换算为十进制美元；交割当日买入现货与交割期货的应计利息相互抵消。',
      question: `假定当前长期国债期货报价为 $${fpStr}$（即 $${f(fp)}$ 美元），可交割国债报价与转换因子如下：${bonds.map(b => `债券 ${b.id}（报价 ${b.qStr}，$CF = ${b.cf}$）`).join('；')}。试确定最便宜可交割债券（CTD）的编号及其交割净成本 $P_0 - FP_0 \\times CF$。`,
      answers: [
        { label: '最便宜债券编号', value: best.id },
        { label: '最低交割成本（美元）', value: best.cost }
      ],
      unit: '美元',
      steps: [
        step('换算期货与债券报价', `期货报价 $${fpStr} = ${Math.floor(fp)} + \\frac{${Math.round((fp - Math.floor(fp)) * 32)}}{32} = ${f(fp)}$ 美元。${useHw5 ? '各可交割债券的 <code>美元-1/32</code> 报价同样按 $1/32$ 换算为十进制美元。' : ''}`),
        step('逐一计算交割净成本 $P_i - FP_0 \\times CF_i$', table(['债券编号', '原始报价', '十进制净价 $P_i$', '转换因子 $CF_i$', '期货折算价 $FP_0\\cdot CF_i$', '交割成本 $P_i - FP_0\\cdot CF_i$'], evals.map(e => [
          `债券 ${e.id}${e.id === best.id ? ' ★' : ''}`, e.qStr, f(e.p), e.cf, f(e.recv), f(e.cost)
        ]))),
        step('确定最便宜可交割债券（CTD）', `债券 <strong>${best.id}</strong> 的交割净成本最低（$${f(best.cost)}$ 美元），因此空头选择交割债券 ${best.id} 最划算。`)
      ]
    });
  } else if (id === 'tbond_futures') {
    const T = 270, lastAgo = 60, nextIn = 122, next2In = 305;
    const cRate = variant ? pick([0.08, 0.1, 0.12]) : 0.12;
    const cp = 100 * cRate / 2;
    const CF = variant ? pick([1.4, 1.5, 1.6]) : 1.6;
    const r = variant ? pick([0.06, 0.08, 0.1]) : 0.1;
    const P0 = variant ? pick([110, 115, 120]) : 115;
    const acc0 = (lastAgo / (lastAgo + nextIn)) * cp;
    const S0 = P0 + acc0;
    const dToT = T - nextIn; // 148 days
    const period2 = next2In - nextIn; // 183 days
    const accT = (dToT / period2) * cp;
    const fpCont = (S0 * Math.exp(r * T / 365) - cp * Math.exp(r * dToT / 365) - accT) / CF;
    const fpSimp = (S0 * (1 + r * T / 365) - cp * (1 + r * dToT / 365) - accT) / CF;
    Object.assign(o, {
      assumption: '采用现金持有无套利定价法；一年按 $365$ 天计息，每半年付息一次；面值 $100$ 美元。',
      question: `某长期国债期货交割日为 $T = ${T}$ 天后。最便宜可交割债券的年息票率为 $${f(cRate * 100, 1)}\\%$（每半年付息 $${f(cp, 2)}$ 美元），转换因子 $CF = ${CF}$，当前净价报价 $P_0 = ${P0}$ 美元。该债券上次付息在 $${lastAgo}$ 天前，下次付息在 $${nextIn}$ 天后，再下次付息在 $${next2In}$ 天后。各期限无风险年利率均为 $${f(r * 100, 1)}\\%$。分别按<strong>连续复利</strong>和<strong>单利</strong>计算该国债期货的理论报价 $FP_0$。`,
      answers: [
        { label: '连续复利理论期货价 $FP_0$', value: fpCont },
        { label: '单利理论期货价 $FP_0$', value: fpSimp }
      ],
      unit: '美元',
      steps: [
        step('计算期初全价与交割日应计利息', `当前计息周期为 $${lastAgo} + ${nextIn} = ${lastAgo + nextIn}$ 天，下个周期为 $${next2In} - ${nextIn} = ${period2}$ 天，交割日距上次付息 $${T} - ${nextIn} = ${dToT}$ 天：${eq(`ACC_0 = \\frac{${lastAgo}}{${lastAgo + nextIn}}\\times ${f(cp, 2)} = ${f(acc0)},\\quad S_0 = ${P0} + ${f(acc0)} = ${f(S0)}`)}${eq(`ACC_T = \\frac{${dToT}}{${period2}}\\times ${f(cp, 2)} = ${f(accT)}`)}`),
        step('连续复利现金持有无套利定价', `令“买现货持有并再投资期间息票 + 卖空期货交割”的到期净利润为 $0$：${eq(`FP_0^{\\text{cont}} = \\frac{${f(S0)} e^{${r}\\times\\frac{${T}}{365}} - ${f(cp, 2)} e^{${r}\\times\\frac{${dToT}}{365}} - ${f(accT)}}{${CF}} = ${f(fpCont)}\\text{ 美元}`)}`),
        step('单利现金持有无套利定价', `${eq(`FP_0^{\\text{simp}} = \\frac{${f(S0)}\\left(1 + ${r}\\times\\frac{${T}}{365}\\right) - ${f(cp, 2)}\\left(1 + ${r}\\times\\frac{${dToT}}{365}\\right) - ${f(accT)}}{${CF}} = ${f(fpSimp)}\\text{ 美元}`)}`)
      ]
    });
  } else if (id === 'quiz12_combo_return') {
    const c = variant ? pick([8, 10, 12]) : 10;
    const p = variant ? c - pick([2, 4]) : 8;
    const inv = variant ? pick([1000, 2000, 4000]) : 1000;
    const drop = variant ? pick([4, 5, 6, 8]) : 5;
    const unitCost = c - p;
    const qty = inv / unitCost;
    const pnl = qty * (-drop) - inv;
    const ret = (pnl / inv) * 100;
    Object.assign(o, {
      unit: '%',
      assumption: '不考虑保证金与资金时间价值；每份组合由 $1$ 份看涨期权多头与 $1$ 份看跌期权空头构成，初始净支出 $c - p$。',
      question: `假设以一支股票的当前价格为执行价格的看涨期权和看跌期权的价格分别为 $${c}$ 元和 $${p}$ 元。一个投资人将 $${inv}$ 元投资于由一份看涨期权多头和一份看跌期权空头构成的组合。如果期权到期时标的股票的价格下跌了 $${drop}$ 元，求该投资人的总盈亏与收益率（%）。`,
      answers: [
        { label: '到期总盈亏（元）', value: pnl },
        { label: '投资收益率（%）', value: ret }
      ],
      steps: [
        step('计算建仓组合份数', `每份组合（买看涨 + 卖看跌）的净建仓成本为 $${c} - ${p} = ${unitCost}$ 元，用 $${inv}$ 元可建立：${eq(`N = \\frac{${inv}}{${unitCost}} = ${f(qty, 2)}\\text{ 份组合}`)}`),
        step('计算到期价值与收益率', `股价较执行价下跌 $${drop}$ 元：看涨期权多头价值为 $0$，看跌期权空头每份亏损 $${drop}$ 元，故到期组合总价值为 $-${drop}\\times ${f(qty, 2)} = ${f(-drop * qty, 2)}$ 元。扣除期初投入 $${inv}$ 元：${eq(`\\text{总盈亏} = ${f(-drop * qty, 2)} - ${inv} = ${f(pnl, 2)}\\text{ 元},\\quad \\text{收益率} = \\frac{${f(pnl, 2)}}{${inv}} = ${f(ret, 2)}\\%`)}`)
      ]
    });
  } else if (id === 'quiz12_asym_fee_arb') {
    const pA = variant ? pick([80, 100, 120]) : 100;
    const au = pA + 10, ad = pA - 10;
    const shift = variant ? pick([15, 20, 25]) : 20;
    const bu = au + shift, bd = ad + shift;
    const r = variant ? pick([0.08, 0.10, 0.12]) : 0.10;
    const R = Math.pow(1 + r / 2, 2);
    const fairB = pA + shift / R;
    const feeBuy = variant ? pick([0.5, 1]) : 0.5;
    const feeSell = variant ? pick([1, 1.5]) : 1;
    const totalFee = feeBuy + feeSell;
    Object.assign(o, {
      unit: '元',
      assumption: `无风险利率为每年复利两次的名义利率 $${f(r * 100, 1)}\\%$（即一年增长因子 $R = (1 + r/2)^2 = ${f(R, 4)}$）；买入和卖出证券均收取对应交易费用，现金借贷无费用。`,
      question: `假设市场上有两个风险证券 A 和 B，证券 A 当前市场价格为 $${pA}$。一年后的市场有两种可能的状态：状态 1 时证券 A 价值为 $${au}$，状态 2 时为 $${ad}$；风险证券 B 在状态 1 时损益为 $${bu}$，状态 2 时为 $${bd}$。无风险利率为 $${f(r * 100, 1)}\\%$（每年复利两次的名义利率）。(1) 若不考虑交易成本，求风险证券 B 的合理价格；(2) 若买入一份证券的交易费用是 $${feeBuy}$，出售或卖空一份证券的交易费用是 $${feeSell}$，求市场上不存在套利机会的证券 B 价格区间下限与上限。`,
      answers: [
        { label: '无摩擦合理价格 P_B*', value: fairB },
        { label: '无套利区间下限', value: fairB - totalFee },
        { label: '无套利区间上限', value: fairB + totalFee }
      ],
      steps: [
        step('静态复制求无摩擦合理价格', `对比两状态损益可见 $B = 1\\times A + ${shift}$（即 $1$ 份证券 A 加上面值 $${shift}$ 的 $1$ 年期无风险存款）。按半年复利折现：${eq(`R = \\left(1 + \\frac{${r}}{2}\\right)^2 = ${f(R, 4)},\\quad P_B^* = ${pA} + \\frac{${shift}}{${f(R, 4)}} = ${f(fairB, 4)}`)}`),
        step('计入非对称交易成本求无套利区间', `无论“卖空 $1$ 份 B + 买入 $1$ 份 A”还是“买入 $1$ 份 B + 卖空 $1$ 份 A”，均涉及一买一卖，总交易费用为 $${feeBuy} + ${feeSell} = ${f(totalFee, 2)}$。因此无套利价格区间为：${eq(`\\left[${f(fairB, 4)} - ${f(totalFee, 2)},\\; ${f(fairB, 4)} + ${f(totalFee, 2)}\\right] = \\left[${f(fairB - totalFee, 4)},\\; ${f(fairB + totalFee, 4)}\\right]`)}`)
      ]
    });
  } else if (id === 'quiz12_put_simple') {
    const S0 = variant ? pick([20, 40, 50]) : 20;
    const su = variant ? S0 + pick([3, 4, 5]) : 23;
    const sd = variant ? S0 - pick([2, 3, 4]) : 18;
    const K = S0;
    const r = variant ? pick([0.04, 0.06, 0.08]) : 0.06;
    const Tm = 0.5;
    const R = 1 + r * Tm;
    const fu = Math.max(K - su, 0), fd = Math.max(K - sd, 0);
    const q = (S0 * R - sd) / (su - sd);
    const val = (q * fu + (1 - q) * fd) / R;
    Object.assign(o, {
      unit: '元',
      assumption: '无风险年利率按<strong>单利</strong>计息，即 $6$ 个月增长因子 $R = 1 + r \\times 0.5$。',
      question: `某股票的当前价格为 $${S0}$。已知在 $6$ 个月后，该股票价格可能变为 $${su}$ 或者 $${sd}$。无风险年利率为 $${f(r * 100, 1)}\\%$（单利）。求执行价格为 $${K}$、期限为 $6$ 个月的欧式看跌期权在当前的合理价格。`,
      answers: [
        { label: '风险中性上涨概率 q', value: q },
        { label: '欧式看跌期权合理价格 f₀', value: val }
      ],
      tree: { stock: [[S0], [su, sd]], value: [[val], [fu, fd]] },
      steps: [
        step('计算单利增长因子与风险中性概率', `${eq(`R = 1 + ${r}\\times 0.5 = ${f(R, 4)},\\quad q = \\frac{${S0}\\times ${f(R, 4)} - ${sd}}{${su} - ${sd}} = ${f(q, 4)}`)}`),
        step('风险中性折现定价', `到期看跌支付 $f_u = \\max(${K} - ${su}, 0) = ${fu}$，$f_d = \\max(${K} - ${sd}, 0) = ${fd}$：${eq(`f_0 = \\frac{${f(q, 4)}\\times ${fu} + ${f(1 - q, 4)}\\times ${fd}}{${f(R, 4)}} = ${f(val, 4)}`)}`)
      ]
    });
  } else if (id === 'quiz34_jpy_hedge') {
    const Q = variant ? pick([3750, 5000, 6250]) : 5000; // 万日元
    const F0 = variant ? pick([0.008500, 0.008755, 0.009100]) : 0.008755;
    const FT = variant ? +(F0 - pick([0.00035, 0.000505, 0.00065])).toFixed(6) : 0.008250;
    const profit = (Q * 1e4) * (F0 - FT);
    Object.assign(o, {
      unit: '美元',
      assumption: '美国公司未来将收入日元，担心日元相对美元贬值（美元/日元汇率下跌），应卖出（做空）日元期货合约进行空头对冲。',
      question: `假设 3 月 15 日，一个美国公司预计将在 7 月底收入 $${Q}$ 万日元。该公司通过 CME 集团的 9 月份日元期货合约进行对冲。若 3 月 15 日的日元期货价格为 $${F0}$ 美元/日元，7 月底收到日元后平仓时的期货价格为 $${FT}$ 美元/日元，求平仓后该公司由外汇期货对冲获得的盈利（美元）。`,
      answers: [{ label: '外汇期货对冲盈利（美元）', value: profit }],
      steps: [
        step('确定期货头寸方向', `未来收到外币（日元）现货多头，为对冲汇率下跌风险，应建立日元期货<strong>空头</strong>（按 $${F0}$ 美元/日元卖出，平仓时按 $${FT}$ 美元/日元买入）。`),
        step('计算空头平仓盈利', `${eq(`\\Pi = Q(F_0 - F_T) = ${f(Q * 1e4, 0)} \\times (${F0} - ${FT}) = ${f(profit, 2)}\\text{ 美元}`)}`)
      ]
    });
  } else if (id === 'quiz34_fra_6x9') {
    const A = variant ? pick([1000, 2000, 5000]) : 1000; // 万元
    const rK = variant ? pick([0.045, 0.0475, 0.05]) : 0.0475;
    const rM = variant ? +(rK + pick([0.005, 0.0075, 0.01])).toFixed(4) : 0.0525;
    const tau = 0.25;
    const settle = (A * (rM - rK) * tau) / (1 + rM * tau);
    Object.assign(o, {
      unit: '万元',
      assumption: '$6\\times 9$ FRA 的参考利率期限为 $9 - 6 = 3$ 个月（$\\tau = 0.25$ 年）；交割额在起息日（第 $6$ 个月末）支付，需按市场参考利率（单利）折现 $3$ 个月。',
      question: `某公司买入一份 $6\\times 9$ 的远期利率协议，合约金额为 $${A}$ 万元，合约利率为 $${f(rK * 100, 2)}\\%$。若 $6$ 个月后的市场参考利率为 $${f(rM * 100, 2)}\\%$，求该份 FRA 的交割额（万元）。（假设所有利率均为单利）`,
      answers: [{ label: 'FRA 交割额（万元）', value: settle }],
      steps: [
        step('确定参考期限与收付方向', `公司为 FRA 买方，市场参考利率 $${f(rM * 100, 2)}\\% >$ 合约利率 $${f(rK * 100, 2)}\\%$，卖方向买方（公司）支付交割额；协议期限 $\\tau = (9-6)/12 = 0.25$ 年。`),
        step('按单利贴现公式计算交割额', `${eq(`L = \\frac{A(r_M - r_K)\\tau}{1 + r_M \\tau} = \\frac{${A}\\times (${f(rM, 4)} - ${f(rK, 4)})\\times 0.25}{1 + ${f(rM, 4)}\\times 0.25} = ${f(settle, 4)}\\text{ 万元}`)}`)
      ]
    });
  } else if (id === 'quiz34_tbond_delivery') {
    const fpStr = variant ? pick(['101-12', '102-16', '100-24']) : '101-12';
    const fp = parse32(fpStr);
    const cf = variant ? pick([1.1149, 1.2131, 1.3792]) : 1.1149;
    const cRate = variant ? pick([0.06, 0.08, 0.10]) : 0.08;
    const daysAcc = 31; // 2026-03-15 to 2026-04-15
    const daysPeriod = 184; // 2026-03-15 to 2026-09-15
    const acc = (100 * cRate / 2) * (daysAcc / daysPeriod);
    const invoice = fp * cf + acc;
    Object.assign(o, {
      unit: '元',
      assumption: '国债期货交割价格（发票全价）$= FP \\times CF + ACC_T$；报价中 `-XX` 表示 $XX/32$；2026 年 3 月 15 日至 9 月 15 日计息周期为 $184$ 天，至 4 月 15 日应计 $31$ 天（实际天数/实际天数）。',
      question: `假设 2026 年 3 月 30 日，2604 国债期货报价为 $${fpStr}$。一个可交割债券的报价为 $115\\text{-}31$，转换因子为 $${cf}$，券息率为 $${f(cRate * 100, 1)}\\%$，每年付息两次，且上次付息时间为 2026 年 3 月 15 日。若该债券在 2026 年 4 月 15 日被用于 2604 国债期货的实物交割，计算交割日应计利息与该可交割债券的交割价格。`,
      answers: [
        { label: '交割日应计利息 ACC_T（每百元面值）', value: acc },
        { label: '可交割债券交割价格（每百元面值）', value: invoice }
      ],
      steps: [
        step('换算期货报价并计算交割日应计利息', `期货报价 $${fpStr} = ${f(fp, 4)}$；每半年付息 $${f(100 * cRate / 2, 2)}$ 元，3 月 15 日至 4 月 15 日共 $${daysAcc}$ 天，3 月 15 日至 9 月 15 日共 $${daysPeriod}$ 天：${eq(`ACC_T = ${f(100 * cRate / 2, 2)} \\times \\frac{${daysAcc}}{${daysPeriod}} = ${f(acc, 4)}`)}`),
        step('计算实物交割价格（发票全价）', `${eq(`\\text{交割价格} = FP \\times CF + ACC_T = ${f(fp, 4)} \\times ${cf} + ${f(acc, 4)} = ${f(invoice, 4)}`)}注意：可交割债券的现货报价 $115\\text{-}31$ 不参与计算交割价格（仅用于比较 CTD 净成本）。`)
      ]
    });
  }

  return o;
}
