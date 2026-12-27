// 第八章：期权与期权定价 —— 概念辨析卡 + 判断 / 单选题
const T = String.raw;

export const comparisonsCh8 = [
  {
    id: 'c8-option-basics',
    chapter: 8,
    tag: '核心易混',
    title: '期权价值分解：内在价值 vs 时间价值；实值 / 平值 / 虚值',
    summary: '期权价格 $=$ 内在价值 $+$ 时间价值。实值/平值/虚值仅看当前立即行权是否划算，而到期“是否行权”与“是否净盈利”是两个不同门槛。',
    columns: ['比较维度', '看涨期权（Call）', '看跌期权（Put）'],
    rows: [
      ['实值（ITM，行权有利）', '$S > K$', '$S < K$'],
      ['平值（ATM）', '$S = K$', '$S = K$'],
      ['虚值（OTM）', '$S < K$', '$S > K$'],
      ['到期多头价值', T`$\max(S_T - K, 0)$`, T`$\max(K - S_T, 0)$`],
      ['到期空头价值', T`$\min(K - S_T, 0)$`, T`$\min(S_T - K, 0)$`],
      ['行权 vs 净盈利', T`行权：$S_T>K$；净盈利：$S_T>K+c$`, T`行权：$S_T<K$；净盈利：$S_T<K-p$`]
    ],
    trap: '易错警示：① 当 $K < S_T < K + c$ 时，看涨期权多头虽然总净收益仍为负，但<strong>仍应行权</strong>以挽回部分权利金损失；② 时间价值反映未来波动带来进一步获利的潜力，临近到期时逐渐衰减至 $0$。',
    relatedPractice: ['opt_call_put_payoff', 'opt_strangle_plot']
  },
  {
    id: 'c8-binomial-am',
    chapter: 8,
    tag: '随堂测试高频',
    title: '二叉树定价：欧式期权 vs 美式期权（提前行权检验）',
    summary: '二叉树从末端向起点倒推：欧式期权直接按风险中性期望折现，美式期权在每个节点还需与立即行权价值比较取较大值。',
    columns: ['比较维度', '欧式期权', '美式期权'],
    rows: [
      ['行权时间', '仅到期日 $T$', '到期日及之前任意时刻'],
      ['节点估值公式', T`$f = e^{-r\Delta T}[pf_u + (1-p)f_d]$`, T`$f = \max\left\{e^{-r\Delta T}[pf_u+(1-p)f_d],\ \text{行权价值}\right\}$`],
      ['无股息看涨期权', '到期行权', '<strong>不应提前行权</strong>，价值等于欧式看涨'],
      ['无股息看跌期权', '到期行权', '深度实值时<strong>可能提前行权</strong>，价值 $\\ge$ 欧式看跌'],
      ['CRR 参数化', T`$u=e^{\sigma\sqrt{\Delta T}},\ d=1/u$`, T`含股息率 $q$：$p=\dfrac{e^{(r-q)\Delta T}-d}{u-d}$`]
    ],
    trap: '易错警示：① 无股息股票上的美式看涨期权永远不应提前行权（提前行权会放弃剩余时间价值并提前支付执行价 $K$ 的利息）；② 含股息率 $q$ 时，风险中性概率分子用 $e^{(r-q)\Delta T}$，但<strong>节点折现仍用无风险利率 $e^{-r\Delta T}$</strong>！',
    relatedPractice: ['opt_binom_1step', 'opt_binom_2step_eu', 'opt_binom_am_put', 'opt_binom_crr_index']
  },
  {
    id: 'c8-bs-greeks',
    chapter: 8,
    tag: '核心易混',
    title: 'Black-Scholes 模型、隐含波动率与希腊字母（Greeks）',
    summary: 'BS 微分方程通过动态 $\\delta$ 对冲消去随机项，定价公式中<strong>不出现股票期望收益率 $\\mu$</strong>；已知期权市场价反推的波动率称为隐含波动率。',
    columns: ['核心概念 / 指标', '定义与公式', '经济含义与符号'],
    rows: [
      ['BS 欧式看涨/看跌', T`$C_t = S_t N(d_1) - K e^{-r(T-t)} N(d_2)$`, T`$P_t = K e^{-r(T-t)} N(-d_2) - S_t N(-d_1)$`],
      ['$N(d_2)$', T`$d_2 = d_1 - \sigma\sqrt{T-t}$`, '风险中性世界下看涨期权被行权的概率 $P(S_T > K)$'],
      ['Delta（$\\delta$）', T`$\delta = \partial f/\partial S$`, T`看涨 $\delta_C = N(d_1) > 0$；看跌 $\delta_P = N(d_1)-1 < 0$`],
      ['Gamma / Theta / Vega / Rho', T`$\gamma=\partial^2 f/\partial S^2,\ \theta=\partial f/\partial t,\ \kappa=\partial f/\partial\sigma,\ \rho=\partial f/\partial r$`, '分别度量对 $\\delta$、时间、波动率、无风险利率的敏感度'],
      ['隐含波动率', T`由 $C_{\text{BS}}(\sigma)=C_{\text{mkt}}$ 反解`, '市场对未来波动率的共识预期（无闭式解，需数值求解）']
    ],
    trap: '易错警示：① BS 偏微分方程与公式均<strong>不含期望收益率 $\\mu$</strong>，说明期权无套利价格与投资者风险偏好无关；② 看涨与看跌期权的 Delta 满足 $\\delta_C - \\delta_P = 1$；③ 不仅期权，远期、期货等无股息衍生品也满足 BS 偏微分方程。',
    relatedPractice: ['opt_bs_price', 'opt_implied_vol', 'opt_theory_bs_ito']
  },
  {
    id: 'c8-parity-bounds',
    chapter: 8,
    tag: '随堂测试高频',
    title: '期权平价定理（无分红 vs 含分红）与价格上下限',
    summary: '相同标的、执行价与到期日的欧式看涨和看跌期权由平价等式严格绑定；美式期权则满足平价不等式。',
    columns: ['比较维度', '欧式期权', '美式期权（无股息）'],
    rows: [
      ['无分红平价关系', T`$C - P = S_0 - K e^{-rT}$`, T`$S_0 - K \le C_A - P_A \le S_0 - K e^{-rT}$`],
      ['已知现金分红 $D$', T`$C - P = S_0 - D e^{-r t_D} - K e^{-rT}$`, '分红会降低看涨价值、提高看跌价值'],
      ['看涨价格上下限', T`$\max(S_0 - K e^{-rT}, 0) \le C \le S_0$`, '与欧式看涨相同'],
      ['看跌价格上下限', T`$\max(K e^{-rT} - S_0, 0) \le P_e \le K e^{-rT}$`, T`$\max(K - S_0, 0) \le P_a \le K$`]
    ],
    trap: '易错警示：① <strong>欧式</strong>看跌期权上限是执行价现值 $K e^{-rT}$，而<strong>美式</strong>看跌期权上限是 $K$（因为可立即行权拿到 $K$），两者别写反！② 股票在期权有效期内分红 $D$ 时，相当于标的现价变为 $S_0 - PV(D)$，切忌直接减 $D$ 而不贴现。',
    relatedPractice: ['opt_parity_nodiv', 'opt_parity_div', 'opt_bounds']
  }
];

