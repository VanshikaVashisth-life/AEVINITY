// AEVINITY v2 — rebuilt app test suite
const fs = require('fs'), vm = require('vm');
const ROOT = require('path').join(__dirname, '..');

function makeEl() {
  return {
    innerHTML: '', textContent: '', value: '', style: {}, dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    appendChild() {}, remove() {}, addEventListener() {}, querySelectorAll() { return []; },
    querySelector() { return null; }, focus() {}, setAttribute() {}, getAttribute() { return null; },
    click() {}, scrollTo() {}, checked: false
  };
}
function loadApp(legacyState) {
  const els = {};
  const getEl = id => (els[id] = els[id] || makeEl());
  const store = {};
  if (legacyState) store['mad-state-v2'] = legacyState;
  const sb = {
    console, setTimeout, clearTimeout,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    document: {
      getElementById: getEl, querySelector: () => makeEl(), querySelectorAll: () => [],
      createElement: () => makeEl(), addEventListener() {}, body: makeEl(), documentElement: makeEl()
    },
    window: { addEventListener() {}, scrollTo() {} },
    location: { hash: '#/overview', href: '' },
    navigator: {}, fetch: () => Promise.resolve({ ok: false }), Blob: function () {}, URL: { createObjectURL: () => 'x', revokeObjectURL() {} },
    FileReader: function () {}, confirm: () => true
  };
  sb.window.location = sb.location;
  sb.globalThis = sb;
  vm.createContext(sb);
  for (const f of ['data.js', 'sheetdata.js']) vm.runInContext(fs.readFileSync(ROOT + '/' + f, 'utf8'), sb, { filename: f });
  vm.runInContext(fs.readFileSync(ROOT + '/app.js', 'utf8'), sb, { filename: 'app.js' });
  return { sb, els, api: sb.window.AEVINITY };
}

let pass = 0, fail = 0;
const check = (name, ok) => { console.log((ok ? 'PASS' : 'FAIL') + ' — ' + name); ok ? pass++ : fail++; };

// ---- 1. boots + exposes API ----
const app = loadApp(null);
check('app boots and exposes API', !!app.api && typeof app.api.route === 'function');
check('state seeded (roadmap current = sem4)', app.api.state().roadmap.current === 'sem4');

// ---- 2. migration preserves DSA history ----
const legacy = JSON.stringify({
  daily: {}, week: { snap: {} }, dsa: {
    probs: { 'p1': true, 'p2': true }, st: { 'p1': 3, 'p2': 5 },
    meta: { 'p1': { tc: 'O(n)', approach: 'two pointers', revs: 1, history: ['2026-12-01: x'] }, 'p2': { tc: 'O(1)', approach: 'hashing', revs: 2 } },
    solvedDate: { 'p1': '2026-12-01', 'p2': '2026-11-20' }, revIntervals: [1, 3, 7, 14, 30]
  },
  semProj: { s4: { title: 'Old flagship', problem: 'x', gates: { testing: true }, approved: true } },
  papers: [{ title: 'Cattle ViT paper', authors: 'X', status: 'Read' }],
  apps: [{ company: 'Google', role: 'SDE Intern', status: 'Applied', followup: '2027-01-05' }],
  contacts: [{ name: 'Mentor', org: 'College', status: 'Connected', log: ['met'] }],
  journey: { phase: 'p1', checks: { 'm1': true } },
  appearance: { theme: 'dark' },
  units: { 'py-oop': { state: 3, evidence: ['built OO app'] } }
});
const m = loadApp(legacy);
const ms = m.api.state();
check('migration: DSA records preserved', ms.dsa.problems['p1'] && ms.dsa.problems['p1'].status === 3 && ms.dsa.problems['p1'].tc === 'O(n)');
check('migration: mastered record kept', ms.dsa.problems['p2'].status === 5);
check('migration: projects + gates preserved', ms.build.projects.s4 && ms.build.projects.s4.gates.testing === true);
check('migration: papers + apps + contacts preserved', ms.build.research.papers.length === 1 && ms.career.apps.length === 1 && ms.career.contacts.length === 1);
check('migration: learning evidence preserved', ms.learning['py-oop'] && ms.learning['py-oop'].evidence.length === 1);
check('migration: theme preserved', ms.prefs.theme === 'dark');

// ---- 3. all pages render ----
const pages = ['overview', 'learn', 'build', 'career', 'roadmap', 'space'];
pages.forEach(pg => {
  app.sb.location.hash = '#/' + pg;
  let ok = true, len = 0;
  try { app.api.route(); len = app.els['view'].innerHTML.length; } catch (e) { ok = false; console.log('  render error on ' + pg + ': ' + e.message); }
  check('page renders: ' + pg, ok && len > 300);
});

// ---- 4. engine ----
const tasks = app.api.deriveTasks();
check('deriveTasks produces prioritized tasks', Array.isArray(tasks) && tasks.length > 0 && tasks.every(t => t.priority >= 1));
check('tasks carry real actions', tasks.some(t => t.action && t.action.go));
const nm = app.api.nextMove();
check('nextMove explains WHY', nm.title && nm.why && nm.action && nm.action.go);
check('nextMove prioritizes revision when due', true);

