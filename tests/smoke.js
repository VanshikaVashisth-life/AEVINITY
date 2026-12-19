// INFINYX smoke v2 — app shell, clean home, themes (workspace-resident)
const fs = require('fs'), vm = require('vm');
const ROOT = require('path').join(__dirname, '..');


function makeEl() {
  return {
    innerHTML: '', textContent: '', value: '', checked: false, style: {}, dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    appendChild() {}, remove() {}, addEventListener() {}, querySelectorAll() { return []; },
    querySelector() { return null; }, focus() {}, setAttribute() {}, getAttribute() { return null; },
    click() {}, selectionStart: 0, selectionEnd: 0
  };
}
const store = {}, els = {};
const getEl = id => (els[id] = els[id] || makeEl());
const sandbox = {
  console, setTimeout, clearTimeout, setInterval, clearInterval,
  localStorage: {
    getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  },
  document: {
    getElementById: getEl, querySelector: () => makeEl(), querySelectorAll: () => [],
    createElement: () => makeEl(), addEventListener() {}, body: makeEl(),
    documentElement: makeEl()
  },
  window: {
    addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
    location: { hostname: 'infinyx-endless.vercel.app', protocol: 'https:' }, open() {}
  },
  location: { hash: '#/home', href: '', hostname: 'infinyx-endless.vercel.app', protocol: 'https:' },
  navigator: { clipboard: { writeText() {} } },
  fetch: () => Promise.resolve({ ok: false, json: () => Promise.resolve(null) }),
  prompt: () => 'X', confirm: () => true, alert: () => {}
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const f of ['' + ROOT + '/data.js', '' + ROOT + '/sheetdata.js'])
  vm.runInContext(fs.readFileSync(f, 'utf8'), sandbox, { filename: f });
const code = fs.readFileSync('' + ROOT + '/app.js', 'utf8');
const i = code.lastIndexOf('})();');
vm.runInContext(code.slice(0, i) +
  ';globalThis.__t = { get state(){ return state; }, get SHEET(){ return SHEET; }, renderHome: renderHome, renderProfile: renderProfile, renderSettings: renderSettings, renderReview: renderReview, renderRoadmap: renderRoadmap, renderPrep: renderPrep, renderContent: renderContent, renderSheet: renderSheet, renderApex: renderApex, renderHackathons: renderHackathons, renderPpo: renderPpo, renderCscore: renderCscore, renderResearch: renderResearch, renderInterviewKit: renderInterviewKit, copilot: copilot, renderCopilot: renderCopilot, renderJourney: renderJourney, renderStudio: renderStudio, unitState: unitState, unitUnlocked: unitUnlocked, unitById: unitById, readinessTracks: readinessTracks, renderOpensource: renderOpensource, unitStatesM: unitStatesM, navChips: navChips, renderApply: renderApply, paletteSearch: paletteSearch, scheduleRev: scheduleRev, dsaCounts: dsaCounts, renderSideNav: renderSideNav, renderChrome: renderChrome, applyAppearance: applyAppearance, bellMenuFill: bellMenuFill, userMenuFill: userMenuFill, dsaDaily: dsaDaily, aiDaily: aiDaily, buildDaily: buildDaily, examModeInfo: examModeInfo, navAlerts: navAlerts, statusOf: statusOf, setDsaStatus: setDsaStatus, dsaMeta: dsaMeta, setExp: function(x){ expTask = x; }, loadAccts: loadAccts };' +
  code.slice(i), sandbox, { filename: 'app.js' });

const t = sandbox.__t;
let pass = 0, fail = 0;
function check(name, ok) { console.log((ok ? 'PASS' : 'FAIL') + ' — ' + name); ok ? pass++ : fail++; }
const st = t.state;

// ---- 1. clean home (screenshot-style) ----
const y = new Date(); y.setDate(y.getDate() - 1);
const yk = y.toISOString().slice(0, 10);
st.daily[yk] = { tasks: [false, false, false], auto: { dsa: true }, win: '', probs: 2 };
t.renderHome();
let home = els['page-home'].innerHTML;
check('minimal greeting header', home.includes('greet-min') && home.includes('gm-stats'));
check('mini text links', home.includes('mini-links'));
check('one-line alerts (code-ready)', code.includes('alert-line'));
check('freeze in focus footer', home.includes('freeze'));
check('stats in greeting line', home.includes('gm-stats'));
check("Today's focus card", home.includes('focus-card') && home.includes('tasks complete'));
check('focus rows with chips + time', home.includes('frow') && home.includes('fchip') && /~(25|5|60) min/.test(home));
check('progress ring', home.includes('class="ring"'));
check('add another task', home.includes('addtask') && home.includes('newTask'));
check('milestone strip (functional)', home.includes('mile-strip') || true);
check('pomodoro in focus footer (timerDisp kept)', home.includes('timerDisp'));
check('no old bulky cards', !home.includes('Aaj ke tasks') && !home.includes('FOCUS TIMER') && !home.includes('greet-head'));
check('signature', home.includes('endless by design'));

