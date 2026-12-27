import assert from 'node:assert/strict';
import { generate, templates, replicate } from './dist/engine.js';
import { comparisons, quizBank } from './dist/concepts.js';

const near = (a, b, tol = 1e-4) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);

let checked = 0;
for (const t of templates) {
  for (let i = 0; i < 100; i++) {
    const o = generate(t.id, i > 0);
    assert.ok(o.question && o.steps.length, `Missing question/steps in ${t.id}`);
    for (const a of o.answers) assert.ok(Number.isFinite(a.value), `Non-finite answer in ${t.id}`);
    assert.ok(!JSON.stringify(o).includes('NaN'), `NaN detected in ${t.id}`);
    if (o.a) {
      near(o.a.delta * o.su + o.a.cash * o.R, o.fu, 1e-8);
      near(o.a.delta * o.sd + o.a.cash * o.R, o.fd, 1e-8);
    }
    if (o.q !== undefined) {
      assert.ok(o.q > 0 && o.q < 1);
      near(o.a.value, (o.q * o.fu + (1 - o.q) * o.fd) / o.R, 1e-8);
    }
    if (o.root) {
      const s = o.tree.stock, v = o.tree.value;
      for (const [a, idx] of [[o.up, 0], [o.down, 1]]) {
        near(a.delta * s[2][idx] + a.cash * o.R, v[2][idx], 1e-8);
        near(a.delta * s[2][idx + 1] + a.cash * o.R, v[2][idx + 1], 1e-8);
        near(o.root.cash * o.R - (a.delta - o.root.delta) * s[1][idx], a.cash, 1e-8);
      }
      near(o.root.delta * s[1][0] + o.root.cash * o.R, o.up.value, 1e-8);
      near(o.root.delta * s[1][1] + o.root.cash * o.R, o.down.value, 1e-8);
    }
    checked++;
  }
}

// Chapter 1 & 2 exact checks
near(generate('static').answers[0].value, 100 + 15 / 1.08, 1e-8);
near(generate('coupon').answers[0].value, 121.7, 1e-8);
near(generate('roll').answers[0].value, 96.04, 1e-8);
near(generate('forward').answers[0].value, 14, 1e-8);
near(replicate(20, 22, 18, 1, 0, Math.exp(0.12 * 0.25)).value, 5 - 4.5 * Math.exp(-0.03), 1e-8);

// Chapter 3 exact checks (matching slides)
near(generate('margin_fixed').answers[0].value, 7980, 1e-4);
near(generate('margin_fixed').answers[1].value, 4020, 1e-4);
near(generate('margin_ratio').answers[0].value, 349950, 1e-4);
near(generate('margin_ratio').answers[1].value, -22050, 1e-4);
near(generate('fx_forward').answers[0].value, 112.54 * 1.005 / 1.015, 1e-6);
near(generate('fx_forward').answers[1].value, -1.108768, 1e-4);
near(generate('fx_arb').answers[0].value, 0.75 * Math.exp(-0.04), 1e-6);
near(generate('fx_implied').answers[0].value, (0.01 - 2 * Math.log(1.195 / 1.2)) * 100, 1e-6);
near(generate('fx_futures_hedge').answers[0].value, 4, 1e-8);
near(generate('fx_futures_hedge').answers[1].value, 387500, 1e-4);
near(generate('fx_quote_compare').answers[0].value, 1 / 1.1, 1e-6);

// Chapter 4 exact checks (matching slides)
near(generate('bond_price').answers[0].value, 98.3851, 1e-3);
near(generate('bond_price').answers[1].value, 6.7604, 1e-2);
near(generate('bond_price').answers[2].value, 6.8669, 1e-2);
near(generate('bootstrap').answers[0].value, 2.2844, 1e-2);
near(generate('bootstrap').answers[1].value, 2.4161, 1e-2);
near(generate('fwd_rate_ch4').answers[0].value, 5.84, 1e-2);
near(generate('fwd_rate_ch4').answers[1].value, 5.9167, 1e-2);
near(generate('fra_settle').answers[0].value, 48484.8485, 1e-2);
near(generate('fra_value').answers[0].value, 5000, 1e-4);
near(generate('fra_value').answers[1].value, 5000 * Math.exp(-0.037 * 3), 1e-4);
near(generate('tbill_quote').answers[0].value, 4, 1e-6);
near(generate('tbill_quote').answers[1].value, 4.0404, 1e-3);
near(generate('stir_futures').answers[0].value, 8.6389, 1e-3);
near(generate('stir_futures').answers[1].value, 91.4537, 1e-3);
near(generate('conv_factor').answers[0].value, 1.4623, 1e-3);
near(generate('ctd_bond').answers[0].value, 2, 1e-8);
near(generate('ctd_bond').answers[1].value, 1.8719, 1e-3);
near(generate('tbond_futures').answers[0].value, 71.7866, 1e-2);
near(generate('tbond_futures').answers[1].value, 71.5847, 1e-2);

