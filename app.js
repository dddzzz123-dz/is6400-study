/* ==========================================================================
   MACINTOSH HD : HYPERCARD 6400 — MAIN CONTROLLER (app.js)
   1. 脉络 & 讲义 (First! 4-Stage Pipeline Roadmap + W01-W11 Chapters +
      Embedded Chapter Algorithm Calculators + Chapter Handwritten Code +
      Chapter Quick-Practice Jump)
   2. 公式 & 代码大全 (Sorted strictly by Chapter W01 -> W11; filterable by
      Formula Only / Handwritten Code Only / Both; A4 Print Ready)
   3. 刷题 (32 Chapter-aligned Hand-Calc / Handwritten-Code / Concept Drills)
   4. 真题 (Official Sample Final + 100-pt Mock Exam A + Strategy & Datasets)
   ========================================================================== */

const STORAGE_KEY = 'is6400_macos9_state_v2';

const DEFAULT_STATE = {
  theme: 'light',
  lang: 'bi',
  scale: 1.0,
  zoomed: false,
  activeTab: 'lectures',   // Lectures & Roadmap FIRST!
  currentChapter: 'MAP',   // Start right on the 1-Page Course Roadmap!
  pdfOpen: false,
  pdfPage: 1,
  lecDone: {},
  codexMode: 'both',       // 'both' | 'formula' | 'code'
  drillFilter: { type: 'all', week: 'all' },
  currentDrillIdx: 0,
  drillResults: {},
  drillPdfOpen: false,
  drillPdfPath: '',
  drillPdfWeek: '',
  drillPdfPage: 1,
  examPaper: 'sample',
  examPdfOpen: false,
  examPdfPage: 1,
  examDrafts: {},
  examRevealed: {},
  freeNote: '',
  clips: [],
  highlights: [],
  wordbook: [],
  inspOpen: true,
  inspPinned: true,
  inspTab: 'concepts',
  seenGuide: false
};

const CHAPTER_INLINE_LABS = {
  W04: { type: 'impurity', title: '计算器 · Gini 与信息熵分裂' },
  W07: { type: 'cost',     title: '计算器 · 混淆矩阵与代价敏感决策' },
  W08: { type: 'ts',       title: '计算器 · SMA / SES 递推' },
  W09: { type: 'ts',       title: '计算器 · 一阶差分与滚动预测' },
  W11: { type: 'tree',     title: '计算器 · 决策树剪枝与悲观误差' }
};

const PIPELINE_STAGES = [
  {
    id: 'S1',
    title: 'I. 数据探索与特征工程',
    weeks: ['W01', 'W03', 'W04']
  },
  {
    id: 'S2',
    title: 'II. 无监督学习',
    weeks: ['W05']
  },
  {
    id: 'S3',
    title: 'III. 有监督学习与时间序列 / 深度学习',
    weeks: ['W02', 'W07', 'W08', 'W09', 'W10']
  },
  {
    id: 'S4',
    title: 'IV. 模型评估与选择',
    weeks: ['W11']
  }
];

const CHAPTER_ORDER_WEEKS = ['W01', 'W02', 'W03', 'W04', 'W05', 'W07', 'W08', 'W09', 'W10', 'W11'];

let STATE = loadState();
let timerHandle = null;
let timerSeconds = 120 * 60;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      drillFilter: { ...DEFAULT_STATE.drillFilter, ...(parsed.drillFilter || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  } catch (e) {
    console.warn('Save failed:', e);
  }
}

function escHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtRich(s) {
  if (!s) return '';
  return String(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, (_, c) => `<code class="inline-code">${c.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`);
}

let _glossaryRegex = null;
function getGlossaryRegex() {
  if (_glossaryRegex !== null) return _glossaryRegex;
  const keys = Object.keys(window.IS6400_GLOSSARY || {})
    .filter(k => k.length >= 3 && /^[a-z0-9][a-z0-9\-\s/+]*$/i.test(k))
    .sort((a, b) => b.length - a.length);
  if (!keys.length) { _glossaryRegex = false; return false; }
  const escaped = keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  _glossaryRegex = new RegExp(`(?<![A-Za-z0-9-])(${escaped.join('|')})(?![A-Za-z0-9-+])`, 'gi');
  return _glossaryRegex;
}

function fmtRichTerms(s) {
  const html = fmtRich(s);
  const re = getGlossaryRegex();
  if (!re) return html;
  // Split around <pre>, <code>, HTML tags, and KaTeX $...$ / $$...$$ so only prose is decorated
  const parts = html.split(/(<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<[^>]+>|\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g);
  return parts.map((seg, i) => {
    if (i % 2 === 1 || !seg) return seg;
    return seg.replace(re, match => {
      const key = match.toLowerCase();
      return `<span class="g-term" data-term="${escHtml(key)}" onclick="inspectTerm('${escHtml(key)}', event)">${match}</span>`;
    });
  }).join('');
}

function escWithTerms(s) {
  return fmtRichTerms(escHtml(s));
}

function renderMathInPage(el) {
  if (typeof renderMathInElement === 'function') {
    try {
      renderMathInElement(el || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch (e) {
      console.warn('KaTeX warning:', e);
    }
  }
}
window.renderMathInPage = renderMathInPage;

const SAMPLE_FINAL_PDF = 'resources/slides/Sample_Final.pdf';

function getWeekPdfPath(weekCode) {
  const lec = (window.LECTURES_DATA || []).find(l => l.id === weekCode);
  return lec ? lec.pdf : '';
}

function unmountHost(hostId) {
  const host = document.getElementById(hostId);
  if (host) host.innerHTML = '';
}

function unmountPdfIframe() {
  unmountHost('pdf-frame-host');
}

function unmountInactivePdfIframes(activeTab) {
  if (activeTab !== 'lectures') unmountHost('pdf-frame-host');
  if (activeTab !== 'drills') unmountHost('drill-pdf-host');
  if (activeTab !== 'exams') unmountHost('exam-pdf-host');
}

/* ==========================================================================
   MAC OS 9 APPEARANCE, EXAM COUNTDOWN & WINDOW CONTROLS
   IS6400 Final Exam: 2026-12-15 18:30–20:30 HKT (UTC+8)
   ========================================================================== */
const EXAM_START_MS = Date.parse('2026-12-15T18:30:00+08:00');
const EXAM_END_MS   = Date.parse('2026-12-15T20:30:00+08:00');

function updateExamCountdown() {
  const el = document.getElementById('exam-countdown');
  if (!el) return;
  const now = Date.now();
  if (now < EXAM_START_MS) {
    const diffSec = Math.max(0, Math.floor((EXAM_START_MS - now) / 1000));
    const days = Math.floor(diffSec / 86400);
    const hrs  = String(Math.floor((diffSec % 86400) / 3600)).padStart(2, '0');
    const mins = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const secs = String(diffSec % 60).padStart(2, '0');
    el.classList.toggle('urgent', diffSec < 48 * 3600);
    const spanTxt = days > 0 ? `${days}天 ${hrs}:${mins}:${secs}` : `${hrs}:${mins}:${secs}`;
    el.innerHTML = `<span class="mm-cd-date">12/15 18:30 · </span>距考试 ${spanTxt}`;
  } else if (now <= EXAM_END_MS) {
    const leftSec = Math.max(0, Math.floor((EXAM_END_MS - now) / 1000));
    const hrs  = String(Math.floor(leftSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((leftSec % 3600) / 60)).padStart(2, '0');
    const secs = String(leftSec % 60).padStart(2, '0');
    el.classList.add('urgent');
    el.textContent = `考试中 · ${hrs}:${mins}:${secs}`;
  } else {
    el.classList.remove('urgent');
    el.textContent = '12/15 笔试已结束';
  }
}

function applyAppearance() {
  const theme = STATE.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-lang', STATE.lang);
  document.documentElement.style.setProperty('--scale', STATE.scale);
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.textContent = theme === 'dark' ? '浅色' : '深色';
    themeBtn.classList.toggle('active', theme === 'dark');
  }
  const fs = document.getElementById('fs-indicator');
  if (fs) fs.textContent = Math.round(STATE.scale * 100) + '%';
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.langBtn === STATE.lang);
  });
  const isFs = Boolean(document.fullscreenElement) || Boolean(STATE.zoomed);
  document.querySelector('.mac-workspace')?.classList.toggle('zoomed', isFs);
  document.body.classList.toggle('focus-fullscreen', isFs);
  const fsBtn = document.getElementById('fs-toggle-btn');
  if (fsBtn) {
    fsBtn.textContent = isFs ? '退出全屏' : '全屏';
    fsBtn.classList.toggle('active', isFs);
  }
}

function toggleTheme() {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyAppearance();
}

function toggleFullScreen() {
  if (document.fullscreenElement) {
    STATE.zoomed = false;
    saveState();
    document.exitFullscreen().catch(() => {}).finally(applyAppearance);
  } else if (document.documentElement.requestFullscreen) {
    STATE.zoomed = true;
    saveState();
    document.documentElement.requestFullscreen().then(applyAppearance).catch(() => {
      // Fallback to CSS focus maximize if browser blocks fullscreen API
      applyAppearance();
    });
  } else {
    STATE.zoomed = !STATE.zoomed;
    saveState();
    applyAppearance();
  }
}

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) {
    STATE.zoomed = false;
    saveState();
  }
  applyAppearance();
});

function toggleZoomMode() {
  toggleFullScreen();
}

function setLang(lang) {
  STATE.lang = lang;
  saveState();
  applyAppearance();
}

function stepFont(dir) {
  STATE.scale = Math.min(1.35, Math.max(0.85, Number((STATE.scale + dir * 0.05).toFixed(2))));
  saveState();
  applyAppearance();
}

function resetFont() {
  STATE.scale = 1.0;
  saveState();
  applyAppearance();
}

function switchTab(tab) {
  STATE.activeTab = tab;
  saveState();
  unmountInactivePdfIframes(tab);

  document.querySelectorAll('.mm-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.mac-pane').forEach(p => p.classList.toggle('active', p.id === `pane-${tab}`));

  const titles = {
    lectures: 'IS6400 · 讲义（非官方复习站）',
    codex:    'IS6400 · 公式 & 代码 W01–W11（非官方复习站）',
    drills:   'IS6400 · 题库（非官方复习站）',
    exams:    'IS6400 · 真题（非官方复习站）'
  };
  const titleEl = document.getElementById('win-title-text');
  if (titleEl) titleEl.textContent = titles[tab] || titles.lectures;

  if (tab === 'lectures') renderLectures();
  else if (tab === 'codex') renderCodex();
  else if (tab === 'drills') renderDrills();
  else if (tab === 'exams') renderExams();
  syncInspectorLayout();
  renderInspector();
}

function copyCodeText(btn, encoded) {
  const txt = decodeURIComponent(encoded);
  navigator.clipboard.writeText(txt).then(() => {
    const old = btn.textContent;
    btn.textContent = '已复制';
    setTimeout(() => { btn.textContent = old; }, 1000);
  });
}

/* ==========================================================================
   VIEW 1 · 脉络 & 讲义 (ROADMAP + W01-W11 + INLINE ALGO + CHAPTER FORMULAS/CODE)
   ========================================================================== */
function getFinderNavSequence() {
  // Logical pipeline sequence starting with MAP
  const seq = ['MAP'];
  PIPELINE_STAGES.forEach(s => s.weeks.forEach(w => seq.push(w)));
  return seq;
}

function selectChapter(chapId) {
  STATE.currentChapter = chapId;
  STATE.pdfPage = 1;
  if (chapId === 'MAP') STATE.pdfOpen = false;
  saveState();
  if (STATE.activeTab !== 'lectures') switchTab('lectures');
  else renderLectures();
}

function jumpToLectureAtSlide(weekCode, page) {
  STATE.currentChapter = weekCode;
  STATE.pdfOpen = true;
  STATE.pdfPage = Math.max(1, parseInt(page, 10) || 1);
  saveState();
  if (STATE.activeTab !== 'lectures') switchTab('lectures');
  else renderLectures();
}

function jumpToWeek(weekCode) {
  selectChapter(weekCode);
}

function stepChapter(dir) {
  const seq = getFinderNavSequence();
  const idx = Math.max(0, seq.indexOf(STATE.currentChapter));
  const next = (idx + dir + seq.length) % seq.length;
  selectChapter(seq[next]);
}

function toggleRail() {
  document.getElementById('lec-rail')?.classList.toggle('collapsed');
}

function toggleLectureDone() {
  if (STATE.currentChapter === 'MAP') return;
  STATE.lecDone[STATE.currentChapter] = !STATE.lecDone[STATE.currentChapter];
  saveState();
  renderLectures();
}

function togglePdfPane() {
  if (STATE.currentChapter === 'MAP') return;
  STATE.pdfOpen = !STATE.pdfOpen;
  saveState();
  syncPdfPaneUI();
}

function closePdfPane() {
  STATE.pdfOpen = false;
  saveState();
  syncPdfPaneUI();
}

function openSlideAt(page) {
  const p = Math.max(1, parseInt(page, 10) || 1);
  // If already open on this exact slide, clicking it again toggles it closed
  if (STATE.pdfOpen && STATE.pdfPage === p) {
    closePdfPane();
    return;
  }
  STATE.pdfOpen = true;
  STATE.pdfPage = p;
  saveState();
  syncPdfPaneUI(true);
}

function syncPdfPaneUI(forceReloadPage) {
  const pdfBtn = document.getElementById('pdf-toggle-btn');
  const dual = document.getElementById('lec-dual');
  const dock = document.getElementById('pdf-dock');
  if (!dual || !dock) return;

  if (pdfBtn) {
    pdfBtn.classList.toggle('active', STATE.pdfOpen);
    pdfBtn.textContent = STATE.pdfOpen ? '收起 PDF' : 'PDF';
  }
  dual.classList.toggle('with-pdf', STATE.pdfOpen);
  dock.classList.toggle('hidden', !STATE.pdfOpen);

  // Highlight active Slide # button without resetting left lecture scrollTop!
  document.querySelectorAll('[data-slide-btn]').forEach(btn => {
    const sp = parseInt(btn.getAttribute('data-slide-btn'), 10);
    btn.classList.toggle('active', STATE.pdfOpen && sp === STATE.pdfPage);
  });

  if (STATE.pdfOpen && STATE.activeTab === 'lectures' && STATE.currentChapter !== 'MAP') {
    const lec = window.LECTURES_DATA.find(l => l.id === STATE.currentChapter);
    if (lec) updatePdfFrame(lec.pdf, STATE.pdfPage, forceReloadPage);
  } else {
    unmountPdfIframe();
  }
  syncInspectorLayout();
}

function jumpToChapterDrills(weekCode) {
  STATE.drillFilter.week = weekCode;
  STATE.drillFilter.type = 'all';
  STATE.currentDrillIdx = 0;
  saveState();
  const sel = document.getElementById('drill-week-sel');
  if (sel) sel.value = weekCode;
  document.querySelectorAll('#drill-type-bar .mac-bevel-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.dtype === 'all');
  });
  switchTab('drills');
}

function jumpToChapterCodex(weekCode) {
  STATE.activeTab = 'codex';
  switchTab('codex');
  const sel = document.getElementById('codex-week-sel');
  if (sel) {
    sel.value = weekCode;
    renderCodex();
  }
}