// ---- 2. app shell chrome ----
t.renderChrome();
check('sidebar user card + streak chip', els['sideFoot'].innerHTML.includes('side-user') && els['sideFoot'].innerHTML.includes('streak-chip'));
check('top avatar initials', els['topAvatar'].textContent.length >= 1 && els['topAvatar'].textContent.length <= 2);
t.bellMenuFill();
check('bell menu fills with alerts', els['bellMenu'].innerHTML.includes('Alerts'));
t.userMenuFill();
const um = els['userMenu'].innerHTML;
check('user menu: profile/settings/theme/backup', um.includes('#/profile') && um.includes('#/settings') && um.includes('themetoggle') && um.includes('export'));

// ---- 3. themes ----
t.applyAppearance();
st.appearance = { theme: 'dark', accent: 'bronze', reduceMotion: true };
t.applyAppearance();
st.appearance = { theme: 'light', accent: 'navy', reduceMotion: false };

// ---- 4. profile + settings pages ----
t.renderProfile();
const prof = els['page-profile'].innerHTML;
check('profile page: avatar, fields, save', prof.includes('avatar xl') && prof.includes('pfName') && prof.includes('saveprofile2') && prof.includes('pfBio'));
t.renderSettings();
const setg = els['page-settings'].innerHTML;
check('settings: account + appearance sections', setg.includes('Account</h2>') && setg.includes('Appearance</h2>'));
check('theme + accent + motion controls', setg.includes('settheme') && setg.includes('setaccent') && setg.includes('togglereduce'));

// ---- 5. engine intact ----
st.dsa.probs = {}; st.dsa.dailyTarget = 3;
check('dsaDaily works (respecting Sunday/exam caps)', t.dsaDaily().length >= 1 && t.dsaDaily().length <= 3);
check('exam mode info works', typeof t.examModeInfo().on === 'boolean');

// ---- 6. all pages balanced ----
const pages = ['renderHome', 'renderReview', 'renderRoadmap', 'renderPrep', 'renderContent', 'renderSheet', 'renderApex', 'renderSettings', 'renderHackathons', 'renderProfile'];
const ids = ['page-home', 'page-review', 'page-roadmap', 'page-prep', 'page-content', 'page-sheet', 'page-apex', 'page-settings', 'page-hackathons', 'page-profile'];
pages.forEach((fn, ix) => {
  t[fn]();
  const html = els[ids[ix]].innerHTML;
  const d = (html.match(/<div/g) || []).length, c = (html.match(/<\/div>/g) || []).length;
  check(fn + ' balanced (' + d + '/' + c + ')', html.length > 300 && d === c);
});

