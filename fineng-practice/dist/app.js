import { templates, generate, fmt as f } from './engine.js';
import { comparisons, quizBank } from './concepts.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const chapterNames = {
  1: '第一章 · 金融工程概述',
  2: '第二章 · 无套利定价',
  3: '第三章 · 远期外汇与外汇期货',
  4: '第四章 · 远期利率与利率期货',
  5: '第五章 · 股指期货',
  6: '第六章 · 商品期货套期保值与套利',
  7: '第七章 · 利率互换与货币互换',
  8: '第八章 · 期权与期权定价'
};
const chapterList = [1, 2, 3, 4, 5, 6, 7, 8];

let saved = [], history = [], quizState = {};
try {
  saved = JSON.parse(localStorage.getItem('finlab-saved') || '[]');
  history = JSON.parse(localStorage.getItem('finlab-history') || '[]');
  quizState = JSON.parse(localStorage.getItem('finlab-quiz-state') || '{}');
  if (!Array.isArray(saved)) saved = [];
  if (!Array.isArray(history)) history = [];
  if (!quizState || typeof quizState !== 'object' || Array.isArray(quizState)) quizState = {};
} catch {}

let lastRendered = null;
let view = 'practice';
let chapter = 'all', group = 'all', variant = false;
let current = generate('put');
let revealed = false, showVisual = false, feedback = '', recorded = false;

// Knowledge Check state
let checkTab = 'quiz'; // 'quiz' | 'compare'
let quizChapter = 'all', quizType = 'all', quizFilter = 'all'; // 'all' | 'wrong' | 'midterm'
let quizMode = 'drill'; // 'drill' | 'exam'
let quizIdx = 0;
let drillChoice = null, drillChecked = false;
let examQuestions = [], examAnswers = {}, examSubmitted = false;
let compareChapter = 'all', compareSearch = '', activeCompareId = null;

// Formulas filter state
let formulaChapter = 'all';

function renderMath(el = document.body) {
  if (!el) return;
  const run = () => {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
        throwOnError: false,
        strict: 'ignore'
      });
    }
  };
  if (typeof window.renderMathInElement === 'function') run();
  else window.addEventListener('load', run, { once: true });
}

const persist = () => {
  try {
    localStorage.setItem('finlab-saved', JSON.stringify(saved));
    localStorage.setItem('finlab-history', JSON.stringify(history));
    localStorage.setItem('finlab-quiz-state', JSON.stringify(quizState));
  } catch {
    toast('浏览器未允许保存，当前仍可继续练习。');
  }
  $('#saved-count').textContent = saved.length;
};

function toast(s) {
  $('#toast').textContent = s;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2400);
}

const filtered = () => templates.filter(t =>
  (chapter === 'all' || t.chapter === +chapter) &&
  (group === 'all' || t.group === group)
);

function record(result, custom = null) {
  if (!custom && recorded) return;
  const item = custom || {
    id: current.id,
    name: current.name,
    time: new Date().toISOString(),
    result,
    variant,
    kind: 'practice'
  };
  history.unshift(item);
  history = history.slice(0, 200);
  if (!custom) recorded = true;
  persist();
}

function load(id, change = variant) {
  variant = change;
  current = generate(id, variant);
  revealed = false;
  showVisual = false;
  feedback = '';
  recorded = false;
  render();
}

function stats() {
  const today = new Date().toLocaleDateString();
  const n = history.filter(x => new Date(x.time).toLocaleDateString() === today).length;
  const attempts = history.filter(x => ['正确', '待巩固'].includes(x.result));
  const rate = attempts.length ? Math.round(attempts.filter(x => x.result === '正确').length / attempts.length * 100) : null;
  const qDone = Object.keys(quizState).length;
  const qRight = Object.values(quizState).filter(x => x.correct).length;
  return `<div class="stats">
    <div class="stat"><div class="stat-icon">▦</div><div><label>计算题型 / 概念自测</label><div><strong>${templates.length}</strong><small>+ ${quizBank.length} 道判断选择</small></div></div></div>
    <div class="stat"><div class="stat-icon">✎</div><div><label>今日已练习</label><div><strong>${n.toString().padStart(2, '0')}</strong><small>每一道都算数</small></div></div></div>
    <div class="stat"><div class="stat-icon">↗</div><div><label>计算 / 概念正确率</label><div><strong>${rate === null ? '—' : rate + '%'}</strong><small>${qDone ? `概念已掌握 ${qRight}/${qDone}` : '从第一道题开始'}</small></div></div></div>
  </div>`;
}

function render() {
  $('#practice-count').textContent = templates.length;
  $('#quiz-count').textContent = quizBank.length;
  document.querySelectorAll('.nav').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  $('#crumb').textContent = {
    practice: '题目练习',
    check: '知识点自测',
    formulas: '公式速查',
    bookmarks: '我的收藏',
    history: '练习记录',
    sources: '课程材料'
  }[view];
  $('#saved-count').textContent = saved.length;

  if (view === 'practice') renderPractice();
  else if (view === 'check') renderCheck();
  else if (view === 'formulas') renderFormulas();
  else if (view === 'bookmarks') renderSaved();
  else if (view === 'history') renderHistory();
  else if (view === 'sources') renderSources();

  renderMath($('#content'));
}