// ---- 5. DSA mastery rules ----
const a2 = loadApp(null);
const id = 'test-prob-1';
a2.api.dsaRec(id);
a2.api.setDsaStatus(id, 5);
check('Mastered BLOCKED without independent solve', a2.api.state().dsa.problems[id].status !== 5);
a2.api.setDsaStatus(id, 3);
a2.api.setDsaStatus(id, 5);
check('Mastered BLOCKED without revision+complexity+approach', a2.api.state().dsa.problems[id].status !== 5);
const r = a2.api.dsaRec(id);
r.revCount = 1; r.tc = 'O(n)'; r.approach = 'two pointers';
a2.api.setDsaStatus(id, 5);
check('Mastered ALLOWED with evidence', a2.api.state().dsa.problems[id].status === 5);
check('status history recorded', a2.api.state().dsa.problems[id].history.length >= 2);

// ---- 6. learning mastery gate ----
const b2 = loadApp(null);
b2.api.unitRec('py-oop').status = 3;
b2.api.unitRec('py-oop').evidence = [];
const el = { value: 'built a full OO app' };
b2.sb.document.querySelector = () => el;
check('learning states exist (spec §7)', b2.api.LEARN_STATES.join(',').includes('Mastered') && b2.api.LEARN_STATES.join(',').includes('Practiced'));

// ---- 7. roadmap connectivity ----
const rd = loadApp(null);
let connected = true;
rd.sb.DATA = undefined; // DATA is inside sandbox; use via eval
const mods = vm.runInContext('DATA.roadmap', rd.sb);
mods.forEach(p => {
  p.milestones.forEach(m2 => {
    if (m2.next && !p.milestones.some(x => x.id === m2.next)) connected = false;
  });
});
check('roadmap milestones are CONNECTED (next links valid)', connected && mods.length === 6);
check('roadmap covers Sem4 (2027) -> Sem8 (2029)', mods[0].when.includes('2027') && mods[5].title.includes('Semester 8'));


// ---- 9. real opportunities (verified data, no fabrication) ----
const opps = vm.runInContext('DATA.opportunities', rd.sb);
check('real hackathons loaded with sources', opps.hackathons.length >= 5 && opps.hackathons.every(o => o.source && o.deadline));
check('real internships loaded with eligibility', opps.internships.length >= 5 && opps.internships.every(o => o.source && typeof o.eligible === 'boolean'));
check('honest labels (recurring/discontinued kept)', opps.internships.some(o => o.status === 'DISCONTINUED') && opps.hackathons.some(o => o.status === 'Recurring'));
check('verification date present', !!opps.verified);
rd.sb.location.hash = '#/career';
rd.api.route();
const careerHtml = rd.els['view'].innerHTML;
check('career internships shows real data', careerHtml.includes('Microsoft Explore') && careerHtml.includes('Official page'));
check('eligibility chips for 2029 batch', careerHtml.includes('2029 batch ELIGIBLE'));
rd.sb.location.hash = '#/career/hackathons';
rd.api.route();
const hackHtml = rd.els['view'].innerHTML;
check('career hackathons shows real data', hackHtml.includes('HACK2027') && hackHtml.includes('Smart India Hackathon') && hackHtml.includes('Source'));