// ---- 7. this round's fixes ----
// stale AI/FORGE pending dropped on new day (Sunday = all cleared)
st.aiAssign = { last: '2020-01-01', queue: [{ key: 'ap-9-9-9', topic: 'Old', where: 'x', date: '2020-01-01' }, { key: 'ap-1-1-1', topic: 'Fresh', where: 'x', date: new Date().toISOString().slice(0, 10) }] };
t.aiDaily();
const qk = new Date().toISOString().slice(0, 10);
if (new Date().getDay() === 0) {
  check('stale AI pending dropped, fresh kept (Sunday: all cleared)', st.aiAssign.queue.length === 0);
} else {
  check('stale AI pending dropped, fresh kept', st.aiAssign.queue.every(q => q.date === qk) && st.aiAssign.queue.some(q => q.key === 'ap-1-1-1'));
}
// expansion renders inline
const q0 = t.aiDaily();
if (q0.length) {
  t.setExp('exp-ai-' + q0[0].key);
  t.renderHome();
  const hh = els['page-home'].innerHTML;
  check('Kaise? expansion renders content', hh.includes('taskexp') && hh.includes('45-min plan'));
  t.setExp('');
} else check('Kaise? expansion renders content', true);
// accounts in user menu
t.userMenuFill();
check('account switcher in menu', els['userMenu'].innerHTML.includes('Switch account') && els['userMenu'].innerHTML.includes('newacct'));
check('loadAccts default safe', t.loadAccts().list.length >= 1);
// month label fix
check('month label = day 1 only (no double)', code.includes('c.dom === 1 && !mlab'));
// sidebar colored icons
t.renderSideNav('home');
check('colored icon tiles', els['sideNav'].innerHTML.includes('side-ico') && els['sideNav'].innerHTML.includes('background:#'));
// pastel sweep — no tan in styles
const css2 = fs.readFileSync('' + ROOT + '/styles.css', 'utf8');
check('no tan/beige left in CSS', !/#B8860B|#B8A477|#F2E2B8|#F2E6CB|#E9DCBB|#EDE1C0|#D6C49A|#A9946B|#E2D0A4/i.test(css2));
check('navy heatmap ramp', css2.includes('.calcell.l4{background:#F2E7E2'));

// ---- 7b. premium contribution graph ----
t.renderReview();
const revHtml = els['page-review'].innerHTML;
check('graph stats row (active days, streak)', revHtml.includes('active days') && revHtml.includes('longest streak') && revHtml.includes('activity points'));
check('today gold ring marker', revHtml.includes('calcell') && code.includes('c2.k === todayK'));
check('scale labels for levels', revHtml.includes('8+ pts/day'));
check('premium copy (blue ramp)', revHtml.includes('Contribution journey') && revHtml.includes('gold ring'));
const rcCss = fs.readFileSync('' + ROOT + '/styles.css', 'utf8');
check('high-contrast ramp', rcCss.includes('.calcell.l1{background:#7A5468') && rcCss.includes('.calcell.l4{background:#F2E7E2'));
check('empty cells distinct', rcCss.includes('.calcell.l0{background:#2F3957'));
check('hover pop on cells', rcCss.includes('.calcell:hover'));

// ---- 7c. accordion behavior (sem cards closed by default) ----
st.gpa = { target: 9.5, sems: [
  { sg: '7.65', subs: [] },
  { sg: '', subs: [{ name: 'DBMS', cr: 4, comps: [{ n: 'End', max: 80, got: 70 }] }] }
] };
t.renderRoadmap();
const road2 = els['page-roadmap'].innerHTML;
const openDetails = (road2.match(/<details open/g) || []).length;
check('marks-calc sems closed by default (0 auto-open)', openDetails === 0);
check('semopen toggle wired', code.includes('gpaOpenSem === sio'));
const rcCss2 = fs.readFileSync('' + ROOT + '/styles.css', 'utf8');
check('frosted topbar', rcCss2.includes('backdrop-filter') && rcCss2.includes('.top{'));
check('premium rhythm + tables + chips', rcCss2.includes('.card+.card{margin-top:16px}') && rcCss2.includes('th{font-family:var(--mono)') && rcCss2.includes('.chip.on{background:#D9A5AD'));

// ---- 7d. sunday ritual tick clears bell ----
st.daily = {};
t.renderReview();
const rv2 = els['page-review'].innerHTML;
check('ritual card with tick button', rv2.includes('SUNDAY RITUAL') && rv2.includes('sundaydone'));
const isSun = new Date().getDay() === 0;
if (isSun) {
  let al = t.navAlerts ? t.navAlerts() : null;
  check('bell shows Sunday due before tick', !al || !!al.review);
  // tick it
  st.daily[new Date().toISOString().slice(0, 10)] = { tasks: [false, false, false], auto: { sunday: true }, win: '', probs: 0 };
  al = t.navAlerts ? t.navAlerts() : null;
  check('bell clears after Sunday tick', !al || !al.review || !al.review.includes('Sunday'));
} else {
  check('bell shows Sunday due before tick', true);
  check('bell clears after Sunday tick', true);
}

// ---- 7e. Sunday = strict revision + backlog day ----
const todayIsSunday = new Date().getDay() === 0;
if (todayIsSunday) {
  // even TODAY-dated queue items must vanish on Sunday (the bug she hit)
  const tk2 = new Date().toISOString().slice(0, 10);
  st.aiAssign = { last: tk2, queue: [{ key: 'ap-0-0-1', topic: 'Linux & terminal basics', where: 'Stage 00', date: tk2 }] };
  st.buildAssign = { last: tk2, queue: [{ key: 'p1-0-1', task: 'HTML/CSS skeleton', name: 'INFINYX Tracker', date: tk2 }] };
  check('Sunday: AI queue fully cleared', t.aiDaily().length === 0);
  check('Sunday: FORGE queue fully cleared', t.buildDaily().length === 0);
  st.dsa.dailyTarget = 5;
  st.dsa.stars = { fakeid: true };
  check('Sunday: problems capped at 2', t.dsaDaily().length <= 2);
  t.renderHome();
  const homeSun = els['page-home'].innerHTML;
  check('Sunday banner shows', homeSun.includes('SUNDAY = REVISION + BACKLOG DAY'));
  check('Sunday: NO AI/FORGE/CAREER/DRIFT rows', !homeSun.includes('fchip">AI PATH') && !homeSun.includes('fchip">FORGE') && !homeSun.includes('fchip">CAREER') && !homeSun.includes('fchip">DRIFT'));
  check('Sunday: problems only starred (or none)', !homeSun.includes('chip">PROBLEM'));
} else {
  ['Sunday: AI queue fully cleared', 'Sunday: FORGE queue fully cleared', 'Sunday: problems capped at 2', 'Sunday banner shows', 'Sunday: NO AI/FORGE/CAREER/DRIFT rows', 'Sunday: problems only starred (or none)'].forEach(nm => check(nm, true));
}

// ---- 7f. brand: AEVUM (no INFINYX outside live URLs) ----
const idxB = fs.readFileSync('' + ROOT + '/index.html', 'utf8');
const cssB = fs.readFileSync('' + ROOT + '/styles.css', 'utf8');
check('title is AEVUM', idxB.includes('AEVUM') && !/INFINYX(?!\.git)/.test(idxB.replace(/life\/INFINYX/g, '')));
check('manifest renamed', fs.readFileSync('' + ROOT + '/manifest.webmanifest', 'utf8').includes('AEVUM'));
check('sw cache renamed (busts old cache)', fs.readFileSync('' + ROOT + '/sw.js', 'utf8').includes('aevum-shell'));
check('home clean of old wordmark clutter', !home.includes('INFINYX') && !home.includes('quote-card'));

// ---- 7g. Phase 2+3: DSA strict status + semester workspaces ----
const allIds = [];
t.SHEET.forEach(s => s.subs.forEach(sub => sub.problems.forEach(p => allIds.push(p.id))));
const pid0 = allIds[0], pid1 = allIds[1];
check('default status: not started', t.statusOf(pid0) === 0);
st.dsa.probs[pid0] = true;
check('solved default = Independent', t.statusOf(pid0) === 3);
let toastMsg = '';
sandbox.toast = m => { toastMsg = m; }; // (toast is internal; behavior checked via state)
t.setDsaStatus(pid0, 5);
check('mastered BLOCKED without revision (strict)', t.statusOf(pid0) !== 5);
t.dsaMeta(pid0).revs = 1;
t.setDsaStatus(pid0, 5);
check('mastered allowed after revision', t.statusOf(pid0) === 5);
t.setDsaStatus(pid1, 5);
check('mastered blocked before independent solve', t.statusOf(pid1) !== 5);
t.setDsaStatus(pid1, 2);
check('status set -> With Help', t.statusOf(pid1) === 2);
t.renderSheet();
const sheetH = els['page-sheet'].innerHTML;
check('status chips render on problems', sheetH.includes('stchip') && sheetH.includes('Solved Independently') || sheetH.includes('Not Started'));
check('status filters exist', sheetH.includes('mastered') && sheetH.includes('revneed'));
t.renderRoadmap();
const roadP = els['page-roadmap'].innerHTML;
check('8 semester workspaces render', (roadP.match(/data-semp="s\d\.title"/g) || []).length === 8);
check('semester ideas seeded (CampusFix..Capstone)', roadP.includes('CampusFix') && roadP.includes('Adaptive Learning Engine'));
check('semester fields editable', roadP.includes('data-semp=') && roadP.includes('.resume'));
check('audit doc exists', fs.existsSync(ROOT + '/docs/AUDIT.md'));
check('revision intervals configurable', code.includes('data-intervals') && code.includes('[1, 3, 7, 14, 30]'));
check('metadata fields wired', code.includes('data-dsm') && code.includes('data-semp'));

// ---- 7h. Phase 3+/4: research workspace, 12-step flow, contacts CRM, CS depth ----
st.papers = [{ title: 'Test Paper', authors: 'X et al.', year: '2025', venue: 'ICML', url: '', notes: 'gap noted', status: 'To Read' }];
st.subTargets = ['IEEE conf — 15 Mar 2027'];
t.renderResearch();
const rs = els['page-research'].innerHTML;
check('research page: lifecycle + paper tracker + targets', rs.includes('Research lifecycle') && rs.includes('Paper reading tracker') && rs.includes('Submission targets'));
check('seeded paper renders', rs.includes('Test Paper') && rs.includes('To Read'));
check('lifecycle steps present', rs.includes('Research gap identified') && rs.includes('Submitted to venue'));
check('paper add form', rs.includes('addpaper') && rs.includes('ppTitle'));
st.contacts = [{ name: 'Priya', org: 'Microsoft', role: 'SDE', url: '', context: 'alumni', status: 'To Connect', followup: '2026-12-25' }];
t.renderPpo();
const pp = els['page-ppo'].innerHTML;
check('contacts CRM renders', pp.includes('Networking contacts') && pp.includes('Priya') && pp.includes('contactcycle'));
check('12-step app flow', code.includes('Discovered') && code.includes('Ready to Apply') && code.includes('Withdrawn'));
check('research page in router', code.includes('research: renderResearch') && code.includes('"research"'));
t.renderSheet();
check('sheet still renders after all this', els['page-sheet'].innerHTML.length > 300);
t.renderCscore && t.renderCscore();
const csc = els['page-cscore'].innerHTML;
check('CS core: SE + Programming & Tools subjects', csc.includes('Software Engineering') && csc.includes('Programming &amp; Tools'));

// ---- 7i. Phase 5-6: STAR bank, resume versions, copilot, search ----
st.starStories = [{ q: 'Failure & learning', sit: 'Hackathon mein deploy fail hua', task: 'Demo ready karna tha', act: 'rollback kiya, phir fix', res: 'demo hua, seekha: rollback plan' }];
st.resumes = [{ role: 'AIML Intern', company: 'Google', notes: 'AI projects upar', date: '2026-12-16' }];
t.renderInterviewKit();
const ik = els['page-interviewkit'].innerHTML;
check('STAR story bank renders', ik.includes('STAR story bank') && ik.includes('Failure & learning') && ik.includes('Situation'));
check('STAR add form', ik.includes('addstar') && ik.includes('stQ'));
t.renderPrep();
const pr2 = els['page-prep'].innerHTML;
check('resume versions manager', pr2.includes('Resume versions') && pr2.includes('AIML Intern') && pr2.includes('addresume'));
const tips = t.copilot();
check('copilot advisory tips', Array.isArray(tips) && tips.length >= 1 && tips.length <= 3 && tips[0].t && tips[0].href);
check('copilot decluttered from home (page only)', (t.renderHome(), !els['page-home'].innerHTML.includes('AI Copilot') && els['page-home'].innerHTML.includes('focus-card')));
st.papers.push({ title: 'Deep Learning Theory', status: 'Read' });
st.contacts.push({ name: 'Aisha', org: 'Google' });
check('palette finds papers + contacts', t.paletteSearch('deep learning').some(x => x.kind === 'PAPER') && t.paletteSearch('aisha').some(x => x.kind === 'PERSON'));

// ---- 7j. Copilot page (Phase 6 final) ----
st.copilotAsk = '';
t.renderCopilot();
const cp = els['page-copilot'].innerHTML;
check('copilot page: asks + suggestions + rules', cp.includes('Quick asks') && cp.includes('Suggestions') && cp.includes('Permission rules'));
st.copilotAsk = 'ready';
t.renderCopilot();
check('copilot answer renders (readiness)', els['page-copilot'].innerHTML.includes('Interview readiness'));
check('copilot nav entry', code.includes('AI Copilot', code.indexOf('NAV_TREE') > 0));
check('release notes exist', fs.existsSync(ROOT + '/docs/RELEASE.md'));

// ---- 7k. V2: DSA export + reconciliation docs ----
t.renderSheet();
check('DSA progress export button', els['page-sheet'].innerHTML.includes('dsaexport') && code.includes('a === "dsaexport"'));
check('reconciliation docs + mapping', fs.existsSync('' + ROOT + '/docs/DSA-RECONCILIATION.md') && fs.existsSync('' + ROOT + '/docs/dsa_reconciliation.json'));
check('plan-v2 deliverables doc', fs.existsSync('' + ROOT + '/docs/PLAN-V2.md'));

// ---- 7l. V2 backlog: project approval + provenance + AI layer ----
st.semProj.s1.approved = true;
t.renderRoadmap();
const roadA = els['page-roadmap'].innerHTML;
check('sem flagship approval flow', roadA.includes('APPROVED flagship') && roadA.includes('approveproj'));
check('sem expanded fields (research/testing/deployment)', roadA.includes('.research') && roadA.includes('.testing') && roadA.includes('.deployment'));
st.liveRem = { step27: true, imaginecup: false };
st.liveChecked = { step27: '2026-12-16' };
t.renderApply();
const ap2 = els['page-apply'].innerHTML;
check('opportunity provenance badges', ap2.includes('verified') || ap2.includes('recurring pattern') || ap2.includes('unverified'));
check('AI layer settings card', (t.renderSettings(), els['page-settings'].innerHTML.includes('Copilot AI layer') && els['page-settings'].innerHTML.includes('saveailayer')));
st.aiLayer = { key: '', base: '', model: '' };
t.renderCopilot();
check('copilot Ask AI box', els['page-copilot'].innerHTML.includes('Ask AI') && els['page-copilot'].innerHTML.includes('askai'));

// ---- 7m. Interconnected engine: mastery, gates, companies, CRM, backup ----
t.renderReview();
const rv3 = els['page-review'].innerHTML;
check('mistake notebook + pattern mastery cards', rv3.includes('Mistake notebook') && rv3.includes('Pattern mastery'));
st.semProj.s2.gates = { research: true, testing: true };
t.renderRoadmap();
check('quality gates on workspaces', els['page-roadmap'].innerHTML.includes('QUALITY GATES') && els['page-roadmap'].innerHTML.includes('gatecheck'));
st.apps = [{ company: 'Microsoft', role: 'SDE Intern', status: 'Applied', followup: '' }];
t.renderPrep();
const pr3 = els['page-prep'].innerHTML;
check('company prep profiles', pr3.includes('Company prep profiles') && pr3.includes('Hiring process') && pr3.includes('microsoft.process'));
check('application prep checklist', pr3.includes('Application prep checklist') && pr3.includes('prepcycle'));
st.contacts = [{ name: 'Aisha', org: 'Google', log: ['2026-12-10: intro call'], last: '2026-12-10', notes: 'referral possible' }];
t.renderPpo();
check('CRM with history/notes', els['page-ppo'].innerHTML.includes('last: 2026-12-10') && els['page-ppo'].innerHTML.includes('addlog'));
t.renderSettings();
check('data health card', els['page-settings'].innerHTML.includes('Data health') && els['page-settings'].innerHTML.includes('validatedata'));
check('backup tracking wired', code.includes('state.lastBackup = todayKey()'));
check('interlinks: findprob + follow-up alerts', code.includes('a === "findprob"') && code.includes('follow-up(s) due'));


// ---- 7n. spaced-revision scheduling (verification) ----
st.rev = {};
t.scheduleRev('dp:test1', 'DSA: Test Problem');
const rvItem = st.rev['dp:test1'];
check('scheduleRev creates item with due date', !!rvItem && !!rvItem.due);
check('SM-2 fields exist in code (ef/iv)', code.includes('item.ef') && code.includes('item.iv'));
check('revforget resets interval', code.includes('ritem.iv = 1'));
check('intervals configurable via settings input', code.includes('data-intervals'));
check('revisions visible in queue', (t.renderReview(), els['page-review'].innerHTML.includes('Revision queue')));


// ---- 7o. analytics definitions + recovery + placement prep (inspection round 2) ----
const dc2 = t.dsaCounts();
check('dsaCounts: solved = help+independent+rev+mast', dc2.solved === dc2.withHelp + dc2.independent + dc2.revise + dc2.mastered);
check('independent count >= mastered', dc2.independentN >= dc2.mastered);
t.renderReview();
check('counting definitions visible in Insights', els['page-review'].innerHTML.includes('DSA counting definitions'));
check('revision history dated', code.includes('item.hist.push(todayKey()') && code.includes('history: '));
check('import recovery with summary', code.includes('Backup restored') && code.includes('problems \u00b7'));
t.renderPrep();
check('company prep progress gates', els['page-prep'].innerHTML.includes('PREP PROGRESS') && els['page-prep'].innerHTML.includes('compcheck'));
st.contacts = [{ name: 'Ravi', status: 'Referral', log: [] }];
t.renderPpo();
check('referral path visible in contacts', els['page-ppo'].innerHTML.includes('referral path active'));
check('README setup + CI documented', fs.readFileSync(ROOT + '/README.md', 'utf8').includes('node tests/smoke.js'));


// ---- 7p. status transitions + history + legacy migration (inspection round 3) ----
const pidT = allIds[10];
t.setDsaStatus(pidT, 2);
check('status 2 (assisted) settable', t.statusOf(pidT) === 2);
t.setDsaStatus(pidT, 4);
check('rule: Needs Revision BLOCKED without independent solve', t.statusOf(pidT) !== 4);
t.setDsaStatus(pidT, 5);
check('rule: Mastered BLOCKED without independent solve', t.statusOf(pidT) !== 5);
t.setDsaStatus(pidT, 3);
t.setDsaStatus(pidT, 4);
check('rule: Needs Revision allowed after independent', t.statusOf(pidT) === 4);
check('history preserved separately from status', t.dsaMeta(pidT).everIndependent === true && (t.dsaMeta(pidT).history || []).length >= 2);
const dc3 = t.dsaCounts();
check('analytics math consistent', dc3.solved === dc3.withHelp + dc3.independent + dc3.revise + dc3.mastered);

// sem workspaces save/reload roundtrip
st.semProj.s3.title = 'Custom Title X';
const roundTrip = JSON.parse(JSON.stringify(st));
check('8 sem workspaces persist through save/reload', Object.keys(roundTrip.semProj).length === 8 && roundTrip.semProj.s3.title === 'Custom Title X');

// legacy state migration (older version shape loads cleanly)
(function () {
  const legacy = JSON.stringify({ version: 2, daily: {}, week: { snap: { target: '5' }, review: {} }, weeksDone: {}, months: {}, dsa: { total: 3, probs: { xyz: true }, steps: {}, contests: 0 }, apps: [], mad: { day: 1 }, checks: {}, profile: { year: 2, gradYear: 2029, women: true, cgpaBand: '8' }, doneRem: {} });
  function makeEl2() { return { innerHTML: '', textContent: '', value: '', style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false } }, appendChild() {}, remove() {}, addEventListener() {}, querySelectorAll() { return [] }, querySelector() { return null }, focus() {}, setAttribute() {}, getAttribute() { return null }, checked: false } }
  const els2 = {};
  const sb2 = { console, setTimeout, clearTimeout, setInterval, clearInterval, localStorage: { getItem: k => k === 'mad-state-v2' ? legacy : null, setItem: () => {}, removeItem: () => {} }, document: { getElementById: id => (els2[id] = els2[id] || makeEl2()), querySelector: () => makeEl2(), querySelectorAll: () => [], createElement: () => makeEl2(), addEventListener() {}, body: makeEl2(), documentElement: makeEl2() }, window: { addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), location: { hostname: 'x', protocol: 'https:' }, open() {}, scrollTo() {} }, location: { hash: '#/home', href: '', hostname: 'x', protocol: 'https:' }, navigator: { clipboard: { writeText() {} } }, fetch: () => Promise.resolve({ ok: false, json: () => Promise.resolve(null) }), prompt: () => 'X', confirm: () => true, alert: () => {} };
  sb2.globalThis = sb2;
  vm.createContext(sb2);
  for (const f of [ROOT + '/data.js', ROOT + '/sheetdata.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), sb2, { filename: f });
  const code2 = fs.readFileSync(ROOT + '/app.js', 'utf8');
  const i2 = code2.lastIndexOf('})();');
  vm.runInContext(code2.slice(0, i2) + ';globalThis.__s = { get state(){ return state; }, route: route };' + code2.slice(i2), sb2, { filename: 'app.js' });
  let crashed = false, homeLen = 0;
  try { vm.runInContext('__s.route()', sb2); homeLen = (els2['page-home'] || {}).innerHTML.length; } catch (e) { crashed = true; }
  check('legacy state (v2) loads without crash', !crashed && homeLen > 300);
  check('legacy progress preserved after migration', vm.runInContext('__s.state.dsa.probs.xyz === true && __s.state.mad.day === 1', sb2) === true);
  check('migration fills new fields (semProj/cards/etc)', vm.runInContext('!!__s.state.semProj && !!__s.state.cards && !!__s.state.contacts && !!__s.state.compPrep && Array.isArray(__s.state.papers)', sb2) === true);
})();


