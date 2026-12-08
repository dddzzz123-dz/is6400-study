/* ==========================================================================
   03 · 演算 (4 LIVE MATHEMATICAL & VISUAL WORKBENCHES)
   1. Decision Tree Pruning & Pessimistic/Validation Error Curve (Sample P3)
   2. Gini & Entropy Split Impurity Calculator (W04 Quiz)
   3. Confusion Matrix, Imbalance & Cost-Sensitive Threshold Lab (W07/W11)
   4. Time Series SMA / SES / AR(1) / Rolling-Origin Forecast Lab (W08/W09/Q5)
   ========================================================================== */

window.SANDBOX_STATE = {
  active: 'tree',
  tree: {
    pruneStep: 0, // 0=Full(6 leaves), 1=Prune D(5 leaves), 2=Prune C(4 leaves), 3=Prune Left-B(3 leaves)
    penaltyW: 1.0
  },
  impurity: {
    c1Pos: 50, c1Neg: 10,
    c2Pos: 0,  c2Neg: 90
  },
  cost: {
    tp: 150, fn: 40,
    fp: 60,  tn: 250,
    cTP: -1, cFN: 100,
    cFP: 1,  cTN: 0,
    pPos: 0.08
  },
  ts: {
    series: [112, 118, 132, 129, 121, 135, 148, 158, 152, 166, 178, 190],
    maWin: 3,
    alpha: 0.3,
    initTrain: 8
  }
};

function switchSandbox(id) {
  window.SANDBOX_STATE.active = id;
  document.querySelectorAll('#sb-switcher .chip').forEach(b => {
    b.classList.toggle('active', b.dataset.sb === id);
  });
  renderSandbox();
}

function resetSandboxPreset() {
  const s = window.SANDBOX_STATE;
  if (s.active === 'tree') {
    s.tree = { pruneStep: 0, penaltyW: 1.0 };
  } else if (s.active === 'impurity') {
    s.impurity = { c1Pos: 50, c1Neg: 10, c2Pos: 0, c2Neg: 90 }; // Official W04 Quiz
  } else if (s.active === 'cost') {
    s.cost = { tp: 150, fn: 40, fp: 60, tn: 250, cTP: -1, cFN: 100, cFP: 1, cTN: 0, pPos: 0.08 }; // Official L6 P85
  } else if (s.active === 'ts') {
    s.ts = { series: [9282, 8938, 9351, 9407, 9248, 9077, 9115, 9230, 9650, 9740], maWin: 3, alpha: 0.2, initTrain: 6 };
  }
  renderSandbox();
}

function randomizeSandbox() {
  const s = window.SANDBOX_STATE;
  const rInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  if (s.active === 'tree') {
    s.tree.penaltyW = [0.5, 1.0, 1.5, 2.0][rInt(0, 3)];
    s.tree.pruneStep = rInt(0, 3);
  } else if (s.active === 'impurity') {
    s.impurity = { c1Pos: rInt(5, 45), c1Neg: rInt(2, 25), c2Pos: rInt(0, 15), c2Neg: rInt(15, 50) };
  } else if (s.active === 'cost') {
    s.cost.tp = rInt(80, 260); s.cost.fn = rInt(10, 70);
    s.cost.fp = rInt(10, 90);  s.cost.tn = rInt(200, 500);
    s.cost.pPos = Number((Math.random() * 0.4 + 0.01).toFixed(2));
  } else if (s.active === 'ts') {
    let cur = rInt(80, 140);
    s.ts.series = Array.from({ length: 10 }, (_, i) => {
      cur = Math.max(20, cur + rInt(-12, 20));
      return cur;
    });
    s.ts.alpha = Number((rInt(1, 8) / 10).toFixed(1));
  }
  renderSandbox();
}