// ===================== VIEW 1: PRACTICE =====================
function renderPractice() {
  if (lastRendered === current) {
    current.draft = current.answers.map((_, i) => document.querySelector('#answer-' + i)?.value || '');
    current.notes = document.querySelector('#notes')?.value || current.notes || '';
  }
  lastRendered = current;
  const list = filtered();
  const o = current;
  const groups = [...new Set(templates.filter(t => chapter === 'all' || t.chapter === +chapter).map(t => t.group))];
  const explored = new Set(history.filter(x => x.kind !== 'quiz').map(x => x.id)).size;

  $('#content').innerHTML = stats() + `
  <div class="workspace">
    <section class="panel">
      <div class="panel-head">
        <div><h2>题目练习 <small> / PRACTICE</small></h2></div>
        <div class="mode-toggle" aria-label="题目模式">
          <button data-mode="original" class="${!variant ? 'active' : ''}">课程原题</button>
          <button data-mode="variant" class="${variant ? 'active' : ''}">数据变式</button>
        </div>
      </div>
      <div class="filters">
        <select id="chapter" aria-label="选择章节">
          <option value="all">全部章节（1–8章）</option>
          ${chapterList.map(c => `<option value="${c}" ${chapter === String(c) ? 'selected' : ''}>${chapterNames[c]}</option>`).join('')}
        </select>
        <select id="group" aria-label="选择题型分类">
          <option value="all">全部题型</option>
          ${groups.map(g => `<option ${group === g ? 'selected' : ''}>${g}</option>`).join('')}
        </select>
        <select id="template" aria-label="选择具体题型">
          ${list.map(t => `<option value="${t.id}" ${t.id === o.id ? 'selected' : ''}>${t.name}</option>`).join('')}
        </select>
      </div>
      <article class="question">
        <div class="question-kicker">
          <span>CHAPTER ${String(o.chapter).padStart(2, '0')}</span>
          <span>/</span>
          <span>${o.group}</span>
          <span class="pill">${o.level}</span>
          <span class="pill yellow">${variant ? '数据变式' : '原题范式'}</span>
        </div>
        <div class="question-title">
          <h2>${o.name}</h2>
          <button class="icon-btn" id="save" aria-label="${saved.includes(o.id) ? '取消收藏' : '收藏题型'}" aria-pressed="${saved.includes(o.id)}">${saved.includes(o.id) ? '★' : '☆'}</button>
        </div>
        <div class="source">来源：${o.source}${variant ? ' · 已修改数据' : ''}</div>
        <p class="question-text">${o.question}</p>
        <div class="assumption"><b>题设约定</b>　${o.assumption}</div>
        <div class="answer-area">
          <label class="answer-label">✎　先独立思考，再展开解析</label>
          ${o.answers.length
            ? `<div class="answer-grid">${o.answers.map((a, i) => `
                <div class="answer-field">
                  <label for="answer-${i}">${a.label}</label>
                  <input id="answer-${i}" type="number" step="any" placeholder="输入你的计算结果" autocomplete="off" value="${esc(o.draft?.[i] || '')}">
                </div>`).join('')}</div>
              <p class="hint">请保留至少 3 位小数；利率题按 % 输入（例如 5.84% 输入 5.84）。仅检查以上数值，完整推导可对照解析。</p>`
            : `<textarea id="notes" aria-label="我的作答思路" placeholder="写下你的思路：套利条件、交易方向、每个时点的现金流……">${esc(o.notes || '')}</textarea>`}
          <div id="feedback" aria-live="polite">${feedback}</div>
        </div>
        <div class="actions">
          ${o.answers.length ? '<button class="btn primary" id="check">核对答案 <span>↗</span></button>' : ''}
          <button class="btn ${o.answers.length ? '' : 'primary'}" id="reveal">${revealed ? '收起解析' : '查看解析'} <span>⌄</span></button>
          ${o.tree || o.plot || o.chart ? `<button class="btn" id="visual-toggle">${showVisual ? '收起图解' : '矢量图解'} ◇</button>` : ''}
          <button class="btn next" id="next">${variant ? '换组数据' : '下一题'} →</button>
        </div>
        ${showVisual ? visual(o) : ''}
        ${revealed ? `<section class="solution">
          <h3>解析与推导 <span class="pill yellow">按现金流展开</span></h3>
          ${o.steps.map((s, i) => `
            <div class="solution-step">
              <span class="step-index">${i + 1}</span>
              <div><h4>${s.title}</h4><div class="step-body">${s.body}</div></div>
            </div>`).join('')}
          <div class="assumption">计算使用未四舍五入的中间结果，页面仅格式化显示。公式由 KaTeX 离线实时渲染。</div>
        </section>` : ''}
      </article>
    </section>
    <aside class="rail">
      <div class="rail-card">
        <span class="overline">QUICK REFERENCE</span>
        <h3 style="margin-top:8px">这一题，用到的公式</h3>
        <div class="formula">${o.formula}</div>
        <p>先确认计息口径（单利 / 半年复利 / 连续复利）与报价方向，再核对每一期现金流。</p>
        <div class="rail-links">
          <button class="rail-link" id="goto-formulas">打开公式速查 →</button>
          <button class="rail-link" id="goto-chapter-check">做本章概念自测 →</button>
        </div>
      </div>
      <div class="rail-card">
        <h3>把一道题，练透</h3>
        <div class="topic"><span class="topic-number">01</span><div><b>读题 · 确认口径</b><p>期限、利率复利方式、报价单位</p></div></div>
        <div class="topic"><span class="topic-number">02</span><div><b>推导 · 建立复制/平价</b><p>每个状态与时点逐一核对</p></div></div>
        <div class="topic"><span class="topic-number">03</span><div><b>辨析 · 切换概念自测</b><p>结合判断与选择题扫除盲区</p></div></div>
      </div>
      <div class="rail-card rail-note">
        <span class="overline">YOUR PROGRESS</span>
        <h3 style="margin-top:9px">已探索 ${explored} / ${templates.length} 类题型</h3>
        <div class="progress-line"><div style="width:${explored / templates.length * 100}%"></div></div>
        <p>原题与变式共享同一套确定性计算引擎。小步练习，慢慢建立定价直觉。</p>
      </div>
    </aside>
  </div>`;

  $('#chapter').onchange = e => {
    chapter = e.target.value;
    group = 'all';
    load(filtered()[0].id);
  };
  $('#group').onchange = e => {
    group = e.target.value;
    const a = filtered();
    if (!a.length) {
      group = 'all';
      toast('该章节暂无此分类，已显示本章全部题型。');
    }
    load(filtered()[0].id);
  };
  $('#template').onchange = e => load(e.target.value);
  document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => load(o.id, b.dataset.mode === 'variant'));
  $('#save').onclick = () => {
    saved.includes(o.id) ? saved = saved.filter(x => x !== o.id) : saved.push(o.id);
    persist();
    renderPractice();
    renderMath($('#content'));
  };
  $('#reveal').onclick = () => {
    revealed = !revealed;
    if (revealed) record('查看解析');
    renderPractice();
    renderMath($('#content'));
  };
  $('#next').onclick = () => {
    if (variant) load(o.id, true);
    else {
      const i = list.findIndex(t => t.id === o.id);
      load(list[(i + 1) % list.length].id);
    }
  };
  $('#goto-formulas').onclick = () => { view = 'formulas'; formulaChapter = String(o.chapter); render(); };
  $('#goto-chapter-check').onclick = () => { view = 'check'; checkTab = 'quiz'; quizChapter = String(o.chapter); quizIdx = 0; drillChoice = null; drillChecked = false; render(); };
  if ($('#check')) $('#check').onclick = check;
  if ($('#visual-toggle')) $('#visual-toggle').onclick = () => { showVisual = !showVisual; renderPractice(); renderMath($('#content')); };
  bindVisual();
}