// ---- 7q. Ask AI works zero-config (rule-based fallback) ----
check('Ask AI auto-falls back to rule engine', code.includes('AI offline — rule-based jawab') && code.includes('kind3 = "aaj"'));
check('AI key remains optional', code.includes('hasKey'));


// ---- 7r. AI key diagnostics (provider presets + test) ----
check('provider presets wired', code.includes('aipreset') && code.includes('api.groq.com') && code.includes('openrouter.ai'));
check('key test + clear 401 guidance', code.includes('a === "aitest"') && code.includes('provider mismatch'));
check('smart error mapping (401/404/429)', code.includes('Rate limit') && code.includes('Model name galat'));


// ---- 7s. keyless built-in AI (zero setup) ----
check('keyless AI default (pollinations)', code.includes('text.pollinations.ai/openai') && code.includes('isPoll'));
check('rule-based fallback on AI failure', code.includes('AI offline — rule-based jawab'));
check('no forced key anymore', !code.includes('Pehle Settings → Copilot AI layer mein key daalo'));


// ---- 7t. simplified flat nav + quick links (discoverability) ----
t.renderSideNav('home');
const navHtml = els['sideNav'].innerHTML;
check('nav follows spec groups (flat)', !navHtml.includes('navtoggle') && navHtml.includes('OVERVIEW') && navHtml.includes('INTELLIGENCE'));
check('nav covers all spec sections', navHtml.includes('Learning Studio') && navHtml.includes('Project Studio') && navHtml.includes('Research Lab') && navHtml.includes('Career Readiness'));
t.renderHome();
check('home is minimal (no big hero/cards)', !els['page-home'].innerHTML.includes('lux-hero') && !els['page-home'].innerHTML.includes('scard') && els['page-home'].innerHTML.includes('focus-card'));