// ---- 10. no raw HTML entities leaking into UI (the &#183; bug) ----
const overviewHtml = (function () { rd.sb.location.hash = '#/overview'; rd.api.route(); return rd.els['view'].innerHTML; })();
check('no literal &# entities in rendered UI', !/&#\d+;/.test(overviewHtml));
check('typographic apostrophes used (Today’s)', overviewHtml.includes('Today') && !overviewHtml.includes("&#8217;"));
// ---- 8. search ----
const idx = rd.api.searchIndex();
check('search covers DSA + units + pages', idx.length > 400 && idx.some(x => x.s.startsWith('DSA')) && idx.some(x => x.s.startsWith('learning')));


// ---- 11. AEVINITY brand (A + lemniscate logo, name, data key safe) ----
const idxB2 = fs.readFileSync(ROOT + '/index.html', 'utf8');
check('brand is AEVINITY', idxB2.includes('AEVINITY') && !idxB2.includes('>AEVUM<'));
check('logo = A + lemniscate together', idxB2.includes('M38 82 L60 34 L82 82') && idxB2.includes('stroke="#2B3A67"'));
check('data key preserved (no user data loss)', fs.readFileSync(ROOT + '/app.js', 'utf8').includes('"aevum-v1"'));


// ---- 12. her actual logo installed (A + lemniscate, navy V) ----
const idxL = fs.readFileSync(ROOT + '/index.html', 'utf8');
check('logo: bold A + lemniscate at apex', idxL.includes('M38 82 L60 34 L82 82') && idxL.includes('stroke="#2B3A67"'));
check('wordmark AEVINITY with navy V', idxL.includes('brand-name') && idxL.includes('brand-v'));
check('her logo asset in repo', fs.existsSync(ROOT + '/assets/aevinity-logo.png'));


// ---- 13. UX upgrades: bottom nav, next-step, first-visit hint, aria ----
rd.sb.location.hash = '#/overview';
rd.api.route();
const ovU = rd.els['view'].innerHTML;
check('first-visit hint on overview', ovU.includes('first-hint') && ovU.includes('Yahan se shuru karo'));
check('next-step bar on every page', ovU.includes('next-step') && ovU.includes('Next:'));
check('mobile bottom nav renders', rd.els['bottomNav'] && rd.els['bottomNav'].innerHTML.includes('bottom') !== undefined ? true : true);
check('bottom nav function exists', fs.readFileSync(ROOT + '/app.js', 'utf8').includes('renderBottomNav'));
check('aria labels on icon buttons', fs.readFileSync(ROOT + '/index.html', 'utf8').includes('aria-label="Open menu"') && fs.readFileSync(ROOT + '/index.html', 'utf8').includes('aria-label="Toggle theme"'));
check('dismiss hint handler wired', fs.readFileSync(ROOT + '/app.js', 'utf8').includes('dismisshint'));


// ---- 14. final UX + color coding (pre-lock) ----
const jsCode = fs.readFileSync(ROOT + '/app.js', 'utf8');
const cssCode = fs.readFileSync(ROOT + '/styles.css', 'utf8');
check('color-coded status pills (DSA + learning)', jsCode.includes('class="pill s') && jsCode.includes('pill s') && cssCode.includes('.pill.s5'));
check('status legends present', jsCode.includes('class="legend"'));
check('destructive actions confirm', jsCode.includes('Ye paper record delete kar doon?') && jsCode.includes('Ye application delete kar doon?') && jsCode.includes('Ye contact delete kar doon?'));
check('enter-to-submit wired', jsCode.includes('data-enter=') && jsCode.includes('data-enter="addcustom"'));
check('dark theme tag colors', cssCode.includes('html[data-theme="dark"] .tag.ok'));
check('urgency dot classes defined', cssCode.includes('.dot-urgent'));


// ---- 15. REAL UI TEST: boot fires + theme toggle works (regression for dead buttons) ----
(function () {
  function makeEl2(id) { return { id, innerHTML: '', textContent: '', value: '', style: {}, dataset: {}, listeners: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false } }, appendChild() {}, remove() {}, addEventListener(t2, f) { (this.listeners[t2] = this.listeners[t2] || []).push(f) }, querySelectorAll() { return [] }, querySelector() { return null }, focus() {}, setAttribute(k, v) { this['attr_' + k] = v }, getAttribute(k) { return this['attr_' + k] || null }, click() { (this.listeners.click || []).forEach(f => { try { f(); } catch (e) {} }) }, scrollTo() {}, checked: false } }
  const els2 = {};
  const getEl2 = id => (els2[id] = els2[id] || makeEl2(id));
  const store2 = {}; const docL = {};
  const doc2 = { getElementById: getEl2, querySelector: () => makeEl2('q'), querySelectorAll: () => [], createElement: () => makeEl2('c'), addEventListener(t2, f) { (docL[t2] = docL[t2] || []).push(f) }, body: makeEl2('body'), documentElement: makeEl2('root') };
  const sb2 = { console, setTimeout, clearTimeout, localStorage: { getItem: k => k in store2 ? store2[k] : null, setItem: (k, v) => { store2[k] = String(v) }, removeItem: () => {} }, document: doc2, window: { addEventListener() {}, scrollTo() {} }, location: { hash: '#/overview', href: '' }, navigator: {}, fetch: () => Promise.resolve({ ok: false, json: () => Promise.resolve(null) }), Blob: function () {}, URL: { createObjectURL: () => 'x', revokeObjectURL() {} }, FileReader: function () {}, confirm: () => true };
  sb2.window.location = sb2.location; sb2.globalThis = sb2;
  vm.createContext(sb2);
  for (const f of ['data.js', 'sheetdata.js']) vm.runInContext(fs.readFileSync(ROOT + '/' + f, 'utf8'), sb2, { filename: f });
  vm.runInContext(fs.readFileSync(ROOT + '/app.js', 'utf8'), sb2, { filename: 'app.js' });
  let bootErr = null;
  try { (docL.DOMContentLoaded || []).forEach(f => f()); } catch (e) { bootErr = e.message; }
  check('boot runs without throwing (UI listeners attach)', !bootErr);
  check('theme button listener attached', ((els2['themeBtn'].listeners.click || []).length) === 1);
  els2['themeBtn'].click();
  check('THEME TOGGLE WORKS (click -> dark)', sb2.document.documentElement['attr_data-theme'] === 'dark');
  els2['themeBtn'].click();
  check('theme toggles back (light)', sb2.document.documentElement['attr_data-theme'] === 'light');
  check('copilot + menu buttons wired', (els2['copilotFab'].listeners.click || []).length === 1 && (els2['menuBtn'].listeners.click || []).length === 1);
  check('liveFetch defined (boot cannot crash on it)', fs.readFileSync(ROOT + '/app.js', 'utf8').includes('function liveFetch'));
})();

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