export const quizBankCh8 = [
  // ================= 第八章：判断题 =================
  {
    id: 'q8-tf-1', chapter: 8, type: 'tf',
    source: '第八章 · 美式期权提前行权',
    stem: '对于无股息股票上的美式看涨期权，在到期日之前提前行权通常不是最优策略，其理论价格等于同条件的欧式看涨期权。',
    answer: true, compareId: 'c8-binomial-am',
    explanation: '<strong>正确。</strong>无股息股票上提前执行美式看涨期权，会白白损失剩余时间价值并提前付出执行价 $K$ 的资金利息，不如直接卖出期权合约划算，因此不应提前行权，$C_A = C_E$。'
  },
  {
    id: 'q8-tf-2', chapter: 8, type: 'tf',
    source: '第八章 · 作业 2：美式与欧式价值比较',
    stem: '具有相同标的资产、相同到期期限和相同执行价格的美式期权，其价值总是不低于对应的欧式期权。',
    answer: true, compareId: 'c8-binomial-am',
    explanation: '<strong>正确。</strong>美式期权可在到期日及之前任意时刻行权，持有至到期本身就是其可行策略之一，因此美式期权赋予持有者的权利严格大于或等于欧式期权，价值满足 $f_A \\ge f_E$。'
  },
  {
    id: 'q8-tf-3', chapter: 8, type: 'tf',
    source: '第八章 · Black-Scholes 定价原理',
    stem: 'Black-Scholes 期权定价公式中需要输入标的股票的期望收益率 $\\mu$，因此风险厌恶程度不同的投资者会得出不同的期权理论价格。',
    answer: false, compareId: 'c8-bs-greeks',
    explanation: '<strong>错误。</strong>BS 偏微分方程与定价公式均<strong>不涉及股票期望收益率 $\\mu$</strong>，只需无风险利率 $r$ 与波动率 $\\sigma$，说明无套利期权价格与投资者风险偏好无关。'
  },
  {
    id: 'q8-tf-4', chapter: 8, type: 'tf',
    source: '第八章 · 期权价格上限辨析',
    stem: '对于无股息股票，欧式看跌期权的价格上限为执行价格 $K$，而美式看跌期权的价格上限为执行价格的现值 $K e^{-r(T-t)}$。',
    answer: false, compareId: 'c8-parity-bounds',
    explanation: '<strong>错误，正好说反。</strong>欧式看跌期权只能在到期日拿到最多 $K$，其现值上限为 $K e^{-r(T-t)}$；美式看跌期权可随时行权拿到最多 $K$，其上限为 $K$。'
  },

  // ================= 第八章：单选题 =================
  {
    id: 'q8-mc-1', chapter: 8, type: 'mc',
    source: '第八章 · 例（看涨期权行权决策）',
    stem: '投资者买入 $1$ 份执行价格 $K=100$ 美元、规模 $100$ 股的股票看涨期权，每股期权费 $5$ 美元。若到期日股价为 $102$ 美元，不考虑利率，投资者应：',
    options: [
      '放弃行权，总亏损 $500$ 美元',
      '选择行权，总净收益为 $-300$ 美元（亏损减少）',
      '选择行权，总净收益为 $+200$ 美元',
      '放弃行权，总净收益为 $0$ 美元'
    ],
    answer: 1, compareId: 'c8-option-basics',
    explanation: '<strong>选 B。</strong>到期 $S_T=102 > K=100$，行权可获行权收益 $(102-100)\\times 100 = 200$ 美元，扣除期初权利金 $500$ 美元，总净收益为 $-300$ 美元，优于不行权亏损 $500$ 美元。'
  },
  {
    id: 'q8-mc-2', chapter: 8, type: 'mc',
    source: '第八章 · 课堂练习 1（单步二叉树）',
    stem: '当前股价 $100$，一年后可能涨至 $120$ 或跌至 $90$。市场借贷年利率（年复利）为 $10\\%$。基于该股票、执行价 $100$、期限 $1$ 年的欧式看涨期权，其风险中性上涨概率 $p$ 与当前价格最接近：',
    options: [
      '$p = 1/3$，价格 $6.06$',
      '$p = 2/3$，价格 $12.12$',
      '$p = 2/3$，价格 $13.33$',
      '$p = 1/2$，价格 $9.09$'
    ],
    answer: 1, compareId: 'c8-binomial-am',
    explanation: '<strong>选 B。</strong>$p = \\dfrac{1.1 - 0.9}{1.2 - 0.9} = \\dfrac{2}{3}$，到期支付 $(20, 0)$，折现得 $f = \\dfrac{\\frac{2}{3}\\times 20 + \\frac{1}{3}\\times 0}{1.1} \\approx 12.12$。C 忘了除以 $1.1$ 折现。'
  },
  {
    id: 'q8-mc-3', chapter: 8, type: 'mc',
    source: '第八章 · BS 公式与希腊字母',
    stem: '关于无股息股票欧式期权的 Black-Scholes 公式与希腊字母，下列说法<strong>错误</strong>的是：',
    options: [
      '欧式看涨期权的 Delta 为 $\\delta_C = N(d_1) > 0$',
      '欧式看跌期权的 Delta 为 $\\delta_P = N(d_1) - 1 < 0$',
      '$N(d_2)$ 表示在风险中性世界下看涨期权到期被行权的概率 $P(S_T > K)$',
      'Vega 度量期权价格对无风险利率 $r$ 变化的敏感度'
    ],
    answer: 3, compareId: 'c8-bs-greeks',
    explanation: '<strong>选 D。</strong>Vega（$\\kappa = \\partial f/\\partial\\sigma$）度量的是期权价格对<strong>波动率 $\\sigma$</strong> 变化的敏感度；度量对无风险利率 $r$ 变化敏感度的是 <strong>Rho（$\\rho = \\partial f/\\partial r$）</strong>。'
  },
  {
    id: 'q8-mc-4', chapter: 8, type: 'mc',
    source: '第八章 · 例（期权平价定理）',
    stem: '面值 $100$ 元的 $1$ 年期零息债券当前价格为 $95.12$ 元，一只无分红股票当前价格为 $100$ 元。以该股票为标的、$1$ 年后到期、执行价 $100$ 元的欧式看涨期权价格为 $6.80$ 元，则同条件欧式看跌期权价格为：',
    options: ['$1.92$ 元', '$4.88$ 元', '$6.80$ 元', '$11.68$ 元'],
    answer: 0, compareId: 'c8-parity-bounds',
    explanation: '<strong>选 A。</strong>由期权平价定理 $C - P = S_0 - K e^{-rT}$，其中 $K e^{-rT} = 95.12$，故 $6.80 - P = 100 - 95.12 = 4.88 \\implies P = 1.92$ 元。'
  },
  {
    id: 'q8-mc-5', chapter: 8, type: 'mc',
    source: '第八章 · 例（标的股票含分红）',
    stem: '一只当前价格为 $45$ 元的股票在 $2$ 个月后的分红为 $1$ 元。以该股票为标的、$3$ 个月后到期、执行价 $42$ 元的欧式看跌期权价格为 $2.71$ 元，无风险年利率 $5\\%$（连续复利）。同条件欧式看涨期权价格最接近：',
    options: ['$4.24$ 元', '$5.24$ 元', '$6.23$ 元', '$7.23$ 元'],
    answer: 1, compareId: 'c8-parity-bounds',
    explanation: '<strong>选 B。</strong>含已知分红的平价定理：$C - P = S_0 - D e^{-r t_D} - K e^{-rT}$，代入得 $C = 2.71 + 45 - 1\\cdot e^{-0.05/6} - 42 e^{-0.05/4} \\approx 5.24$ 元。C 为忽略分红时的结果（$6.23$ 元）。'
  }
];