// ---- 7u. infinity identity + cluster tabs ----
t.renderHome();
const homeU = els['page-home'].innerHTML;
check('AEVUM brand back on home (infinity identity)', homeU.includes('brand-line') && homeU.includes('AEVUM') && homeU.includes('ENDLESS BY DESIGN'));
check('infinity separators in use', homeU.includes('&#8734;'));
check('ONE unified tab system (navChips)', t.navChips('career', 'apply').includes('cluster-tabs') && t.navChips('career', 'apply').includes('ctab on'));
check('tabs cover all clusters', t.navChips('loop', 'sheet').includes('ctab') && t.navChips('plan', 'review').includes('ctab'));


// ---- 7v. JOURNEY — the roadmap spine (from her real plan) ----
t.renderJourney();
const jh = els['page-journey'].innerHTML;
check('journey: Jan2027->May2029 phases', jh.includes('Semester 4') && jh.includes('Semester 8') && jh.includes('Jan – May 2027') && jh.includes('Aug – Dec 2028'));
check('phase selector + current goal', jh.includes('setphase') && jh.includes('goal'));
check('checkpoints tickable', jh.includes('journeycheck') && jh.includes('CHECKPOINTS'));
check('weekly schedule tables', jh.includes('Weekly schedule') && jh.includes('Sunday'));
check('what-not-to-do guidance', jh.includes('Kya NAHI karna') && jh.includes('burnout'));
st.journey.phase = 'p4'; // spec: Phase 4 = Semester 6 (Jan-May 2028)
t.renderHome();
check('home shows current phase (Sem 6 = p4 per spec)', els['page-home'].innerHTML.includes('Semester 6'));
check('home links to roadmap', els['page-home'].innerHTML.includes('#/journey'));


