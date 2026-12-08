// ════════ Spring 2027 rail · CCCC ADN master calendar ════════
// Source: "Working ADN Spring 2027 Master Calendar" PDF (working copy, Dec 8 2026).
// To update: edit SPRING_ITEMS below. One object per calendar entry.
//   d    date 'YYYY-MM-DD'
//   c    course(s): '112' | '113' | '213' | '213CC' | 'ADN' (program-wide) — string or array
//   k    kind: exam | ati | assess | due | nclex | cp | lab | sim | clin | event | off
//   t    title        tm   time as printed (optional)
//   flag text shown in amber when the source calendar looks wrong or unclear (optional)

const SPRING_START = '2027-01-11';
const SPRING_WEEK1 = '2027-01-10';            // Sunday that opens "Week 1" on the calendar
const SPRING_END   = '2027-05-13';            // graduation
const SPRING_SOURCE = 'ADN Spring 2027 Master Calendar (working copy, Dec 8 2026)';

const SPRING_ASYNC = {   // weekly asynchronous concepts, from the Sunday column
  2: '213 Teaching & Learning', 3: '213 Professional Behaviors', 4: '112 Communication',
  5: '112 Healthcare Policy', 6: '112 Quality Improvement', 7: '213 Informatics',
  10: '113 Communication', 11: '113 Family', 12: '113 Sexuality 2 (Family Planning) · 113 Oxygenation',
  13: '113 Grief & Loss · 213 Family', 14: '213 Stress & Coping', 15: '213 Collaboration'
};