function check() {
  const values = current.answers.map((_, i) => $('#answer-' + i).value);
  if (values.some(v => v.trim() === '' || !Number.isFinite(+v))) {
    toast('请先填写所有数值答案。');
    return;
  }
  const correct = values.every((v, i) => {
    const target = current.answers[i].value;
    const tol = Math.max(0.01, Math.abs(target) * 0.002);
    return Math.abs(+v - target) <= tol;
  });
  feedback = `<div class="feedback ${correct ? '' : 'wrong'}">${correct
    ? '✓ 数值答案正确。建议展开解析复核推导步骤与正负号逻辑。'
    : '再检查一下计算。注意复利口径、天数基准（360/365）与正负号方向；可展开解析逐步核对。'}</div>`;
  $('#feedback').innerHTML = feedback;
  record(correct ? '正确' : '待巩固');
}

// ===================== SVG VISUALIZATIONS =====================
function visual(o) {
  const title = o.tree ? '状态价格树 · 股票 / 衍生品' : o.chart ? o.chart.title : '到期情景 · 收益与盈亏';
  return `<section class="visual">
    <div class="visual-head">
      <span>${title}</span>
      <button class="btn" id="download-svg">下载 SVG ↓</button>
    </div>
    ${o.tree ? treeSvg(o) : o.chart ? chartSvg(o.chart) : plotSvg(o)}
    ${o.plot ? `<label class="hint" for="scenario">拖动查看不同到期价格：<b id="scenario-value"></b></label>
      <input id="scenario" type="range" min="${o.plot.min}" max="${o.plot.max}" step="${(o.plot.max - o.plot.min) / 200}" value="${(o.plot.min + o.plot.max) / 2}">
      <div class="legend">${o.plot.series.map(x => `<span><i></i>${x.label}</span>`).join('')}</div>
      <div id="scenario-result" class="assumption"></div>`
      : o.tree
        ? '<p class="hint">上行 / 下行代表状态分支；节点第二行显示对应的衍生品价值。展开解析前，仅显示到期支付。</p>'
        : '<p class="hint">虚线标示参考阈值（如初始/维持保证金）；可下载高清矢量 SVG 图。</p>'}
  </section>`;
}

function treeSvg(o) {
  const tree = o.tree, n = tree.stock.length, width = 620, height = n === 3 ? 300 : 230;
  const positions = tree.stock.map((col, i) => col.map((_, j) => ({ x: 65 + i * (490 / (n - 1)), y: height / 2 + (j - i / 2) * (n === 3 ? 100 : 110) })));
  let lines = '', nodes = '';
  positions.forEach((col, i) => col.forEach((p, j) => {
    if (i < n - 1) [positions[i + 1][j], positions[i + 1][j + 1]].forEach(q => lines += `<path d="M${p.x + 25} ${p.y}L${q.x - 25} ${q.y}" stroke="#c7cdb9" fill="none"/>`);
    nodes += `<rect x="${p.x - 50}" y="${p.y - 24}" width="100" height="49" rx="8" fill="${i === 0 ? '#fcf0b8' : '#f2f5e9'}" stroke="#dfe4d1"/>
      <text x="${p.x}" y="${p.y - 4}" text-anchor="middle">S = ${f(tree.stock[i][j])}</text>
      <text class="v" x="${p.x}" y="${p.y + 14}" text-anchor="middle">V = ${i === n - 1 || revealed ? f(tree.value[i][j]) : '?'}</text>`;
  }));
  return `<svg id="diagram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height + 30}" role="img" aria-label="二叉树状态图"><style>text{font-family:Georgia,serif;font-size:12px;fill:#5e6850}.v{fill:#a08324;font-size:11px}</style>${lines}${nodes}${positions.map((_, i) => `<text x="${65 + i * (490 / (n - 1))}" y="${height + 18}" text-anchor="middle">${i === 0 ? '现在' : i === n - 1 ? '到期' : '中间节点'}</text>`).join('')}</svg>`;
}