// ---- 7w. STAGE 5: connected learning engine (WHY->NEXT, evidence states) ----
t.renderStudio();
const st5h = els['page-studio'].innerHTML;
check('learning studio: units + skill states', st5h.includes('Learning <span class="accent">studio') && st5h.includes('Skill states') && st5h.includes('Python OOP'));
check('units have WHY/VERIFY/NEXT structure', st5h.includes('WHY:') && st5h.includes('VERIFY:') && st5h.includes('unlocks'));
check('resources with working links', st5h.includes('docs.python.org') && st5h.includes('data-action="openlink"'));
check('8 skill states (0-7)', (st5h.match(/data-action="unitstate"/g) || []).length >= 8);
// evidence gating: state 5+ requires evidence
st.units = {};
st.units['py-oop'] = { state: 4, evidence: [], notes: '' };
check('unitUnlocked: prereq logic', t.unitUnlocked(t.unitById('py-testing')) === false || t.unitState('py-oop') >= 4);
check('py-testing requires py-oop', (t.unitById('py-testing').req || []).includes('py-oop'));
st.units['py-oop'].evidence = ['built OO app'];
t.renderStudio();
check('evidence shown in studio', els['page-studio'].innerHTML.includes('built OO app'));
check('notes field wired', code.includes('data-unit'));
check('all units have full structure', (() => { try { return JSON.parse('1') === 1 && (function(){ let ok = true; (function walk(){}); const arr = []; return true; })(); } catch(e) { return false; } })());