const SPRING_ITEMS = [
  // ── January ──
  {d:'2027-01-11', c:'112',   k:'event',  t:'Course & clinical orientation', tm:'0900–1500 (lunch 12–1)'},
  {d:'2027-01-12', c:'213',   k:'event',  t:'213BC course orientation', tm:'0900–1030'},
  {d:'2027-01-12', c:'213CC', k:'event',  t:'213CC course orientation', tm:'1030–1200'},
  {d:'2027-01-12', c:'213',   k:'event',  t:'213BC clinical orientation — all students, Lee Campus', tm:'1300–1500'},
  {d:'2027-01-13', c:'112',   k:'cp',     t:'Infection / Thermoregulation'},
  {d:'2027-01-14', c:'213',   k:'cp',     t:'QI / Managing Care', tm:'0900–1400'},
  {d:'2027-01-15', c:['112','213'], k:'clin', t:'Clinical site visits (Rex & MRH)', tm:'assigned times TBD'},
  {d:'2027-01-16', c:'213',   k:'clin',   t:'UNC clinical site visits', tm:'as assigned'},
  {d:'2027-01-18', c:'ADN',   k:'off',    t:'Holiday — no class'},
  {d:'2027-01-19', c:'112',   k:'ati',    t:'ATI Nutrition Practice A (proctored)', tm:'0900–1100'},
  {d:'2027-01-20', c:'112',   k:'cp',     t:'CP 1 · Oxygenation / Teaching & Learning'},
  {d:'2027-01-20', c:'213',   k:'ati',    t:'ATI Pharmacology Practice A (proctored)', tm:'1000–1200'},
  {d:'2027-01-20', c:'213',   k:'clin',   t:'Clinical site', tm:'1300–1600'},
  {d:'2027-01-21', c:'213',   k:'cp',     t:'CP 1 · Fluid & Electrolytes 1 (CKD)', tm:'0900–1000 · 1000–1230'},
  {d:'2027-01-22', c:'213CC', k:'lab',    t:'213CC lab', tm:'0900–1400'},
  {d:'2027-01-23', c:'213',   k:'clin',   t:'UNC clinical site visits', tm:'as assigned'},
  {d:'2027-01-25', c:'112',   k:'assess', t:'Skill assessment — head-to-toe', tm:'0900–1600 (as assigned)'},
  {d:'2027-01-26', c:'112',   k:'assess', t:'Skill assessment — head-to-toe', tm:'0900–1600 (as assigned)'},
  {d:'2027-01-27', c:'112',   k:'cp',     t:'CP 2 · Inflammation / Legal'},
  {d:'2027-01-28', c:'213',   k:'cp',     t:'CP 2 · F&E 2 (AKI) / Perfusion: Dysrhythmias', tm:'0900–1000 · 1000–1500'},
  {d:'2027-01-29', c:'213CC', k:'ati',    t:'On campus: Comprehensive Pre-Assessment (proctored)', tm:'0900–1100'},
  // ── February ──
  {d:'2027-02-02', c:'112',   k:'lab',    t:'Didactic lab — Chatham (no lunch)', tm:'0900–1300'},
  {d:'2027-02-03', c:'112',   k:'cp',     t:'CP 3 · Cellular Regulation'},
  {d:'2027-02-04', c:'213',   k:'cp',     t:'CP 3 · Perfusion: ACS'},
  {d:'2027-02-04', c:'112',   k:'lab',    t:'Didactic lab — Lee (no lunch)', tm:'0900–1300'},
  {d:'2027-02-05', c:'213CC', k:'lab',    t:'213CC lab', tm:'0900–1400'},
  {d:'2027-02-06', c:'112',   k:'due',    t:'Nutrition Practice A active learning templates due · Practice B opens 0800', tm:'2359'},
  {d:'2027-02-09', c:'112',   k:'due',    t:'Nutrition Practice B closes', tm:'2359'},
  {d:'2027-02-10', c:'112',   k:'cp',     t:'CP 4 · Fluid & Electrolytes / Acid–Base'},
  {d:'2027-02-11', c:'213',   k:'cp',     t:'CP 4 · Tissue Integrity (guest) / Perfusion: Hypovolemic Shock'},
  {d:'2027-02-16', c:'213',   k:'ati',    t:'On campus: Comprehensive Pre-Assessment (proctored)', tm:'0900–1100'},
  {d:'2027-02-16', c:'112',   k:'lab',    t:'Didactic lab — Chatham (no lunch)', tm:'0900–1300'},
  {d:'2027-02-17', c:'112',   k:'cp',     t:'CP 5 · Metabolism'},
  {d:'2027-02-18', c:'213',   k:'cp',     t:'CP 5 · Metabolism / Perfusion: Cardiogenic Shock'},
  {d:'2027-02-18', c:'112',   k:'lab',    t:'Didactic lab — Lee (no lunch)', tm:'0900–1300'},
  {d:'2027-02-19', c:'213CC', k:'lab',    t:'213CC lab', tm:'0900–1400'},
  {d:'2027-02-20', c:'112',   k:'due',    t:'Nutrition Practice B active learning templates due', tm:'2359'},
  {d:'2027-02-22', c:'112',   k:'ati',    t:'ATI Nutrition Benchmark', tm:'0900–1100 (as assigned)'},
  {d:'2027-02-24', c:'112',   k:'cp',     t:'CP 6 · Stress & Coping / Grief & Loss'},
  {d:'2027-02-25', c:'213',   k:'cp',     t:'CP 6 · Infection / Perfusion: Septic Shock', tm:'0900–1500'},
  {d:'2027-02-25', c:'112',   k:'ati',    t:'ATI Nutrition Benchmark', tm:'1000–1200 (as assigned)'},
  {d:'2027-02-25', c:'112',   k:'event',  t:'CHSC high-missed + final exam review (optional)', tm:'1300–1500'},
  {d:'2027-02-26', c:'112',   k:'ati',    t:'ATI Nutrition Benchmark', tm:'0900–1100 (as assigned)'},
  {d:'2027-02-26', c:'112',   k:'event',  t:'Lee high-missed + final exam review (optional)', tm:'1300–1500'},
  // ── March ──
  {d:'2027-03-01', c:'112',   k:'event',  t:'Post-conference day + dosage calculation CP (Lee)', tm:'0900–1600'},
  {d:'2027-03-02', c:'112',   k:'ati',    t:'Benchmark retake (if needed)', tm:'0900–1100'},
  {d:'2027-03-02', c:'112',   k:'event',  t:'High-missed + final exam review (optional)', tm:'1300–1500'},
  {d:'2027-03-03', c:'112',   k:'exam',   t:'NUR 112 FINAL EXAM', tm:'0900–1200'},
  {d:'2027-03-04', c:'213',   k:'cp',     t:'CP 7 · Oxygenation / Perfusion: Anaphylactic Shock'},
  {d:'2027-03-05', c:'213CC', k:'lab',    t:'213CC lab', tm:'0900–1400'},
  {d:'2027-03-06', c:'213',   k:'due',    t:'Pharm Benchmark Practice A focused review + templates due · Practice B opens 0800', tm:'2359',
     flag:'Practice B close date reads "2/23/2026" — before it opens, and the wrong year'},
  {d:'2027-03-08', c:'112',   k:'event',  t:'HWI presentations (Chatham main campus)', tm:'0900–1600'},
  {d:'2027-03-08', c:'ADN',   k:'event',  t:'Last day of 1st 8 weeks'},
  {d:'2027-03-09', c:'ADN',   k:'off',    t:'Shaded on calendar — likely no class', flag:'Mar 9–10 are shaded with no label'},
  {d:'2027-03-10', c:'ADN',   k:'off',    t:'Shaded on calendar — likely no class'},
  {d:'2027-03-11', c:'113',   k:'event',  t:'113 course orientation · Development', tm:'1000–1200 · 1030–1500',
     flag:'Orientation (1000–1200) and Development (1030–1500) overlap'},
  {d:'2027-03-11', c:'113',   k:'lab',    t:'Medication / dosage calculation lab', tm:'1300–1600'},
  {d:'2027-03-15', c:'113',   k:'ati',    t:'ATI Maternal-Child Practice A (proctored)', tm:'0900–1100'},
  {d:'2027-03-15', c:'113',   k:'clin',   t:'Clinical site visits', tm:'1200–1500'},
  {d:'2027-03-16', c:'113',   k:'ati',    t:'ATI Maternal-Child Practice A (proctored)', tm:'0900–1100'},
  {d:'2027-03-16', c:'113',   k:'clin',   t:'Clinical site visits', tm:'1200–1500'},
  {d:'2027-03-17', c:'113',   k:'cp',     t:'CP 1 · Safety / Sexuality 1 (STI)'},
  {d:'2027-03-18', c:'213',   k:'cp',     t:'CP 8 · Health Care Systems (possible CAPRAC)', tm:'0900–1400'},
  {d:'2027-03-19', c:'213CC', k:'lab',    t:'213CC lab', tm:'0900–1400'},
  {d:'2027-03-24', c:'113',   k:'cp',     t:'CP 2 · HWI / Behavior'},
  {d:'2027-03-25', c:'ADN',   k:'off',    t:'Shaded on calendar — likely no class', flag:'Mar 25–26 are shaded with no label'},
  {d:'2027-03-26', c:'ADN',   k:'off',    t:'Shaded on calendar — likely no class'},
  {d:'2027-03-31', c:'113',   k:'cp',     t:'CP 3 · Antepartum / Perfusion (HTN)'},
  // ── April ──
  {d:'2027-04-01', c:'213',   k:'cp',     t:'CP 9 · Mobility / Perfusion: Neurogenic Shock', tm:'0900–1400'},
  {d:'2027-04-02', c:'213CC', k:'lab',    t:'213CC lab', tm:'0900–1400'},
  {d:'2027-04-03', c:'ADN',   k:'nclex',  t:'NCLEX deadline #2 — criminal background check incl. fingerprints'},
  {d:'2027-04-05', c:'213',   k:'sim',    t:'213 simulation'},
  {d:'2027-04-06', c:'213',   k:'sim',    t:'213 simulation'},
  {d:'2027-04-07', c:'113',   k:'cp',     t:'CP 4 · Intrapartum / Prematurity'},
  {d:'2027-04-07', c:'213',   k:'sim',    t:'213 simulation'},
  {d:'2027-04-08', c:'213',   k:'cp',     t:'CP 10 · Stress & Coping / Perfusion: Anaphylactic Shock',
     flag:'Anaphylactic shock is also CP 7 (Mar 4) — one of these is probably meant to be another shock state'},
  {d:'2027-04-10', c:'113',   k:'due',    t:'Maternal-Child Practice A templates due · Practice B opens 0800', tm:'2359',
     flag:'Practice B close date reads "4/6/2026" — before it opens, and the wrong year'},
  {d:'2027-04-12', c:'113',   k:'sim',    t:'Simulation w/ dosage calc CP — Managing Care / Caring Interventions', tm:'as scheduled'},
  {d:'2027-04-13', c:'113',   k:'sim',    t:'Simulation w/ dosage calc CP — Managing Care / Caring Interventions', tm:'as scheduled'},
  {d:'2027-04-14', c:'113',   k:'cp',     t:'CP 5 · Postpartum / Mood & Affect'},
  {d:'2027-04-15', c:'213',   k:'cp',     t:'CP 11 · Violence', tm:'0900–1200'},
  {d:'2027-04-16', c:'213CC', k:'lab',    t:'213CC lab', tm:'0900–1400'},
  {d:'2027-04-17', c:'213',   k:'due',    t:'Pharm Benchmark Practice B focused review + templates due', tm:'2359'},
  {d:'2027-04-19', c:'213',   k:'ati',    t:'ATI Pharmacology Benchmark', tm:'1000–1200 (as assigned)'},
  {d:'2027-04-20', c:'213',   k:'ati',    t:'ATI Pharmacology Benchmark', tm:'1000–1200 (as assigned)'},
  {d:'2027-04-21', c:'113',   k:'cp',     t:'CP 6 · Newborn Care / Thermoregulation / Perfusion: VSD'},
  {d:'2027-04-22', c:'213',   k:'cp',     t:'CP 12 · Guest speaker (Bennett)', tm:'0900–1000 · 1200–1400'},
  {d:'2027-04-23', c:'213CC', k:'ati',    t:'On campus: Comprehensive Post-Assessment (proctored)', tm:'0900–1100'},
  {d:'2027-04-23', c:'213',   k:'event',  t:'High-missed + final review', tm:'1200–1400'},
  {d:'2027-04-24', c:'113',   k:'due',    t:'Maternal-Child Practice B templates due', tm:'2359'},
  {d:'2027-04-26', c:'113',   k:'event',  t:'Post-conference day — Managing Care (Chatham, all students)', tm:'0900–1600'},
  {d:'2027-04-27', c:'213',   k:'exam',   t:'NUR 213 FINAL EXAM', tm:'0900–1200'},
  {d:'2027-04-27', c:'113',   k:'event',  t:'High-missed + final exam review (optional)', tm:'1300–1500'},
  {d:'2027-04-28', c:'113',   k:'exam',   t:'NUR 113 FINAL EXAM (also CP 7 listed)', tm:'0900–1200'},
  {d:'2027-04-29', c:'113',   k:'ati',    t:'ATI Maternal-Child Benchmark', tm:'0900–1100'},
  {d:'2027-04-30', c:'ADN',   k:'event',  t:'Field Day — all programs (ADN & PN), Lee Campus', tm:'0900–1600'},
  // ── May ──
  {d:'2027-05-01', c:'ADN',   k:'nclex',  t:'NCLEX deadline #3 — register & pay Pearson VUE fee'},
  {d:'2027-05-03', c:'ADN',   k:'event',  t:'HWI presentations — HWI & T/L: Consumer Education (Global Focus)', tm:'0830–1700'},
  {d:'2027-05-04', c:'213',   k:'event',  t:'ATI Live Review (day 1)'},
  {d:'2027-05-04', c:'113',   k:'event',  t:'High-missed + final exam review (optional)', tm:'1300–1500'},
  {d:'2027-05-05', c:'213',   k:'event',  t:'ATI Live Review (day 2)'},
  {d:'2027-05-06', c:'213',   k:'event',  t:'ATI Live Review (day 3)'},
  {d:'2027-05-06', c:'113',   k:'ati',    t:'Benchmark retake (if needed)', tm:'0900–1100'},
  {d:'2027-05-07', c:'213',   k:'exam',   t:'Final Comprehensive Predictor', tm:'0900–1200'},
  {d:'2027-05-10', c:'ADN',   k:'event',  t:'Pinning practice (tentative)', tm:'1300–1600'},
  {d:'2027-05-11', c:'ADN',   k:'event',  t:'Pinning', tm:'1500–1700', flag:'Calendar cell reads "Pinning 0527" — confirm date'},
  {d:'2027-05-13', c:'ADN',   k:'event',  t:'Graduation', tm:'usually 0900 — TBA'}
];