/* ---------------- WORKBENCH 1: DECISION TREE PRUNING ---------------- */
function computeSampleTreeMetrics(W) {
  const train = [
    [0,0,0,0, 4, 0], [0,0,0,1, 0, 1], [0,0,1,0, 0, 1],
    [0,1,0,1, 0, 1], [1,0,1,0, 3, 0], [1,1,0,1, 0, 5]
  ];
  const val = [
    [0,0,0,1, 4, 0], [0,0,1,1, 3, 0], [0,1,0,0, 0, 1],
    [0,1,1,0, 0, 2], [1,0,0,0, 2, 0], [1,0,0,1, 3, 0]
  ];
  const models = [
    {
      step: 0, name: '完整树 Full Tree (不剪枝)', leaves: 6, depth: 5,
      desc: '6 个叶节点：D 分裂保留，完全记住训练集，但在验证集 (0,0,0,1) 与 (0,0,1,1) 上严重误判！',
      fn: (a,b,c,d) => a===0 ? (b===1 ? '-' : (c===1 ? '-' : (d===0 ? '+' : '-'))) : (b===0 ? '+' : '-')
    },
    {
      step: 1, name: '剪枝 ①：剪去节点 D → 叶 (+)', leaves: 5, depth: 4,
      desc: '节点 D 处训练集 (+:4, -:1)，按多数类替换为叶 (+)，叶节点减至 5 个，验证集误判从 7 降至 3。',
      fn: (a,b,c,d) => a===0 ? (b===1 ? '-' : (c===1 ? '-' : '+')) : (b===0 ? '+' : '-')
    },
    {
      step: 2, name: '剪枝 ②：再剪节点 C → 叶 (+) [最优]', leaves: 4, depth: 3,
      desc: '节点 C 处训练集 (+:4, -:2)，按多数类替换为叶 (+)，叶节点减至 4 个（左右子树对称测试 B），验证误差降至 0/15！',
      fn: (a,b,c,d) => a===0 ? (b===1 ? '-' : '+') : (b===0 ? '+' : '-')
    },
    {
      step: 3, name: '剪枝 ③：过度剪去左 B → 叶 (+)', leaves: 3, depth: 2,
      desc: 'A=0 分支训练集 (+:4, -:3)，全判 (+) 后丢失 B=1→(-) 规律，出现欠拟合，验证误差回升至 3/15！',
      fn: (a,b,c,d) => a===0 ? '+' : (b===0 ? '+' : '-')
    }
  ];

  return models.map(m => {
    let eTr = 0, nTr = 0, eVa = 0, nVa = 0;
    train.forEach(([a,b,c,d,pos,neg]) => {
      const p = m.fn(a,b,c,d); nTr += pos + neg; eTr += (p === '+' ? neg : pos);
    });
    val.forEach(([a,b,c,d,pos,neg]) => {
      const p = m.fn(a,b,c,d); nVa += pos + neg; eVa += (p === '+' ? neg : pos);
    });
    const pess = (eTr + W * m.leaves) / nTr;
    return { ...m, eTr, nTr, trRate: eTr / nTr, pess, pessNum: eTr + W * m.leaves, eVa, nVa, vaRate: eVa / nVa };
  });
}