function chartSvg(ch) {
  const pts = ch.points;
  const refVals = (ch.refs || []).map(r => r.value);
  const ys = [...pts.map(p => p.y), ...refVals];
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const pad = (maxY - minY) * 0.18 || 1;
  const lo = minY - pad, hi = maxY + pad;
  const X = i => 68 + (pts.length > 1 ? i * (490 / (pts.length - 1)) : 245);
  const Y = y => 225 - ((y - lo) / (hi - lo)) * 195;
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i)},${Y(p.y)}`).join(' ');
  return `<svg id="diagram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 610 270" role="img" aria-label="${esc(ch.title)}">
    <style>text{font-family:Georgia,serif;font-size:11px;fill:#5e6850}.lbl{fill:#8c711b;font-size:10px}</style>
    ${[0, 0.25, 0.5, 0.75, 1].map(t => {
      const y = lo + t * (hi - lo);
      return `<path d="M68 ${Y(y)}H568" stroke="#e9eddf"/><text x="60" y="${Y(y) + 4}" text-anchor="end">${f(y, 2)}</text>`;
    }).join('')}
    <path d="M68 25V225H568" fill="none" stroke="#abb49a"/>
    ${(ch.refs || []).map(r => `<path d="M68 ${Y(r.value)}H568" stroke="${r.color}" stroke-dasharray="5 4" stroke-width="1.4"/><text x="564" y="${Y(r.value) - 5}" text-anchor="end" fill="${r.color}">${r.label}: ${f(r.value, 0)}</text>`).join('')}
    <path d="${path}" fill="none" stroke="#b4972e" stroke-width="2.6"/>
    ${pts.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.y)}" r="4.5" fill="#fff8d9" stroke="#b4972e" stroke-width="2"/><text class="lbl" x="${X(i)}" y="${Y(p.y) - 9}" text-anchor="middle">${f(p.y, 2)}</text><text x="${X(i)}" y="246" text-anchor="middle">${p.x}</text>`).join('')}
  </svg>`;
}

function plotSvg(o) {
  const p = o.plot;
  const ys = p.series.flatMap(s => Array.from({ length: 101 }, (_, i) => s.fn(p.min + (p.max - p.min) * i / 100)));
  const min = Math.min(0, ...ys), max = Math.max(0, ...ys), pad = (max - min) * 0.12 || 1;
  o.bounds = { min: min - pad, max: max + pad };
  const X = x => 55 + (x - p.min) / (p.max - p.min) * 500;
  const Y = y => 235 - (y - o.bounds.min) / (o.bounds.max - o.bounds.min) * 210;
  const colors = ['#b4972e', '#718669'];
  return `<svg id="diagram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 610 280" role="img" aria-label="到期价格与策略盈亏关系">
    <style>text{font-family:Georgia,serif;font-size:11px;fill:#5e6850}</style>
    ${[0, 0.25, 0.5, 0.75, 1].map(t => {
      const y = o.bounds.min + t * (o.bounds.max - o.bounds.min);
      return `<path d="M55 ${Y(y)}H555" stroke="#e9eddf"/><text x="49" y="${Y(y) + 4}" text-anchor="end">${f(y, 1)}</text>`;
    }).join('')}
    <path d="M55 20V235H555M55 ${Y(0)}H555" fill="none" stroke="#abb49a"/>
    ${[p.min, (p.min + p.max) / 2, p.max].map(x => `<text x="${X(x)}" y="256" text-anchor="middle">${f(x, 3)}</text>`).join('')}
    <text x="555" y="275" text-anchor="end">到期价格 Sₜ</text>
    ${p.series.map((s, j) => `<path d="${Array.from({ length: 101 }, (_, i) => {
      const x = p.min + (p.max - p.min) * i / 100;
      return `${i ? 'L' : 'M'}${X(x)},${Y(s.fn(x))}`;
    }).join(' ')}" fill="none" stroke="${colors[j]}" stroke-width="2.5"/>`).join('')}
    <path id="crosshair" d="" stroke="#b7bdac" stroke-dasharray="4 4"/>
  </svg>`;
}

function bindVisual() {
  if ($('#download-svg')) {
    $('#download-svg').onclick = () => {
      const data = new XMLSerializer().serializeToString($('#diagram'));
      const url = URL.createObjectURL(new Blob([data], { type: 'image/svg+xml;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = current.id + '-diagram.svg';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }
  if ($('#scenario')) {
    const update = () => {
      const x = +$('#scenario').value, p = current.plot;
      $('#scenario-value').textContent = f(x);
      $('#scenario-result').textContent = p.series.map(s => `${s.label}：${f(s.fn(x))}`).join('　 /　');
      const X = 55 + (x - p.min) / (p.max - p.min) * 500;
      $('#crosshair').setAttribute('d', `M${X} 20V235`);
    };
    $('#scenario').oninput = update;
    update();
  }
}

// ===================== VIEW 2: KNOWLEDGE CHECK (REFACTORED) =====================
function filteredQuiz() {
  return quizBank.filter(q => {
    if (quizChapter !== 'all' && q.chapter !== +quizChapter) return false;
    if (quizType !== 'all' && q.type !== quizType) return false;
    if (quizFilter === 'wrong') return quizState[q.id] && !quizState[q.id].correct;
    if (quizFilter === 'midterm') return q.source.includes('随堂测试');
    return true;
  });
}

function startExam() {
  const pool = filteredQuiz();
  if (!pool.length) {
    toast('当前筛选条件下没有题目，已重置筛选。');
    quizChapter = 'all'; quizType = 'all'; quizFilter = 'all';
  }
  const sourcePool = filteredQuiz();
  const shuffled = [...sourcePool].sort(() => Math.random() - 0.5);
  examQuestions = shuffled.slice(0, Math.min(10, shuffled.length));
  examAnswers = {};
  examSubmitted = false;
  quizMode = 'exam';
  renderCheck();
  renderMath($('#content'));
}

function renderCheck() {
  const totalQ = quizBank.length;
  const doneCount = Object.keys(quizState).length;
  const rightCount = Object.values(quizState).filter(x => x.correct).length;
  const wrongCount = doneCount - rightCount;

  const topBar = `
  <div class="check-banner">
    <div class="subtabs" role="tablist">
      <button class="subtab ${checkTab === 'quiz' ? 'active' : ''}" data-ctab="quiz">判断与选择自测 <small>${totalQ} 题</small></button>
      <button class="subtab ${checkTab === 'compare' ? 'active' : ''}" data-ctab="compare">易混概念辨析 <small>${comparisons.length} 组</small></button>
    </div>
    <div class="check-metrics">
      <span class="pill">已测 ${doneCount}/${totalQ}</span>
      <span class="pill yellow">正确率 ${doneCount ? Math.round(rightCount / doneCount * 100) + '%' : '—'}</span>
      ${wrongCount ? `<span class="pill danger">待复习错题 ${wrongCount}</span>` : ''}
    </div>
  </div>`;

  if (checkTab === 'compare') {
    const list = comparisons.filter(c =>
      (compareChapter === 'all' || c.chapter === +compareChapter) &&
      (!compareSearch || (c.title + c.summary + c.trap + c.rows.flat().join('')).toLowerCase().includes(compareSearch.toLowerCase()))
    );
    $('#content').innerHTML = topBar + `
    <section class="panel page-panel">
      <div class="panel-head-inline">
        <div>
          <h2>易混概念辨析 <span class="pill yellow">CONCEPT CHECK</span></h2>
          <p>聚焦 1–8 章及《1~2章》《3~4章》《5~7章》随堂测试题型的高频易错概念，按维度对比并给出反直觉警示。</p>
        </div>
      </div>
      <div class="filters compact">
        <select id="cmp-chapter" aria-label="按章节筛选概念辨析">
          <option value="all">全部章节（${comparisons.length} 组）</option>
          ${chapterList.map(c => `<option value="${c}" ${compareChapter === String(c) ? 'selected' : ''}>${chapterNames[c]}</option>`).join('')}
        </select>
        <input class="search inline-search" id="cmp-search" placeholder="搜索关键词，如：衍生品、负相关、维持保证金、FRA、CTD" value="${esc(compareSearch)}" aria-label="搜索概念辨析">
      </div>
      <div class="compare-list">
        ${list.length ? list.map(c => `
        <article class="compare-card ${activeCompareId === c.id ? 'highlight' : ''}" id="cmp-${c.id}">
          <div class="compare-head">
            <div>
              <div class="question-kicker">
                <span>CHAPTER 0${c.chapter}</span>
                <span>/</span>
                <span class="pill yellow">${c.tag}</span>
              </div>
              <h3>${c.title}</h3>
            </div>
            <div class="compare-actions">
              <button class="btn" data-quiz-cmp="${c.id}">做相关辨析题 →</button>
            </div>
          </div>
          <p class="compare-summary">${c.summary}</p>
          <div class="table-wrap">
            <table class="compare-table">
              <thead><tr>${c.columns.map(col => `<th>${col}</th>`).join('')}</tr></thead>
              <tbody>${c.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="trap-box"><b>⚠ ${c.trap.split('：')[0]}：</b>${c.trap.split('：').slice(1).join('：')}</div>
          ${c.relatedPractice?.length ? `<div class="inline-links"><span>关联计算题型：</span>${c.relatedPractice.map(pid => {
            const tpl = templates.find(t => t.id === pid);
            return tpl ? `<button class="chip-link" data-practice="${pid}">${tpl.name} ↗</button>` : '';
          }).join('')}</div>` : ''}
        </article>`).join('') : '<div class="empty"><b>没有匹配的概念辨析</b>尝试更换筛选章节或清空关键词。</div>'}
      </div>
    </section>`;

    bindCheckChrome();
    $('#cmp-chapter').onchange = e => { compareChapter = e.target.value; activeCompareId = null; renderCheck(); renderMath($('#content')); };
    $('#cmp-search').oninput = e => { compareSearch = e.target.value.trim(); renderCheck(); renderMath($('#content')); $('#cmp-search').focus(); };
    document.querySelectorAll('[data-quiz-cmp]').forEach(b => b.onclick = () => {
      const cmp = comparisons.find(x => x.id === b.dataset.quizCmp);
      checkTab = 'quiz'; quizMode = 'drill'; quizChapter = String(cmp.chapter); quizType = 'all'; quizFilter = 'all';
      const list = filteredQuiz();
      const hit = list.findIndex(q => q.compareId === cmp.id);
      quizIdx = hit >= 0 ? hit : 0;
      drillChoice = null; drillChecked = false;
      renderCheck(); renderMath($('#content'));
    });
    bindPractice();
    return;
  }

  // ---- Quiz Tab ----
  const pool = filteredQuiz();
  if (quizIdx >= pool.length) quizIdx = 0;
  const q = pool[quizIdx];
  const linkedCmp = q ? comparisons.find(c => c.id === q.compareId) : null;

  $('#content').innerHTML = topBar + `
  <div class="workspace">
    <section class="panel">
      <div class="panel-head">
        <div><h2>判断与选择自测 <small> / CONCEPT QUIZ</small></h2></div>
        <div class="mode-toggle" aria-label="自测模式">
          <button data-qmode="drill" class="${quizMode === 'drill' ? 'active' : ''}">逐题精练</button>
          <button data-qmode="exam" class="${quizMode === 'exam' ? 'active' : ''}">模拟随堂测</button>
        </div>
      </div>
      <div class="filters">
        <select id="q-chapter" aria-label="选择章节">
          <option value="all">全部章节（1–8章）</option>
          ${chapterList.map(c => `<option value="${c}" ${quizChapter === String(c) ? 'selected' : ''}>${chapterNames[c]}</option>`).join('')}
        </select>
        <select id="q-type" aria-label="选择题型">
          <option value="all" ${quizType === 'all' ? 'selected' : ''}>判断 + 单选</option>
          <option value="tf" ${quizType === 'tf' ? 'selected' : ''}>仅判断题</option>
          <option value="mc" ${quizType === 'mc' ? 'selected' : ''}>仅单选题</option>
        </select>
        <select id="q-filter" aria-label="筛选状态">
          <option value="all" ${quizFilter === 'all' ? 'selected' : ''}>全部题目</option>
          <option value="midterm" ${quizFilter === 'midterm' ? 'selected' : ''}>随堂测试原题与题型</option>
          <option value="wrong" ${quizFilter === 'wrong' ? 'selected' : ''}>仅看错题（${wrongCount}）</option>
        </select>
      </div>
      ${quizMode === 'exam' ? renderExamBody() : renderDrillBody(pool, q)}
    </section>
    <aside class="rail">
      <div class="rail-card">
        <span class="overline">CONCEPT RADAR</span>
        <h3 style="margin-top:8px">${linkedCmp ? linkedCmp.title : '概念辨析联动'}</h3>
        <p>${linkedCmp ? linkedCmp.summary : '每道判断与选择题均关联到对应的易混概念对比卡，错题一键回看底层逻辑。'}</p>
        ${linkedCmp ? `<button class="rail-link" id="open-linked-cmp">查看完整对比表与易错警示 →</button>` : ''}
      </div>
      <div class="rail-card">
        <h3>自测范围统计</h3>
        ${chapterList.map(c => {
          const qs = quizBank.filter(x => x.chapter === c);
          const ok = qs.filter(x => quizState[x.id]?.correct).length;
          return `<div class="topic"><span class="topic-number">0${c}</span><div><b>第 ${c} 章（${ok}/${qs.length} 正确）</b><p>${chapterNames[c].split(' · ')[1]}</p></div></div>`;
        }).join('')}
      </div>
      <div class="rail-card rail-note">
        <span class="overline">QUIZ MASTERY</span>
        <h3 style="margin-top:9px">已掌握 ${rightCount} / ${totalQ} 道概念题</h3>
        <div class="progress-line"><div style="width:${rightCount / totalQ * 100}%"></div></div>
        <p>覆盖 1–8 章判断题与单选题（含 1~2、3~4、5~7 章随堂测试原题与同题型改编）及高频概念辨析。</p>
        ${doneCount ? '<button class="rail-link" id="reset-quiz-progress">清空概念自测进度</button>' : ''}
      </div>
    </aside>
  </div>`;

  bindCheckChrome();
  $('#q-chapter').onchange = e => { quizChapter = e.target.value; quizIdx = 0; drillChoice = null; drillChecked = false; if (quizMode === 'exam') startExam(); else { renderCheck(); renderMath($('#content')); } };
  $('#q-type').onchange = e => { quizType = e.target.value; quizIdx = 0; drillChoice = null; drillChecked = false; if (quizMode === 'exam') startExam(); else { renderCheck(); renderMath($('#content')); } };
  $('#q-filter').onchange = e => { quizFilter = e.target.value; quizIdx = 0; drillChoice = null; drillChecked = false; if (quizMode === 'exam') startExam(); else { renderCheck(); renderMath($('#content')); } };
  document.querySelectorAll('[data-qmode]').forEach(b => b.onclick = () => {
    if (b.dataset.qmode === 'exam') startExam();
    else { quizMode = 'drill'; drillChoice = null; drillChecked = false; renderCheck(); renderMath($('#content')); }
  });
  if ($('#open-linked-cmp') && linkedCmp) {
    $('#open-linked-cmp').onclick = () => {
      checkTab = 'compare'; compareChapter = String(linkedCmp.chapter); compareSearch = ''; activeCompareId = linkedCmp.id;
      renderCheck(); renderMath($('#content'));
      document.getElementById('cmp-' + linkedCmp.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  }
  if ($('#reset-quiz-progress')) {
    $('#reset-quiz-progress').onclick = () => {
      quizState = {};
      persist();
      toast('已清空概念自测进度。');
      renderCheck(); renderMath($('#content'));
    };
  }
  if (quizMode === 'drill' && q) bindDrillEvents(pool, q);
  if (quizMode === 'exam') bindExamEvents();
}

function renderDrillBody(pool, q) {
  if (!q) {
    return `<div class="empty"><b>当前筛选下暂无题目</b>${quizFilter === 'wrong' ? '目前没有待复习的错题，干得漂亮！' : '请放宽筛选条件继续练习。'}</div>`;
  }
  const letters = ['A', 'B', 'C', 'D'];
  const opts = q.type === 'tf'
    ? [{ val: true, label: '正确（True）', key: '✓' }, { val: false, label: '错误（False）', key: '✕' }]
    : q.options.map((text, i) => ({ val: i, label: text, key: letters[i] }));
  const isRight = drillChecked && drillChoice === q.answer;
  return `<article class="question">
    <div class="question-kicker">
      <span>CHAPTER 0${q.chapter}</span>
      <span>/</span>
      <span>${q.type === 'tf' ? '判断题' : '单项选择题'}</span>
      <span class="pill yellow">第 ${quizIdx + 1} / ${pool.length} 题</span>
      ${quizState[q.id] ? `<span class="pill ${quizState[q.id].correct ? '' : 'danger'}">${quizState[q.id].correct ? '曾答对' : '曾做错'}</span>` : ''}
    </div>
    <div class="source" style="margin-top:10px">来源：${q.source}</div>
    <p class="question-text quiz-stem">${q.stem}</p>
    <div class="${q.type === 'tf' ? 'tf-grid' : 'quiz-options'}" role="radiogroup" aria-label="选择答案">
      ${opts.map(opt => {
        let cls = 'quiz-option';
        if (drillChoice === opt.val) cls += ' selected';
        if (drillChecked) {
          if (opt.val === q.answer) cls += ' correct';
          else if (drillChoice === opt.val) cls += ' wrong';
        }
        return `<button class="${cls}" data-choice="${String(opt.val)}" ${drillChecked ? 'disabled' : ''}>
          <span class="opt-key">${opt.key}</span>
          <span class="opt-text">${opt.label}</span>
        </button>`;
      }).join('')}
    </div>
    ${drillChecked ? `<div class="feedback ${isRight ? '' : 'wrong'}">${isRight ? '✓ 回答正确！' : '✕ 回答有误，请重点查看下方概念辨析。'}</div>
      <section class="solution" style="margin-top:16px;padding-top:16px">
        <h3>解析与辨析 <span class="pill yellow">CONCEPT CHECK</span></h3>
        <div class="step-body">${q.explanation}</div>
      </section>` : ''}
    <div class="actions">
      <button class="btn primary" id="quiz-submit" ${drillChecked ? 'disabled' : ''}>提交判断 <span>↗</span></button>
      <button class="btn" id="quiz-prev">← 上一题</button>
      <button class="btn next" id="quiz-next">下一题 →</button>
    </div>
  </article>`;
}

function bindDrillEvents(pool, q) {
  document.querySelectorAll('[data-choice]').forEach(btn => {
    btn.onclick = () => {
      if (drillChecked) return;
      const raw = btn.dataset.choice;
      drillChoice = q.type === 'tf' ? raw === 'true' : Number(raw);
      renderCheck(); renderMath($('#content'));
    };
  });
  $('#quiz-submit').onclick = () => {
    if (drillChoice === null) {
      toast('请先选择一个选项。');
      return;
    }
    drillChecked = true;
    const ok = drillChoice === q.answer;
    quizState[q.id] = { correct: ok, time: new Date().toISOString() };
    record(ok ? '正确' : '待巩固', {
      id: q.id,
      name: `[${q.type === 'tf' ? '判断' : '单选'}] ${q.source}`,
      time: new Date().toISOString(),
      result: ok ? '正确' : '待巩固',
      variant: false,
      kind: 'quiz'
    });
    renderCheck(); renderMath($('#content'));
  };
  $('#quiz-prev').onclick = () => {
    quizIdx = (quizIdx - 1 + pool.length) % pool.length;
    drillChoice = null; drillChecked = false;
    renderCheck(); renderMath($('#content'));
  };
  $('#quiz-next').onclick = () => {
    quizIdx = (quizIdx + 1) % pool.length;
    drillChoice = null; drillChecked = false;
    renderCheck(); renderMath($('#content'));
  };
}

function renderExamBody() {
  if (!examQuestions.length) return '<div class="empty"><b>暂无可抽取的测验题目</b></div>';
  const letters = ['A', 'B', 'C', 'D'];
  let summary = '';
  if (examSubmitted) {
    const score = examQuestions.filter(q => examAnswers[q.id] === q.answer).length;
    const pct = Math.round(score / examQuestions.length * 100);
    summary = `<div class="quiz-summary">
      <div>
        <span class="overline">QUIZ REPORT</span>
        <h3>本次随堂测验得分：<strong>${score} / ${examQuestions.length}</strong>（${pct}%）</h3>
        <p>${pct >= 80 ? '概念清晰，易错陷阱掌握扎实！' : '建议针对标红错题点击“易混概念辨析”巩固薄弱点。'}</p>
      </div>
      <button class="btn primary" id="exam-restart">再抽一组测验 ↻</button>
    </div>`;
  }
  return `<div class="question">
    ${summary}
    <div class="exam-list">
      ${examQuestions.map((q, idx) => {
        const picked = examAnswers[q.id];
        const opts = q.type === 'tf'
          ? [{ val: true, label: '正确', key: '✓' }, { val: false, label: '错误', key: '✕' }]
          : q.options.map((text, i) => ({ val: i, label: text, key: letters[i] }));
        return `<div class="quiz-sheet-item">
          <div class="question-kicker">
            <span>Q${idx + 1}</span><span>/</span><span>第${q.chapter}章 · ${q.type === 'tf' ? '判断' : '单选'}</span>
            <span class="pill">${q.source}</span>
          </div>
          <p class="quiz-stem small">${q.stem}</p>
          <div class="${q.type === 'tf' ? 'tf-grid' : 'quiz-options'}">
            ${opts.map(opt => {
              let cls = 'quiz-option compact';
              if (picked === opt.val) cls += ' selected';
              if (examSubmitted) {
                if (opt.val === q.answer) cls += ' correct';
                else if (picked === opt.val) cls += ' wrong';
              }
              return `<button class="${cls}" data-exam-q="${q.id}" data-exam-val="${String(opt.val)}" ${examSubmitted ? 'disabled' : ''}>
                <span class="opt-key">${opt.key}</span><span class="opt-text">${opt.label}</span>
              </button>`;
            }).join('')}
          </div>
          ${examSubmitted ? `<div class="exam-exp">${q.explanation}</div>` : ''}
        </div>`;
      }).join('')}
    </div>
    ${!examSubmitted ? `<div class="actions"><button class="btn primary" id="exam-submit">交卷并批改（已选 ${Object.keys(examAnswers).length}/${examQuestions.length}） <span>↗</span></button><button class="btn next" id="exam-restart">换一套卷 ↻</button></div>` : ''}
  </div>`;
}

function bindExamEvents() {
  document.querySelectorAll('[data-exam-q]').forEach(btn => {
    btn.onclick = () => {
      if (examSubmitted) return;
      const qid = btn.dataset.examQ;
      const q = examQuestions.find(x => x.id === qid);
      examAnswers[qid] = q.type === 'tf' ? btn.dataset.examVal === 'true' : Number(btn.dataset.examVal);
      renderCheck(); renderMath($('#content'));
    };
  });
  if ($('#exam-submit')) {
    $('#exam-submit').onclick = () => {
      if (Object.keys(examAnswers).length < examQuestions.length) {
        toast(`还有 ${examQuestions.length - Object.keys(examAnswers).length} 题未作答，请完成后交卷。`);
        return;
      }
      examSubmitted = true;
      let score = 0;
      examQuestions.forEach(q => {
        const ok = examAnswers[q.id] === q.answer;
        if (ok) score++;
        quizState[q.id] = { correct: ok, time: new Date().toISOString() };
      });
      record(score >= Math.ceil(examQuestions.length * 0.8) ? '正确' : '待巩固', {
        id: 'exam-' + Date.now(),
        name: `模拟随堂测验（${score}/${examQuestions.length}）`,
        time: new Date().toISOString(),
        result: `${Math.round(score / examQuestions.length * 100)}%`,
        variant: false,
        kind: 'quiz'
      });
      renderCheck(); renderMath($('#content'));
      window.scrollTo({ top: 240, behavior: 'smooth' });
    };
  }
  if ($('#exam-restart')) $('#exam-restart').onclick = startExam;
}

function bindCheckChrome() {
  document.querySelectorAll('[data-ctab]').forEach(b => {
    b.onclick = () => {
      checkTab = b.dataset.ctab;
      renderCheck();
      renderMath($('#content'));
    };
  });
}

// ===================== VIEW 3: FORMULAS =====================
function renderFormulas() {
  $('#content').innerHTML = `<section class="panel page-panel">
    <h2>公式速查 <span class="pill yellow">CHEAT SHEET · KaTeX</span></h2>
    <p>覆盖第 1–8 章全部核心定价公式（KaTeX 精排），按章节或关键词检索，一键跳转练习。</p>
    <div class="filters compact" style="padding:0;margin-bottom:14px">
      <select id="formula-chapter" aria-label="按章节筛选公式">
        <option value="all">全部章节（${templates.length} 类）</option>
        ${chapterList.map(c => `<option value="${c}" ${formulaChapter === String(c) ? 'selected' : ''}>${chapterNames[c]}</option>`).join('')}
      </select>
      <input class="search inline-search" id="formula-search" placeholder="搜索公式或题型，如：二叉树、BS、平价、隐含波动率、套利、FRA、CTD" aria-label="搜索公式">
    </div>
    <div class="cards" id="formula-cards"></div>
  </section>`;

  const fill = (q = '') => {
    const hits = templates.filter(t =>
      (formulaChapter === 'all' || t.chapter === +formulaChapter) &&
      (t.name + t.group + t.formula + t.source).toLowerCase().includes(q.toLowerCase())
    );
    $('#formula-cards').innerHTML = hits.map(t => `
      <article class="formula-card">
        <span class="pill">第${t.chapter}章 · ${t.group}</span>
        <h3 style="margin-top:13px">${t.name}</h3>
        <div class="formula">${t.formula}</div>
        <p>${t.source}</p>
        <button class="btn" data-practice="${t.id}">练一道相关题目 →</button>
      </article>`).join('') || '<p class="empty">没有找到相关题型。</p>';
    bindPractice();
    renderMath($('#formula-cards'));
  };
  fill();
  $('#formula-chapter').onchange = e => { formulaChapter = e.target.value; fill($('#formula-search').value.trim()); };
  $('#formula-search').oninput = e => fill(e.target.value.trim());
}

function bindPractice() {
  document.querySelectorAll('[data-practice]').forEach(b => {
    b.onclick = () => {
      const id = b.dataset.practice;
      if (!templates.some(t => t.id === id)) {
        view = 'check';
        render();
        return;
      }
      chapter = 'all';
      group = 'all';
      view = 'practice';
      load(id, false);
      window.scrollTo({ top: 250, behavior: 'smooth' });
    };
  });
}

// ===================== VIEW 4: BOOKMARKS =====================
function renderSaved() {
  $('#content').innerHTML = `<section class="panel page-panel">
    <h2>我的收藏 <span class="pill yellow">${saved.length} 类题型</span></h2>
    <p>收藏需要反复练习的题型。进入后可以切换数据变式，检查自己是否掌握了方法。</p>
    ${saved.length
      ? `<div class="cards">${templates.filter(t => saved.includes(t.id)).map(t => `
          <article class="formula-card">
            <span class="pill">第${t.chapter}章 · ${t.level}</span>
            <h3 style="margin-top:15px">${t.name}</h3>
            <div class="formula">${t.formula}</div>
            <p>${t.source}</p>
            <button class="btn primary" data-practice="${t.id}">开始练习 →</button>
          </article>`).join('')}</div>`
      : '<div class="empty"><b>让值得复习的题，有个位置。</b>点击题目右上角的 ☆，收藏这个题型。</div>'}
  </section>`;
  bindPractice();
}

// ===================== VIEW 5: HISTORY =====================
function renderHistory() {
  $('#content').innerHTML = `<section class="panel page-panel">
    <h2>练习记录</h2>
    <p>记录计算题与概念自测的作答历史；记录保存在当前浏览器，最多保留 200 条。</p>
    ${history.length
      ? history.map(h => `
        <div class="history-row">
          <div>
            <h3>${esc(h.name)} <span class="pill">${h.kind === 'quiz' ? '概念自测' : (h.variant ? '变式' : '原题')}</span></h3>
            <small>${new Date(h.time).toLocaleString('zh-CN')}</small>
          </div>
          <span class="history-result">${esc(h.result)}</span>
          ${h.kind === 'quiz'
            ? '<button class="btn" data-goto-check="1">去概念自测 →</button>'
            : `<button class="btn" data-practice="${esc(h.id)}">重新练习 →</button>`}
        </div>`).join('')
      : '<div class="empty"><b>今天，从一道题开始。</b>完成核对答案或概念自测后，你的练习足迹会出现在这里。</div>'}
  </section>`;
  bindPractice();
  document.querySelectorAll('[data-goto-check]').forEach(b => b.onclick = () => { view = 'check'; render(); });
}

// ===================== VIEW 6: SOURCES =====================
async function renderSources() {
  $('#content').innerHTML = `<section class="panel page-panel">
    <h2>课程材料</h2>
    <p>题库基于工作区 1–8 章题目 Markdown、原始课件 PDF、《1~2章》《3~4章》《5~7章》随堂测试及个人 Cheat Sheet，提炼为 ${templates.length} 类可计算范式、${comparisons.length} 组概念辨析与 ${quizBank.length} 道判断选择题。</p>
    <div class="assumption">公式渲染采用本地打包的 KaTeX，离线即可高清展示。默认利率与天数基准（360/365）均严格遵循各章课件约定。</div>
    ${[
      ['chapter1.md', '第一章 · 金融工程概述（例题、课堂练习与作业题）'],
      ['chapter2.md', '第二章 · 无套利定价原理（例题、课堂练习与作业题）'],
      ['chapter3.md', '第三章 · 远期外汇与外汇期货（例题、课堂练习与作业题）'],
      ['chapter4.md', '第四章 · 远期利率与利率期货（例题、课堂练习与作业题）'],
      ['chapter5.md', '第五章 · 股指期货（例题、课堂练习与作业题）'],
      ['chapter6.md', '第六章 · 商品期货套期保值与套利（例题、课堂练习与作业题）'],
      ['chapter7.md', '第七章 · 利率互换与货币互换（例题、课堂练习与作业题）'],
      ['chapter8.md', '第八章 · 期权与期权定价（例题、课堂练习与作业题）'],
      ['cheatsheet.mdx', '个人 Cheat Sheet · 完整原文（含第 1–5 章）']
    ].map(([file, title]) => `<details class="material" data-file="${file}"><summary>${title}<span>查看原始文字 ↗</span></summary><pre class="raw">正在读取……</pre></details>`).join('')}
    <div class="material">
      <b>原始课件与随堂测试 PDF</b>
      <p class="pdf-links">
        <a href="materials/chapter1.pdf" target="_blank" rel="noopener">第一章 课件 PDF ↗</a>
        <a href="materials/chapter2.pdf" target="_blank" rel="noopener">第二章 课件 PDF ↗</a>
        <a href="materials/chapter3.pdf" target="_blank" rel="noopener">第三章 课件 PDF ↗</a>
        <a href="materials/chapter4.pdf" target="_blank" rel="noopener">第四章 课件 PDF ↗</a>
        <a href="materials/chapter5.pdf" target="_blank" rel="noopener">第五章 课件 PDF ↗</a>
        <a href="materials/chapter6.pdf" target="_blank" rel="noopener">第六章 课件 PDF ↗</a>
        <a href="materials/chapter7.pdf" target="_blank" rel="noopener">第七章 课件 PDF ↗</a>
        <a href="materials/chapter8.pdf" target="_blank" rel="noopener">第八章 课件 PDF ↗</a>
        <a href="materials/quiz12.pdf" target="_blank" rel="noopener">1~2章随堂测试 PDF ↗</a>
        <a href="materials/quiz34.pdf" target="_blank" rel="noopener">3~4章随堂测试 PDF ↗</a>
        <a href="materials/quiz567.pdf" target="_blank" rel="noopener">5~7章随堂测试 PDF ↗</a>
      </p>
    </div>
  </section>`;
  document.querySelectorAll('details[data-file]').forEach(d => d.ontoggle = async () => {
    if (d.open && !d.dataset.loaded) {
      try {
        const r = await fetch('materials/' + d.dataset.file);
        if (!r.ok) throw Error();
        d.querySelector('pre').textContent = await r.text();
        d.dataset.loaded = '1';
      } catch {
        d.querySelector('pre').textContent = '材料读取失败，请刷新后重试。';
      }
    }
  });
}

document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { view = b.dataset.view; render(); });
$('.brand').onclick = e => { e.preventDefault(); view = 'practice'; render(); };
render();