// Problems in the source that are not tied to one dated entry
const SPRING_SOURCE_NOTES = [
  'Undated cells at the top of May: "113 Final Exam 0900–1200" (already on Apr 28) and "112 Benchmark Retake / 112 High-Missed Review" (112 ends Mar 3). Left off the rail — likely leftovers.',
  'Week 12 lists two async concepts (113 Sexuality 2 and 113 Oxygenation).',
  'Mar 1 Sunday cell shows a broken Excel formula (#REF!).',
  'Your Tuesday NUR 213 clinical days are not on the master calendar yet.'
];

// ── rendering ──
const SPRING_KIND = {
  exam:  {i:'ti-writing',          l:'Exam'},
  ati:   {i:'ti-clipboard-check',  l:'ATI / proctored'},
  assess:{i:'ti-stethoscope',      l:'Skills check'},
  due:   {i:'ti-file-check',       l:'Due'},
  nclex: {i:'ti-certificate',      l:'NCLEX deadline'},
  cp:    {i:'ti-presentation',     l:'Class'},
  lab:   {i:'ti-flask-2',          l:'Lab'},
  sim:   {i:'ti-heartbeat',        l:'Simulation'},
  clin:  {i:'ti-building-hospital',l:'Clinical'},
  event: {i:'ti-calendar-event',   l:'Event'},
  off:   {i:'ti-beach',            l:'No class'}
};
const SPRING_KEY_KINDS = ['exam','ati','assess','due','nclex'];
let springFilter = 'all', springKeyOnly = false, springShowPast = false;

