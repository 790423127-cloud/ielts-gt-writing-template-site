const ANSWERS = Array.isArray(window.MODEL_ANSWERS) ? window.MODEL_ANSWERS : [];
const SUBTYPE_LABEL = window.SUBTYPE_UI?.labels?.subtype || '小题型';
const storeKey = 'ielts-derived-template-simple-v3';

const TD = window.TEMPLATES_DATA || {};
const T2_C_ROUTES = TD.T2_C_ROUTES || [];
const TEMPLATES = TD.TEMPLATES || {};
const TEMPLATE_ORDER = TD.TEMPLATE_ORDER || [];
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s = '') => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const wordCount = s => (String(s).match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).length;

let state = JSON.parse(localStorage.getItem(storeKey) || '{}');
let filter = 'all';
let taskFilter = 'all';

function save() { localStorage.setItem(storeKey, JSON.stringify(state)); }
function progress(id) { return state[id] || { checks: {}, completed: false }; }
function setProgress(id, data) { state[id] = { ...progress(id), ...data }; save(); updateStats(); }
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; setTimeout(() => el.hidden = true, 1800); }
function templateOf(a) { return TEMPLATES[a.templateKey] || TEMPLATES.t1_formal || {}; }
function answerById(id) { return ANSWERS.find(a => a.id === id); }
function slotLines(a) { return String(a.slotText || '').split('\n').map(x => x.trim()).filter(Boolean); }

function counts() {
  return TEMPLATE_ORDER.reduce((acc, key) => {
    acc[key] = ANSWERS.filter(a => a.templateKey === key).length;
    return acc;
  }, {});
}

function auditSummary() {
  const issues = [];
  ANSWERS.forEach(a => {
    const t = templateOf(a);
    const w = wordCount(a.modelAnswer);
    if (w < t.minWords || w > t.maxWords) issues.push(`${a.id}:字数${w}`);
  });
  const t1w = ANSWERS.filter(a => a.task === 'Task 1').map(a => wordCount(a.modelAnswer));
  const t2w = ANSWERS.filter(a => a.task === 'Task 2').map(a => wordCount(a.modelAnswer));
  const avg = arr => arr.length ? Math.round(arr.reduce((x, y) => x + y, 0) / arr.length) : 0;
  return {
    ok: issues.length === 0,
    total: ANSWERS.length,
    issueCount: issues.length,
    issues,
    t1: { min: t1w.length ? Math.min(...t1w) : 0, max: t1w.length ? Math.max(...t1w) : 0, avg: avg(t1w), count: t1w.length },
    t2: { min: t2w.length ? Math.min(...t2w) : 0, max: t2w.length ? Math.max(...t2w) : 0, avg: avg(t2w), count: t2w.length }
  };
}

function fixedParagraphs(lines) {
  return (lines || []).map((p, i) =>
    `<div class="fixed-paragraph"><span class="para-num">${i + 1}</span><p>${esc(p)}</p></div>`
  ).join('');
}

function essayIntroLines(answer) {
  const first = String(answer?.modelAnswer || '').split(/\n\n+/)[0] || '';
  return first.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
}