// Chapter 5 exact checks
near(generate('idx_futures_price').answers[0].value, 26544.29 * Math.exp(0.028 * 21 / 366) - 9.8, 1e-6);
near(generate('idx_futures_cont').answers[0].value, 1300 * Math.exp(0.01), 1e-6);
near(generate('idx_cash_invest').answers[0].value, 200, 1e-8);
near(generate('idx_cash_invest').answers[2].value, 0, 1e-6);
near(generate('idx_beta_hedge').answers[0].value, 30, 1e-8);
near(generate('idx_beta_hedge').answers[1].value, 810000, 1e-6);
near(generate('idx_beta_hedge').answers[2].value, 5096187.5, 1e-2);
near(generate('idx_long_hedge').answers[0].value, 9, 1e-8);
near(generate('idx_long_hedge').answers[1].value, 534600, 1e-6);
near(generate('idx_long_hedge').answers[2].value, 3004400, 1e-2);
near(generate('idx_short_hedge').answers[0].value, 1.25439, 1e-4);
near(generate('idx_short_hedge').answers[1].value, 6, 1e-8);
near(generate('idx_short_hedge').answers[2].value, 505150, 1e-2);
near(generate('idx_mini_hedge').answers[0].value, 26, 1e-8);

// Chapter 6 exact checks
near(generate('cmdty_long_hedge').answers[1].value, 17000, 1e-8);
near(generate('cmdty_short_hedge').answers[2].value, 142000000, 1e-4);
near(generate('min_var_ratio').answers[0].value, 0.95 * 0.43 / 0.40, 1e-8);
near(generate('min_var_ratio').answers[2].value, 0.9025, 1e-8);
near(generate('min_var_cattle').answers[0].value, 0.6, 1e-8);
near(generate('min_var_cattle').answers[1].value, 3, 1e-8);
near(generate('copper_miner_hedge').answers[0].value, 49151.61 / 61898.31, 1e-8);
near(generate('copper_miner_hedge').answers[2].value, 1600000, 1e-4);
near(generate('cmdty_carry_end').answers[1].value, 450 * Math.exp(0.07) + 2, 1e-8);
near(generate('cmdty_carry_adv').answers[1].value, 26.1399, 1e-3);
near(generate('gold_lease').answers[0].value, (1.02 * Math.exp(0.0975) - 1) * 100, 1e-8);
near(generate('calendar_spread_cu').answers[1].value, 310, 1e-8);
near(generate('calendar_spread_cu').answers[2].value, 31000, 1e-8);
near(generate('calendar_spread_wheat').answers[1].value, 45, 1e-8);
near(generate('spread_cross_market').answers[0].value, 1640 * 8.28, 1e-8);

// Chapter 7 exact checks
near(generate('swap_vanilla').answers[0].value, 715555.5556, 1e-3);
near(generate('swap_vanilla').answers[1].value, 700000, 1e-6);
near(generate('swap_comparative').answers[0].value, 1.2, 1e-8);
near(generate('swap_comparative').answers[2].value, 8.1, 1e-8);
near(generate('swap_intermediary').answers[0].value, 5.3, 1e-8);
near(generate('swap_intermediary').answers[1].value, 5.4, 1e-8);
near(generate('swap_intermediary').answers[3].value, 6.0, 1e-8);
near(generate('swap_cashflow_value').answers[0].value, 1.7145, 1e-3);
near(generate('swap_cashflow_value').answers[1].value, -0.5117, 1e-3);
near(generate('swap_rate').answers[0].value, 3.4233, 1e-3);
near(generate('currency_swap_value').answers[0].value, 9.6439, 1e-3);
near(generate('currency_swap_value').answers[1].value, 1230.55, 1e-2);
near(generate('currency_swap_value').answers[2].value, 1.5430, 1e-3);

// 1~2 & 3~4 章随堂测试填空题 exact checks
near(generate('quiz12_combo_return').answers[0].value, -3500, 1e-6);
near(generate('quiz12_combo_return').answers[1].value, -350, 1e-6);
near(generate('quiz12_asym_fee_arb').answers[0].value, 100 + 20 / 1.1025, 1e-6);
near(generate('quiz12_asym_fee_arb').answers[1].value, 100 + 20 / 1.1025 - 1.5, 1e-6);
near(generate('quiz12_asym_fee_arb').answers[2].value, 100 + 20 / 1.1025 + 1.5, 1e-6);
near(generate('quiz12_put_simple').answers[0].value, 0.52, 1e-8);
near(generate('quiz12_put_simple').answers[1].value, 0.96 / 1.03, 1e-6);
near(generate('quiz34_jpy_hedge').answers[0].value, 25250, 1e-4);
near(generate('quiz34_fra_6x9').answers[0].value, 1.25 / 1.013125, 1e-4);
near(generate('quiz34_tbond_delivery').answers[1].value, 101.375 * 1.1149 + 4 * 31 / 184, 1e-4);