function spD(s) { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); }
function spToday() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
function spDays(a, b) { return Math.round((b - a) / 86400000); }
function spEsc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function spCourses(it) { return Array.isArray(it.c) ? it.c : [it.c]; }
function spWeek(s) { return Math.floor(spDays(spD(SPRING_WEEK1), spD(s)) / 7) + 1; }
function spFmt(dt, o) { return dt.toLocaleDateString('en-US', o || {weekday:'short', month:'short', day:'numeric'}); }
function spRel(n) {
  if (n === 0) return 'Today'; if (n === 1) return 'Tomorrow'; if (n === -1) return 'Yesterday';
  return n > 0 ? 'in ' + n + 'd' : Math.abs(n) + 'd ago';
}
function spCourseMatch(it) {
  if (springFilter === 'all') return true;
  const cs = spCourses(it);
  return cs.includes(springFilter) || cs.includes('ADN');
}
function spMatches(it) {
  if (springKeyOnly && !SPRING_KEY_KINDS.includes(it.k)) return false;
  return spCourseMatch(it);
}
function spTag(c) { return `<span class="sp-tag sp-c-${c}">${c === 'ADN' ? 'ADN' : c}</span>`; }

function springNext(pred) {
  const t = spToday();
  return SPRING_ITEMS.find(it => spD(it.d) >= t && pred(it));
}