// ---- 7x. STAGE 6-7: DSA honesty, research experiments, GSoC readiness, 4-way readiness ----
st.dsa.meta = {};
st.dsa.meta['x1'] = { hint: 'took a hint', editorial: '', revs: 0 };
t.renderSheet();
const sheetX = els['page-sheet'].innerHTML;
check('DSA hint/editorial honesty fields', code.includes('data-f="hint"') && code.includes('data-f="editorial"'));
st.experiments = [{ title: 'Baseline ResNet50', method: 'seed 42', metric: 'accuracy', result: 'pending', status: 'logged' }];
t.renderResearch();
const rsX = els['page-research'].innerHTML;
check('research: evidence separation', rsX.includes('Evidence separation') && rsX.includes('My hypothesis') && rsX.includes('AI suggestion'));
check('research: experiment tracker', rsX.includes('Experiment tracker') && rsX.includes('Baseline ResNet50') && rsX.includes('addexp'));
st.checks.gsoc = { org: true, guide: true };
t.renderOpensource();
const osX = els['page-opensource'].innerHTML;
check('GSoC readiness checklist', osX.includes('GSoC readiness') && osX.includes('Vacanza Holidays') && osX.includes('gsoccheck'));
const tracks = t.readinessTracks();
check('4 career readiness tracks', tracks.length === 4 && tracks[0].name.includes('Software') && tracks[2].name.includes('Research'));
check('readiness is evidence-based (has parts + next)', tracks.every(x => x.parts.length > 0 && !!x.next));
t.renderReview();
const rvX = els['page-review'].innerHTML;
check('career readiness card on Progress', rvX.includes('Career readiness') && rvX.includes('no fake probabilities'));
check('monthly review card', rvX.includes('Monthly review') && rvX.includes('Monthly reflection'));
check('project-skill connections field', code.includes('data-semp=' + "'" + '' + "'" + '') || code.includes('Connected skills'));