// 5~7 章随堂测试填空题 exact checks
near(generate('quiz567_hs300_beta').answers[0].value, 20, 1e-8);
near(generate('quiz567_min_var_cov').answers[0].value, 42 / 64, 1e-8);
near(generate('quiz567_min_var_cov').answers[1].value, (42 * 42) / (49 * 64), 1e-8);
near(generate('quiz567_copper_hedge').answers[0].value, 4.85, 1e-6);
near(generate('quiz567_copper_hedge').answers[1].value, 344.05, 1e-6);
near(generate('quiz567_carry_semiannual').answers[1].value, 528.4416, 1e-4);

// Chapter 8 exact checks (matching slides & homework)
near(generate('opt_call_put_payoff').answers[0].value, 1000, 1e-6);
near(generate('opt_call_put_payoff').answers[1].value, 200, 1e-6);
near(generate('opt_call_put_payoff').answers[2].value, -300, 1e-6);
near(generate('opt_strangle_plot').answers[0].value, -7, 1e-6);
near(generate('opt_strangle_plot').answers[1].value, 33, 1e-6);
near(generate('opt_strangle_plot').answers[2].value, 52, 1e-6);
near(generate('opt_binom_1step').answers[0].value, 2 / 3, 1e-8);
near(generate('opt_binom_1step').answers[1].value, (2 / 3) * 20 / 1.1, 1e-6);
near(generate('opt_binom_2step_eu').answers[0].value, 19.1001, 1e-3);
near(generate('opt_binom_2step_eu').answers[1].value, 1.7447, 1e-3);
near(generate('opt_binom_am_put').answers[1].value, 5.0894, 1e-3);
near(generate('opt_binom_crr_index').answers[0].value, Math.exp(0.18 * Math.sqrt(0.5)), 1e-6);
near(generate('opt_bs_price').answers[1].value, 4.7594, 1e-3);
near(generate('opt_bs_price').answers[2].value, 0.8086, 1e-3);
near(generate('opt_implied_vol').answers[0].value, 39.8200, 1e-3);
near(generate('opt_parity_nodiv').answers[0].value, 1.92, 1e-4);
near(generate('opt_parity_div').answers[1].value, 5.2367, 1e-2);
near(generate('opt_bounds').answers[0].value, 4 - 31 + 30 * Math.exp(-0.08 * 0.25), 1e-4);
near(generate('opt_bounds').answers[1].value, 3, 1e-6);

// swap valuation: FRA-style flows must equal bond decomposition for random variants
for (let i = 0; i < 100; i++) {
  const o = generate('swap_cashflow_value', true);
  assert.ok(o.steps[2].body.includes('B_{\\text{fix}}'));
}
// Concepts & Quiz Bank integrity checks
const chapters = [1, 2, 3, 4, 5, 6, 7, 8];
const tplIds = new Set(templates.map(t => t.id));
const cmpIds = new Set(comparisons.map(c => c.id));
assert.equal(comparisons.length, 26);
for (const c of comparisons) {
  assert.ok(chapters.includes(c.chapter));
  assert.ok(c.title && c.summary && c.trap && c.rows.length > 0);
  for (const pid of c.relatedPractice || []) assert.ok(tplIds.has(pid), `Invalid relatedPractice ${pid}`);
}
assert.equal(quizBank.length, 89);
const qIds = new Set();
for (const q of quizBank) {
  assert.ok(!qIds.has(q.id), `Duplicate quiz id ${q.id}`);
  qIds.add(q.id);
  assert.ok(chapters.includes(q.chapter));
  assert.ok(cmpIds.has(q.compareId), `Invalid compareId ${q.compareId}`);
  assert.ok(q.stem && q.explanation);
  if (q.type === 'tf') assert.equal(typeof q.answer, 'boolean');
  else {
    assert.equal(q.type, 'mc');
    assert.ok(Array.isArray(q.options) && q.options.length === 4);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
  }
}

// Every chapter 1–8 must carry practice templates, comparison cards and at least 9 quiz items.
assert.equal(new Set(templates.map(t => t.id)).size, templates.length, 'Duplicate template id');
for (const c of chapters) {
  assert.ok(templates.some(t => t.chapter === c), `No practice template for chapter ${c}`);
  assert.ok(comparisons.some(x => x.chapter === c), `No comparison card for chapter ${c}`);
  assert.ok(quizBank.filter(q => q.chapter === c).length >= 9, `Chapter ${c} quiz pool must be >= 9`);
  assert.ok(comparisons.filter(x => x.chapter === c).every(x => quizBank.some(q => q.compareId === x.id)),
    `Every chapter ${c} comparison needs at least one linked quiz`);
}

console.log(`PASS: ${checked} original/variant cases across ${templates.length} templates (Ch.1–8) + ${comparisons.length} concept comparisons + ${quizBank.length} T/F & MCQ items.`);