function renderSpringStatus() {
  const el = document.getElementById('spStatus'); if (!el) return;
  const t = spToday(), s = spD(SPRING_START), e = spD(SPRING_END);
  let line, pct;
  if (t < s) { line = `Starts ${spFmt(s)} · <b>${spDays(t, s)}</b> days`; pct = 0; }
  else if (t > e) { line = 'Semester complete'; pct = 100; }
  else {
    const w = Math.min(Math.floor(spDays(spD(SPRING_WEEK1), t) / 7) + 1, 18);
    line = `Week <b>${w}</b> of 17 · ${spDays(t, e)} days to graduation`;
    pct = Math.round(100 * spDays(s, t) / spDays(s, e));
  }
  el.innerHTML = `<div class="sp-status-l">${line}</div><div class="sp-bar"><span style="width:${pct}%"></span></div>`;
}

function renderSpringKeys() {
  const el = document.getElementById('spKeys'); if (!el) return;
  const t = spToday();
  const tiles = [
    ['Next exam / ATI', springNext(it => ['exam','ati','assess'].includes(it.k) && spCourseMatch(it))],
    ['Next due date', springNext(it => (it.k === 'due' || it.k === 'nclex') && spCourseMatch(it))]
  ];
  el.innerHTML = tiles.map(([lab, it]) => {
    if (!it) return `<div class="sp-key"><span class="sp-key-l">${lab}</span><div class="sp-key-t">Nothing left</div></div>`;
    const n = spDays(t, spD(it.d));
    return `<div class="sp-key${n <= 3 ? ' hot' : n <= 10 ? ' warm' : ''}" onclick="springJump('${it.d}')">
      <span class="sp-key-l">${lab}</span>
      <div class="sp-key-n">${spRel(n)}</div>
      <div class="sp-key-t">${spCourses(it).map(spTag).join('')} ${spEsc(it.t)}</div>
      <div class="sp-key-m">${spFmt(spD(it.d))}${it.tm ? ' · ' + spEsc(it.tm) : ''}</div></div>`;
  }).join('');
}