function renderTreeSandbox(host) {
  const st = window.SANDBOX_STATE.tree;
  const rows = computeSampleTreeMetrics(st.penaltyW);
  const cur = rows[st.pruneStep];

  // SVG Tree + SVG U-curve
  const treeSvg = `
  <svg viewBox="0 0 460 255" class="svg-canvas" aria-label="Decision Tree Pruning Diagram">
    <g stroke="currentColor" stroke-width="1.5" fill="none">
      <!-- Root A -->
      <line x1="230" y1="32" x2="135" y2="82" />
      <line x1="230" y1="32" x2="335" y2="82" />
      <!-- Right B always kept -->
      <line x1="335" y1="82" x2="290" y2="138" />
      <line x1="335" y1="82" x2="385" y2="138" />
      ${st.pruneStep < 3 ? `
        <line x1="135" y1="82" x2="88" y2="138" />
        <line x1="135" y1="82" x2="188" y2="138" />
      ` : ''}
      ${st.pruneStep < 2 ? `
        <line x1="88" y1="138" x2="56" y2="192" />
        <line x1="88" y1="138" x2="128" y2="192" />
      ` : ''}
      ${st.pruneStep < 1 ? `
        <line x1="56" y1="192" x2="32" y2="235" />
        <line x1="56" y1="192" x2="86" y2="235" />
      ` : ''}
    </g>
    <!-- Edge labels -->
    <g font-family="IBM Plex Mono, monospace" font-size="11" fill="currentColor">
      <text x="168" y="54">0</text><text x="288" y="54">1</text>
      <text x="302" y="114">0</text><text x="366" y="114">1</text>
      ${st.pruneStep < 3 ? `<text x="98" y="114">0</text><text x="166" y="114">1</text>` : ''}
      ${st.pruneStep < 2 ? `<text x="58" y="168">0</text><text x="113" y="168">1</text>` : ''}
      ${st.pruneStep < 1 ? `<text x="32" y="216">0</text><text x="75" y="216">1</text>` : ''}
    </g>
    <!-- Nodes -->
    <circle cx="230" cy="28" r="17" fill="var(--paper-elev)" stroke="currentColor" stroke-width="2"/>
    <text x="230" y="33" text-anchor="middle" font-weight="700" font-size="13" fill="currentColor">A</text>

    <circle cx="335" cy="82" r="17" fill="var(--paper-elev)" stroke="currentColor" stroke-width="2"/>
    <text x="335" y="87" text-anchor="middle" font-weight="700" font-size="13" fill="currentColor">B</text>
    <rect x="272" y="132" width="36" height="22" fill="var(--forest-soft)" stroke="var(--forest)" stroke-width="1.6"/>
    <text x="290" y="148" text-anchor="middle" font-weight="700" fill="var(--forest)">+</text>
    <rect x="367" y="132" width="36" height="22" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="1.6"/>
    <text x="385" y="148" text-anchor="middle" font-weight="700" fill="var(--signal)">−</text>

    ${st.pruneStep === 3 ? `
      <rect x="113" y="71" width="44" height="24" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
      <text x="135" y="88" text-anchor="middle" font-weight="700" fill="var(--amber)">+ (剪)</text>
    ` : `
      <circle cx="135" cy="82" r="17" fill="var(--paper-elev)" stroke="currentColor" stroke-width="2"/>
      <text x="135" y="87" text-anchor="middle" font-weight="700" font-size="13" fill="currentColor">B</text>
      <rect x="170" y="132" width="36" height="22" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="1.6"/>
      <text x="188" y="148" text-anchor="middle" font-weight="700" fill="var(--signal)">−</text>
    `}

    ${st.pruneStep === 2 ? `
      <rect x="66" y="128" width="44" height="24" fill="var(--forest-soft)" stroke="var(--forest)" stroke-width="2"/>
      <text x="88" y="145" text-anchor="middle" font-weight="700" fill="var(--forest)">+ (优)</text>
    ` : st.pruneStep < 2 ? `
      <circle cx="88" cy="138" r="17" fill="var(--paper-elev)" stroke="currentColor" stroke-width="2"/>
      <text x="88" y="143" text-anchor="middle" font-weight="700" font-size="13" fill="currentColor">C</text>
      <rect x="110" y="184" width="36" height="22" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="1.6"/>
      <text x="128" y="200" text-anchor="middle" font-weight="700" fill="var(--signal)">−</text>
    ` : ''}

    ${st.pruneStep === 1 ? `
      <rect x="34" y="182" width="44" height="24" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>
      <text x="56" y="199" text-anchor="middle" font-weight="700" fill="var(--amber)">+ (剪)</text>
    ` : st.pruneStep === 0 ? `
      <circle cx="56" cy="192" r="16" fill="var(--paper-elev)" stroke="currentColor" stroke-width="2"/>
      <text x="56" y="197" text-anchor="middle" font-weight="700" font-size="13" fill="currentColor">D</text>
      <rect x="14" y="227" width="36" height="21" fill="var(--forest-soft)" stroke="var(--forest)" stroke-width="1.6"/>
      <text x="32" y="242" text-anchor="middle" font-weight="700" fill="var(--forest)">+</text>
      <rect x="68" y="227" width="36" height="21" fill="var(--signal-soft)" stroke="var(--signal)" stroke-width="1.6"/>
      <text x="86" y="242" text-anchor="middle" font-weight="700" fill="var(--signal)">−</text>
    ` : ''}
  </svg>`;

  // Plot error vs complexity (leaves 3 -> 4 -> 5 -> 6)
  const ordered = [...rows].sort((a,b) => a.leaves - b.leaves);
  const xPos = k => 60 + (k - 3) * 110;
  const yPos = r => 185 - Math.min(r, 0.75) * 200;
  const poly = key => ordered.map(m => `${xPos(m.leaves)},${yPos(m[key])}`).join(' ');

  const curveSvg = `
  <svg viewBox="0 0 450 220" class="svg-canvas" aria-label="Complexity vs Error Curve">
    <line x1="50" y1="185" x2="415" y2="185" stroke="currentColor" stroke-width="1.2"/>
    <line x1="50" y1="25"  x2="50"  y2="185" stroke="currentColor" stroke-width="1.2"/>
    <polyline points="${poly('trRate')}" fill="none" stroke="var(--cobalt)" stroke-width="2.5"/>
    <polyline points="${poly('vaRate')}" fill="none" stroke="var(--signal)" stroke-width="2.5"/>
    <polyline points="${poly('pess')}"   fill="none" stroke="var(--amber)" stroke-width="2" stroke-dasharray="5,4"/>
    ${ordered.map(m => `
      <circle cx="${xPos(m.leaves)}" cy="${yPos(m.trRate)}" r="${m.step===st.pruneStep?6:4}" fill="var(--cobalt)"/>
      <circle cx="${xPos(m.leaves)}" cy="${yPos(m.vaRate)}" r="${m.step===st.pruneStep?6:4}" fill="var(--signal)"/>
      <text x="${xPos(m.leaves)}" y="204" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="currentColor">k=${m.leaves}</text>
    `).join('')}
    <g font-family="IBM Plex Mono" font-size="10.5" fill="currentColor">
      <text x="62" y="34" fill="var(--cobalt)">● Train Error (单调降)</text>
      <text x="205" y="34" fill="var(--signal)">● Validation Error (U型谷底 k=4)</text>
      <text x="62" y="50" fill="var(--amber)">-- Pessimistic (W=${st.penaltyW})</text>
    </g>
  </svg>`;

  host.innerHTML = `
    <div class="sb-grid">
      <div class="sb-panel">
        <h3>Sample Final Problem 3 · 自底向上剪枝交互台</h3>
        <p class="sb-sub">点击不同剪枝层级或调节叶节点惩罚 $W$，实时观察叶节点数 $k$、训练误差、悲观误差与验证误差的消长。</p>
        <div class="ctrl-row">
          <div class="filter-chips">
            ${rows.map(r => `<button class="chip ${r.step===st.pruneStep?'active':''}" onclick="window.SANDBOX_STATE.tree.pruneStep=${r.step};renderSandbox()">k=${r.leaves}叶 · ${r.step===0?'完整树':'剪枝'+r.step}</button>`).join('')}
          </div>
          <label>惩罚 W:
            <input type="number" step="0.5" min="0" max="5" class="num-inp" value="${st.penaltyW}" onchange="window.SANDBOX_STATE.tree.penaltyW=parseFloat(this.value||1);renderSandbox()" />
          </label>
        </div>
        ${treeSvg}
        <div class="pitfall-box" style="margin-top:10px;">
          <strong>当前结构说明：</strong> ${cur.desc}
        </div>
      </div>

      <div class="sb-panel">
        <h3>模型复杂度 vs 泛化误差 (Bias–Variance U-Curve)</h3>
        <p class="sb-sub">公式：$e_{\\text{gen}}(T) = (E_{\\text{train}} + W \\cdot k) / N_{\\text{train}}$，训练集 $N_{\\text{train}}=15$，验证集 $N_{\\text{val}}=15$。</p>
        <div class="kpi-strip">
          <div class="kpi-cell">
            <div class="kpi-lbl">Training Error</div>
            <div class="kpi-num">${(cur.trRate*100).toFixed(1)}%</div>
            <div class="kpi-formula">${cur.eTr} / ${cur.nTr}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-lbl">Pessimistic (W=${st.penaltyW})</div>
            <div class="kpi-num">${(cur.pess*100).toFixed(1)}%</div>
            <div class="kpi-formula">(${cur.eTr} + ${st.penaltyW}×${cur.leaves}) / ${cur.nTr}</div>
          </div>
          <div class="kpi-cell ${cur.eVa===0?'optimal':(cur.eVa>=6?'warn':'')}">
            <div class="kpi-lbl">Validation Error</div>
            <div class="kpi-num">${(cur.vaRate*100).toFixed(1)}%</div>
            <div class="kpi-formula">${cur.eVa} / ${cur.nVa}</div>
          </div>
        </div>
        ${curveSvg}
        <table class="spec-table">
          <thead><tr><th>树模型</th><th>叶节点 k</th><th>Train Err</th><th>Pessimistic</th><th>Val Err</th></tr></thead>
          <tbody>
            ${rows.map(r => `<tr style="${r.step===st.pruneStep?'font-weight:700;background:var(--paper-tint);':''}">
              <td>${r.name}</td><td>${r.leaves}</td>
              <td>${r.eTr}/15 (${(r.trRate*100).toFixed(1)}%)</td>
              <td>${r.pessNum}/15 (${(r.pess*100).toFixed(1)}%)</td>
              <td>${r.eVa}/15 (${(r.vaRate*100).toFixed(1)}%)</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ---------------- WORKBENCH 2: GINI & ENTROPY CALCULATOR ---------------- */
function renderImpuritySandbox(host) {
  const s = window.SANDBOX_STATE.impurity;
  const pPos = s.c1Pos + s.c2Pos;
  const pNeg = s.c1Neg + s.c2Neg;
  const n1 = s.c1Pos + s.c1Neg;
  const n2 = s.c2Pos + s.c2Neg;
  const n = n1 + n2;

  const gini = (a, b) => {
    const tot = a + b;
    if (tot === 0) return 0;
    return 1 - Math.pow(a/tot, 2) - Math.pow(b/tot, 2);
  };
  const ent = (a, b) => {
    const tot = a + b;
    if (tot === 0) return 0;
    const f = x => x <= 0 ? 0 : -(x/tot) * Math.log2(x/tot);
    return f(a) + f(b);
  };

  const gParent = gini(pPos, pNeg);
  const g1 = gini(s.c1Pos, s.c1Neg);
  const g2 = gini(s.c2Pos, s.c2Neg);
  const gSplit = n > 0 ? (n1/n)*g1 + (n2/n)*g2 : 0;

  const hParent = ent(pPos, pNeg);
  const h1 = ent(s.c1Pos, s.c1Neg);
  const h2 = ent(s.c2Pos, s.c2Neg);
  const hSplit = n > 0 ? (n1/n)*h1 + (n2/n)*h2 : 0;
  const infoGain = hParent - hSplit;

  host.innerHTML = `
    <div class="sb-grid">
      <div class="sb-panel">
        <h3>子节点类别分布输入（默认还原 W04 In-Class Quiz）</h3>
        <p class="sb-sub"></p>
        <table class="spec-table">
          <thead><tr><th>节点</th><th>Class + (Setosa)</th><th>Class − (Non-Setosa)</th><th>合计 $n_i$</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Child 1 (Set 1)</strong></td>
              <td><input type="number" min="0" class="num-inp" value="${s.c1Pos}" oninput="window.SANDBOX_STATE.impurity.c1Pos=+this.value||0;renderSandbox()"/></td>
              <td><input type="number" min="0" class="num-inp" value="${s.c1Neg}" oninput="window.SANDBOX_STATE.impurity.c1Neg=+this.value||0;renderSandbox()"/></td>
              <td class="mono-val">${n1}</td>
            </tr>
            <tr>
              <td><strong>Child 2 (Set 2)</strong></td>
              <td><input type="number" min="0" class="num-inp" value="${s.c2Pos}" oninput="window.SANDBOX_STATE.impurity.c2Pos=+this.value||0;renderSandbox()"/></td>
              <td><input type="number" min="0" class="num-inp" value="${s.c2Neg}" oninput="window.SANDBOX_STATE.impurity.c2Neg=+this.value||0;renderSandbox()"/></td>
              <td class="mono-val">${n2}</td>
            </tr>
            <tr style="background:var(--paper-tint);font-weight:700;">
              <td>Parent 汇总</td><td>${pPos}</td><td>${pNeg}</td><td class="mono-val">${n}</td>
            </tr>
          </tbody>
        </table>
        <div class="kpi-strip">
          <div class="kpi-cell">
            <div class="kpi-lbl">Parent Gini</div>
            <div class="kpi-num">${gParent.toFixed(4)}</div>
          </div>
          <div class="kpi-cell optimal">
            <div class="kpi-lbl">Weighted Gini_split ↓</div>
            <div class="kpi-num">${gSplit.toFixed(4)}</div>
            <div class="kpi-formula">ΔGini = ${(gParent - gSplit).toFixed(4)}</div>
          </div>
          <div class="kpi-cell optimal">
            <div class="kpi-lbl">Information Gain ↑</div>
            <div class="kpi-num">${infoGain.toFixed(4)}</div>
            <div class="kpi-formula">H(p)=${hParent.toFixed(3)} → ${hSplit.toFixed(3)}</div>
          </div>
        </div>
      </div>

      <div class="sb-panel">
        <h3>分步计算过程</h3>
        <p class="sb-sub"></p>
        <div class="atom-formula" style="margin-bottom:10px;">
          <strong>Step 1 · 单节点 Gini：</strong><br/>
          $\\text{Gini}(t_1) = 1 - (${s.c1Pos}/${n1||1})^2 - (${s.c1Neg}/${n1||1})^2 = ${g1.toFixed(4)}$<br/>
          $\\text{Gini}(t_2) = 1 - (${s.c2Pos}/${n2||1})^2 - (${s.c2Neg}/${n2||1})^2 = ${g2.toFixed(4)}$
        </div>
        <div class="atom-formula" style="margin-bottom:10px;">
          <strong>Step 2 · 加权分裂 Gini（CART 选最小）：</strong><br/>
          $\\text{Gini}_{\\text{split}} = \\frac{${n1}}{${n||1}}\\times ${g1.toFixed(4)} + \\frac{${n2}}{${n||1}}\\times ${g2.toFixed(4)} = \\mathbf{${gSplit.toFixed(4)}}$
        </div>
        <div class="atom-formula">
          <strong>Step 3 · 信息熵与信息增益（ID3/C4.5 选最大）：</strong><br/>
          $H(\\text{parent}) = ${hParent.toFixed(4)}, \\quad H(t_1) = ${h1.toFixed(4)}, \\quad H(t_2) = ${h2.toFixed(4)}$<br/>
          $\\text{Gain} = ${hParent.toFixed(4)} - \\left(\\frac{${n1}}{${n||1}}\\times ${h1.toFixed(4)} + \\frac{${n2}}{${n||1}}\\times ${h2.toFixed(4)}\\right) = \\mathbf{${infoGain.toFixed(4)}}$
        </div>
      </div>
    </div>
  `;
}

/* ---------------- WORKBENCH 3: CONFUSION MATRIX & COST MATRIX ---------------- */
function renderCostSandbox(host) {
  const c = window.SANDBOX_STATE.cost;
  const tot = c.tp + c.fn + c.fp + c.tn || 1;
  const acc = (c.tp + c.tn) / tot;
  const prec = c.tp / ((c.tp + c.fp) || 1);
  const rec = c.tp / ((c.tp + c.fn) || 1);
  const f1 = (prec + rec) > 0 ? (2 * prec * rec) / (prec + rec) : 0;
  const fpr = c.fp / ((c.fp + c.tn) || 1);
  const totalCost = c.tp*c.cTP + c.fn*c.cFN + c.fp*c.cFP + c.tn*c.cTN;

  const pNeg = 1 - c.pPos;
  const expCostPos = c.pPos * c.cTP + pNeg * c.cFP;
  const expCostNeg = c.pPos * c.cFN + pNeg * c.cTN;
  const denom = (c.cFP - c.cTN) + (c.cFN - c.cTP);
  const optThresh = denom > 0 ? (c.cFP - c.cTN) / denom : 0.5;

  host.innerHTML = `
    <div class="sb-grid">
      <div class="sb-panel">
        <h3>混淆矩阵 &amp; 代价矩阵 $C(\\text{Actual}, \\text{Pred})$（默认还原 L6 Slide 85）</h3>
        <p class="sb-sub"></p>
        <table class="spec-table">
          <thead><tr><th>Actual \\ Predicted</th><th>Pred + (Yes)</th><th>Pred − (No)</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Actual + (Fraud)</strong></td>
              <td>TP (a): <input type="number" class="num-inp" value="${c.tp}" oninput="window.SANDBOX_STATE.cost.tp=+this.value||0;renderSandbox()"/>
                  <br/><small>Cost C(+,+):</small> <input type="number" class="num-inp" value="${c.cTP}" oninput="window.SANDBOX_STATE.cost.cTP=+this.value||0;renderSandbox()"/></td>
              <td>FN (b · 漏报): <input type="number" class="num-inp" value="${c.fn}" oninput="window.SANDBOX_STATE.cost.fn=+this.value||0;renderSandbox()"/>
                  <br/><small>Cost C(+,−):</small> <input type="number" class="num-inp" value="${c.cFN}" oninput="window.SANDBOX_STATE.cost.cFN=+this.value||0;renderSandbox()"/></td>
            </tr>
            <tr>
              <td><strong>Actual − (Normal)</strong></td>
              <td>FP (c · 误报): <input type="number" class="num-inp" value="${c.fp}" oninput="window.SANDBOX_STATE.cost.fp=+this.value||0;renderSandbox()"/>
                  <br/><small>Cost C(−,+):</small> <input type="number" class="num-inp" value="${c.cFP}" oninput="window.SANDBOX_STATE.cost.cFP=+this.value||0;renderSandbox()"/></td>
              <td>TN (d): <input type="number" class="num-inp" value="${c.tn}" oninput="window.SANDBOX_STATE.cost.tn=+this.value||0;renderSandbox()"/>
                  <br/><small>Cost C(−,−):</small> <input type="number" class="num-inp" value="${c.cTN}" oninput="window.SANDBOX_STATE.cost.cTN=+this.value||0;renderSandbox()"/></td>
            </tr>
          </tbody>
        </table>
        <div class="kpi-strip">
          <div class="kpi-cell"><div class="kpi-lbl">Accuracy</div><div class="kpi-num">${(acc*100).toFixed(2)}%</div></div>
          <div class="kpi-cell"><div class="kpi-lbl">Precision</div><div class="kpi-num">${(prec*100).toFixed(2)}%</div></div>
          <div class="kpi-cell optimal"><div class="kpi-lbl">Recall (TPR)</div><div class="kpi-num">${(rec*100).toFixed(2)}%</div><div class="kpi-formula">FPR=${(fpr*100).toFixed(1)}%</div></div>
          <div class="kpi-cell"><div class="kpi-lbl">F1-Measure</div><div class="kpi-num">${f1.toFixed(4)}</div></div>
          <div class="kpi-cell warn"><div class="kpi-lbl">Total Cost</div><div class="kpi-num">${totalCost}</div></div>
        </div>
      </div>

      <div class="sb-panel">
        <h3>单样本代价敏感分类决策 (L6 Slide 88)</h3>
        <p class="sb-sub">当模型输出某笔交易欺诈概率 $p(+|x)$ 时，不按 0.5 切分，而选期望代价更小的类别！</p>
        <div class="ctrl-row">
          <label>预测正类概率 $p(+|x)$:
            <input type="number" step="0.01" min="0" max="1" class="num-inp" value="${c.pPos}" oninput="window.SANDBOX_STATE.cost.pPos=Math.min(1,Math.max(0,+this.value||0));renderSandbox()"/>
          </label>
          <span class="mono-stat">理论最优概率阈值 $p^* = ${(optThresh*100).toFixed(2)}\\%$</span>
        </div>
        <div class="atom-formula" style="margin-bottom:10px;">
          $\\text{Cost}(+) = p(+|x)C(+,+) + p(-|x)C(-,+) = ${c.pPos}\\times(${c.cTP}) + ${pNeg.toFixed(2)}\\times(${c.cFP}) = \\mathbf{${expCostPos.toFixed(3)}}$<br/>
          $\\text{Cost}(-) = p(+|x)C(+,-) + p(-|x)C(-,-) = ${c.pPos}\\times(${c.cFN}) + ${pNeg.toFixed(2)}\\times(${c.cTN}) = \\mathbf{${expCostNeg.toFixed(3)}}$
        </div>
        <div class="pitfall-box">
          <strong>决策结论：</strong> 因为 $\\text{Cost}(${expCostPos <= expCostNeg ? '+' : '-'}) = ${Math.min(expCostPos, expCostNeg).toFixed(3)}$ 更小，即使 $p(+|x)=${c.pPos}$，也应将该样本判为 <strong>Class ${expCostPos <= expCostNeg ? '+ (拦截审查)' : '− (正常放行)'}</strong>！
        </div>
      </div>
    </div>
  `;
}

/* ---------------- WORKBENCH 4: TIME SERIES SMOOTHING & ROLLING ---------------- */
function renderTsSandbox(host) {
  const ts = window.SANDBOX_STATE.ts;
  const y = ts.series;
  const n = y.length;
  const m = Math.max(1, Math.min(n - 1, ts.maWin));
  const a = ts.alpha;

  // SMA & SES 1-step-ahead forecasts
  const sma = Array(n).fill(null);
  for (let t = m; t < n; t++) {
    let sum = 0;
    for (let k = 1; k <= m; k++) sum += y[t - k];
    sma[t] = sum / m;
  }
  let nextSma = 0;
  for (let k = 0; k < m; k++) nextSma += y[n - 1 - k];
  nextSma /= m;

  const ses = Array(n).fill(null);
  let L = y[0]; // L1 = Y1 (Slide 24 convention: F2 = L1 = Y1)
  for (let t = 1; t < n; t++) {
    ses[t] = L;
    L = (1 - a) * L + a * y[t];
  }
  const nextSes = L;

  // Rolling validation errors from t = initTrain .. n-1
  const t0 = Math.max(m, Math.min(n - 1, ts.initTrain));
  const calcRmse = arr => {
    const errs = [];
    for (let t = t0; t < n; t++) if (arr[t] !== null) errs.push(y[t] - arr[t]);
    if (!errs.length) return 0;
    return Math.sqrt(errs.reduce((s, e) => s + e*e, 0) / errs.length);
  };
  const rmseSma = calcRmse(sma);
  const rmseSes = calcRmse(ses);

  // SVG Chart
  const minY = Math.min(...y) * 0.96;
  const maxY = Math.max(...y) * 1.04 || 1;
  const px = i => 45 + (i / n) * 365;
  const py = v => 180 - ((v - minY) / (maxY - minY || 1)) * 145;
  const linePts = arr => arr.map((v, i) => v === null ? null : `${px(i)},${py(v)}`).filter(Boolean).join(' ');

  host.innerHTML = `
    <div class="sb-grid">
      <div class="sb-panel">
        <h3>SMA / SES 手算核对 &amp; 滚动一步预测窗口 (W08 Quiz &amp; Sample Q5)</h3>
        <p class="sb-sub">约定（L8 Slide 24）：$L_1 = Y_1$，$F_{t+1} = L_t = L_{t-1} + \\alpha(Y_t - L_{t-1})$。竖虚线右侧为 Rolling Validation 区。</p>
        <div class="ctrl-row">
          <label>序列 (逗号分隔):
            <input type="text" class="lab-input" style="width:320px;font-family:var(--font-mono);" value="${y.join(', ')}"
              onchange="window.SANDBOX_STATE.ts.series=this.value.split(',').map(v=>parseFloat(v.trim())).filter(v=>!isNaN(v));renderSandbox()"/>
          </label>
        </div>
        <div class="ctrl-row">
          <label>SMA 窗口 $m$: <input type="number" min="1" max="8" class="num-inp" value="${m}" onchange="window.SANDBOX_STATE.ts.maWin=+this.value||3;renderSandbox()"/></label>
          <label>SES $\\alpha$: <input type="number" step="0.05" min="0.05" max="0.95" class="num-inp" value="${a}" onchange="window.SANDBOX_STATE.ts.alpha=+this.value||0.2;renderSandbox()"/></label>
          <label>滚动验证起点 $T_0$: <input type="number" min="2" max="${n-1}" class="num-inp" value="${t0}" onchange="window.SANDBOX_STATE.ts.initTrain=+this.value||6;renderSandbox()"/></label>
        </div>
        <svg viewBox="0 0 450 210" class="svg-canvas">
          <line x1="${px(t0)}" y1="20" x2="${px(t0)}" y2="185" stroke="var(--ink-dim)" stroke-dasharray="4,3"/>
          <text x="${px(t0)+4}" y="32" font-family="IBM Plex Mono" font-size="10" fill="var(--ink-dim)">Rolling Val →</text>
          <polyline points="${linePts(y)}" fill="none" stroke="currentColor" stroke-width="2.2"/>
          <polyline points="${linePts(sma)}" fill="none" stroke="var(--cobalt)" stroke-width="2"/>
          <polyline points="${linePts(ses)}" fill="none" stroke="var(--signal)" stroke-width="2"/>
          ${y.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="3.5" fill="currentColor"/>`).join('')}
          <circle cx="${px(n)}" cy="${py(nextSes)}" r="5" fill="var(--signal)"/>
          <g font-family="IBM Plex Mono" font-size="10">
            <text x="50" y="198" fill="currentColor">● Actual Y_t</text>
            <text x="155" y="198" fill="var(--cobalt)">— SMA(${m})</text>
            <text x="255" y="198" fill="var(--signal)">— SES(α=${a}) → F_{n+1}=${nextSes.toFixed(2)}</text>
          </g>
        </svg>
        <div class="kpi-strip">
          <div class="kpi-cell"><div class="kpi-lbl">下一期 SMA(${m}) 预测</div><div class="kpi-num">${nextSma.toFixed(2)}</div></div>
          <div class="kpi-cell"><div class="kpi-lbl">下一期 SES($\\alpha$=${a}) 预测</div><div class="kpi-num">${nextSes.toFixed(2)}</div></div>
          <div class="kpi-cell ${rmseSma <= rmseSes ? 'optimal':''}"><div class="kpi-lbl">Rolling RMSE (SMA)</div><div class="kpi-num">${rmseSma.toFixed(2)}</div></div>
          <div class="kpi-cell ${rmseSes < rmseSma ? 'optimal':''}"><div class="kpi-lbl">Rolling RMSE (SES)</div><div class="kpi-num">${rmseSes.toFixed(2)}</div></div>
        </div>
      </div>

      <div class="sb-panel">
        <h3>逐期递推与一阶差分明细表</h3>
        <p class="sb-sub">可直接对照手算每一期 $D\\_Y_t = Y_t - Y_{t-1}$、SMA 与 SES 预测残差 $e_t$。</p>
        <div style="max-height:365px;overflow-y:auto;">
          <table class="spec-table">
            <thead><tr><th>t</th><th>Actual $Y_t$</th><th>差分 $\\Delta Y_t$</th><th>SMA(${m}) $\\hat{Y}_t$</th><th>SES($\\alpha$=${a}) $\\hat{Y}_t$</th><th>分区</th></tr></thead>
            <tbody>
              ${y.map((v, i) => `
                <tr style="${i >= t0 ? 'background:var(--amber-soft);' : ''}">
                  <td class="mono-val">${i + 1}</td>
                  <td class="mono-val">${v.toFixed(2)}</td>
                  <td class="mono-val">${i === 0 ? '—' : (v - y[i-1]).toFixed(2)}</td>
                  <td class="mono-val">${sma[i] === null ? '—' : sma[i].toFixed(2)}</td>
                  <td class="mono-val">${ses[i] === null ? '—' : ses[i].toFixed(2)}</td>
                  <td class="mono-dim">${i >= t0 ? 'Rolling Val' : 'History'}</td>
                </tr>
              `).join('')}
              <tr style="font-weight:700;background:var(--forest-soft);">
                <td class="mono-val">${n + 1} (Forecast)</td>
                <td>?</td><td>—</td>
                <td class="mono-val">${nextSma.toFixed(2)}</td>
                <td class="mono-val">${nextSes.toFixed(2)}</td>
                <td>Next-step</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderSandboxById(type, hostId) {
  const host = document.getElementById(hostId || 'sandbox-stage');
  if (!host) return;
  window.SANDBOX_STATE.active = type;
  if (type === 'tree') renderTreeSandbox(host);
  else if (type === 'impurity') renderImpuritySandbox(host);
  else if (type === 'cost') renderCostSandbox(host);
  else if (type === 'ts') renderTsSandbox(host);
  if (window.renderMathInPage) window.renderMathInPage(host);
}

function renderSandbox() {
  // Re-render either standalone or inline chapter lab host
  const inlineHost = document.getElementById('chapter-inline-lab');
  if (inlineHost && inlineHost.dataset.labType) {
    renderSandboxById(inlineHost.dataset.labType, 'chapter-inline-lab');
    return;
  }
  const host = document.getElementById('sandbox-stage');
  if (!host) return;
  renderSandboxById(window.SANDBOX_STATE.active, 'sandbox-stage');
}
window.renderSandboxById = renderSandboxById;
