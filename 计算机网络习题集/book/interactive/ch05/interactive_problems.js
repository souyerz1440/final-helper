(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Dijkstra solver returning { dist, prev, steps, unique }
  function runDijkstra(nodes, edges, src) {
    const adj = {};
    nodes.forEach(n => { adj[n] = []; });
    edges.forEach(([u, v, w]) => {
      adj[u].push([v, w]);
      adj[v].push([u, w]);
    });

    const dist = {};
    const prev = {};
    const tieFlag = {};
    nodes.forEach(n => {
      dist[n] = Infinity;
      prev[n] = null;
      tieFlag[n] = false;
    });
    dist[src] = 0;

    const visited = new Set();
    const steps = [];

    for (let iter = 0; iter < nodes.length; iter++) {
      let best = null;
      let bestD = Infinity;
      for (const n of nodes) {
        if (!visited.has(n) && dist[n] < bestD) {
          bestD = dist[n];
          best = n;
        }
      }
      if (best === null) break;
      visited.add(best);

      for (const [nb, w] of adj[best]) {
        if (visited.has(nb)) continue;
        const cand = dist[best] + w;
        if (cand < dist[nb]) {
          dist[nb] = cand;
          prev[nb] = best;
          tieFlag[nb] = false;
        } else if (cand === dist[nb]) {
          tieFlag[nb] = true;
        }
      }

      const snap = {};
      nodes.forEach(n => {
        snap[n] = { d: dist[n], p: prev[n], done: visited.has(n) };
      });
      steps.push({ added: best, Nprime: Array.from(visited).join(""), snap });
    }

    const unique = nodes.every(n => !tieFlag[n]);
    return { dist, prev, steps, unique };
  }

  // SVG renderer for 6-node planar network (u, v, w, x, y, z)
  const POS6 = {
    u: [75, 130],
    v: [185, 50],
    x: [185, 210],
    w: [335, 50],
    y: [335, 210],
    z: [445, 130]
  };
  const EDGES6_BASE = [
    ["u", "v"], ["u", "w"], ["u", "x"],
    ["v", "w"], ["v", "x"],
    ["w", "x"], ["w", "y"], ["w", "z"],
    ["x", "y"], ["y", "z"]
  ];

  function renderGraph6SVG(edges, highlightSrc, hiddenMap) {
    const labelOffsets = {
      "u-w": [0, -14],
      "w-x": [-14, -10],
      "v-x": [-16, 0],
      "w-y": [16, 0]
    };
    let edgeHtml = "";
    edges.forEach(([a, b, w]) => {
      const [x1, y1] = POS6[a];
      const [x2, y2] = POS6[b];
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const [ox, oy] = labelOffsets[key] || [0, 0];
      const mx = (x1 + x2) / 2 + ox;
      const my = (y1 + y2) / 2 + oy;
      const isHidden = hiddenMap && hiddenMap[key];
      const stroke = isHidden ? "#dc2626" : "#64748b";
      const dash = isHidden ? 'stroke-dasharray="6,4"' : "";
      const fill = isHidden ? "#fef2f2" : "#eff6ff";
      const border = isHidden ? "#fca5a5" : "#93c5fd";
      const textFill = isHidden ? "#b91c1c" : "#1d4ed8";
      const label = isHidden ? hiddenMap[key] : String(w);
      const bw = isHidden ? 36 : 28;
      edgeHtml += `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="3" ${dash}/>
        <rect x="${mx - bw / 2}" y="${my - 12}" width="${bw}" height="24" rx="6" fill="${fill}" stroke="${border}" stroke-width="1.2"/>
        <text x="${mx}" y="${my + 5}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${textFill}">${label}</text>
      `;
    });

    let nodeHtml = "";
    Object.keys(POS6).forEach(n => {
      const [x, y] = POS6[n];
      const isSrc = n === highlightSrc;
      const fill = isSrc ? "#2563eb" : "#1e293b";
      nodeHtml += `
        <circle cx="${x}" cy="${y}" r="22" fill="${fill}" filter="url(#sh5)"/>
        <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#ffffff">${n}</text>
      `;
    });

    return `
      <svg viewBox="0 0 520 265" width="500" height="255" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="sh5" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="2" flood-opacity="0.16"/>
          </filter>
        </defs>
        ${edgeHtml}
        ${nodeHtml}
      </svg>`;
  }

  // SVG renderer for 5-node Distance Vector network (u, v, w, x, y)
  const POS5 = {
    u: [85, 130],
    v: [215, 45],
    x: [215, 215],
    w: [355, 130],
    y: [455, 130]
  };
  const EDGES5_BASE = [
    ["u", "v"], ["u", "x"],
    ["v", "w"], ["v", "x"],
    ["w", "x"], ["w", "y"], ["x", "y"]
  ];

  function renderGraph5SVG(edges) {
    let edgeHtml = "";
    edges.forEach(([a, b, w]) => {
      const [x1, y1] = POS5[a];
      const [x2, y2] = POS5[b];
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      edgeHtml += `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="3"/>
        <rect x="${mx - 14}" y="${my - 12}" width="28" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
        <text x="${mx}" y="${my + 5}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d4ed8">${w}</text>
      `;
    });
    let nodeHtml = "";
    Object.keys(POS5).forEach(n => {
      const [x, y] = POS5[n];
      nodeHtml += `
        <circle cx="${x}" cy="${y}" r="22" fill="#1e293b" filter="url(#sh5dv)"/>
        <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#ffffff">${n}</text>
      `;
    });
    return `
      <svg viewBox="0 0 530 265" width="510" height="255" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="sh5dv" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="2" flood-opacity="0.16"/>
          </filter>
        </defs>
        ${edgeHtml}
        ${nodeHtml}
      </svg>`;
  }

  function formatPath(prev, src, target) {
    const p = [];
    let cur = target;
    while (cur) {
      p.push(cur);
      if (cur === src) break;
      cur = prev[cur];
    }
    return p.reverse().join(" → ");
  }

  function checkDistPrev(userStr, expectedDist, expectedPrev) {
    const cleaned = String(userStr || "").trim().toLowerCase().replace(/，/g, ",").replace(/\s+/g, "");
    const parts = cleaned.split(",");
    if (parts.length !== 2) return false;
    return Number(parts[0]) === expectedDist && parts[1] === expectedPrev.toLowerCase();
  }

  function checkVector(userStr, expectedArr) {
    const cleaned = String(userStr || "").trim().toLowerCase()
      .replace(/^\(/, "").replace(/\)$/, "")
      .replace(/，/g, ",").replace(/\s+/g, "");
    const parts = cleaned.split(",");
    if (parts.length !== expectedArr.length) return false;
    return expectedArr.every((exp, idx) => {
      const got = parts[idx];
      if (exp === Infinity) {
        return ["x", "∞", "inf", "infinity", "无穷"].includes(got);
      }
      return Number(got) === exp;
    });
  }

  function buildDijkstraTableHTML(nodes, src, res) {
    const others = nodes.filter(n => n !== src);
    const header = `<tr><th>步骤</th><th><i>N'</i></th>${others.map(n => `<th><i>D</i>(${n}), <i>p</i>(${n})</th>`).join("")}</tr>`;
    const rows = res.steps.map((st, idx) => {
      const cells = others.map(n => {
        const s = st.snap[n];
        if (s.done && st.added !== n) return `<td style="color:#94a3b8;">—</td>`;
        const val = s.d === Infinity ? "∞" : `${s.d}, ${s.p}`;
        return `<td${st.added === n ? ' style="font-weight:700;color:#1d4ed8;"' : ""}>${val}</td>`;
      }).join("");
      return `<tr><td>${idx}</td><td class="mono">${st.Nprime}</td>${cells}</tr>`;
    }).join("");
    return `<div style="overflow-x:auto;margin-top:8px;"><table style="width:100%;border-collapse:collapse;font-size:0.9rem;text-align:center;" border="1" cellpadding="5">${header}${rows}</table></div>`;
  }

  // =========================================================================
  // 3 Interactive Problem Generators for Chapter 5
  // =========================================================================
  const PROBLEMS = {
    dij: {
      title: "Dijkstra 链路状态算法（基础）",
      hasPreset: true,
      presetLabel: "载入教材图 5-3 原题数据",
      generate(usePreset) {
        const nodes = ["u", "v", "w", "x", "y", "z"];
        let src = "u";
        let edges, res;

        if (usePreset) {
          edges = [
            ["u", "v", 2], ["u", "w", 5], ["u", "x", 1],
            ["v", "w", 3], ["v", "x", 2],
            ["w", "x", 3], ["w", "y", 1], ["w", "z", 5],
            ["x", "y", 1], ["y", "z", 2]
          ];
          res = runDijkstra(nodes, edges, src);
        } else {
          src = pick(nodes);
          for (let tries = 0; tries < 80; tries++) {
            edges = EDGES6_BASE.map(([a, b]) => [a, b, randInt(1, 12)]);
            res = runDijkstra(nodes, edges, src);
            if (res.unique) break;
          }
        }

        const targets = usePreset
          ? ["y", "w", "z"]
          : shuffle(nodes.filter(n => n !== src)).slice(0, 3);

        const svg = renderGraph6SVG(edges, src, null);
        const desc = `考虑下图所示的 6 节点网络及标注的链路开销。请使用 <b>Dijkstra 链路状态算法</b>，计算从蓝色源节点 <b>${src}</b> 到所有其他节点的最短路径（最低开销路径），并回答下方问题。`;
        const tableHtml = buildDijkstraTableHTML(nodes, src, res);

        const questions = targets.map((t, idx) => ({
          prompt: `从源节点 <b>${src}</b> 到节点 <b>${t}</b> 的最短路径开销及其前驱节点是什么？请按 <code>开销,前驱</code> 格式作答（例如 <code>4,y</code>）。`,
          type: "text",
          placeholder: "例如：4,y",
          check: (v) => checkDistPrev(v, res.dist[t], res.prev[t]),
          answerDisplay: `${res.dist[t]},${res.prev[t]}`,
          hint: `从源节点 ${src} 出发，每轮将当前 <i>D</i>(·) 最小的未访问节点加入集合 <i>N'</i>，并用其松弛相邻节点。注意“前驱节点”是指最短路径上紧邻节点 ${t} 之前的那个节点。`,
          solution: `从 <b>${src}</b> 到 <b>${t}</b> 的最短路径为 <b>${formatPath(res.prev, src, t)}</b>，总开销为 <b>${res.dist[t]}</b>，前驱节点为 <b>${res.prev[t]}</b>，故填 <code>${res.dist[t]},${res.prev[t]}</code>。` + (idx === targets.length - 1 ? `<br><b>完整 Dijkstra 迭代过程表：</b>${tableHtml}` : "")
        }));

        return { desc, svg, questions };
      }
    },

    dij_advanced: {
      title: "Dijkstra 链路状态算法（进阶：反推未知链路开销）",
      hasPreset: true,
      presetLabel: "载入示例原题数据",
      generate(usePreset) {
        const nodes = ["u", "v", "w", "x", "y", "z"];
        let src = "v";
        let edges, res;

        if (usePreset) {
          edges = [
            ["u", "v", 4], ["u", "w", 7], ["u", "x", 5],
            ["v", "w", 7], ["v", "x", 4],
            ["w", "x", 6], ["w", "y", 5], ["w", "z", 9],
            ["x", "y", 4], ["y", "z", 1]
          ];
          res = runDijkstra(nodes, edges, src);
        } else {
          src = pick(nodes);
          for (let tries = 0; tries < 80; tries++) {
            edges = EDGES6_BASE.map(([a, b]) => [a, b, randInt(1, 12)]);
            res = runDijkstra(nodes, edges, src);
            if (res.unique) break;
          }
        }

        // Classify edges into shortest-path tree edges vs non-tree edges
        const treeEdges = [];
        const nonTreeEdges = [];
        edges.forEach(([a, b, w]) => {
          const isTree = (res.prev[b] === a) || (res.prev[a] === b);
          if (isTree) treeEdges.push([a, b, w]);
          else nonTreeEdges.push([a, b, w]);
        });

        let chosen;
        if (usePreset) {
          // One determinable tree edge (x-y = 4) and one non-tree edge (u-w -> n/a)
          const e1 = edges.find(([a, b]) => a === "x" && b === "y");
          const e2 = edges.find(([a, b]) => a === "u" && b === "w");
          chosen = [e1, e2];
        } else {
          const mode = pick(["one_each", "one_each", "both_tree", "both_non"]);
          if (mode === "one_each" && treeEdges.length >= 1 && nonTreeEdges.length >= 1) {
            chosen = shuffle([pick(treeEdges), pick(nonTreeEdges)]);
          } else if (mode === "both_tree" && treeEdges.length >= 2) {
            chosen = shuffle(treeEdges).slice(0, 2);
          } else {
            chosen = shuffle(nonTreeEdges).slice(0, 2);
          }
        }

        const hiddenMap = {};
        const labels = ["L1", "L2"];
        chosen.forEach(([a, b], idx) => {
          const key = a < b ? `${a}-${b}` : `${b}-${a}`;
          hiddenMap[key] = labels[idx];
        });

        const svg = renderGraph6SVG(edges, src, hiddenMap);
        const tableRows = nodes.map(n => `
          <tr>
            <td><b>${n}</b></td>
            <td>${res.dist[n]}</td>
            <td>${res.prev[n] || "n/a"}</td>
          </tr>`).join("");

        const desc = `
          考虑下图所示的不完整 6 节点网络，其中两条红色虚线链路 <b>L1</b> 和 <b>L2</b> 的开销被隐藏。
          下表给出了以蓝色节点 <b>${src}</b> 为源节点运行 Dijkstra 算法后得到的完整最短路径表：
          <div style="overflow-x:auto;margin-top:10px;">
            <table style="width:100%;max-width:440px;margin:0 auto;border-collapse:collapse;text-align:center;font-size:0.93rem;" border="1" cellpadding="5">
              <tr style="background:#f1f5f9;"><th>目的节点</th><th>从 ${src} 出发的最短距离</th><th>前驱节点</th></tr>
              ${tableRows}
            </table>
          </div>`;

        const questions = chosen.map(([a, b, w], idx) => {
          const lbl = labels[idx];
          const isTree = (res.prev[b] === a) || (res.prev[a] === b);
          const child = res.prev[b] === a ? b : a;
          const parent = res.prev[b] === a ? a : b;
          const ansStr = isTree ? String(w) : "n/a";
          return {
            prompt: `链路 <b>${lbl}</b>（连接节点 <b>${a}</b> 与 <b>${b}</b>）的开销是多少？如果仅凭最短路径表无法唯一确定，请填写 <code>n/a</code>。`,
            type: "text",
            placeholder: "请输入正整数或 n/a",
            check: (v) => {
              const s = String(v || "").trim().toLowerCase();
              if (!isTree) return ["n/a", "na", "无法确定", "不能确定", "不确定"].includes(s);
              return Number(s) === w;
            },
            answerDisplay: isTree ? String(w) : "n/a（无法唯一确定）",
            hint: `检查最短路径表的“前驱节点”列：节点 ${a} 与 ${b} 之间是否存在直接的父子关系？若存在，则该边在最短路径树上，其开销等于 <i>D</i>(子节点) − <i>D</i>(父节点)；否则该边未被最短路径树使用，无法唯一确定具体数值。`,
            solution: isTree
              ? `由表可知，节点 <b>${child}</b> 的前驱节点正是 <b>${parent}</b>，说明链路 <b>${lbl}</b> 位于最短路径树上，因此其开销唯一确定为 <i>D</i>(${child}) − <i>D</i>(${parent}) = ${res.dist[child]} − ${res.dist[parent]} = <b>${w}</b>。`
              : `由表可知，节点 <b>${a}</b> 的前驱为 ${res.prev[a] || "无"}、节点 <b>${b}</b> 的前驱为 ${res.prev[b] || "无"}，链路 <b>${lbl}</b> 从未出现在最短路径树中。我们只能推断其开销至少为 |<i>D</i>(${a}) − <i>D</i>(${b})| = ${Math.abs(res.dist[a] - res.dist[b])}，无法唯一确定其具体数值，故填 <b>n/a</b>。`
          };
        });

        return { desc, svg, questions };
      }
    },

    disVector: {
      title: "Bellman-Ford 距离矢量算法",
      hasPreset: true,
      presetLabel: "载入示例原题数据",
      generate(usePreset) {
        const nodes = ["u", "v", "w", "x", "y"];
        let edges;
        if (usePreset) {
          edges = [
            ["u", "v", 4], ["u", "x", 6],
            ["v", "w", 7], ["v", "x", 5],
            ["w", "x", 2], ["w", "y", 3], ["x", "y", 6]
          ];
        } else {
          edges = EDGES5_BASE.map(([a, b]) => [a, b, randInt(1, 10)]);
        }

        const q1Node = usePreset ? "v" : pick(nodes);
        const q2Node = usePreset ? "w" : pick(["u", "v", "w", "y"]);

        // Compute converged shortest distances for q1Node using Dijkstra (equals Bellman-Ford converged state)
        const convRes = runDijkstra(nodes, edges, q1Node);
        const convVec = nodes.map(n => convRes.dist[n]);

        // Compute initial distance vector for q2Node (direct neighbors only, else Infinity)
        const initVec = nodes.map(n => {
          if (n === q2Node) return 0;
          const e = edges.find(([a, b]) => (a === q2Node && b === n) || (b === q2Node && a === n));
          return e ? e[2] : Infinity;
        });

        const fmtVec = (arr) => arr.map(v => v === Infinity ? "x" : String(v)).join(",");
        const fmtVecDisp = (arr) => "(" + arr.map(v => v === Infinity ? "∞" : String(v)).join(", ") + ")";

        const svg = renderGraph5SVG(edges);
        const desc = `考虑下图所示的 5 节点网络（节点为 <b>u, v, w, x, y</b>）及标注的链路开销。各路由器运行分布式 <b>Bellman-Ford 距离矢量（DV）路由选择算法</b>，初始时每个节点仅知道自身到直连邻居的链路开销。`;

        return {
          desc,
          svg,
          questions: [
            {
              prompt: `当距离矢量算法完全收敛后，路由器 <b>${q1Node}</b> 到所有节点 <code>(u, v, w, x, y)</code> 的距离矢量是什么？请按 <code>u,v,w,x,y</code> 顺序用逗号分隔填写（例如 <code>4,0,7,5,10</code>）。`,
              type: "text",
              placeholder: "例如：4,0,7,5,10",
              check: (v) => checkVector(v, convVec),
              answerDisplay: fmtVec(convVec),
              hint: `收敛后，节点 ${q1Node} 到每个目标节点的距离矢量值就是图中从 ${q1Node} 到该目标节点的全局最低开销路径总和（到自身为 0）。`,
              solution: `算法收敛后，路由器 <b>${q1Node}</b> 到 <code>(u, v, w, x, y)</code> 的最低开销距离矢量为 <b>${fmtVecDisp(convVec)}</b>（即 <code>${fmtVec(convVec)}</code>）。各路径分别为：` +
                nodes.map(n => `${q1Node}→${n}: ${n === q1Node ? "0" : formatPath(convRes.prev, q1Node, n) + " (" + convRes.dist[n] + ")"}`).join("；") + "。"
            },
            {
              prompt: `在算法刚刚初始化、尚未与邻居交换任何报文时，路由器 <b>${q2Node}</b> 到所有节点 <code>(u, v, w, x, y)</code> 的初始距离矢量是什么？不可直达的 ∞ 请用 <code>x</code> 表示（例如 <code>x,7,0,2,3</code>）。`,
              type: "text",
              placeholder: "例如：x,7,0,2,3",
              check: (v) => checkVector(v, initVec),
              answerDisplay: fmtVec(initVec),
              hint: `初始化时，路由器 ${q2Node} 到自身的距离为 0，到直接相连邻居的距离为直连链路开销，到所有非直连节点的距离为 ∞（填写 x）。`,
              solution: `初始化时，路由器 <b>${q2Node}</b> 仅知直连链路开销，因此初始距离矢量 <code>(u, v, w, x, y)</code> 为 <b>${fmtVecDisp(initVec)}</b>（填写 <code>${fmtVec(initVec)}</code>）。`
            },
            {
              prompt: `距离矢量路由选择常被称为“好消息传得快”（链路开销减小时迅速收敛）；那么当链路开销大幅增加（坏消息）时，距离矢量算法可能遭遇什么经典问题？`,
              type: "choice",
              choices: [
                "无穷计数问题（Count-to-Infinity）",
                "链路状态洪泛风暴（LS Flooding）",
                "热土豆振荡（Hot-Potato Oscillation）",
                "队头阻塞（Head-of-Line Blocking）"
              ],
              check: (v) => v === "无穷计数问题（Count-to-Infinity）",
              answerDisplay: "无穷计数问题（Count-to-Infinity）",
              hint: "回顾教材 5.2.2 节图 5-7：当链路开销增大时，相邻节点可能互相依赖过时的旧路径形成环路，开销每次迭代仅加 1 缓慢爬升。",
              solution: "当链路开销大幅增加时，距离矢量算法可能出现<b>无穷计数问题（Count-to-Infinity）</b>：相邻路由器互相引用对方的过时最短路径形成路由环路，导致路由开销缓慢递增、极难收敛。"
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
  const pid = params.get("id") || "dij";
  const spec = PROBLEMS[pid] || PROBLEMS.dij;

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