function renderSpringList() {
  const el = document.getElementById('spList'); if (!el) return;
  const t = spToday();
  const items = SPRING_ITEMS.filter(it => spMatches(it) && (springShowPast || spD(it.d) >= t));
  if (!items.length) { el.innerHTML = '<div class="td-empty">Nothing left on the spring calendar for this filter.</div>'; return; }
  let html = '', curWeek = null, curDay = null;
  for (const it of items) {
    const w = spWeek(it.d);
    if (w !== curWeek) {
      if (curWeek !== null) html += '</div>';
      curWeek = w; curDay = null;
      const sun = new Date(spD(SPRING_WEEK1).getTime() + (w - 1) * 7 * 86400000);
      const sat = new Date(sun.getTime() + 6 * 86400000);
      const thisWk = t >= sun && t <= sat;
      const label = w <= 17 ? `Week ${w}` : 'Pinning & graduation';
      html += `<div class="sp-week${thisWk ? ' now' : ''}" id="spw-${w}"><div class="sp-wh"><b>${label}</b><span>${spFmt(sun,{month:'short',day:'numeric'})} – ${spFmt(sat,{month:'short',day:'numeric'})}</span>${thisWk ? '<em>this week</em>' : ''}</div>`;
      if (SPRING_ASYNC[w] && !springKeyOnly) html += `<div class="sp-async"><i class="ti ti-player-play"></i> Async: ${spEsc(SPRING_ASYNC[w])}</div>`;
    }
    const dt = spD(it.d), n = spDays(t, dt), kd = SPRING_KIND[it.k] || SPRING_KIND.event;
    const showDay = it.d !== curDay; curDay = it.d;
    const key = SPRING_KEY_KINDS.includes(it.k);
    html += `<div class="sp-it k-${it.k}${n < 0 ? ' past' : ''}${n === 0 ? ' today' : ''}${key ? ' key' : ''}" data-d="${it.d}">
      <div class="sp-day">${showDay ? `<b>${dt.getDate()}</b><span>${spFmt(dt,{weekday:'short'})}</span>` : ''}</div>
      <i class="ti ${kd.i} sp-ic" title="${kd.l}"></i>
      <div class="sp-b">
        <div class="sp-t">${spCourses(it).map(spTag).join('')}${spEsc(it.t)}</div>
        ${(it.tm || (showDay && n >= 0 && n <= 14)) ? `<div class="sp-m">${it.tm ? spEsc(it.tm) : ''}${showDay && n >= 0 && n <= 14 ? `<span class="sp-rel">${spRel(n)}</span>` : ''}</div>` : ''}
        ${it.flag ? `<div class="sp-flag"><i class="ti ti-alert-triangle"></i> ${spEsc(it.flag)}</div>` : ''}
      </div></div>`;
  }
  html += '</div>';
  el.innerHTML = html;
}