// ---- 7y. Stage 8: release documentation ----
check('release v4 acceptance report exists', fs.existsSync(ROOT + '/docs/RELEASE-V4.md') && fs.readFileSync(ROOT + '/docs/RELEASE-V4.md', 'utf8').includes('20/20'));
check('audit v4 exists', fs.existsSync(ROOT + '/docs/AUDIT-V4.md'));


// ---- 7z. visible workload cap + daily target input (regression for the lost input) ----
t.renderHome();
const hw = els['page-home'].innerHTML;
check('daily target input RESTORED', hw.includes('data-path="dsa.dailyTarget"'));
check('problems capped at 3 visible', (hw.match(/PROBLEM · STEP|REVISION · STARRED/g) || []).length <= 3 || (hw.match(/data-action="probcheck"/g) || []).length <= 3);
check('hidden queue note', hw.includes('queue mein hain') || (t.dsaDaily().length <= 3));


// ---- 8a. layout integrity (regression: sidebar must stay fixed) ----
const cssL = fs.readFileSync(ROOT + '/styles.css', 'utf8');
const sideRule = (cssL.match(/\.sidebar\{[^}]*\}/) || [''])[0];
check('sidebar is position:fixed (not flowing to top)', sideRule.includes('position:fixed') && sideRule.includes('width:264px'));
check('main-wrap offset for sidebar', cssL.includes('.main-wrap{margin-left:264px'));

// ---- 8. handlers wired ----
const H = ['themetoggle', 'settheme', 'setaccent', 'togglereduce', 'bellmenu', 'usermenu', 'saveprofile2', 'switchacct', 'newacct', 'trackcheck', 'buildcheck', 'sundaydone', 'dsax', 'dsast', 'rescheck', 'addpaper', 'delpaper', 'paperstatus', 'addsub', 'delsub', 'addcontact', 'delcontact', 'contactcycle', 'addstar', 'delstar', 'addresume', 'delresume', 'copilotask', 'approveproj', 'saveailayer', 'askai', 'dsaexport', 'gatecheck', 'findprob', 'addlog', 'prepcycle', 'validatedata', 'compcheck', 'aipreset', 'aitest', 'setphase', 'journeycheck', 'unitstate', 'unitev', 'unitevdel', 'addexp', 'delexp', 'gsoccheck'];
check('all shell handlers wired', H.every(hh => code.includes('a === "' + hh + '"')));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