function t2IntroGuideHtml(t) {
  if (!t?.id?.startsWith('t2_')) return '';
  const g = TD.T2_INTRO_GUIDE;
  const ir = t.introRewrite;
  if (!g || !ir) return '';
  const steps = (g.steps || []).map(s =>
    `<div class="intro-step"><span class="intro-step-n">${s.n}</span><div><strong>${esc(s.zh)}</strong><p>${esc(s.en)}</p><small>${esc(s.tip)}</small></div></div>`
  ).join('');
  const swap = (g.paraphrase || []).map(p =>
    `<div class="intro-swap"><span class="intro-from">${esc(p.from)}</span><span class="intro-arrow">→</span><span class="intro-to">${esc(p.to)}</span></div>`
  ).join('');
  const formulas = (ir.formulas || []).map(f => `<div class="intro-formula">${esc(f)}</div>`).join('');
  const exLines = (ir.example?.lines || []).map((line, i) =>
    `<div class="intro-ex-line"><span>${i + 1}</span><p>${esc(line)}</p></div>`
  ).join('');
  return `<div class="intro-guide-box">
    <h4>${esc(g.title)}</h4>
    <p class="hint">${esc(g.summary)}</p>
    <div class="intro-steps">${steps}</div>
    <div class="intro-formula-block">
      <b>本模板第二句（背一种即可）</b>
      <p class="intro-pattern">${esc(ir.sentence2)}</p>
      <b>本模板第三句（固定背）</b>
      <p class="intro-pattern accent">${esc(ir.sentence3)}</p>
    </div>
    <div class="intro-formula-block"><b>完整公式（三句连写）</b>${formulas}</div>
    <div class="intro-example-block">
      <b>示例：题目 → 开头三句</b>
      <p class="intro-prompt">${esc(ir.example?.prompt || '')}</p>
      <div class="intro-ex-lines">${exLines}</div>
    </div>
    <div class="intro-swap-block"><b>常用改写对照（第一句用）</b>${swap}</div>
    ${g.avoid ? `<div class="avoid-box intro-avoid"><b>开头不要这样写</b><ul>${g.avoid.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
  </div>`;
}

function coachIntroPanel(answer) {
  if (answer.task !== 'Task 2') return '';
  const t = templateOf(answer);
  const lines = essayIntroLines(answer);
  const slotIntro = slotLines(answer).find(l => l.startsWith('开头:'))?.slice(3).trim() || lines.join(' ');
  const lineHtml = lines.map((line, i) =>
    `<div class="intro-ex-line coach-intro-line"><span>${i + 1}</span><p>${esc(line)}</p></div>`
  ).join('');
  return `<section class="practice-panel intro-coach-panel">
    <h3>本篇第一段怎么改写</h3>
    <p class="hint">对照题目，把背景句换掉关键词；第二句按 <strong>${esc(t.name)}</strong> 表态或预告；第三句背模板收尾。</p>
    <div class="intro-example-block">
      <b>题目</b>
      <p class="intro-prompt">${esc(answer.prompt)}</p>
      <b>本篇开头（右边范文第一段 · 拆成 3 句）</b>
      <div class="intro-ex-lines">${lineHtml || `<p class="intro-pattern">${esc(slotIntro)}</p>`}</div>
    </div>
    ${t2IntroGuideHtml(t)}
  </section>`;
}

function variantBox(variant, key, active) {
  if (!variant?.fixed?.length) return '';
  return `<div class="variant-box ${active ? 'variant-active' : ''}">
    <div class="variant-head">
      <span class="variant-tag">${esc(variant.name || `套${key.toUpperCase()}`)}</span>
      ${active ? '<span class="variant-hint">本题对照这套</span>' : ''}
    </div>
    ${fixedParagraphs(variant.fixed)}
  </div>`;
}

function structureHtml(t, activeVariant) {
  const routes = t.routes ? `<div class="route-box"><b>T2-C 小路线</b>${t.routes.map(r => `<span class="route-tag">${esc(r)}</span>`).join('')}</div>` : '';
  let body = '';
  if (t.variants?.a && t.variants?.b) {
    body = `<div class="variants-wrap">
      <p class="variant-intro">每类模板有<strong>两套连接词</strong>：套A 与套B 结构相同，连接处写法不同。连接句可略长，但范文不必逐字照搬。</p>
      ${variantBox(t.variants.a, 'a', activeVariant === 'a')}
      ${variantBox(t.variants.b, 'b', activeVariant === 'b')}
    </div>`;
  } else {
    body = `<div class="fixed-template-box"><h4>固定背诵模板</h4>${fixedParagraphs(t.fixed)}</div>`;
  }
  const boost = t.wordBoost ? `<div class="boost-box"><b>${esc(t.wordBoost.title || '自然扩写字块')}</b>
    ${t.wordBoost.bullet1 ? `<p><strong>bullet 1 可加：</strong>${t.wordBoost.bullet1.map(x => `<span class="boost-line">${esc(x)}</span>`).join('')}</p>` : ''}
    ${t.wordBoost.bullet2 ? `<p><strong>bullet 2 可加：</strong>${t.wordBoost.bullet2.map(x => `<span class="boost-line">${esc(x)}</span>`).join('')}</p>` : ''}
    ${t.wordBoost.bullet3 ? `<p><strong>bullet 3 可加：</strong>${t.wordBoost.bullet3.map(x => `<span class="boost-line">${esc(x)}</span>`).join('')}</p>` : ''}
    ${t.wordBoost.bridge ? `<p><strong>过渡/补句：</strong>${t.wordBoost.bridge.map(x => `<span class="boost-line">${esc(x)}</span>`).join('')}</p>` : ''}
  </div>` : '';
  const notes = t.notes ? `<div class="notes-box"><b>怎么套用</b><ul>${t.notes.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  const avoid = t.avoid ? `<div class="avoid-box"><b>不要这样写</b><ul>${t.avoid.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  return `${routes}${body}${boost}${notes}${avoid}`;
}

function templateBadge(answer) {
  const t = templateOf(answer);
  return t.name?.replace(/^T1-\S+\s*/, '') || answer.templateKey || '模板';
}

function essayBox(answer, id = '') {
  return `<div class="essay-panel">
    <div class="essay-head"><h3>本题范文</h3><span class="pill">${wordCount(answer.modelAnswer)} 词 · 目标 ${esc(answer.targetWords)}</span></div>
    <div class="badges" style="margin-bottom:10px">
      <span class="badge">${esc(answer.cambridge)}</span>
      <span class="badge gold">${esc(SUBTYPE_LABEL)}：${esc(answer.subtype)}</span>
      <span class="badge variant-badge">${esc(templateBadge(answer))}</span>
      ${answer.t2Route ? `<span class="badge">${esc(answer.t2Route)}</span>` : ''}
    </div>
    <div class="model-box" id="${id}">${esc(answer.modelAnswer)}</div>
  </div>`;
}

function sideBySidePanel(answer) {
  const t = templateOf(answer);
  return `<section class="side-by-side-panel">
    <div class="side-col template-side">
      <div class="side-title"><span>左边：固定模板 + 扩写字块</span><b>${esc(t.name)}</b></div>
      ${templatePanel(t)}
    </div>
    <div class="side-col essay-side">
      <div class="side-title"><span>右边：本题范文（看怎么替换方括号）</span><b>${esc(answer.title)}</b></div>
      ${essayBox(answer, 'coachEssay')}
    </div>
  </section>`;
}

function slotPanel(answer) {
  const rows = slotLines(answer);
  if (!rows.length) return '';
  return `<section class="practice-panel">
    <h3>范文段落拆解</h3>
    <p class="hint">左边模板句型与右边范文一一对应：T1 用 Regarding / First·Also·Finally；T2 用 Firstly / On the one hand / Regarding the first question 等标记。</p>
    <div class="slots">${rows.map((line, i) => {
      const idx = line.indexOf(':');
      const label = idx > -1 ? line.slice(0, idx).trim() : `要点 ${i + 1}`;
      const value = idx > -1 ? line.slice(idx + 1).trim() : line;
      return `<div class="slot readonly-slot"><label>${esc(label)}</label><div class="suggest advice-box">${esc(value)}</div></div>`;
    }).join('')}</div>
  </section>`;
}

function templatePanel(t, activeVariant) {
  return `<section class="template-panel">
    <div class="template-panel-head"><h3>${esc(t.name)}</h3><span class="pill">${esc(t.target)}</span></div>
    <p class="hint">${esc(t.use)}</p>
    <div class="when-strip">${(t.when || []).map(w => `<span class="when-tag">${esc(w)}</span>`).join('')}</div>
    ${t2IntroGuideHtml(t)}
    <h4>固定背诵模板（只替换方括号）</h4>
    ${structureHtml(t, activeVariant)}
  </section>`;
}

function renderHome() {
  const done = ANSWERS.filter(a => progress(a.id).completed).length;
  const c = counts();
  const audit = auditSummary();
  const metrics = TEMPLATE_ORDER.map(key => `<div class="metric"><b>${c[key] || 0}</b><span>${esc(TEMPLATES[key].name)}</span></div>`).join('');
  const auditHtml = audit.ok
    ? `<div class="audit-ok"><b>48 题 · 5 套模板 · 范文已按模板句型对齐</b><p>T1 字数 ${audit.t1.min}-${audit.t1.max} · T2 字数 ${audit.t2.min}-${audit.t2.max}</p><div class="audit-grid"><div><strong>5</strong>套模板</div><div><strong>48</strong>篇范文</div><div><strong>${done}</strong>题已完成</div></div></div>`
    : `<div class="audit-warn"><b>需检查 ${audit.issueCount} 项</b><p>${esc(audit.issues.join(' · '))}</p></div>`;

  $('#homeView').innerHTML = `
    ${auditHtml}
    <div class="hero"><h2>固定模板 + 48 篇范文</h2><p><strong>Task 1</strong>：按收信人分 2 套（正式 / 私人）。<strong>Task 2</strong>：按问法分 3 套（立场 / 双方 / 双问题）。左边背模板，右边看同题范文怎么填。</p></div>
    <div class="metric-grid">
      <div class="metric"><b>48</b><span>范文</span></div>
      <div class="metric"><b>5</b><span>模板</span></div>
      <div class="metric"><b>${done}</b><span>已完成</span></div>
      <div class="metric"><b>5.0</b><span>目标分数</span></div>
    </div>
    <div class="section-title"><div><h2>学习顺序</h2><p>① 看题目问法 → ② 选模板 → ③ 左右对照 → ④ 用扩写字块补字数</p></div><button class="btn primary" data-go="templates">看 5 套模板</button></div>
    <div class="plan-grid">
      <div class="plan-card"><h3>Task 1</h3><ul><li>机构/陌生人 → 正式信</li><li>朋友/同事 → 私人信</li><li>三个 bullet 各一段</li></ul></div>
      <div class="plan-card"><h3>Task 2</h3><ul><li>agree/disagree → 立场判断</li><li>both views → 双方权衡</li><li>两个问号 → 双问题</li><li>开头固定 3 句：改写+表态/预告+万能收尾</li></ul></div>
      <div class="plan-card"><h3>左右对照</h3><ul><li>左边方括号换题目词</li><li>右边学自然表达</li><li>对照段落拆解</li></ul></div>
    </div>
    <div class="section-title"><div><h2>题量分布</h2></div><button class="btn" data-go="library">进入 48 题</button></div>
    <div class="metric-grid">${metrics}</div>`;
  bindGo();
}

function renderTemplates() {
  const cards = TEMPLATE_ORDER.map(key => {
    const t = TEMPLATES[key];
    const example = ANSWERS.find(a => a.templateKey === key);
    const subtypes = [...new Set(ANSWERS.filter(a => a.templateKey === key).map(a => a.subtype))];
    return `<article class="long-card" id="tpl-${key}">
      <div class="long-head ${key.startsWith('t1') ? 't1' : 't2'}">
        <div><p class="eyebrow">${esc(t.en)}</p><h2>${esc(t.name)}</h2><p>${esc(t.use)}</p></div>
        <span class="pill">${esc(t.target)} · ${ANSWERS.filter(a => a.templateKey === key).length} 题</span>
      </div>
      <div class="long-signal"><b>规则：</b>左边背固定模板 + 扩写字块；右边范文示范如何把题目内容填进方括号。表达要自然，不必逐字照搬。</div>
      <div class="long-tabs">
        <button class="long-tab active" data-tab="steps">固定模板</button>
        ${key.startsWith('t2_') ? '<button class="long-tab" data-tab="intro">第一段改写</button>' : ''}
        <button class="long-tab" data-tab="example">左右对照</button>
        <button class="long-tab" data-tab="subtypes">覆盖题型</button>
      </div>
      <section class="long-panel active" data-panel="steps">${templatePanel(t)}</section>
      ${key.startsWith('t2_') ? `<section class="long-panel" data-panel="intro">${t2IntroGuideHtml(t) || '<div class="empty">暂无</div>'}</section>` : ''}
      <section class="long-panel" data-panel="example">
        ${example ? `${sideBySidePanel(example)}<div class="btn-row"><button class="btn primary" data-open="${esc(example.id)}">打开示例题完整学习</button></div>` : '<div class="empty">暂无示例</div>'}
      </section>
      <section class="long-panel" data-panel="subtypes">
        <div class="subtype-list">${subtypes.map(x => `<div class="subtype-box"><strong>${esc(x)}</strong><span>同一固定模板，替换题目关键词、原因、例子和结果。</span></div>`).join('')}</div>
      </section>
    </article>`;
  }).join('');

  $('#templatesView').innerHTML = `<div class="hero"><h2>5 套固定背诵模板</h2><p>T1 两套（正式 9 + 私人 15）· T2 三套（立场 6 + 双方 5 + 双问题 13）。每套含扩写字块。</p></div>${cards}`;
  bindTemplateTabs();
  $$('[data-open]').forEach(b => b.onclick = () => openCoach(b.dataset.open));
}

function bindTemplateTabs() {
  $$('.long-card').forEach(card => {
    $$('.long-tab', card).forEach(btn => {
      btn.onclick = () => {
        $$('.long-tab', card).forEach(x => x.classList.toggle('active', x === btn));
        $$('.long-panel', card).forEach(p => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
      };
    });
  });
}

function renderLibrary() {
  const chips = [{ id: 'all', label: '全部' }, ...TEMPLATE_ORDER.map(k => ({ id: k, label: TEMPLATES[k].name }))];
  const list = ANSWERS.filter(a => {
    if (taskFilter !== 'all' && a.task !== taskFilter) return false;
    return filter === 'all' || a.templateKey === filter;
  });
  $('#libraryView').innerHTML = `
    <div class="hero"><h2>48 题逐题学习</h2><p>每题：左边固定模板 + 扩写字块 + 右边自然范文 + 段落拆解。</p></div>
    <div class="filter-row">
      <button class="filter ${taskFilter === 'all' ? 'active' : ''}" data-task="all">全部</button>
      <button class="filter ${taskFilter === 'Task 1' ? 'active' : ''}" data-task="Task 1">Task 1</button>
      <button class="filter ${taskFilter === 'Task 2' ? 'active' : ''}" data-task="Task 2">Task 2</button>
    </div>
    <div class="filter-row">${chips.map(c => `<button class="filter ${filter === c.id ? 'active' : ''}" data-filter="${c.id}">${esc(c.label)}</button>`).join('')}</div>
    <div class="question-grid">${list.map(a => `<article class="question-card">
      <div class="badges"><span class="badge">${esc(a.task)}</span><span class="badge gold">${esc(templateOf(a).name)}</span><span class="badge variant-badge">${esc(templateBadge(a))}</span><span class="badge">${esc(a.subtype)}</span></div>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.prompt.replace(/\n+/g, ' ')).slice(0, 160)}${a.prompt.length > 160 ? '…' : ''}</p>
      <button class="btn primary" data-open="${esc(a.id)}">${progress(a.id).completed ? '继续学习' : '开始学习'}</button>
    </article>`).join('')}</div>`;
  $$('[data-task]').forEach(b => b.onclick = () => { taskFilter = b.dataset.task; renderLibrary(); });
  $$('[data-filter]').forEach(b => b.onclick = () => { filter = b.dataset.filter; renderLibrary(); });
  $$('[data-open]').forEach(b => b.onclick = () => openCoach(b.dataset.open));
}

function openCoach(id) {
  const answer = answerById(id);
  if (!answer) return;
  const p = progress(id);
  const t = templateOf(answer);
  const min = t.minWords;
  const max = t.maxWords;

  $('#coachMeta').textContent = `${answer.cambridge} · ${answer.task} · ${t.name}`;
  $('#coachTitle').textContent = answer.title;
  $('#coachContent').innerHTML = `
    <div class="coach-layout-single">
      <div class="prompt-box">${esc(answer.prompt)}</div>
      ${sideBySidePanel(answer)}
      ${coachIntroPanel(answer)}
      ${slotPanel(answer)}
      <section class="practice-panel">
        <h3>学习自检</h3>
        <div class="checklist">
          <label><input type="checkbox" data-check="template" ${p.checks?.template ? 'checked' : ''}> 模板类型选对（${esc(t.name)}）</label>
          <label><input type="checkbox" data-check="answer" ${p.checks?.answer ? 'checked' : ''}> ${answer.task === 'Task 1' ? '三个 bullet 都在范文里完成' : '题目每个问题都直接回答'}</label>
          <label><input type="checkbox" data-check="words" ${p.checks?.words ? 'checked' : ''}> 字数在 ${min}-${max} 词左右</label>
          <label><input type="checkbox" data-check="natural" ${p.checks?.natural ? 'checked' : ''}> 右边范文表达自然（不必和左边模板逐字相同）</label>
        </div>
        <div class="btn-row">
          <button class="btn" id="copyEssay">复制本篇范文</button>
          <button class="btn primary" id="markDone">标记完成</button>
        </div>
      </section>
    </div>`;

  $$('[data-check]').forEach(el => {
    el.onchange = () => {
      const pr = progress(id);
      pr.checks = pr.checks || {};
      pr.checks[el.dataset.check] = el.checked;
      setProgress(id, { checks: pr.checks });
    };
  });
  $('#copyEssay').onclick = async () => {
    await navigator.clipboard.writeText($('#coachEssay').textContent);
    toast('已复制范文');
  };
  $('#markDone').onclick = () => {
    const checks = progress(id).checks || {};
    if (!['template', 'answer', 'words', 'natural'].every(k => checks[k])) {
      toast('请先完成 4 项自检');
      return;
    }
    setProgress(id, { completed: true });
    toast('已标记完成');
    renderProgress();
    updateStats();
  };
  $('#coachDialog').showModal();
}

function renderProgress() {
  const done = ANSWERS.filter(a => progress(a.id).completed);
  $('#progressView').innerHTML = `
    <div class="hero"><h2>学习进度</h2><p>完成标准：背熟左边固定模板、读完右边范文拆解、通过 4 项自检。</p></div>
    <div class="progress-block"><h3>已完成 ${done.length} / ${ANSWERS.length}</h3>
      <div class="progress-list">${done.length ? done.map(a => `<div class="progress-item"><strong>${esc(a.title)}</strong><span>${esc(templateOf(a).name)} · ${wordCount(a.modelAnswer)} 词</span></div>`).join('') : '<div class="empty">还没有完成的题目。</div>'}
    </div></div>`;
}

function updateStats() {
  const el = $('#doneCount');
  if (el) el.textContent = ANSWERS.filter(a => progress(a.id).completed).length;
}

function setView(view) {
  $$('.view').forEach(x => x.classList.remove('active'));
  $$('.nav').forEach(x => x.classList.toggle('active', x.dataset.view === view));
  $('#' + view + 'View').classList.add('active');
  const titles = {
    home: '固定模板学习站',
    templates: '5 套模板',
    library: '48 题题库',
    progress: '我的进度'
  };
  $('#pageTitle').textContent = titles[view] || titles.home;
  if (view === 'home') renderHome();
  if (view === 'templates') renderTemplates();
  if (view === 'library') renderLibrary();
  if (view === 'progress') renderProgress();
}

function bindGo() { $$('[data-go]').forEach(b => b.onclick = () => setView(b.dataset.go)); }

$$('.nav').forEach(b => b.onclick = () => setView(b.dataset.view));
$('#closeDialog').onclick = () => $('#coachDialog').close();
$('#resetBtn').onclick = () => {
  if (confirm('确定清空学习进度？')) {
    state = {};
    save();
    updateStats();
    renderProgress();
    toast('进度已清空');
  }
};

const SCOPE_TO_TEMPLATE = {
  t1_formal: 't1_formal',
  t1_informal: 't1_personal',
  t1_semi: 't1_personal',
  t1_personal: 't1_personal',
  t2_opinion: 't2_opinion',
  t2_two_sides: 't2_two_sides',
  t2_two_question: 't2_two_question'
};

function focusTemplateScope(scope) {
  const key = SCOPE_TO_TEMPLATE[scope];
  if (!key || !TEMPLATES[key]) return;
  setView('templates');
  requestAnimationFrame(() => {
    const card = document.getElementById(`tpl-${key}`);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    card.classList.add('scope-focus');
    setTimeout(() => card.classList.remove('scope-focus'), 2400);
    toast(`已定位：${TEMPLATES[key].name}`);
  });
}

const params = new URLSearchParams(location.search);
const initialView = params.get('view');
const initialScope = params.get('scope');

if (initialScope && SCOPE_TO_TEMPLATE[initialScope]) {
  focusTemplateScope(initialScope);
} else if (['home', 'templates', 'library', 'progress'].includes(initialView)) {
  setView(initialView);
} else {
  renderHome();
}
updateStats();
const openId = params.get('open');
if (openId && answerById(openId)) {
  setView('library');
  openCoach(openId);
}