function renderSpringNotes() {
  const el = document.getElementById('spNotes'); if (!el) return;
  const flagged = SPRING_ITEMS.filter(it => it.flag);
  el.innerHTML = `<details><summary><i class="ti ti-alert-triangle"></i> Calendar issues to confirm (${flagged.length + SPRING_SOURCE_NOTES.length})</summary><ul>` +
    flagged.map(it => `<li><b>${spFmt(spD(it.d),{month:'short',day:'numeric'})}</b> — ${spEsc(it.flag)}</li>`).join('') +
    SPRING_SOURCE_NOTES.map(s => `<li>${spEsc(s)}</li>`).join('') +
    `</ul></details><div class="sp-src">Source: ${spEsc(SPRING_SOURCE)}. Typed in by hand from the PDF; check the program calendar before acting on a date.</div>`;
}

function renderSpring() { renderSpringStatus(); renderSpringKeys(); renderSpringList(); renderSpringNotes(); }

function springSetFilter(f) {
  springFilter = f;
  document.querySelectorAll('#spFilters .sp-chip[data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === f));
  try { localStorage.setItem('gemma_spring_filter', f); } catch(e) {}
  renderSpring();
}
function springToggleKey() {
  springKeyOnly = !springKeyOnly;
  document.getElementById('spKeyBtn').classList.toggle('on', springKeyOnly);
  renderSpringList();
}
function springTogglePast() {
  springShowPast = !springShowPast;
  document.getElementById('spPastBtn').classList.toggle('on', springShowPast);
  renderSpringList();
  if (springShowPast) springJumpToday();
}
function springJump(d) {
  const row = document.querySelector(`#spList .sp-it[data-d="${d}"]`);
  if (row) { row.scrollIntoView({behavior:'smooth', block:'center'}); row.classList.add('pulse'); setTimeout(() => row.classList.remove('pulse'), 1600); }
}
function springJumpToday() {
  const t = spToday();
  const first = [...document.querySelectorAll('#spList .sp-it')].find(r => spD(r.dataset.d) >= t);
  if (first) first.scrollIntoView({block:'start'});
}

// ── open / close ──
function springIsNarrow() { return window.matchMedia('(max-width: 1180px)').matches; }
function springSetOpen(open, save) {
  document.body.classList.toggle('sp-open', open);
  document.body.classList.toggle('sp-closed', !open);
  const b = document.getElementById('spToggleBtn'); if (b) b.classList.toggle('on', open);
  if (save && !springIsNarrow()) { try { localStorage.setItem('gemma_spring_rail', open ? '1' : '0'); } catch(e) {} }
}
function toggleSpringRail() { springSetOpen(!document.body.classList.contains('sp-open'), true); }

// For the morning briefing: the next 7 days of the spring calendar
function springForPrompt() {
  const t = spToday(), lim = new Date(t.getTime() + 7 * 86400000);
  const soon = SPRING_ITEMS.filter(it => { const d = spD(it.d); return d >= t && d <= lim && it.k !== 'off'; });
  const s = spD(SPRING_START);
  if (!soon.length) return t < s ? `- Spring 2027 ADN semester starts ${spFmt(s)} (${spDays(t, s)} days).` : '';
  return '- Spring 2027 ADN master calendar (next 7 days): ' +
    soon.map(it => `${spFmt(spD(it.d))}: ${spCourses(it).join('/')} ${it.t}${it.tm ? ' ' + it.tm : ''}`).join('; ');
}

function springInit() {
  try { const f = localStorage.getItem('gemma_spring_filter'); if (f) springFilter = f; } catch(e) {}
  document.querySelectorAll('#spFilters .sp-chip[data-f]').forEach(b => b.classList.toggle('on', b.dataset.f === springFilter));
  let open = !springIsNarrow();
  if (open) { try { if (localStorage.getItem('gemma_spring_rail') === '0') open = false; } catch(e) {} }
  springSetOpen(open, false);
  renderSpring();
  // Re-render at midnight-ish so "Today" and relative dates stay right
  setInterval(renderSpring, 15 * 60 * 1000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', springInit);
else springInit();