function renderRoadmapCard() {
  const lecMap = Object.fromEntries(window.LECTURES_DATA.map(l => [l.id, l]));
  const oneLiners = {
    W01: 'CRISP-DM · DataFrame · NumPy 矩阵转置与求和',
    W03: '属性类型 (NOIR) · 缺失值与 IQR · 关联规则 (Support / Confidence / Lift)',
    W04: 'Gini / Entropy · Filter (SelectKBest) vs Wrapper (SFS / RFE) · PCA',
    W05: 'K-Means · Bisecting K-Means · 层次聚类 Linkage · DBSCAN',
    W02: '多元线性回归 · 哑变量 · 梯度下降 · Ridge (L2) / Lasso (L1)',
    W07: '决策树 · Bagging / RF / AdaBoost / Stacking · SVM · 代价矩阵',
    W08: 'SMA · SES · Holt / Holt-Winters (ETS) · 线性与指数趋势回归',
    W09: 'Box-Cox · 去季节与差分 · KPSS · PACF/ACF 定阶 · ARIMA / SARIMA',
    W10: '感知机与 XOR · 激活函数 · RNN / LSTM · CNN',
    W11: 'MAE / RMSE / ROC · 悲观误差剪枝 · K-Fold / Nested CV · 滚动预测 · A/B 测试'
  };

  return `
    <div class="unofficial-banner">
      <div class="ub-top">
        <span class="ub-title">⚠ 非官方复习站：个人结合 AI 整理，与 CityU 及课程团队无关；内容与参考答案以 Canvas 原始课件与官方通知为准。</span>
        <button class="mac-bevel-btn xs" onclick="startGuide(0)">? 使用指引</button>
      </div>
    </div>

    <div class="hc-card">
      <div class="lec-sec-hdr">
        <h2>课程目录</h2>
        <span class="mono-sm">W01–W11</span>
      </div>

      <div class="roadmap-grid">
        ${PIPELINE_STAGES.map(st => `
          <div class="rm-stage">
            <div class="rm-stage-hdr">
              <span>${escHtml(st.title)}</span>
              <span class="mono-sm">${st.weeks.join(' · ')}</span>
            </div>
            <div class="rm-cards">
              ${st.weeks.map(w => {
                const l = lecMap[w];
                return `
                  <button class="rm-node" onclick="selectChapter('${w}')">
                    <div class="rm-node-top">
                      <span class="rm-w">${w}</span>
                      <span class="mono-sm" style="color:var(--ink-dim);">${escHtml(l.titleEn)}</span>
                    </div>
                    <div class="rm-node-title">${escHtml(l.titleZh)}</div>
                    <div class="rm-node-q">${escHtml(oneLiners[w] || '')}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="hc-card">
      <div class="lec-sec-hdr">
        <h2>问题 — 方法索引</h2>
      </div>
      <table class="decision-table">
        <thead>
          <tr><th>任务 / 数据特征</th><th>方法</th><th>核心公式 / 函数</th><th>章节</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>缺失值、偏态分布离群点</td>
            <td><code>dropna</code> / 插补；IQR 边界</td>
            <td><code>isna().sum()</code> · <code>quantile([0.25, 0.75])</code></td>
            <td><button class="mac-link-btn" onclick="selectChapter('W03')">W03</button></td>
          </tr>
          <tr>
            <td>交易项集关联分析</td>
            <td>Support · Confidence · Lift</td>
            <td>$\\text{Lift} = c(X\\to Y)/s(Y)$</td>
            <td><button class="mac-link-btn" onclick="selectChapter('W03')">W03</button></td>
          </tr>
          <tr>
            <td>特征子集选择 / 线性降维</td>
            <td>Filter · Wrapper · PCA</td>
            <td>$\\text{Gini}_{\\text{split}}$ · <code>SelectKBest</code> · <code>RFE</code> · <code>PCA</code></td>
            <td><button class="mac-link-btn" onclick="selectChapter('W04')">W04</button></td>
          </tr>
          <tr>
            <td>无标签聚类（球状 / 非凸 / 含噪声）</td>
            <td>K-Means · Bisecting · Hierarchical · DBSCAN</td>
            <td><code>Single</code>(弯月) · <code>Ward</code>(球状) · <code>labels_ == -1</code></td>
            <td><button class="mac-link-btn" onclick="selectChapter('W05')">W05</button></td>
          </tr>
          <tr>
            <td>连续变量预测与正则化</td>
            <td>OLS ($k-1$ 哑变量) · Ridge · Lasso</td>
            <td>$\\theta \\leftarrow \\theta - \\eta\\nabla J$ · <code>Ridge(alpha=...)</code></td>
            <td><button class="mac-link-btn" onclick="selectChapter('W02')">W02</button></td>
          </tr>
          <tr>
            <td>离散分类与类别不平衡</td>
            <td>Decision Tree · RF / AdaBoost / Stacking · SVM</td>
            <td><code>DecisionTreeClassifier(max_depth=8)</code> · $\\sum f(i,j)C(i,j)$</td>
            <td><button class="mac-link-btn" onclick="selectChapter('W07')">W07</button></td>
          </tr>
          <tr>
            <td>时间序列预测</td>
            <td>SMA / SES / ETS · 差分平稳化 + ARIMA / SARIMA</td>
            <td>$L_t = L_{t-1}+\\alpha(Y_t-L_{t-1})$ · <code>ARIMA(y, order=(p,d,q))</code></td>
            <td><button class="mac-link-btn" onclick="selectChapter('W08')">W08</button> · <button class="mac-link-btn" onclick="selectChapter('W09')">W09</button></td>
          </tr>
          <tr>
            <td>序列 / 图像 / 文本深度学习</td>
            <td>MLP · RNN / LSTM · CNN</td>
            <td><code>ReLU</code> / <code>Softmax</code> · <code>Conv → Pool → Flatten → FC</code></td>
            <td><button class="mac-link-btn" onclick="selectChapter('W10')">W10</button></td>
          </tr>
          <tr>
            <td>泛化评估、树剪枝与上线实验</td>
            <td>悲观误差剪枝 · K-Fold / Nested CV · 滚动预测 · A/B 测试</td>
            <td>$e_{\\text{gen}}=(E_{\\text{train}}+Wk)/N_{\\text{train}}$ · <code>GridSearchCV</code></td>
            <td><button class="mac-link-btn" onclick="selectChapter('W11')">W11</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderLectures() {
  const rail = document.getElementById('lec-list');
  const content = document.getElementById('lec-content');
  if (!rail || !content) return;

  const lecMap = Object.fromEntries(window.LECTURES_DATA.map(l => [l.id, l]));
  const doneCount = window.LECTURES_DATA.filter(l => STATE.lecDone[l.id]).length;
  const statEl = document.getElementById('lec-done-stat');
  if (statEl) statEl.textContent = `${doneCount}/${window.LECTURES_DATA.length}`;

  let railHtml = `
    <button class="finder-row roadmap-row ${STATE.currentChapter === 'MAP' ? 'active' : ''}" onclick="selectChapter('MAP')">
      <span class="fr-code">00</span>
      <span class="fr-body">
        <span class="fr-title">课程目录</span>
      </span>
    </button>
  `;

  PIPELINE_STAGES.forEach(st => {
    railHtml += `<div class="finder-stage-hdr">${escHtml(st.title)}</div>`;
    st.weeks.forEach(w => {
      const l = lecMap[w];
      if (!l) return;
      const active = STATE.currentChapter === w ? 'active' : '';
      const check = STATE.lecDone[w] ? '✓' : '';
      railHtml += `
        <button class="finder-row ${active}" onclick="selectChapter('${w}')">
          <span class="fr-code">${l.code}</span>
          <span class="fr-body">
            <span class="fr-title">${escHtml(l.titleZh)}</span>
          </span>
          <span class="fr-check">${check}</span>
        </button>
      `;
    });
  });
  rail.innerHTML = railHtml;

  const actionsWrap = document.getElementById('lec-chapter-actions');
  const crumb = document.getElementById('lec-crumb-text');
  const dual = document.getElementById('lec-dual');
  const dock = document.getElementById('pdf-dock');

  // CASE A: Course Directory
  if (STATE.currentChapter === 'MAP') {
    if (actionsWrap) actionsWrap.style.visibility = 'hidden';
    if (crumb) crumb.textContent = '课程目录';
    dual.classList.remove('with-pdf');
    dock.classList.add('hidden');
    unmountPdfIframe();
    content.innerHTML = renderRoadmapCard();
    renderMathInPage(content);
    applyUserMarks(content);
    syncInspectorLayout();
    renderInspector();
    return;
  }

  // CASE B: Specific Chapter W01..W11
  if (actionsWrap) actionsWrap.style.visibility = 'visible';
  const lec = lecMap[STATE.currentChapter] || window.LECTURES_DATA[0];
  if (crumb) crumb.textContent = `${lec.code} · ${lec.titleZh}`;

  const markBtn = document.getElementById('lec-mark-btn');
  const isDone = !!STATE.lecDone[lec.id];
  markBtn.textContent = isDone ? '☑ 已完成' : '☐ 已完成';
  markBtn.classList.toggle('active', isDone);

  const pdfBtn = document.getElementById('pdf-toggle-btn');
  pdfBtn.classList.toggle('active', STATE.pdfOpen);
  pdfBtn.textContent = STATE.pdfOpen ? '收起 PDF' : 'PDF';
  dual.classList.toggle('with-pdf', STATE.pdfOpen);
  dock.classList.toggle('hidden', !STATE.pdfOpen);

  if (STATE.pdfOpen && STATE.activeTab === 'lectures') {
    updatePdfFrame(lec.pdf, STATE.pdfPage, false);
  } else {
    unmountPdfIframe();
  }

  // Find which pipeline stage this chapter sits in
  const stageObj = PIPELINE_STAGES.find(s => s.weeks.includes(lec.id));
  const chapterSpecs = (window.ATOM_CARDS || []).filter(a => a.week === lec.id);
  const chapterDrillCount = (window.DRILLS_DATA || []).filter(q => q.week === lec.id).length;
  const inlineLab = CHAPTER_INLINE_LABS[lec.id];

  content.innerHTML = `
    <div class="hc-card">
      <div class="hc-title-block">
        <div class="hc-kicker">
          <span>${lec.code} · ${escHtml(stageObj ? stageObj.title : lec.stage)}</span>
        </div>
        <h1 class="lang-zh">${escWithTerms(lec.titleZh)}</h1>
        <div class="hc-subtitle lang-en">${escWithTerms(lec.titleEn)}</div>
      </div>

      ${lec.sections.map(sec => `
        <div style="margin-bottom:20px;">
          <div class="lec-sec-hdr">
            <h2>
              <span class="lang-zh">${escWithTerms(sec.titleZh)}</span><span class="lang-zh lang-en"> · </span><span class="lang-en">${escWithTerms(sec.titleEn)}</span>
            </h2>
            ${sec.slide ? `<button class="mac-bevel-btn xs ${STATE.pdfOpen && STATE.pdfPage === sec.slide ? 'active' : ''}" data-slide-btn="${sec.slide}" onclick="openSlideAt(${sec.slide})">Slide #${sec.slide}</button>` : ''}
          </div>
          ${(sec.paragraphs || []).map(p => `
            <div class="bi-p">
              <div class="bi-en lang-en">${fmtRichTerms(p.en)}</div>
              <div class="bi-zh lang-zh">${fmtRichTerms(p.zh)}</div>
            </div>
          `).join('')}
          ${sec.formula ? `<div class="atom-formula">${sec.formula}</div>` : ''}
          ${sec.table ? `
            <table class="spec-table">
              <thead><tr>${sec.table.headers.map(h => `<th>${fmtRichTerms(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${sec.table.rows.map(r => `<tr>${r.map(cell => `<td>${fmtRichTerms(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          ` : ''}
          ${(sec.worked ? (Array.isArray(sec.worked) ? sec.worked : [sec.worked]) : []).map(we => `
            <div class="worked-box">
              <div class="worked-hdr">
                <span class="worked-badge"><span class="lang-zh">手算步骤</span><span class="lang-en lang-zh"> · </span><span class="lang-en">Worked Example</span></span>
                <span><span class="lang-zh">${escWithTerms(we.titleZh)}</span><span class="lang-zh lang-en"> · </span><span class="lang-en">${escWithTerms(we.titleEn)}</span></span>
              </div>
              ${we.img ? `
                <div class="we-slide-fig">
                  <img src="${escHtml(we.img)}" alt="${escHtml(we.imgCaption || we.titleZh || '')}" loading="lazy" onclick="window.open('${escHtml(we.img)}','_blank','noopener')" title="点击新窗口放大查看原版 PPT 截图" />
                  <div class="we-slide-cap">
                    <span>${escHtml(we.imgCaption || '官方原版 PPT 截图（点击放大）')}</span>
                    ${we.imgSlide ? `<button class="mac-bevel-btn xs" onclick="openSlideAt(${we.imgSlide})">定位原 PDF #${we.imgSlide}</button>` : ''}
                  </div>
                </div>
              ` : ''}
              ${(we.givenZh || we.givenEn) ? `
                <div class="worked-given">
                  ${we.givenZh ? `<div class="lang-zh"><span class="worked-given-tag">已知：</span>${fmtRichTerms(we.givenZh)}</div>` : ''}
                  ${we.givenEn ? `<div class="lang-en"><span class="worked-given-tag">Given:</span>${fmtRichTerms(we.givenEn)}</div>` : ''}
                </div>
              ` : ''}
              <div class="worked-steps">
                ${(we.steps || []).map((st, idx) => `
                  <div class="worked-step">
                    <span class="ws-num">${idx + 1}</span>
                    <div class="ws-body">
                      <div class="ws-lbl">
                        <span class="lang-zh">${fmtRichTerms(st.zh)}</span>${st.en ? `<span class="lang-zh lang-en"> · </span><span class="lang-en">${fmtRichTerms(st.en)}</span>` : ''}
                      </div>
                      ${st.math ? `<div class="ws-math">${st.math}</div>` : ''}
                      ${(st.noteZh || st.noteEn) ? `
                        <div class="ws-note">
                          ${st.noteZh ? `<span class="lang-zh">${fmtRichTerms(st.noteZh)}</span>` : ''}${st.noteZh && st.noteEn ? `<span class="lang-zh lang-en"> · </span>` : ''}${st.noteEn ? `<span class="lang-en">${fmtRichTerms(st.noteEn)}</span>` : ''}
                        </div>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
              ${(we.resultZh || we.resultEn) ? `
                <div class="worked-res">
                  ${we.resultZh ? `<div class="lang-zh"><strong>结论：</strong>${fmtRichTerms(we.resultZh)}</div>` : ''}
                  ${we.resultEn ? `<div class="lang-en"><strong>Result:</strong> ${fmtRichTerms(we.resultEn)}</div>` : ''}
                </div>
              ` : ''}
            </div>
          `).join('')}
          ${sec.code ? `
            <div class="atom-code-wrap" style="margin-top:8px;">
              <button class="copy-code-btn" onclick="copyCodeText(this, '${encodeURIComponent(sec.code)}')">复制</button>
              <pre>${escHtml(sec.code)}</pre>
            </div>
          ` : ''}
          ${sec.pitfall ? `<div class="pitfall-box"><strong>注：</strong>${fmtRichTerms(sec.pitfall)}</div>` : ''}
        </div>
      `).join('')}
    </div>

    ${inlineLab ? `
      <div class="inline-lab-card">
        <div class="inline-lab-hdr">
          <h3>${escHtml(inlineLab.title)}</h3>
          <div class="tb-group">
            <button class="mac-bevel-btn xs" onclick="window.SANDBOX_STATE.active='${inlineLab.type}';randomizeSandbox()">随机参数</button>
            <button class="mac-bevel-btn xs" onclick="window.SANDBOX_STATE.active='${inlineLab.type}';resetSandboxPreset()">默认参数</button>
          </div>
        </div>
        <div id="chapter-inline-lab" data-lab-type="${inlineLab.type}"></div>
      </div>
    ` : ''}

    ${chapterSpecs.length ? `
      <div class="hc-card">
        <div class="lec-sec-hdr">
          <h2>${lec.code} 公式与代码</h2>
          <div class="tb-group">
            ${chapterDrillCount ? `<button class="mac-bevel-btn xs" onclick="jumpToChapterDrills('${lec.id}')">本章练习 (${chapterDrillCount})</button>` : ''}
          </div>
        </div>
        ${chapterSpecs.map(sp => `
          <div class="codex-entry" style="padding:10px 0;">
            <div class="ce-top">
              <span class="ce-title">${escWithTerms(sp.titleZh)} <span class="lang-en" style="font-weight:400;color:var(--ink-dim);">(${escWithTerms(sp.titleEn)})</span></span>
            </div>
            <div class="ce-cols">
              <div class="atom-formula" style="margin:0;">${sp.formula}</div>
              <div class="atom-code-wrap">
                <button class="copy-code-btn" onclick="copyCodeText(this, '${encodeURIComponent(sp.code)}')">复制</button>
                <pre>${escHtml(sp.code)}</pre>
              </div>
            </div>
            <div class="ce-note">${fmtRichTerms(sp.cueZh)}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}
  `;

  if (inlineLab && window.renderSandboxById) {
    window.renderSandboxById(inlineLab.type, 'chapter-inline-lab');
  }
  renderMathInPage(content);
  applyUserMarks(content);
  content.scrollTop = 0;
  syncInspectorLayout();
  if (STATE.inspTab === 'concepts') renderInspector();
}

let _pdfNavNonce = 0;
function mountPdfViewer({ hostId, frameId, nameId, inputId, extId, pdfPath, page, forceReload }) {
  const host = document.getElementById(hostId);
  const nameEl = document.getElementById(nameId);
  const inp = document.getElementById(inputId);
  const ext = document.getElementById(extId);
  if (!host || !pdfPath) return;
  const p = Math.max(1, parseInt(page, 10) || 1);
  if (nameEl) nameEl.textContent = `${pdfPath.split('/').pop()} · P.${p}`;
  if (inp) inp.value = p;
  if (ext) ext.href = `${pdfPath}#page=${p}`;

  const key = `${pdfPath}#${p}`;
  const existing = document.getElementById(frameId);
  if (!forceReload && existing && existing.getAttribute('data-key') === key) {
    return;
  }

  _pdfNavNonce += 1;
  const freshSrc = `${pdfPath}?nav=${_pdfNavNonce}#page=${p}&view=FitH`;
  host.innerHTML = `<iframe id="${escHtml(frameId)}" class="pdf-iframe" data-key="${escHtml(key)}" src="${escHtml(freshSrc)}" title="PDF Preview"></iframe>`;
}

function updatePdfFrame(pdfPath, page, forceReload) {
  mountPdfViewer({
    hostId: 'pdf-frame-host',
    frameId: 'pdf-frame',
    nameId: 'pdf-name',
    inputId: 'pdf-page-input',
    extId: 'pdf-ext-link',
    pdfPath,
    page,
    forceReload
  });
}

function jumpPdfPage(val) {
  const p = Math.max(1, parseInt(val, 10) || 1);
  STATE.pdfPage = p;
  saveState();
  syncPdfPaneUI(true);
}

function stepPdfPage(dir) {
  jumpPdfPage((STATE.pdfPage || 1) + dir);
}

/* ==========================================================================
   VIEW 2 · 公式 & 手写代码大全 (STRICTLY ORGANIZED BY CHAPTER W01 -> W11)
   ========================================================================== */
function setCodexMode(mode) {
  STATE.codexMode = mode;
  saveState();
  document.querySelectorAll('#codex-mode-bar .mac-bevel-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cmode === mode);
  });
  renderCodex();
}

function renderCodex() {
  const host = document.getElementById('codex-container');
  if (!host) return;
  const weekFilter = document.getElementById('codex-week-sel')?.value || 'all';
  const q = (document.getElementById('codex-search')?.value || '').trim().toLowerCase();
  const mode = STATE.codexMode || 'both';

  const lecMap = Object.fromEntries(window.LECTURES_DATA.map(l => [l.id, l]));
  let html = `<div class="codex-wrap">`;
  let totalMatched = 0;

  CHAPTER_ORDER_WEEKS.forEach(w => {
    if (weekFilter !== 'all' && weekFilter !== w) return;
    const lec = lecMap[w];
    const items = (window.ATOM_CARDS || []).filter(c => {
      if (c.week !== w) return false;
      if (!q) return true;
      const hay = `${c.week} ${c.titleEn} ${c.titleZh} ${c.formula} ${c.code} ${c.cueEn} ${c.cueZh}`.toLowerCase();
      return hay.includes(q);
    });
    if (!items.length) return;
    totalMatched += items.length;

    html += `
      <section class="codex-chap-box">
        <div class="codex-chap-hdr">
          <h2>
            <span class="chap-pill">${w}</span>
            <span>${escWithTerms(lec ? lec.titleZh : w)}</span>
            <span class="lang-en" style="font-weight:400;font-size:0.84rem;color:var(--ink-2);">· ${escWithTerms(lec ? lec.titleEn : '')}</span>
          </h2>
          <button class="mac-bevel-btn xs" onclick="selectChapter('${w}')">打开本章讲义 ↗</button>
        </div>

        ${items.map(it => `
          <div class="codex-entry">
            <div class="ce-top">
              <span class="ce-title">
                <span class="lang-zh">${escWithTerms(it.titleZh)}</span>
                <span class="lang-en"> · ${escWithTerms(it.titleEn)}</span>
              </span>
              <span class="mono-sm" style="color:var(--ink-dim);">${escHtml(it.outputEx)}</span>
            </div>
            <div class="ce-cols ${mode !== 'both' ? 'single-col' : ''}">
              ${mode !== 'code' ? `<div class="atom-formula" style="margin:0;">${it.formula}</div>` : ''}
              ${mode !== 'formula' ? `
                <div class="atom-code-wrap">
                  <button class="copy-code-btn" onclick="copyCodeText(this, '${encodeURIComponent(it.code)}')">复制</button>
                  <pre>${escHtml(it.code)}</pre>
                </div>
              ` : ''}
            </div>
            <div class="ce-note">
              <div class="lang-zh" style="color:var(--ink);">${fmtRichTerms(it.cueZh)}</div>
              <div class="lang-en" style="color:var(--ink);">${fmtRichTerms(it.cueEn)}</div>
            </div>
          </div>
        `).join('')}
      </section>
    `;
  });

  if (!totalMatched) {
    html += `<div class="hc-card"><p>未搜到匹配的公式或代码，请尝试搜索如 <code>ARIMA</code>、<code>Gini</code>、<code>Ridge</code>、<code>max_depth</code>、<code>DBSCAN</code>。</p></div>`;
  }

  html += `</div>`;
  host.innerHTML = html;
  renderMathInPage(host);
  applyUserMarks(host);
  syncExamPdfPaneUI(false);
}

/* ==========================================================================
   VIEW 3 · 刷题 (32 MULTI-MODAL DRILLS)
   ========================================================================== */
function getFilteredDrills() {
  return window.DRILLS_DATA.filter(q => {
    const f = STATE.drillFilter;
    if (f.week !== 'all' && q.week !== f.week) return false;
    if (f.type === 'wrong') return STATE.drillResults[q.id]?.status === 'wrong';
    if (f.type !== 'all' && q.type !== f.type) return false;
    return true;
  });
}

function setDrillFilter(key, val) {
  STATE.drillFilter[key] = val;
  STATE.currentDrillIdx = 0;
  if (STATE.drillPdfOpen) syncDrillPdfTargetToCurrent();
  saveState();
  if (key === 'type') {
    document.querySelectorAll('#drill-type-bar .mac-bevel-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.dtype === val);
    });
  }
  renderDrills();
}

function syncDrillPdfTargetToCurrent() {
  const list = getFilteredDrills();
  if (!list.length) return;
  const idx = STATE.currentDrillIdx >= list.length ? 0 : STATE.currentDrillIdx;
  const q = list[idx];
  if (!q) return;
  const w = q.slideWeek || q.week;
  const pdfPath = getWeekPdfPath(w);
  if (pdfPath) {
    STATE.drillPdfPath = pdfPath;
    STATE.drillPdfWeek = w;
    STATE.drillPdfPage = q.slidePage || 1;
  }
}

function openDrillSourceSlide(qid) {
  const q = window.DRILLS_DATA.find(x => x.id === qid);
  if (!q) return;
  const w = q.slideWeek || q.week;
  const pdfPath = getWeekPdfPath(w);
  const page = Math.max(1, parseInt(q.slidePage, 10) || 1);
  if (!pdfPath) return;

  if (STATE.drillPdfOpen && STATE.drillPdfPath === pdfPath && STATE.drillPdfPage === page) {
    closeDrillPdfPane();
    return;
  }
  STATE.drillPdfOpen = true;
  STATE.drillPdfPath = pdfPath;
  STATE.drillPdfWeek = w;
  STATE.drillPdfPage = page;
  saveState();
  syncDrillPdfPaneUI(true);
}

function openDrillSamplePage(page) {
  const p = Math.max(1, parseInt(page, 10) || 1);
  if (STATE.drillPdfOpen && STATE.drillPdfPath === SAMPLE_FINAL_PDF && STATE.drillPdfPage === p) {
    closeDrillPdfPane();
    return;
  }
  STATE.drillPdfOpen = true;
  STATE.drillPdfPath = SAMPLE_FINAL_PDF;
  STATE.drillPdfWeek = '';
  STATE.drillPdfPage = p;
  saveState();
  syncDrillPdfPaneUI(true);
}

function closeDrillPdfPane() {
  STATE.drillPdfOpen = false;
  saveState();
  syncDrillPdfPaneUI(false);
}

function jumpDrillPdfPage(val) {
  const p = Math.max(1, parseInt(val, 10) || 1);
  STATE.drillPdfPage = p;
  saveState();
  syncDrillPdfPaneUI(true);
}

function stepDrillPdfPage(dir) {
  jumpDrillPdfPage((STATE.drillPdfPage || 1) + dir);
}

function jumpFromDrillPdfToLecture() {
  if (STATE.drillPdfWeek) {
    jumpToLectureAtSlide(STATE.drillPdfWeek, STATE.drillPdfPage || 1);
  } else {
    STATE.examPaper = 'sample';
    STATE.examPdfOpen = true;
    STATE.examPdfPage = STATE.drillPdfPage || 1;
    saveState();
    switchTab('exams');
  }
}

function syncDrillPdfPaneUI(forceReload) {
  const dual = document.getElementById('drill-dual');
  const dock = document.getElementById('drill-pdf-dock');
  const gotoBtn = document.getElementById('drill-goto-lec-btn');
  if (!dual || !dock) return;

  if (STATE.drillPdfOpen && !STATE.drillPdfPath) {
    syncDrillPdfTargetToCurrent();
  }
  const isOpen = Boolean(STATE.drillPdfOpen && STATE.drillPdfPath);
  dual.classList.toggle('with-pdf', isOpen);
  dock.classList.toggle('hidden', !isOpen);

  if (gotoBtn) {
    gotoBtn.textContent = STATE.drillPdfWeek ? `${STATE.drillPdfWeek} 讲义 ↗` : '真题页 ↗';
  }

  // Sync active highlight on current drill card source buttons without re-rendering inputs
  const list = getFilteredDrills();
  const q = list[STATE.currentDrillIdx];
  if (q) {
    const qPdf = getWeekPdfPath(q.slideWeek || q.week);
    const slideBtn = document.querySelector('[data-drill-src="slide"]');
    if (slideBtn) {
      slideBtn.classList.toggle('active', isOpen && STATE.drillPdfPath === qPdf && STATE.drillPdfPage === (q.slidePage || 1));
    }
    const sampleBtn = document.querySelector('[data-drill-src="sample"]');
    if (sampleBtn) {
      sampleBtn.classList.toggle('active', isOpen && STATE.drillPdfPath === SAMPLE_FINAL_PDF && STATE.drillPdfPage === q.samplePage);
    }
  }

  if (isOpen && STATE.activeTab === 'drills') {
    mountPdfViewer({
      hostId: 'drill-pdf-host',
      frameId: 'drill-pdf-frame',
      nameId: 'drill-pdf-name',
      inputId: 'drill-pdf-page-input',
      extId: 'drill-pdf-ext-link',
      pdfPath: STATE.drillPdfPath,
      page: STATE.drillPdfPage || 1,
      forceReload
    });
  } else {
    unmountHost('drill-pdf-host');
  }
  syncInspectorLayout();
}

function updateGlobalDrillBadge() {
  const total = window.DRILLS_DATA.length;
  const solved = window.DRILLS_DATA.filter(q => STATE.drillResults[q.id]?.status === 'solved').length;
  const wrong = window.DRILLS_DATA.filter(q => STATE.drillResults[q.id]?.status === 'wrong').length;
  const pill = document.getElementById('hdr-drill-stat');
  if (pill) pill.textContent = `${solved}/${total}`;
  const bar = document.getElementById('drill-score-bar');
  if (bar) bar.textContent = `已对 ${solved} · 错题 ${wrong} · 待做 ${total - solved}`;
}

function renderDrills() {
  updateGlobalDrillBadge();
  // Always keep dropdown & type buttons synced with persisted STATE.drillFilter
  const weekSel = document.getElementById('drill-week-sel');
  if (weekSel && weekSel.value !== (STATE.drillFilter.week || 'all')) {
    weekSel.value = STATE.drillFilter.week || 'all';
  }
  document.querySelectorAll('#drill-type-bar .mac-bevel-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.dtype === (STATE.drillFilter.type || 'all'));
  });
  const matrix = document.getElementById('drill-matrix');
  const stage = document.getElementById('drill-stage');
  if (!matrix || !stage) return;

  const list = getFilteredDrills();
  const listTitle = document.querySelector('#pane-drills .matrix-hdr span');
  if (listTitle) {
    listTitle.innerHTML = (STATE.drillFilter.week && STATE.drillFilter.week !== 'all')
      ? `题卡 (${STATE.drillFilter.week}) <button class="mac-bevel-btn xs" style="margin-left:4px;" onclick="setDrillFilter('week','all')">看全部 32 题</button>`
      : `题卡列表 (${list.length})`;
  }
  if (!list.length) {
    matrix.innerHTML = '';
    stage.innerHTML = `<div class="q-card"><p>当前筛选下暂无题目。</p></div>`;
    unmountHost('drill-pdf-host');
    document.getElementById('drill-dual')?.classList.remove('with-pdf');
    document.getElementById('drill-pdf-dock')?.classList.add('hidden');
    return;
  }

  if (STATE.currentDrillIdx >= list.length) STATE.currentDrillIdx = 0;
  const q = list[STATE.currentDrillIdx];
  const res = STATE.drillResults[q.id];

  matrix.innerHTML = list.map((item, idx) => {
    const st = STATE.drillResults[item.id]?.status || '';
    const cur = idx === STATE.currentDrillIdx ? 'current' : '';
    return `<button class="q-cell ${st} ${cur}" onclick="selectDrill(${idx})">${item.id}</button>`;
  }).join('');

  const typeLabel = q.type === 'calc' ? '手算题' : (q.type === 'code' ? '手写代码' : '概念题');
  const qWeek = q.slideWeek || q.week;
  const qPage = q.slidePage || 1;
  const qPdf = getWeekPdfPath(qWeek);
  const isSlideActive = Boolean(STATE.drillPdfOpen && STATE.drillPdfPath === qPdf && STATE.drillPdfPage === qPage);
  const isSampleActive = Boolean(q.samplePage && STATE.drillPdfOpen && STATE.drillPdfPath === SAMPLE_FINAL_PDF && STATE.drillPdfPage === q.samplePage);

  let interactionHtml = '';
  if (q.type === 'mcq') {
    const keys = ['A', 'B', 'C', 'D'];
    interactionHtml = `
      <div class="mcq-list">
        ${q.options.map((opt, oi) => {
          let cls = '';
          if (res) {
            if (oi === q.correct) cls = 'correct';
            else if (oi === res.userAns) cls = 'incorrect';
          }
          return `
            <button class="mcq-opt ${cls}" onclick="submitMcq('${q.id}', ${oi})">
              <span class="opt-key">[${keys[oi]}]</span>
              <span>${fmtRich(opt)}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  } else if (q.type === 'calc') {
    const prevVal = res?.userAns ?? '';
    interactionHtml = `
      <div class="calc-answer-box">
        <div class="ctrl-row">
          <label><strong>输入手算答案：</strong></label>
          <input type="number" step="any" id="calc-inp-${q.id}" class="mac-inp" style="width:150px;font-family:var(--font-mono);font-size:0.92rem;" value="${escHtml(prevVal)}" placeholder="如 0.40" onkeydown="if(event.key==='Enter')submitCalc('${q.id}')" />
          ${q.unit ? `<span class="mono-sm">${escHtml(q.unit)}</span>` : ''}
          <button class="mac-bevel-btn default-ring" onclick="submitCalc('${q.id}')">核对答案</button>
        </div>
      </div>
    `;
  } else if (q.type === 'code') {
    const prevArr = Array.isArray(res?.userAns) ? res.userAns : [];
    const renderedTpl = escHtml(q.codeTemplate).replace(/\{\{(\d+)\}\}/g, (_, idxStr) => {
      const bi = parseInt(idxStr, 10);
      const val = escHtml(prevArr[bi] || '');
      const expectedLen = Math.max(14, (q.blanks[bi]?.[0]?.length || 12) + 3);
      return `<input type="text" class="code-blank" style="width:${expectedLen}ch;" data-blank="${bi}" value="${val}" placeholder="默写 #${bi + 1}" oninput="this.style.width=Math.max(${expectedLen},this.value.length+2)+'ch'" onkeydown="if(event.key==='Enter')submitCode('${q.id}')" />`;
    });
    interactionHtml = `
      <div class="code-fill-box">
        <div class="code-template">${renderedTpl}</div>
        <div style="margin-top:10px;display:flex;gap:8px;">
          <button class="mac-bevel-btn default-ring" onclick="submitCode('${q.id}')">提交</button>
          <button class="mac-bevel-btn" onclick="revealDrillAnswer('${q.id}')">答案</button>
        </div>
      </div>
    `;
  }

  stage.innerHTML = `
    <article class="q-card">
      <div class="q-meta-bar">
        <div class="q-badges">
          <span class="q-badge">${q.id}</span>
          <span class="q-badge type-${q.type}">${typeLabel}</span>
          ${q.source ? `<button class="mac-bevel-btn xs ${isSlideActive ? 'active' : ''}" data-drill-src="slide" onclick="openDrillSourceSlide('${q.id}')" title="打开对应 PPT 页">来源：${escHtml(q.source)}</button>` : ''}
          ${q.samplePage ? `<button class="mac-bevel-btn xs ${isSampleActive ? 'active' : ''}" data-drill-src="sample" onclick="openDrillSamplePage(${q.samplePage})" title="预览 Sample Final 原卷对应页">原卷 P.${q.samplePage}</button>` : ''}
          <button class="mac-bevel-btn xs" onclick="jumpToLectureAtSlide('${escHtml(qWeek)}', ${qPage})">${escHtml(qWeek)} 讲义 ↗</button>
        </div>
        <span class="mono-sm">${STATE.currentDrillIdx + 1} / ${list.length}</span>
      </div>

      <div class="q-stem">
        <div class="lang-en">${fmtRichTerms(q.stemEn)}</div>
        <div class="q-stem-zh lang-zh">${fmtRichTerms(q.stemZh)}</div>
      </div>

      ${interactionHtml}

      <div class="q-actions">
        <button class="mac-bevel-btn sm" onclick="stepDrill(-1)">◀ 上一题</button>
        ${q.type !== 'code' ? `<button class="mac-bevel-btn sm" onclick="revealDrillAnswer('${q.id}')">看解析</button>` : '<span></span>'}
        <button class="mac-bevel-btn sm" onclick="stepDrill(1)">下一题 ▶</button>
      </div>

      ${res ? `
        <div class="q-explain ${res.status === 'solved' ? 'ok' : 'err'}">
          <div style="font-weight:700;margin-bottom:5px;color:${res.status === 'solved' ? 'var(--mac-green)' : 'var(--mac-red)'}">
            ${res.status === 'solved' ? '✓ 回答正确' : `✕ 参考答案：${formatStandardAns(q)}`}
          </div>
          <div class="q-explain-pair">
            <div class="lang-zh">${fmtRichTerms(q.explainZh)}</div>
            <div class="lang-en">${fmtRichTerms(q.explainEn)}</div>
          </div>
        </div>
      ` : ''}
    </article>
  `;

  renderMathInPage(stage);
  applyUserMarks(stage);
  syncDrillPdfPaneUI(false);
  if (STATE.inspTab === 'concepts') renderInspector();
}

function formatStandardAns(q) {
  if (q.type === 'mcq') return ['A', 'B', 'C', 'D'][q.correct];
  if (q.type === 'calc') return `${q.answer} ${q.unit || ''}`;
  if (q.type === 'code') return q.blanks.map(b => b[0]).join(' , ');
  return '';
}

function selectDrill(idx) {
  STATE.currentDrillIdx = idx;
  if (STATE.drillPdfOpen) syncDrillPdfTargetToCurrent();
  saveState();
  renderDrills();
}

function stepDrill(dir) {
  const list = getFilteredDrills();
  if (!list.length) return;
  STATE.currentDrillIdx = (STATE.currentDrillIdx + dir + list.length) % list.length;
  if (STATE.drillPdfOpen) syncDrillPdfTargetToCurrent();
  saveState();
  renderDrills();
}

function pickNextUnsolved() {
  const list = getFilteredDrills();
  const idx = list.findIndex(q => STATE.drillResults[q.id]?.status !== 'solved');
  if (idx >= 0) selectDrill(idx);
}

function submitMcq(qid, optIdx) {
  const q = window.DRILLS_DATA.find(x => x.id === qid);
  if (!q) return;
  STATE.drillResults[qid] = {
    status: optIdx === q.correct ? 'solved' : 'wrong',
    userAns: optIdx
  };
  saveState();
  renderDrills();
}

function submitCalc(qid) {
  const q = window.DRILLS_DATA.find(x => x.id === qid);
  const raw = document.getElementById(`calc-inp-${qid}`)?.value;
  const val = parseFloat(raw);
  if (isNaN(val)) return;
  const ok = Math.abs(val - q.answer) <= (q.tolerance ?? 0.01);
  STATE.drillResults[qid] = {
    status: ok ? 'solved' : 'wrong',
    userAns: raw
  };
  saveState();
  renderDrills();
}

function submitCode(qid) {
  const q = window.DRILLS_DATA.find(x => x.id === qid);
  const inputs = [...document.querySelectorAll('#drill-stage .code-blank')];
  const userArr = inputs.map(inp => inp.value.trim());
  const allOk = q.blanks.every((acceptedList, i) =>
    acceptedList.some(acc => acc === userArr[i])
  );
  STATE.drillResults[qid] = {
    status: allOk ? 'solved' : 'wrong',
    userAns: userArr
  };
  saveState();
  renderDrills();
}

function revealDrillAnswer(qid) {
  const q = window.DRILLS_DATA.find(x => x.id === qid);
  if (!q) return;
  if (!STATE.drillResults[qid]) {
    STATE.drillResults[qid] = {
      status: 'wrong',
      userAns: q.type === 'code' ? q.blanks.map(b => b[0]) : ''
    };
    saveState();
  } else if (q.type === 'code') {
    STATE.drillResults[qid].userAns = q.blanks.map(b => b[0]);
  }
  renderDrills();
}

/* ==========================================================================
   VIEW 4 · 真题 (SAMPLE FINAL + MOCK EXAM A + STRATEGY & DATASETS)
   ========================================================================== */
function switchExamPaper(paper) {
  STATE.examPaper = paper;
  saveState();
  document.querySelectorAll('#exam-paper-bar .mac-bevel-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.paper === paper);
  });
  renderExams();
}

function toggleExamPdfPane() {
  STATE.examPdfOpen = !STATE.examPdfOpen;
  if (!STATE.examPdfPage) STATE.examPdfPage = 1;
  saveState();
  syncExamPdfPaneUI(false);
}

function closeExamPdfPane() {
  STATE.examPdfOpen = false;
  saveState();
  syncExamPdfPaneUI(false);
}

function openExamSampleAt(page) {
  const p = Math.min(4, Math.max(1, parseInt(page, 10) || 1));
  if (STATE.examPdfOpen && STATE.examPdfPage === p) {
    closeExamPdfPane();
    return;
  }
  STATE.examPdfOpen = true;
  STATE.examPdfPage = p;
  saveState();
  syncExamPdfPaneUI(true);
}

function jumpExamPdfPage(val) {
  const p = Math.min(4, Math.max(1, parseInt(val, 10) || 1));
  STATE.examPdfPage = p;
  saveState();
  syncExamPdfPaneUI(true);
}

function stepExamPdfPage(dir) {
  jumpExamPdfPage((STATE.examPdfPage || 1) + dir);
}

function syncExamPdfPaneUI(forceReload) {
  const dual = document.getElementById('exam-dual');
  const dock = document.getElementById('exam-pdf-dock');
  const btn = document.getElementById('exam-pdf-toggle-btn');
  if (!dual || !dock) return;

  const isOpen = Boolean(STATE.examPdfOpen);
  if (btn) {
    btn.classList.toggle('active', isOpen);
    btn.textContent = isOpen ? '收起原卷' : '原卷预览';
  }
  dual.classList.toggle('with-pdf', isOpen);
  dock.classList.toggle('hidden', !isOpen);

  document.querySelectorAll('[data-exam-page]').forEach(el => {
    const ep = parseInt(el.getAttribute('data-exam-page'), 10);
    el.classList.toggle('active', isOpen && ep === (STATE.examPdfPage || 1));
  });

  if (isOpen && STATE.activeTab === 'exams') {
    mountPdfViewer({
      hostId: 'exam-pdf-host',
      frameId: 'exam-pdf-frame',
      nameId: 'exam-pdf-name',
      inputId: 'exam-pdf-page-input',
      extId: 'exam-pdf-ext-link',
      pdfPath: SAMPLE_FINAL_PDF,
      page: STATE.examPdfPage || 1,
      forceReload
    });
  } else {
    unmountHost('exam-pdf-host');
  }
  syncInspectorLayout();
}

function renderExams() {
  const host = document.getElementById('exams-stage');
  if (!host) return;
  document.querySelectorAll('#exam-paper-bar .mac-bevel-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.paper === STATE.examPaper);
  });

  if (STATE.examPaper === 'strategy') {
    host.innerHTML = `
      <div class="exam-wrap">
        <div class="exam-problem">
          <div class="ep-hdr">
            <span class="ep-num">FILES</span>
            <h2 class="ep-title">课程样卷与数据集</h2>
            <span class="ep-pts">9 FILES</span>
          </div>
          <div class="tb-group" style="margin-top:8px;">
            <button class="mac-bevel-btn sm" onclick="openExamSampleAt(1)">Sample Final 在线预览</button>
            <a class="mac-bevel-btn sm" href="resources/slides/Sample_Final.pdf" download>Sample_Final.pdf</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/Sample_Final.docx" download>Sample_Final.docx</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/Q5BTC-USD.csv" download>Q5BTC-USD.csv</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/iris.txt" download>iris.txt</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/Credit_approval.csv" download>Credit_approval.csv</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/shampoo_sales.csv" download>shampoo_sales.csv</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/CVD.csv" download>CVD.csv</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/heater.csv" download>heater.csv</a>
            <a class="mac-bevel-btn sm" href="resources/datasets/vertebrate.csv" download>vertebrate.csv</a>
          </div>
        </div>
      </div>
    `;
    syncExamPdfPaneUI(false);
    return;
  }

  const paper = window.EXAMS_DATA[STATE.examPaper] || window.EXAMS_DATA.sample;
  host.innerHTML = `
    <div class="exam-wrap">
      ${(paper.badge || paper.intro) ? `
        <div class="exam-source-banner ${paper.kind === 'unofficial' ? 'is-unofficial' : 'is-official'}">
          ${paper.badge ? `<div class="esb-badge">${escHtml(paper.badge)}</div>` : ''}
          ${paper.intro ? `<div class="esb-intro">${paper.intro}</div>` : ''}
        </div>
      ` : ''}
      ${paper.problems.map(p => `
        <article class="exam-problem">
          <div class="ep-hdr">
            <span class="ep-num">${escHtml(p.num)}</span>
            <h2 class="ep-title">${escWithTerms(p.title)}</h2>
            <div class="tb-group">
              ${(p.samplePages || []).map(sp => `
                <button class="mac-bevel-btn xs ${STATE.examPdfOpen && STATE.examPdfPage === sp.page ? 'active' : ''}" data-exam-page="${sp.page}" onclick="openExamSampleAt(${sp.page})">${escHtml(sp.label)}</button>
              `).join('')}
              <span class="ep-pts">${escHtml(p.pts)}</span>
            </div>
          </div>
          <div class="bi-p">
            <div class="bi-en lang-en">${fmtRichTerms(p.contextEn)}</div>
            <div class="bi-zh lang-zh">${fmtRichTerms(p.contextZh)}</div>
          </div>
          ${p.mediaHtml ? `<div class="exam-media">${p.mediaHtml}</div>` : ''}

          ${p.subs.map(sq => {
            const draft = STATE.examDrafts[sq.id] || '';
            const shown = !!STATE.examRevealed[sq.id];
            return `
              <div class="sub-q">
                <div class="sub-q-title">
                  <div class="lang-zh">${fmtRichTerms(sq.qZh)}</div>
                  <div class="lang-en">${fmtRichTerms(sq.qEn)}</div>
                </div>
                <textarea class="exam-draft" placeholder="作答区..." oninput="saveExamDraft('${sq.id}', this.value)">${escHtml(draft)}</textarea>
                <div style="margin-top:6px;">
                  <button class="mac-bevel-btn sm ${shown ? 'active' : ''}" onclick="toggleExamRubric('${sq.id}')">
                    ${shown ? '收起答案' : '参考答案'}
                  </button>
                </div>
                ${shown ? `<div class="rubric-reveal">${fmtRichTerms(sq.rubric)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </article>
      `).join('')}
    </div>
  `;
  renderMathInPage(host);
  applyUserMarks(host);
  syncExamPdfPaneUI(false);
}

function saveExamDraft(id, val) {
  STATE.examDrafts[id] = val;
  saveState();
}

function toggleExamRubric(id) {
  STATE.examRevealed[id] = !STATE.examRevealed[id];
  saveState();
  renderExams();
}

function toggleExamTimer() {
  const btn = document.getElementById('timer-btn');
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
    if (btn) btn.textContent = '继续';
  } else {
    if (btn) btn.textContent = '暂停';
    timerHandle = setInterval(() => {
      if (timerSeconds > 0) timerSeconds--;
      updateTimerDisplay();
    }, 1000);
  }
}

function resetExamTimer() {
  if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  timerSeconds = 120 * 60;
  const btn = document.getElementById('timer-btn');
  if (btn) btn.textContent = '计时';
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const s = String(timerSeconds % 60).padStart(2, '0');
  const el = document.getElementById('timer-display');
  if (el) el.textContent = `${m}:${s}`;
}

/* ==========================================================================
   MAC OS STICKIES, OFFLINE DICTIONARY, WORDBOOK & BACKUP
   ========================================================================== */
let activeStickiesTab = 'notes';
let activeWbFilter = 'mine';
let popoverLookupData = null;

const SYMBOL_ALIASES = {
  'σ': 'σ (sigma)', 'sigma': 'σ (sigma)',
  'Σ': 'Σ (summation)', 'summation': 'Σ (summation)',
  'α': 'α (alpha)', 'alpha': 'α (alpha)',
  'β': 'β (beta)', 'beta': 'β (beta)',
  'γ': 'γ (gamma)', 'gamma': 'γ (gamma)',
  'λ': 'λ (lambda)', 'lambda': 'λ (lambda)',
  'η': 'η / ρ (learning rate)', 'eta': 'η / ρ (learning rate)', 'ρ': 'η / ρ (learning rate)', 'rho': 'η / ρ (learning rate)', 'learning rate': 'η / ρ (learning rate)',
  '∇': '∇ (nabla / gradient)', 'nabla': '∇ (nabla / gradient)',
  'θ': 'θ (theta)', 'theta': 'θ (theta)',
  'μ': 'μ (mu)', 'mu': 'μ (mu)',
  'ŷ': 'ŷ (y-hat)', 'y-hat': 'ŷ (y-hat)', 'yhat': 'ŷ (y-hat)',
  'Δ': 'Δ (delta)', 'delta': 'Δ (delta)',
  'ε': 'ε (epsilon)', 'epsilon': 'ε (epsilon)',
  'φ': 'φ (phi)', 'phi': 'φ (phi)',
  'norm': '‖·‖ (norm)',
  'indicator': 'I(·) (indicator)',
  'eigenvalue': 'eigenvalues',
  'eigenvectors': 'eigenvector'
};

function lookupOfflineTerm(rawText) {
  const rawTrim = String(rawText || '').trim();
  if (!rawTrim) return null;
  const gloss = window.IS6400_GLOSSARY || {};
  const dict = window.IS6400_DICT || {};

  // Direct symbol / exact glossary key match first (supports Greek letters like σ, Σ, λ, Δ, ∇)
  const symMapped = SYMBOL_ALIASES[rawTrim] || SYMBOL_ALIASES[rawTrim.toLowerCase()];
  if (symMapped && gloss[symMapped.toLowerCase()]) {
    const gKey = symMapped.toLowerCase();
    const gHit = gloss[gKey];
    return {
      word: symMapped,
      key: gKey,
      ipa: '',
      glossZh: gHit.zh || '',
      glossDef: gHit.def || '',
      glossSym: gHit.sym || '',
      glossTip: gHit.tip || '',
      week: gHit.isSym ? '符号' : (gHit.w || ''),
      dictZh: '',
      found: true
    };
  }
  if (gloss[rawTrim.toLowerCase()]) {
    const gKey = rawTrim.toLowerCase();
    const gHit = gloss[gKey];
    const dHit = dict[gKey];
    return {
      word: rawTrim,
      key: gKey,
      ipa: dHit?.p || '',
      glossZh: gHit.zh || '',
      glossDef: gHit.def || '',
      glossSym: gHit.sym || '',
      glossTip: gHit.tip || '',
      week: gHit.isSym ? '符号' : (gHit.w || ''),
      dictZh: dHit?.z || '',
      found: true
    };
  }

  const raw = rawTrim.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
  if (!raw) return null;
  const low = raw.toLowerCase().replace(/\s+/g, ' ');

  const candidates = [low, low.replace(/\s+/g, '-')];
  // Simple English lemmatization for single words
  if (!low.includes(' ')) {
    const sufs = ['s', 'es', 'd', 'ed', 'ing', 'ly', 'er', 'est'];
    for (const suf of sufs) {
      if (low.endsWith(suf) && low.length - suf.length >= 3) {
        const b = low.slice(0, -suf.length);
        candidates.push(b);
        if (['ed', 'ing', 'er', 'est'].includes(suf)) candidates.push(b + 'e');
        if (['es', 'ed'].includes(suf) && b.endsWith('i')) candidates.push(b.slice(0, -1) + 'y');
        if (['es', 'ed', 'ing'].includes(suf) && b.length >= 4 && b[b.length - 1] === b[b.length - 2]) {
          candidates.push(b.slice(0, -1));
        }
      }
    }
  }

  let gHit = null;
  let gKey = '';
  for (const c of candidates) {
    const alias = SYMBOL_ALIASES[c];
    const k = alias ? alias.toLowerCase() : c;
    if (gloss[k]) { gHit = gloss[k]; gKey = k; break; }
  }

  let dHit = null;
  let dKey = '';
  for (const c of candidates) {
    if (dict[c]) { dHit = dict[c]; dKey = c; break; }
  }

  // Fallback for multi-word phrases: check hyphenated or individual words in glossary
  if (!gHit && !dHit && low.includes(' ')) {
    const parts = low.split(/[\s\-]+/).filter(Boolean);
    for (const p of parts) {
      if (gloss[p]) { gHit = gloss[p]; gKey = p; break; }
    }
    if (!gHit) {
      for (const p of parts) {
        if (dict[p]) { dHit = dict[p]; dKey = p; break; }
      }
    }
  }

  return {
    word: raw,
    key: (gKey || dKey || low).toLowerCase(),
    ipa: dHit?.p || '',
    glossZh: gHit?.zh || '',
    glossDef: gHit?.def || '',
    glossSym: gHit?.sym || '',
    glossTip: gHit?.tip || '',
    week: gHit?.isSym ? '符号' : (gHit?.w || ''),
    dictZh: dHit?.z || '',
    found: Boolean(gHit || dHit)
  };
}

function isLookupEligible(txt) {
  if (!txt) return false;
  if (SYMBOL_ALIASES[txt] || SYMBOL_ALIASES[txt.toLowerCase()]) return true;
  if (txt.length < 2 || txt.length > 36) return false;
  if (!/^[A-Za-z][A-Za-z0-9\-\s/]*$/.test(txt)) return false;
  const words = txt.trim().split(/\s+/);
  return words.length <= 3;
}

function speakWord(word) {
  if (!word || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-US';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  } catch {}
}

function speakPopoverWord() {
  if (popoverLookupData?.word) speakWord(popoverLookupData.word);
}

function isInWordbook(wordKey) {
  const k = String(wordKey || '').trim().toLowerCase();
  if (!k) return false;
  return (STATE.wordbook || []).some(item => item.key === k || (item.word || '').toLowerCase() === k);
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function textContainsTerm(haystack, term) {
  const h = String(haystack || '');
  const t = String(term || '').trim();
  if (!h || !t) return false;
  if (/^[A-Za-z0-9]/.test(t) && /[A-Za-z0-9]$/.test(t)) {
    const re = new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(t)}(?![A-Za-z0-9])`, 'i');
    return re.test(h);
  }
  return h.toLowerCase().includes(t.toLowerCase());
}

function isTermInNotes(wordOrKey) {
  const k = String(wordOrKey || '').trim().toLowerCase();
  if (!k) return false;
  const clips = STATE.clips || [];
  if (clips.some(c => {
    const lead = (c.text || '').split(/\s+[—–-]\s+/)[0].trim().toLowerCase();
    return lead === k || textContainsTerm(c.text, k);
  })) return true;
  const hls = STATE.highlights || [];
  if (hls.some(h => (h.key || '').toLowerCase() === k || (h.text || '').trim().toLowerCase() === k || textContainsTerm(h.text, k))) return true;
  if (k.length >= 2 && STATE.freeNote && textContainsTerm(STATE.freeNote, k)) return true;
  return false;
}

function getTermMarkStatus(wordOrKey) {
  const inVocab = isInWordbook(wordOrKey);
  const inNote = isTermInNotes(wordOrKey);
  if (inVocab && inNote) return 'both';
  if (inVocab) return 'vocab';
  if (inNote) return 'note';
  return 'none';
}

function isTextInWordbook(text) {
  const raw = String(text || '').trim();
  if (!raw) return false;
  const lead = raw.split(/\s+[—–-]\s+/)[0].trim().toLowerCase();
  const wb = STATE.wordbook || [];
  return wb.some(w => {
    const wk = (w.key || '').toLowerCase();
    const ww = (w.word || '').toLowerCase();
    return wk === lead || ww === lead || textContainsTerm(raw, w.word) || textContainsTerm(raw, w.key);
  });
}

function buildMarkPillHtml(status, targetTab) {
  if (status === 'both') {
    const dest = targetTab || 'notes';
    return `<span class="mark-pill both" onclick="event.stopPropagation(); switchInspectorTab('${dest}')" title="该词同时存在于「生词本」与「笔记/高亮」，点击切换查看">生词·笔记</span>`;
  }
  if (status === 'vocab') {
    return `<span class="mark-pill vocab" onclick="event.stopPropagation(); switchInspectorTab('vocab')" title="已在生词本中">生词</span>`;
  }
  if (status === 'note') {
    return `<span class="mark-pill note" onclick="event.stopPropagation(); switchInspectorTab('notes')" title="已在笔记或高亮中">笔记</span>`;
  }
  return '';
}

function showDictPopover(rawText, clientX, clientY) {
  const info = lookupOfflineTerm(rawText);
  if (!info) return;
  popoverLookupData = info;

  const pop = document.getElementById('dict-popover');
  if (!pop) return;
  document.getElementById('dp-word').textContent = info.word;
  document.getElementById('dp-ipa').textContent = info.ipa ? `/${info.ipa}/` : '';
  const tagEl = document.getElementById('dp-tag');
  if (info.week) {
    tagEl.textContent = info.week;
    tagEl.hidden = false;
  } else {
    tagEl.hidden = true;
  }
  syncPopoverMarkPill();

  const body = document.getElementById('dp-body');
  if (info.found) {
    let html = '';
    if (info.glossZh) {
      html += `<div class="dp-gloss"><div class="dp-gloss-zh">${escHtml(info.glossZh)}</div><div class="dp-gloss-def">${fmtRich(info.glossDef)}</div></div>`;
    }
    if (info.glossSym) {
      html += `<div class="cc-sym">${fmtRich(info.glossSym)}</div>`;
    }
    if (info.glossTip) {
      html += `<div class="cc-tip">💡 ${fmtRich(info.glossTip)}</div>`;
    }
    if (info.dictZh && info.dictZh !== info.glossZh) {
      html += `<div class="dp-dict-z" style="margin-top:5px;">${escHtml(info.dictZh)}</div>`;
    }
    body.innerHTML = html;
  } else {
    body.innerHTML = `<div class="dp-miss">离线词典未收录「${escHtml(info.word)}」，可直接加入生词本自记或贴入笔记。</div>`;
  }
  renderMathInPage(body);

  syncPopoverWbBtn();
  pop.classList.remove('hidden');

  const pw = pop.offsetWidth || 320;
  const ph = pop.offsetHeight || 170;
  let left = clientX + 10;
  let top = clientY + 14;
  if (left + pw > window.innerWidth - 12) left = Math.max(12, window.innerWidth - pw - 12);
  if (top + ph > window.innerHeight - 12) top = Math.max(36, clientY - ph - 14);
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

function syncPopoverMarkPill() {
  const pill = document.getElementById('dp-mark-pill');
  if (!pill || !popoverLookupData) return;
  const st = getTermMarkStatus(popoverLookupData.key);
  if (st === 'none') {
    pill.hidden = true;
    pill.className = 'mark-pill';
    pill.textContent = '';
    return;
  }
  pill.hidden = false;
  pill.className = `mark-pill ${st}`;
  pill.textContent = st === 'both' ? '生词·笔记' : (st === 'vocab' ? '生词' : '笔记');
}

function syncPopoverWbBtn() {
  const btn = document.getElementById('dp-wb-btn');
  if (!btn || !popoverLookupData) return;
  const saved = isInWordbook(popoverLookupData.key);
  btn.textContent = saved ? '✓ 已在生词本' : '+ 加入生词本';
  btn.classList.toggle('active', saved);
  const hlBtn = document.getElementById('dp-hl-btn');
  if (hlBtn) {
    const hasHl = (STATE.highlights || []).some(h => (h.key || '') === popoverLookupData.key || (h.text || '').toLowerCase() === popoverLookupData.word.toLowerCase());
    hlBtn.textContent = hasHl ? '🖍 已高亮' : '🖍 高亮';
    hlBtn.classList.toggle('active', hasHl);
  }
  syncPopoverMarkPill();
}

function openPopoverInSidebar() {
  if (!popoverLookupData) return;
  activeInspEntry = popoverLookupData;
  hideDictPopover();
  if (isAnyPdfOpenInActiveTab()) {
    if (STATE.activeTab === 'lectures') closePdfPane();
    else if (STATE.activeTab === 'drills') closeDrillPdfPane();
    else if (STATE.activeTab === 'exams') closeExamPdfPane();
  }
  STATE.inspOpen = true;
  STATE.inspTab = 'dict';
  saveState();
  syncInspectorLayout();
  renderInspector();
}

function highlightPopoverWord() {
  if (!popoverLookupData) return;
  toggleWordHighlight(popoverLookupData.word, popoverLookupData.key, 'yellow');
  syncPopoverWbBtn();
}

function hideDictPopover() {
  document.getElementById('dict-popover')?.classList.add('hidden');
}

function addOrToggleWord(info) {
  if (!info) return;
  STATE.wordbook = STATE.wordbook || [];
  const idx = STATE.wordbook.findIndex(x => x.key === info.key);
  if (idx >= 0) {
    STATE.wordbook.splice(idx, 1);
  } else {
    STATE.wordbook.unshift({
      key: info.key,
      word: info.word,
      ipa: info.ipa || '',
      zh: info.glossZh || info.dictZh || '（待补充释义）',
      def: info.glossDef || '',
      week: info.week || '',
      src: STATE.activeTab === 'lectures' ? STATE.currentChapter : STATE.activeTab.toUpperCase(),
      mastered: false,
      ts: Date.now()
    });
  }
  saveState();
  updateNotesBadge();
  syncPopoverWbBtn();
  syncAllMarkBadges();
  renderInspector();
}

function togglePopoverWordbook() {
  if (!popoverLookupData) return;
  addOrToggleWord(popoverLookupData);
}

function capturePopoverToNote() {
  if (!popoverLookupData) return;
  const summary = popoverLookupData.glossZh || popoverLookupData.dictZh;
  pendingSelectionText = summary ? `${popoverLookupData.word} — ${summary}` : popoverLookupData.word;
  captureSelection();
  syncPopoverWbBtn();
  hideDictPopover();
}

/* ==========================================================================
   PERSISTENT TEXT HIGHLIGHTER & DUAL-STATUS VISUAL SYNC
   ========================================================================== */
let activeHlId = null;

function getCurrentSrcLabel() {
  return STATE.activeTab === 'lectures' ? STATE.currentChapter : STATE.activeTab.toUpperCase();
}

function addHighlightItem(rawText, color = 'yellow', keyOverride = '') {
  const txt = String(rawText || '').trim().replace(/\s+/g, ' ');
  if (txt.length < 2 || txt.length > 400) return null;
  STATE.highlights = STATE.highlights || [];
  const low = txt.toLowerCase();
  const key = (keyOverride || lookupOfflineTerm(txt)?.key || low).toLowerCase();
  const existing = STATE.highlights.find(h => h.text.toLowerCase() === low);
  if (existing) {
    existing.color = color;
    existing.ts = Date.now();
    saveState();
    syncAllMarkBadges();
    renderInspector();
    return existing;
  }
  const item = {
    id: 'hl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    text: txt,
    key,
    color,
    src: getCurrentSrcLabel(),
    ts: Date.now()
  };
  STATE.highlights.unshift(item);
  saveState();
  updateNotesBadge();
  syncAllMarkBadges();
  renderInspector();
  return item;
}

function toggleWordHighlight(word, key, color = 'yellow') {
  STATE.highlights = STATE.highlights || [];
  const low = String(word || '').trim().toLowerCase();
  const k = String(key || low).toLowerCase();
  const idx = STATE.highlights.findIndex(h => h.text.toLowerCase() === low || h.key === k);
  if (idx >= 0) {
    STATE.highlights.splice(idx, 1);
    saveState();
    updateNotesBadge();
    syncAllMarkBadges();
    renderInspector();
  } else {
    addHighlightItem(word, color, k);
  }
}

function deleteHighlightById(id) {
  STATE.highlights = (STATE.highlights || []).filter(h => h.id !== id);
  hideHlMiniPop();
  saveState();
  updateNotesBadge();
  syncPopoverWbBtn();
  syncAllMarkBadges();
  renderInspector();
}

function clearAllHighlights() {
  STATE.highlights = [];
  hideHlMiniPop();
  saveState();
  updateNotesBadge();
  syncPopoverWbBtn();
  syncAllMarkBadges();
  renderInspector();
}

function showHlMiniPop(markEl) {
  const pop = document.getElementById('hl-mini-pop');
  if (!pop || !markEl) return;
  activeHlId = markEl.dataset.hlId;
  hideSelToolbar();
  hideDictPopover();
  const rect = markEl.getBoundingClientRect();
  pop.hidden = false;
  const pw = pop.offsetWidth || 210;
  const ph = pop.offsetHeight || 34;
  let left = rect.left + (rect.width - pw) / 2;
  left = Math.max(8, Math.min(window.innerWidth - pw - 8, left));
  let top = rect.top - ph - 6;
  if (top < 36) top = Math.min(window.innerHeight - ph - 8, rect.bottom + 6);
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

function hideHlMiniPop() {
  activeHlId = null;
  const pop = document.getElementById('hl-mini-pop');
  if (pop) pop.hidden = true;
}

function recolorActiveHighlight(color) {
  if (!activeHlId) return;
  const item = (STATE.highlights || []).find(h => h.id === activeHlId);
  if (!item) return;
  item.color = color;
  saveState();
  hideHlMiniPop();
  syncAllMarkBadges();
  renderInspector();
}

function removeActiveHighlight() {
  if (!activeHlId) return;
  deleteHighlightById(activeHlId);
}

function openActiveHighlightInSidebar() {
  const item = (STATE.highlights || []).find(h => h.id === activeHlId);
  hideHlMiniPop();
  if (!item) return;
  const info = lookupOfflineTerm(item.text);
  if (info) activeInspEntry = info;
  if (isAnyPdfOpenInActiveTab()) {
    if (STATE.activeTab === 'lectures') closePdfPane();
    else if (STATE.activeTab === 'drills') closeDrillPdfPane();
    else if (STATE.activeTab === 'exams') closeExamPdfPane();
  }
  STATE.inspOpen = true;
  STATE.inspTab = info?.found ? 'dict' : 'notes';
  saveState();
  syncInspectorLayout();
  renderInspector();
}

function unwrapUserHighlights(root) {
  const marks = root.querySelectorAll('mark.user-hl');
  marks.forEach(m => {
    const parent = m.parentNode;
    if (!parent) return;
    while (m.firstChild) parent.insertBefore(m.firstChild, m);
    parent.removeChild(m);
    parent.normalize();
  });
}

function applyUserMarks(root) {
  if (!root) return;
  unwrapUserHighlights(root);

  // 1) Color-code every inline .g-term based on Vocab / Note / Both status
  root.querySelectorAll('.g-term').forEach(el => {
    const st = getTermMarkStatus(el.dataset.term);
    el.classList.remove('mark-vocab', 'mark-note', 'mark-both');
    if (st !== 'none') el.classList.add(`mark-${st}`);
  });

  // 2) Apply user highlights safely to text nodes (skipping KaTeX, code, inputs)
  const hls = [...(STATE.highlights || [])].sort((a, b) => b.text.length - a.text.length);
  if (!hls.length) return;

  const SKIP_SEL = '.katex, .atom-code-wrap, pre, code, script, style, button, input, textarea, select, mark.user-hl, .mac-toolbar, .pdf-toolbar';

  for (const hl of hls) {
    const needle = (hl.text || '').trim();
    if (needle.length < 2) continue;
    const isAsciiWord = /^[A-Za-z0-9]/.test(needle) && /[A-Za-z0-9]$/.test(needle);
    const re = isAsciiWord
      ? new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(needle)}(?![A-Za-z0-9])`, 'gi')
      : new RegExp(escapeRegExp(needle), 'gi');
    const alsoVocab = isTextInWordbook(needle);

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || node.nodeValue.trim().length < 2) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || p.closest(SKIP_SEL)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);

    for (const textNode of nodes) {
      const val = textNode.nodeValue;
      re.lastIndex = 0;
      if (!re.test(val)) continue;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let m;
      while ((m = re.exec(val)) !== null) {
        if (m.index > lastIdx) frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
        const mk = document.createElement('mark');
        mk.className = `user-hl hl-${hl.color || 'yellow'}${alsoVocab ? ' hl-also-vocab' : ''}`;
        mk.dataset.hlId = hl.id;
        mk.dataset.hlText = hl.text;
        mk.title = alsoVocab ? '高亮（同时在生词本中）· 点击换色/删除/侧栏查看' : '已高亮 · 点击换色/删除/侧栏查看';
        mk.textContent = m[0];
        frag.appendChild(mk);
        lastIdx = m.index + m[0].length;
        if (m[0].length === 0) break;
      }
      if (lastIdx < val.length) frag.appendChild(document.createTextNode(val.slice(lastIdx)));
      textNode.parentNode?.replaceChild(frag, textNode);
    }
  }
}

function syncAllMarkBadges() {
  const containers = [
    document.getElementById('lec-content'),
    document.getElementById('codex-container'),
    document.getElementById('drill-stage'),
    document.getElementById('exams-stage')
  ];
  containers.forEach(c => {
    if (c && c.offsetParent !== null) applyUserMarks(c);
  });
}

/* ==========================================================================
   RIGHT DOCKED INSPECTOR SIDEBAR (CONCEPTS · DICT · WORDBOOK · NOTES)
   ========================================================================== */
let activeInspEntry = null;
let conceptScope = 'chapter'; // 'chapter' | 'all'
let conceptSearchQ = '';
let dictSearchQ = '';
let wbSearchQ = '';

function isAnyPdfOpenInActiveTab() {
  if (STATE.activeTab === 'lectures') return Boolean(STATE.pdfOpen && STATE.currentChapter !== 'MAP');
  if (STATE.activeTab === 'drills') return Boolean(STATE.drillPdfOpen && STATE.drillPdfPath);
  if (STATE.activeTab === 'exams') return Boolean(STATE.examPdfOpen);
  return false;
}

function isInspectorVisible() {
  const dock = document.getElementById('insp-dock');
  if (!dock) return false;
  return !dock.classList.contains('collapsed') && !dock.classList.contains('pdf-yield');
}

function syncInspectorLayout() {
  const dock = document.getElementById('insp-dock');
  const btn = document.getElementById('insp-toggle-btn');
  const pinBtn = document.getElementById('insp-pin-btn');
  const edgeBtn = document.getElementById('insp-edge-btn');
  if (!dock) return;
  const pdfOpen = isAnyPdfOpenInActiveTab();
  const pinned = STATE.inspPinned !== false;
  dock.classList.toggle('collapsed', !STATE.inspOpen);
  dock.classList.toggle('pdf-yield', pdfOpen);
  dock.classList.toggle('mode-pinned', pinned);
  dock.classList.toggle('mode-overlay', !pinned);
  const shown = Boolean(STATE.inspOpen && !pdfOpen);
  if (btn) btn.classList.toggle('active', shown);
  if (pinBtn) {
    pinBtn.classList.toggle('active', pinned);
    pinBtn.setAttribute('aria-pressed', String(pinned));
    pinBtn.title = pinned ? '已固定（左右分栏），点击切换为浮层抽屉' : '当前为浮层抽屉，点击固定为左右分栏';
  }
  if (edgeBtn) edgeBtn.classList.toggle('hidden', shown);
}

function toggleInspectorPin() {
  STATE.inspPinned = STATE.inspPinned === false;
  saveState();
  syncInspectorLayout();
}

function openInspectorFromEdge() {
  if (isAnyPdfOpenInActiveTab()) {
    if (STATE.activeTab === 'lectures') closePdfPane();
    else if (STATE.activeTab === 'drills') closeDrillPdfPane();
    else if (STATE.activeTab === 'exams') closeExamPdfPane();
  }
  STATE.inspOpen = true;
  saveState();
  syncInspectorLayout();
  renderInspector();
}

function toggleInspector() {
  if (isAnyPdfOpenInActiveTab()) {
    // Close active PDF dock so the inspector can take the right column cleanly
    if (STATE.activeTab === 'lectures') closePdfPane();
    else if (STATE.activeTab === 'drills') closeDrillPdfPane();
    else if (STATE.activeTab === 'exams') closeExamPdfPane();
    STATE.inspOpen = true;
  } else {
    STATE.inspOpen = !STATE.inspOpen;
  }
  saveState();
  syncInspectorLayout();
  if (STATE.inspOpen) renderInspector();
}

function closeInspector() {
  STATE.inspOpen = false;
  saveState();
  syncInspectorLayout();
}

function switchInspectorTab(tab) {
  STATE.inspTab = tab;
  if (!STATE.inspOpen) STATE.inspOpen = true;
  saveState();
  syncInspectorLayout();
  renderInspector();
}

function getContextWeek() {
  if (STATE.activeTab === 'lectures' && STATE.currentChapter && STATE.currentChapter !== 'MAP') {
    return STATE.currentChapter;
  }
  if (STATE.activeTab === 'drills') {
    if (STATE.drillFilter?.week && STATE.drillFilter.week !== 'all') return STATE.drillFilter.week;
    const list = getFilteredDrills();
    const q = list[STATE.currentDrillIdx];
    if (q) return q.slideWeek || q.week || '';
  }
  if (STATE.activeTab === 'codex') {
    const w = document.getElementById('codex-week-sel')?.value;
    if (w && w !== 'all') return w;
  }
  return '';
}

function inspectTerm(rawText, evt) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  const info = lookupOfflineTerm(rawText);
  if (!info) return;
  activeInspEntry = info;

  document.querySelectorAll('.g-term').forEach(el => {
    el.classList.toggle('active', el.dataset.term === info.key);
  });

  if (isInspectorVisible()) {
    hideDictPopover();
    STATE.inspTab = 'dict';
    saveState();
    renderInspector();
  } else {
    const cx = evt?.clientX ?? Math.round(window.innerWidth / 2);
    const cy = evt?.clientY ?? Math.round(window.innerHeight / 2);
    showDictPopover(rawText, cx, cy);
  }
}

function setConceptScope(sc) {
  conceptScope = sc;
  renderInspector();
}

function onConceptSearch(val) {
  conceptSearchQ = val;
  renderInspectorListOnly('concepts');
}

function onDictSearch(val) {
  dictSearchQ = val;
  const trimmed = val.trim();
  if (trimmed) {
    const hit = lookupOfflineTerm(trimmed);
    if (hit) activeInspEntry = hit;
  }
  renderInspectorListOnly('dict');
}

function onWbSearch(val) {
  wbSearchQ = val;
  renderInspectorListOnly('vocab');
}

function captureInspEntryToNote() {
  if (!activeInspEntry) return;
  const summary = activeInspEntry.glossZh || activeInspEntry.dictZh;
  pendingSelectionText = summary ? `${activeInspEntry.word} — ${summary}` : activeInspEntry.word;
  captureSelection();
  renderInspector();
}

function highlightInspEntry() {
  if (!activeInspEntry) return;
  toggleWordHighlight(activeInspEntry.word, activeInspEntry.key, 'yellow');
}

function saveFreeNote(val) {
  STATE.freeNote = val;
  saveState();
  updateNotesBadge();
  syncAllMarkBadges();
}

function updateNotesBadge() {
  const n = (STATE.clips || []).length + (STATE.highlights || []).length + ((STATE.freeNote || '').trim() ? 1 : 0);
  const w = (STATE.wordbook || []).length;
  const el = document.getElementById('notes-count');
  if (el) el.textContent = n;
  const wbEl = document.getElementById('wb-count');
  if (wbEl) wbEl.textContent = w;
}

function renderNotesDrawer() {
  updateNotesBadge();
  syncAllMarkBadges();
  if (isInspectorVisible()) {
    renderInspector();
  }
}

function setWbFilter(f) {
  activeWbFilter = f;
  renderInspector();
}

function toggleWordMastered(key) {
  const item = (STATE.wordbook || []).find(x => x.key === key);
  if (!item) return;
  item.mastered = !item.mastered;
  saveState();
  renderInspector();
}

function deleteWordbookItem(key) {
  STATE.wordbook = (STATE.wordbook || []).filter(x => x.key !== key);
  saveState();
  updateNotesBadge();
  syncPopoverWbBtn();
  syncAllMarkBadges();
  renderInspector();
}

function quickSaveSearchTerm(term) {
  const info = lookupOfflineTerm(term);
  if (info) addOrToggleWord(info);
}

function buildMarkLegendHtml() {
  return `<div class="mark-legend" title="正文与侧栏颜色区分图例">
    <span class="ml-chip"><span class="ml-swatch vocab"></span>仅生词</span>
    <span class="ml-chip"><span class="ml-swatch note"></span>仅笔记/高亮</span>
    <span class="ml-chip"><span class="ml-swatch both"></span>生词+笔记双线</span>
  </div>`;
}

function buildDictCardHtml(entry) {
  if (!entry) {
    return `<div class="insp-empty"><b>离线词典（3,907 词 + 239 条课程术语与符号）</b><br/>• 点击正文带<b>虚线下划线</b>的核心术语<br/>• <b>双击</b>任意英文词或数学符号（如 σ、λ、Δ）立即查词<br/>• <b>拖选/长按划选</b>任意词汇或句子可一键<b>荧光高亮</b>、加入生词本或贴入笔记。</div>`;
  }
  const saved = isInWordbook(entry.key);
  const markSt = getTermMarkStatus(entry.key);
  const hasHl = (STATE.highlights || []).some(h => h.key === entry.key || h.text.toLowerCase() === entry.word.toLowerCase());
  let bodyHtml = '';
  if (entry.found) {
    if (entry.glossZh) {
      bodyHtml += `<div class="dp-gloss"><div class="dp-gloss-zh">${escHtml(entry.glossZh)}</div><div class="dp-gloss-def">${fmtRich(entry.glossDef)}</div></div>`;
    }
    if (entry.glossSym) {
      bodyHtml += `<div class="cc-sym">${fmtRich(entry.glossSym)}</div>`;
    }
    if (entry.glossTip) {
      bodyHtml += `<div class="cc-tip">💡 ${fmtRich(entry.glossTip)}</div>`;
    }
    if (entry.dictZh && entry.dictZh !== entry.glossZh) {
      bodyHtml += `<div class="dp-dict-z" style="margin-top:6px;">${escHtml(entry.dictZh)}</div>`;
    }
  } else {
    bodyHtml = `<div class="dp-miss">离线词典暂未收录「${escHtml(entry.word)}」，可直接加入生词本自记、高亮或贴入笔记。</div>`;
  }
  return `
    <div class="insp-dict-card ${markSt !== 'none' ? 'mark-' + markSt : ''}">
      <div class="idc-head">
        <div>
          <div class="idc-word">${escHtml(entry.word)} ${buildMarkPillHtml(markSt, markSt === 'both' ? 'notes' : '')}</div>
          <div class="idc-meta">
            ${entry.ipa ? `<span class="dp-ipa">/${escHtml(entry.ipa)}/</span>` : ''}
            ${entry.week ? `<span class="dp-tag">${escHtml(entry.week)} · 课程术语</span>` : '<span class="dp-ipa">离线英汉词典</span>'}
          </div>
        </div>
        <button class="dp-icon-btn" onclick="speakWord('${escHtml(entry.word)}')" title="发音朗读">🔊</button>
      </div>
      ${bodyHtml}
      <div class="idc-actions">
        <button class="mac-bevel-btn xs default-ring ${saved ? 'active' : ''}" onclick="quickSaveSearchTerm('${escHtml(entry.word)}')">${saved ? '✓ 已在生词本' : '+ 加入生词本'}</button>
        <button class="mac-bevel-btn xs ${hasHl ? 'active' : ''}" onclick="highlightInspEntry()">${hasHl ? '🖍 已高亮' : '🖍 高亮'}</button>
        <button class="mac-bevel-btn xs" onclick="captureInspEntryToNote()">+ 贴入笔记</button>
      </div>
    </div>
  `;
}

function buildConceptsListHtml(ctxWeek) {
  const gloss = window.IS6400_GLOSSARY || {};
  const q = conceptSearchQ.trim().toLowerCase();
  const useSymbols = (conceptScope === 'symbols' && !q);
  const useChapter = Boolean(ctxWeek && conceptScope === 'chapter' && !q);
  const entries = Object.entries(gloss).filter(([k, v]) => {
    if (useSymbols) return Boolean(v.isSym);
    if (useChapter) return v.w === ctxWeek;
    if (!q) return true;
    return k.includes(q) || (v.zh || '').toLowerCase().includes(q) || (v.def || '').toLowerCase().includes(q) || (v.sym || '').toLowerCase().includes(q) || (v.tip || '').toLowerCase().includes(q) || (v.w || '').toLowerCase().includes(q);
  });
  if (!entries.length) {
    return `<div class="insp-empty">未找到匹配的课程概念或符号，可清空搜索或切换到「全部」。</div>`;
  }
  return entries.map(([k, v]) => {
    const saved = isInWordbook(k);
    const markSt = getTermMarkStatus(k);
    const active = activeInspEntry && activeInspEntry.key === k;
    const badgeTxt = v.isSym ? `符号 · ${v.w}` : v.w;
    return `
      <div class="concept-card ${active ? 'active' : ''} ${markSt !== 'none' ? 'mark-' + markSt : ''}">
        <div class="cc-top">
          <div>
            <button class="cc-term-btn" onclick="inspectTerm('${escHtml(k)}')">${escHtml(k)}</button>
            <span class="dp-tag">${escHtml(badgeTxt)}</span>
            ${buildMarkPillHtml(markSt)}
          </div>
          <div class="cc-acts">
            <button class="cc-mini-btn" onclick="speakWord('${escHtml(k.replace(/^[^A-Za-z]+/, '').replace(/[()]/g, ''))}')" title="发音">🔊</button>
            <button class="cc-mini-btn ${saved ? 'ok' : ''}" onclick="quickSaveSearchTerm('${escHtml(k)}')">${saved ? '✓' : '+生词'}</button>
          </div>
        </div>
        <div class="cc-zh">${escHtml(v.zh)}</div>
        <div class="cc-def">${fmtRich(v.def)}</div>
        ${v.sym ? `<div class="cc-sym">${fmtRich(v.sym)}</div>` : ''}
        ${v.tip ? `<div class="cc-tip">💡 ${fmtRich(v.tip)}</div>` : ''}
      </div>
    `;
  }).join('');
}

function buildVocabListHtml() {
  const wb = STATE.wordbook || [];
  const q = wbSearchQ.trim().toLowerCase();
  let items = wb.filter(x => {
    if (activeWbFilter === 'todo') return !x.mastered;
    if (activeWbFilter === 'done') return x.mastered;
    return true;
  });
  if (q) {
    items = items.filter(x => x.word.toLowerCase().includes(q) || (x.zh || '').toLowerCase().includes(q) || (x.def || '').toLowerCase().includes(q));
  }
  if (!items.length) {
    return `<div class="insp-empty">生词本暂无词条。<br/>在正文双击或划选英文词，或在「概念」卡片点 <b>+生词</b> 即可加入。</div>`;
  }
  return items.map(x => {
    const st = getTermMarkStatus(x.key);
    return `
      <div class="concept-card ${x.mastered ? 'mastered' : ''} mark-${st === 'both' ? 'both' : 'vocab'}">
        <div class="cc-top">
          <div>
            <button class="cc-term-btn" onclick="inspectTerm('${escHtml(x.word)}')">${escHtml(x.word)}</button>
            ${x.ipa ? `<span class="dp-ipa">/${escHtml(x.ipa)}/</span>` : ''}
            ${x.week ? ` <span class="dp-tag">${escHtml(x.week)}</span>` : ''}
            ${st === 'both' ? ' ' + buildMarkPillHtml('both', 'notes') : ''}
          </div>
          <div class="cc-acts">
            <button class="cc-mini-btn" onclick="speakWord('${escHtml(x.word)}')" title="发音">🔊</button>
            <button class="cc-mini-btn ${x.mastered ? 'ok' : ''}" onclick="toggleWordMastered('${escHtml(x.key)}')">${x.mastered ? '✓已会' : '待背'}</button>
            <button class="cc-mini-btn" onclick="deleteWordbookItem('${escHtml(x.key)}')" title="删除">✕</button>
          </div>
        </div>
        <div class="cc-zh">${escHtml(x.zh)}</div>
        ${x.def ? `<div class="cc-def">${escHtml(x.def)}</div>` : ''}
      </div>
    `;
  }).join('');
}

function renderInspectorListOnly(tab) {
  const slot = document.getElementById('insp-list-slot');
  if (!slot) return;
  if (tab === 'concepts') slot.innerHTML = buildConceptsListHtml(getContextWeek());
  else if (tab === 'dict') slot.innerHTML = buildDictCardHtml(activeInspEntry);
  else if (tab === 'vocab') slot.innerHTML = buildVocabListHtml();
  renderMathInPage(slot);
}

function renderInspector() {
  updateNotesBadge();
  const tab = STATE.inspTab || 'concepts';
  document.querySelectorAll('.insp-tab').forEach(b => b.classList.toggle('active', b.dataset.itab === tab));
  const body = document.getElementById('insp-body');
  if (!body) return;

  if (tab === 'concepts') {
    const ctxWeek = getContextWeek();
    const gloss = window.IS6400_GLOSSARY || {};
    const totalCount = Object.keys(gloss).length;
    const symCount = Object.values(gloss).filter(v => v.isSym).length;
    const chapCount = ctxWeek ? Object.values(gloss).filter(v => v.w === ctxWeek).length : 0;
    const effectiveScope = (conceptScope === 'symbols') ? 'symbols' : (ctxWeek ? conceptScope : 'all');

    body.innerHTML = `
      <div class="insp-search-row">
        <input type="search" class="insp-inp" value="${escHtml(conceptSearchQ)}" placeholder="搜概念或符号（如 协方差 / σ / λ / W04）..." oninput="onConceptSearch(this.value)" />
      </div>
      <div class="insp-bar-row">
        <div class="insp-chips">
          ${ctxWeek ? `<button class="insp-chip ${effectiveScope === 'chapter' ? 'active' : ''}" onclick="setConceptScope('chapter')">本讲 ${escHtml(ctxWeek)} (${chapCount})</button>` : ''}
          <button class="insp-chip ${effectiveScope === 'symbols' ? 'active' : ''}" onclick="setConceptScope('symbols')">符号 (${symCount})</button>
          <button class="insp-chip ${effectiveScope === 'all' ? 'active' : ''}" onclick="setConceptScope('all')">全部 (${totalCount})</button>
        </div>
      </div>
      <div id="insp-list-slot" style="display:flex;flex-direction:column;gap:7px;">
        ${buildConceptsListHtml(ctxWeek)}
      </div>
    `;
    renderMathInPage(body);
    return;
  }

  if (tab === 'dict') {
    body.innerHTML = `
      <div class="insp-search-row">
        <input type="search" class="insp-inp" value="${escHtml(dictSearchQ)}" placeholder="离线查词或符号（如 eigenvector / σ / pruning）..." oninput="onDictSearch(this.value)" />
      </div>
      <div id="insp-list-slot" style="display:flex;flex-direction:column;gap:8px;">
        ${buildDictCardHtml(activeInspEntry)}
      </div>
    `;
    renderMathInPage(body);
    return;
  }

  if (tab === 'vocab') {
    const wb = STATE.wordbook || [];
    const todoCnt = wb.filter(x => !x.mastered).length;
    body.innerHTML = `
      ${buildMarkLegendHtml()}
      <div class="insp-search-row">
        <input type="search" class="insp-inp" value="${escHtml(wbSearchQ)}" placeholder="搜索我的生词本..." oninput="onWbSearch(this.value)" />
        <button class="mac-bevel-btn xs" onclick="exportWordbookMd()" title="导出 Markdown 生词本">导出</button>
      </div>
      <div class="insp-bar-row">
        <div class="insp-chips">
          <button class="insp-chip ${activeWbFilter === 'mine' ? 'active' : ''}" onclick="setWbFilter('mine')">全部 (${wb.length})</button>
          <button class="insp-chip ${activeWbFilter === 'todo' ? 'active' : ''}" onclick="setWbFilter('todo')">待背 (${todoCnt})</button>
          <button class="insp-chip ${activeWbFilter === 'done' ? 'active' : ''}" onclick="setWbFilter('done')">已会 (${wb.length - todoCnt})</button>
        </div>
      </div>
      <div id="insp-list-slot" style="display:flex;flex-direction:column;gap:7px;">
        ${buildVocabListHtml()}
      </div>
    `;
    return;
  }

  // tab === 'notes'
  const hls = STATE.highlights || [];
  const clips = STATE.clips || [];
  body.innerHTML = `
    ${buildMarkLegendHtml()}
    <div class="insp-bar-row">
      <span class="mono-sm" style="font-weight:700;">随手笔记（自动保存）</span>
      <button class="mac-bevel-btn xs" onclick="exportNotesMd()">导出 .md</button>
    </div>
    <textarea id="free-scratchpad" class="insp-notes-ta" placeholder="随手记易错公式、代码参数或理解题关键词..." oninput="saveFreeNote(this.value)">${escHtml(STATE.freeNote || '')}</textarea>
    <div class="insp-bar-row" style="margin-top:4px;">
      <span class="mono-sm" style="font-weight:700;">高亮词汇 (${hls.length})</span>
      ${hls.length ? `<button class="mac-link-btn" onclick="clearAllHighlights()">清空</button>` : ''}
    </div>
    <div style="display:flex;flex-direction:column;gap:5px;">
      ${hls.length ? hls.map(h => {
        const alsoWb = isTextInWordbook(h.text);
        return `
          <div class="hl-card hl-${escHtml(h.color || 'yellow')} ${alsoWb ? 'mark-both' : ''}">
            <button class="clip-del" onclick="deleteHighlightById('${h.id}')" title="删除高亮">✕</button>
            <div class="mono-sm" style="color:var(--ink-dim);display:flex;align-items:center;gap:5px;margin-bottom:2px;">
              <span>${escHtml(h.src || '')}</span>
              ${alsoWb ? buildMarkPillHtml('both', 'vocab') : '<span class="mark-pill note">高亮</span>'}
            </div>
            <div><button class="cc-term-btn" style="font-size:0.77rem;font-weight:600;" onclick="inspectTerm('${escHtml(h.text)}')">${escHtml(h.text)}</button></div>
          </div>
        `;
      }).join('') : `<div class="insp-empty">选中页面任意词汇或短句，点击工具条里的<b>彩色圆点</b>即可持久化高亮。</div>`}
    </div>
    <div class="insp-bar-row" style="margin-top:4px;">
      <span class="mono-sm" style="font-weight:700;">划词摘录 (${clips.length})</span>
      ${clips.length ? `<button class="mac-link-btn" onclick="clearClips()">清空</button>` : ''}
    </div>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${clips.length ? clips.map(c => {
        const alsoWb = isTextInWordbook(c.text);
        return `
          <div class="insp-clip ${alsoWb ? 'mark-both' : 'mark-note'}">
            <button class="clip-del" onclick="deleteClip('${c.id}')">✕</button>
            <div class="mono-sm" style="color:var(--ink-dim);display:flex;align-items:center;gap:5px;margin-bottom:2px;">
              <span>${escHtml(c.src)}</span>
              ${alsoWb ? buildMarkPillHtml('both', 'vocab') : '<span class="mark-pill note">笔记</span>'}
            </div>
            <div>${escHtml(c.text)}</div>
          </div>
        `;
      }).join('') : `<div class="insp-empty">划选页面上任意长句或公式，点击「+笔记」即可收录。</div>`}
    </div>
  `;
}

function exportWordbookMd() {
  const wb = STATE.wordbook || [];
  const lines = [
    '# IS6400 离线生词本导出',
    '',
    `共收录 ${wb.length} 个词条（待掌握 ${wb.filter(x => !x.mastered).length} 个）`,
    '',
    '| 词汇 | 音标 | 章节 | 释义 | 状态 |',
    '|---|---|---|---|---|',
    ...wb.map(x => `| **${x.word}** | ${x.ipa ? '/' + x.ipa + '/' : '-'} | ${x.week || x.src || '-'} | ${(x.zh + (x.def ? ' — ' + x.def : '')).replace(/\|/g, '｜')} | ${x.mastered ? '已掌握' : '待背'} |`)
  ];
  downloadBlob('IS6400_Wordbook.md', lines.join('\n'), 'text/markdown;charset=utf-8');
}

function expandHyphenSelection(sel, fallbackTxt) {
  try {
    if (!sel || !sel.rangeCount) return fallbackTxt;
    const range = sel.getRangeAt(0);
    if (range.startContainer !== range.endContainer || range.startContainer.nodeType !== Node.TEXT_NODE) {
      return fallbackTxt;
    }
    const text = range.startContainer.textContent || '';
    let s = range.startOffset;
    let e = range.endOffset;
    // Expand across hyphens, slashes, and trailing ++ (e.g., CRISP-DM, Holt-Winters, K-Means++, A/B)
    while (s > 0 && /[A-Za-z0-9\-\/+]/.test(text[s - 1])) s--;
    while (e < text.length && /[A-Za-z0-9\-\/+]/.test(text[e])) e++;
    const expanded = text.slice(s, e).trim();
    if (expanded && expanded.length <= 36) return expanded;
  } catch {}
  return fallbackTxt;
}

let pendingSelectionText = '';
let _selChangeTimer = null;

function hideSelToolbar() {
  const bar = document.getElementById('sel-toolbar');
  if (bar) bar.hidden = true;
}

function showSelToolbarAtRect(txt, rect) {
  const bar = document.getElementById('sel-toolbar');
  if (!bar || !txt || !rect) return;
  pendingSelectionText = txt;
  const wbBtn = document.getElementById('sel-wb-btn');
  if (wbBtn) wbBtn.hidden = txt.length > 40;
  const sbBtn = document.getElementById('sel-sidebar-btn');
  if (sbBtn) sbBtn.hidden = !isLookupEligible(txt) && txt.length > 40;

  bar.hidden = false;
  const bw = bar.offsetWidth || 260;
  const bh = bar.offsetHeight || 34;
  let left = rect.left + (rect.width - bw) / 2;
  left = Math.max(8, Math.min(window.innerWidth - bw - 8, left));
  let top = rect.top - bh - 8;
  if (top < 36) top = Math.min(window.innerHeight - bh - 8, rect.bottom + 8);
  bar.style.left = `${Math.round(left)}px`;
  bar.style.top = `${Math.round(top)}px`;
}

function getReadingSelectionInfo() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
  const range = sel.getRangeAt(0);
  const anchorEl = range.commonAncestorContainer?.nodeType === 1
    ? range.commonAncestorContainer
    : range.commonAncestorContainer?.parentElement;
  if (!anchorEl) return null;
  if (anchorEl.closest('input, textarea, #insp-dock, #tour-overlay, #sel-toolbar, #hl-mini-pop, #dict-popover')) return null;
  if (!anchorEl.closest('#lec-content, #codex-container, #drill-stage, #exams-stage')) return null;

  let txt = sel.toString().trim();
  if (!txt) return null;
  if (/^[A-Za-z0-9\-/+]+$/.test(txt)) {
    const expanded = expandHyphenSelection(sel, txt);
    const expInfo = lookupOfflineTerm(expanded);
    if (expInfo && expInfo.glossZh) txt = expanded;
  }
  const rect = range.getBoundingClientRect();
  if (!rect || (rect.width === 0 && rect.height === 0)) return null;
  return { txt, rect };
}

function highlightPendingSelection(color) {
  if (!pendingSelectionText) return;
  addHighlightItem(pendingSelectionText, color);
  pendingSelectionText = '';
  hideSelToolbar();
  window.getSelection()?.removeAllRanges();
}

function openSelectionInSidebar() {
  if (!pendingSelectionText) return;
  const txt = pendingSelectionText;
  hideSelToolbar();
  hideDictPopover();
  const info = lookupOfflineTerm(txt);
  if (info) activeInspEntry = info;
  if (isAnyPdfOpenInActiveTab()) {
    if (STATE.activeTab === 'lectures') closePdfPane();
    else if (STATE.activeTab === 'drills') closeDrillPdfPane();
    else if (STATE.activeTab === 'exams') closeExamPdfPane();
  }
  STATE.inspOpen = true;
  STATE.inspTab = 'dict';
  saveState();
  syncInspectorLayout();
  renderInspector();
}

function addSelectionToWordbook() {
  if (!pendingSelectionText) return;
  const info = lookupOfflineTerm(pendingSelectionText);
  if (info) addOrToggleWord(info);
  pendingSelectionText = '';
  hideSelToolbar();
  window.getSelection()?.removeAllRanges();
}

document.addEventListener('mouseup', e => {
  const bar = document.getElementById('sel-toolbar');
  const hlPop = document.getElementById('hl-mini-pop');
  const pop = document.getElementById('dict-popover');
  if (bar?.contains(e.target) || hlPop?.contains(e.target) || pop?.contains(e.target)) return;
  if (e.target.closest('input, textarea, #insp-dock, #tour-overlay')) return;

  const sel = window.getSelection();
  const hasDraggedSelection = Boolean(sel && !sel.isCollapsed && sel.toString().trim().length >= 2);

  // Clicking an existing highlight mark (without dragging a new selection) opens highlight manager
  const hlEl = e.target.closest('mark.user-hl');
  if (hlEl && !hasDraggedSelection) {
    showHlMiniPop(hlEl);
    return;
  }

  // Clicking or double-clicking a compound glossary term (e.g. CRISP-DM) inspects the whole term
  const gTermEl = e.target.closest('.g-term');
  if (gTermEl && (!hasDraggedSelection || e.detail >= 2)) {
    hideSelToolbar();
    hideHlMiniPop();
    inspectTerm(gTermEl.dataset.term, e);
    return;
  }

  const info = getReadingSelectionInfo();
  if (!info) {
    hideSelToolbar();
    if (!hlEl) hideHlMiniPop();
    return;
  }

  // Double-click a single lookup-eligible word -> instant lookup; drag selection -> highlight + action toolbar
  if (e.detail >= 2 && isLookupEligible(info.txt)) {
    hideSelToolbar();
    hideHlMiniPop();
    inspectTerm(info.txt, e);
  } else if (info.txt.length >= 2 && info.txt.length <= 600) {
    hideDictPopover();
    hideHlMiniPop();
    showSelToolbarAtRect(info.txt, info.rect);
  } else {
    hideSelToolbar();
  }
});

// Tablet touch / stylus selection support (iPadOS / Android / Surface Pen fire selectionchange without mouseup)
document.addEventListener('selectionchange', () => {
  if (_selChangeTimer) clearTimeout(_selChangeTimer);
  _selChangeTimer = setTimeout(() => {
    const pop = document.getElementById('dict-popover');
    if (pop && !pop.classList.contains('hidden')) return;
    const info = getReadingSelectionInfo();
    if (info && info.txt.length >= 2 && info.txt.length <= 600) {
      showSelToolbarAtRect(info.txt, info.rect);
    } else {
      hideSelToolbar();
    }
  }, 180);
});

document.addEventListener('pointerdown', e => {
  const pop = document.getElementById('dict-popover');
  if (pop && !pop.classList.contains('hidden') && !pop.contains(e.target)) {
    hideDictPopover();
  }
  const hlPop = document.getElementById('hl-mini-pop');
  if (hlPop && !hlPop.hidden && !hlPop.contains(e.target) && !e.target.closest('mark.user-hl')) {
    hideHlMiniPop();
  }
  const bar = document.getElementById('sel-toolbar');
  if (bar && !bar.hidden && !bar.contains(e.target)) {
    hideSelToolbar();
  }
  // When sidebar is in unpinned overlay mode, tapping outside dismisses it cleanly
  const dock = document.getElementById('insp-dock');
  if (
    dock &&
    STATE.inspPinned === false &&
    isInspectorVisible() &&
    !dock.contains(e.target) &&
    !e.target.closest('#insp-toggle-btn, #insp-edge-btn, #sel-toolbar, #hl-mini-pop, #dict-popover, .g-term, mark.user-hl')
  ) {
    closeInspector();
  }
});

function captureSelection() {
  if (!pendingSelectionText) return;
  STATE.clips.unshift({
    id: 'c_' + Date.now(),
    text: pendingSelectionText,
    src: getCurrentSrcLabel()
  });
  pendingSelectionText = '';
  hideSelToolbar();
  window.getSelection()?.removeAllRanges();
  saveState();
  renderNotesDrawer();
}

function deleteClip(id) {
  STATE.clips = STATE.clips.filter(c => c.id !== id);
  saveState();
  renderNotesDrawer();
}

function clearClips() {
  STATE.clips = [];
  saveState();
  renderNotesDrawer();
}

function downloadBlob(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function exportNotesMd() {
  const lines = [
    '# IS6400 笔记与高亮',
    '',
    '## 随手笔记',
    STATE.freeNote || '（无）',
    '',
    '## 高亮词汇',
    ...(STATE.highlights || []).map((h, i) => `${i + 1}. **[${h.src || '-'} · ${h.color || 'yellow'}]** ${h.text}${isTextInWordbook(h.text) ? ' *(同时在生词本)*' : ''}`),
    '',
    '## 划词摘录',
    ...STATE.clips.map((c, i) => `${i + 1}. **[${c.src}]** ${c.text}${isTextInWordbook(c.text) ? ' *(同时在生词本)*' : ''}`)
  ];
  downloadBlob('IS6400_Stickies_Notes.md', lines.join('\n'), 'text/markdown;charset=utf-8');
}

function toggleBackupMenu(e) {
  e.stopPropagation();
  document.getElementById('backup-menu')?.classList.toggle('open');
}
document.addEventListener('click', () => {
  document.getElementById('backup-menu')?.classList.remove('open');
});

function exportProgress() {
  downloadBlob('IS6400_MacOS9_Backup.json', JSON.stringify(STATE, null, 2), 'application/json');
}

function importProgress(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      STATE = {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        drillFilter: { ...DEFAULT_STATE.drillFilter, ...(parsed.drillFilter || {}) }
      };
      saveState();
      initApp();
      alert('读档成功：已恢复讲义进度、题库记录、真题草稿与笔记。');
    } catch {
      alert('JSON 文件格式无效');
    } finally {
      e.target.value = '';
    }
  };
  reader.readAsText(file);
}

function exportMistakesMd() {
  const wrongs = window.DRILLS_DATA.filter(q => STATE.drillResults[q.id]?.status === 'wrong');
  const lines = [
    '# IS6400 错题本导出',
    '',
    `错题数：${wrongs.length} / ${window.DRILLS_DATA.length}`,
    ''
  ];
  wrongs.forEach(q => {
    lines.push(`## ${q.id} (${q.week} · ${q.type})`);
    lines.push(`- 题目：${q.stemEn}`);
    lines.push(`- 标准答案：\`${formatStandardAns(q)}\``);
    lines.push(`- 解析：${q.explainZh}`);
    lines.push('');
  });
  downloadBlob('IS6400_Mistakes.md', lines.join('\n'), 'text/markdown;charset=utf-8');
}

function resetProgress() {
  if (!confirm('确认清空本地刷题记录与便利贴草稿吗？')) return;
  localStorage.removeItem(STORAGE_KEY);
  STATE = structuredClone(DEFAULT_STATE);
  initApp();
}

/* ==========================================================================
   FIRST-VISIT INTERACTIVE USER GUIDE & UNOFFICIAL DISCLAIMER
   ========================================================================== */
const GUIDE_STEPS = [
  {
    selector: null,
    place: 'center',
    isDisclaimer: true,
    title: 'IS6400 · 非官方复习站',
    badge: '免责声明 · 1 / 2',
    nextLabel: '我已知晓，看实用技巧 ▶',
    heading: '非官方复习站 · 使用前声明',
    desc: '本站为个人结合 AI 整理的 IS6400 非官方复习站，与香港城市大学（CityU）及授课教师/课程团队无任何官方关系。',
    tip: '整理与参考答案可能存在疏漏，所有知识点、公式与考试要求请一律以 Canvas 原始课件、Sample Final 及官方通知为准。'
  },
  {
    selector: null,
    place: 'center',
    title: 'IS6400 · 非官方复习站',
    badge: '实用技巧 · 2 / 2',
    nextLabel: '开始复习 ✓',
    heading: '3 个隐藏实用技巧',
    htmlDesc: '<ol class="tour-list"><li><strong>右侧概念速览 &amp; 词典栏</strong>：右侧停靠栏随章节自动列出本讲核心术语；点击正文虚线术语或双击英文词即刻查词并加入生词本，开 PDF 时自动让位不遮挡。</li><li><strong>分屏核对原课件</strong>：讲义与真题里点「PDF / 原卷预览」可在右侧对照老师原文件。</li><li><strong>本地进度存档</strong>：进度、生词本与笔记存在当前浏览器，换设备前点顶栏「存档 / 读档」备份 .json。</li></ol>',
    tip: '随时可点顶栏「非官方复习站」或「? 指引」重看本声明与技巧。'
  }
];

let guideIdx = 0;
let guideOpen = false;

function startGuide(stepIdx = 0) {
  document.getElementById('backup-menu')?.classList.remove('open');
  if (STATE.activeTab !== 'lectures') switchTab('lectures');
  document.getElementById('lec-rail')?.classList.remove('collapsed');

  guideIdx = Math.max(0, Math.min(GUIDE_STEPS.length - 1, stepIdx));
  guideOpen = true;
  const ov = document.getElementById('tour-overlay');
  if (ov) {
    ov.classList.add('open');
    ov.setAttribute('aria-hidden', 'false');
  }
  renderGuideStep();
}

function closeGuide(markSeen = true) {
  guideOpen = false;
  const ov = document.getElementById('tour-overlay');
  if (ov) {
    ov.classList.remove('open');
    ov.setAttribute('aria-hidden', 'true');
  }
  if (markSeen && !STATE.seenGuide) {
    STATE.seenGuide = true;
    saveState();
  }
}

function nextGuideStep() {
  if (guideIdx >= GUIDE_STEPS.length - 1) {
    closeGuide(true);
  } else {
    guideIdx += 1;
    renderGuideStep();
  }
}

function prevGuideStep() {
  if (guideIdx > 0) {
    guideIdx -= 1;
    renderGuideStep();
  }
}

function renderGuideStep() {
  if (!guideOpen) return;
  const step = GUIDE_STEPS[guideIdx];
  const ov = document.getElementById('tour-overlay');
  const ring = document.getElementById('tour-ring');
  const card = document.getElementById('tour-card');
  const target = step.selector ? document.querySelector(step.selector) : null;
  if (!ring || !card) return;

  document.getElementById('tour-title').textContent = step.title || 'IS6400 · 使用指引（非官方自制复习站）';
  const badgeEl = document.getElementById('tour-step-badge');
  badgeEl.textContent = step.badge || `使用指引 · ${guideIdx + 1} / ${GUIDE_STEPS.length}`;
  badgeEl.classList.toggle('warn', Boolean(step.isDisclaimer));
  document.getElementById('tour-heading').textContent = step.heading;
  const descEl = document.getElementById('tour-desc');
  if (step.htmlDesc) descEl.innerHTML = step.htmlDesc;
  else descEl.textContent = step.desc || '';
  document.getElementById('tour-tip').textContent = step.tip;

  const prevBtn = document.getElementById('tour-prev-btn');
  const nextBtn = document.getElementById('tour-next-btn');
  if (prevBtn) prevBtn.style.display = guideIdx === 0 ? 'none' : 'inline-flex';
  if (nextBtn) nextBtn.textContent = step.nextLabel || (guideIdx === GUIDE_STEPS.length - 1 ? '开始复习 ✓' : '下一步 ▶');

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isCenter = step.place === 'center' || !target;
  if (ov) ov.classList.toggle('centered', isCenter);

  let rect = { left: vw / 2 - 100, top: vh / 2 - 50, width: 200, height: 100, right: vw / 2 + 100, bottom: vh / 2 + 50 };
  if (isCenter) {
    ring.style.display = 'none';
  } else {
    ring.style.display = 'block';
    rect = target.getBoundingClientRect();
    const pad = 2;
    const rLeft = Math.max(0, rect.left - pad);
    const rTop = Math.max(0, rect.top - pad);
    const rWidth = Math.min(vw - rLeft, rect.width + pad * 2);
    const rHeight = Math.min(vh - rTop, rect.height + pad * 2);
    ring.style.left = `${Math.round(rLeft)}px`;
    ring.style.top = `${Math.round(rTop)}px`;
    ring.style.width = `${Math.round(rWidth)}px`;
    ring.style.height = `${Math.round(rHeight)}px`;
  }

  const cw = card.offsetWidth || 400;
  const ch = card.offsetHeight || 240;
  const gap = 14;
  let left = (vw - cw) / 2;
  let top = (vh - ch) / 2;

  if (step.place === 'below') {
    left = Math.max(12, Math.min(vw - cw - 12, rect.left + (rect.width - cw) / 2));
    top = rect.bottom + gap;
    if (top + ch > vh - 12) top = Math.max(12, rect.top - ch - gap);
  } else if (step.place === 'below-right') {
    left = vw - cw - 16;
    top = rect.bottom + gap;
  } else if (step.place === 'right') {
    left = rect.right + gap;
    top = rect.top + 36;
    if (left + cw > vw - 12) {
      left = Math.max(12, (vw - cw) / 2);
      top = Math.min(vh - ch - 24, Math.max(60, rect.top + 40));
    }
  } else if (step.place === 'center-over') {
    left = rect.left + (rect.width - cw) / 2;
    top = rect.top + Math.min(90, Math.max(24, (rect.height - ch) / 2));
  }

  left = Math.max(12, Math.min(vw - cw - 12, left));
  top = Math.max(12, Math.min(vh - ch - 12, top));
  card.style.left = `${Math.round(left)}px`;
  card.style.top = `${Math.round(top)}px`;
}

window.addEventListener('resize', () => {
  if (guideOpen) renderGuideStep();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (guideOpen) {
      e.preventDefault();
      closeGuide(true);
    } else if (!document.getElementById('dict-popover')?.classList.contains('hidden')) {
      hideDictPopover();
    }
  }
});

let _countdownTimer = null;
function initApp() {
  if (document.getElementById('exam-countdown')) {
    updateExamCountdown();
    if (_countdownTimer) clearInterval(_countdownTimer);
    _countdownTimer = setInterval(updateExamCountdown, 1000);
  }
  applyAppearance();
  updateGlobalDrillBadge();
  if (window.innerWidth < 1100 && !localStorage.getItem(STORAGE_KEY)) {
    STATE.inspOpen = false;
  }
  switchTab(STATE.activeTab || 'lectures');
  syncInspectorLayout();
  renderInspector();
  if (!STATE.seenGuide) {
    setTimeout(() => startGuide(0), 250);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initApp();
  window.addEventListener('load', () => renderMathInPage(document.body));
});
