/* ============================================================
   AEVINITY v2 — rebuilt from scratch
   GOAL -> ROADMAP -> LEARN -> PRACTICE -> BUILD -> APPLY -> VERIFY -> IMPROVE
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- state + migration ---------------- */
  var KEY = "aevum-v1";
  var LEARN_STATES = ["Not started", "In progress", "Needs revision", "Practiced", "Mastered"];
  var DSA_STATES = ["Not started", "Attempted", "Solved with help", "Solved independently", "Needs revision", "Mastered"];

  function seedState() {
    return {
      profile: { name: "Vanshika", degree: "B.Tech CSE (AI/ML)", stage: "Semester 4", gradYear: 2029, goal: "SDE with AI/ML specialization" },
      roadmap: { current: "sem4", milestones: {} },
      learning: {},
      dsa: { problems: {}, settings: { revIntervals: [1, 3, 7, 14, 30] } },
      build: { projects: {}, research: { papers: [], experiments: [], notes: "", direction: "Cattle facial recognition / lightweight Vision Transformers" } },
      career: { apps: [], contacts: [], opportunities: [], oss: {}, readiness: {} },
      plan: { custom: [], reviews: [] },
      prefs: { theme: "light" },
      history: []
    };
  }

  function migrate(old) {
    var s = seedState();
    if (!old) return s;
    try {
      if (old.profile) s.profile = Object.assign(s.profile, { name: old.profile.name || s.profile.name });
      // DSA history — the crown jewels
      var probs = (old.dsa && old.dsa.probs) || {};
      var meta = (old.dsa && old.dsa.meta) || {};
      var st = (old.dsa && old.dsa.st) || {};
      var solvedDate = (old.dsa && old.dsa.solvedDate) || {};
      Object.keys(probs).forEach(function (id) {
        if (!probs[id] && !st[id]) return;
        var m = meta[id] || {};
        s.dsa.problems[id] = {
          status: st[id] !== undefined ? +st[id] : 3,
          firstSolved: solvedDate[id] || "",
          attempts: m.retries ? m.retries.length + 1 : (probs[id] ? 1 : 0),
          hint: m.hint || "", editorial: m.editorial || "",
          tc: m.tc || "", sc: m.sc || "", approach: m.approach || "",
          mistakes: m.mistakes || "", learned: m.learned || "",
          conf: m.conf || "", revCount: m.revs || 0,
          history: m.history || []
        };
      });
      if (old.dsa && old.dsa.revIntervals) s.dsa.settings.revIntervals = old.dsa.revIntervals;
      // learning units
      Object.keys(old.units || {}).forEach(function (id) {
        var u = old.units[id] || {};
        s.learning[id] = { status: u.state >= 5 ? 4 : u.state >= 3 ? 3 : (u.state > 0 ? 1 : 0), notes: u.notes || "", evidence: u.evidence || [] };
      });
      // projects (sem workspaces -> build projects; old built projects -> historical)
      Object.keys((old.semProj) || {}).forEach(function (sk) {
        var pj = old.semProj[sk] || {};
        s.build.projects[sk] = {
          title: pj.title || "", statement: pj.problem || "", users: pj.users || "", gap: pj.gap || "",
          stack: pj.stack || "", milestones: pj.milestones || "", features: pj.features || "",
          repo: pj.repo || "", resume: pj.resume || "", skills: pj.skills || "",
          gates: pj.gates || {}, approved: !!pj.approved, historical: false
        };
      });
      // research
      s.build.research.papers = (old.papers || []).map(function (p) {
        return { title: p.title || "", authors: p.authors || "", year: p.year || "", venue: p.venue || "", url: p.url || "", notes: p.notes || "", status: p.status || "To Read" };
      });
      s.build.research.experiments = old.experiments || [];
      // career
      s.career.apps = (old.apps || []).map(function (a) {
        return { company: a.company || "", role: a.role || "", status: a.status || "Discovered", date: a.date || "", followup: a.followup || "", referrer: a.referrer || "", notes: a.notes || "" };
      });
      s.career.contacts = (old.contacts || []).map(function (c) {
        return { name: c.name || "", org: c.org || "", role: c.role || "", url: c.url || "", status: c.status || "To Connect", followup: c.followup || "", notes: c.notes || "", log: c.log || [] };
      });
      // roadmap milestones (journey checks)
      Object.keys((old.journey && old.journey.checks) || {}).forEach(function (k) { s.roadmap.milestones[k] = true; });
      if (old.journey && old.journey.phase) s.roadmap.current = "sem4";
      // custom tasks
      var day = Object.keys(old.daily || {})[0];
      if (day && old.daily[day] && old.daily[day].custom) s.plan.custom = old.daily[day].custom;
      // prefs
      if (old.appearance && old.appearance.theme) s.prefs.theme = old.appearance.theme === "dark" ? "dark" : "light";
      s.history.push({ t: Date.now(), note: "Migrated from previous AEVINITY (" + Object.keys(probs).length + " DSA records preserved)" });
    } catch (e) {
      s.history.push({ t: Date.now(), note: "Migration issue: " + e.message + " — old data untouched" });
    }
    return s;
  }

  var state;
  try {
    state = JSON.parse(localStorage.getItem(KEY));
    if (!state || !state.dsa) {
      var old = null;
      try { old = JSON.parse(localStorage.getItem("mad-state-v2")); } catch (e) {}
      state = migrate(old);
      localStorage.setItem(KEY, JSON.stringify(state));
    }
  } catch (e) { state = seedState(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  /* ---------------- small helpers ---------------- */
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function todayKey() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  /* ---------------- sheet access (455 A2Z — source of truth) ---------------- */
  function allProblems() {
    var out = [];
    (SHEET_DATA || []).forEach(function (s) {
      (s.subs || []).forEach(function (sub) {
        (sub.problems || []).forEach(function (p) { out.push({ id: p.id, t: p.t, d: p.d, topic: s.title, sub: sub.title, links: p }); });
      });
    });
    return out;
  }
  function dsaRec(id) {
    if (!state.dsa.problems[id]) state.dsa.problems[id] = { status: 0, firstSolved: "", attempts: 0, hint: "", editorial: "", tc: "", sc: "", approach: "", mistakes: "", learned: "", conf: "", revCount: 0, history: [] };
    return state.dsa.problems[id];
  }
  function dsaStatus(id) { return (state.dsa.problems[id] || {}).status || 0; }
  function dsaCounts() {
    var c = { total: 0, notStarted: 0, attempted: 0, withHelp: 0, independent: 0, revise: 0, mastered: 0, solved: 0 };
    allProblems().forEach(function (p) {
      c.total++;
      var s = dsaStatus(p.id);
      if (s === 0) c.notStarted++;
      else if (s === 1) c.attempted++;
      else if (s === 2) { c.withHelp++; c.solved++; }
      else if (s === 3) { c.independent++; c.solved++; }
      else if (s === 4) { c.revise++; c.solved++; }
      else if (s === 5) { c.mastered++; c.solved++; }
    });
    return c;
  }
  function setDsaStatus(id, target) {
    var r = dsaRec(id), cur = r.status || 0;
    if (target === 5 && cur < 3) { toast("Mastered tabhi — pehle independently solve karo"); return; }
    if (target === 5 && !(r.revCount > 0 && r.tc && r.approach)) { toast("Mastered = independent solve + revision + complexity + approach"); return; }
    r.history.push(todayKey() + ": " + DSA_STATES[cur] + " -> " + DSA_STATES[target]);
    r.status = target;
    if (target >= 3 && !r.firstSolved) r.firstSolved = todayKey();
    if (target === 1) r.attempts++;
    save();
  }

  /* ---------------- learning units ---------------- */
  function unitRec(id) {
    if (!state.learning[id]) state.learning[id] = { status: 0, notes: "", evidence: [] };
    return state.learning[id];
  }
  function unitUnlocked(u) {
    return (DATA.units.filter(function (x) { return x.id === u.id; })[0] || u.req ? (u.req || []).every(function (r) {
      var ru = state.learning[r];
      return !ru || ru.status >= 3;
    }) : true);
  }
  function nextTopics() {
    return (DATA.units || []).filter(function (u) {
      var rec = state.learning[u.id];
      return (!rec || rec.status < 3) && (u.req || []).every(function (r) { var rr = state.learning[r]; return !rr || rr.status >= 3; });
    }).slice(0, 3);
  }

  /* ---------------- the ONE execution engine (spec §12) ---------------- */
  function deriveTasks() {
    var tasks = [];
    // 1) DSA daily (from milestone pace)
    var goal = DATA.roadmap.filter(function (r) { return r.id === state.roadmap.current; })[0] || DATA.roadmap[0];
    var solved = dsaCounts().solved;
    var todayTarget = state.dsa.settings.dailyTarget || 2;
    var dsaPool = allProblems().filter(function (p) { return dsaStatus(p.id) < 3; }).slice(0, todayTarget);
    dsaPool.forEach(function (p) {
      tasks.push({ id: "dsa-" + p.id, kind: "DSA", title: "Solve: " + p.t, meta: p.topic + " · " + (p.d || "?") + " · ~25 min", priority: 1, action: { label: "Open DSA", go: "#/learn/dsa" }, done: false });
    });
    // 2) learning unit in progress -> next step
    (DATA.units || []).forEach(function (u) {
      var rec = state.learning[u.id];
      if (rec && rec.status === 1) {
        tasks.push({ id: "lrn-" + u.id, kind: "LEARN", title: "Continue: " + u.name, meta: (u.concepts || []).slice(0, 2).join(", ") + " · 45 min", priority: 2, action: { label: "Open", go: "#/learn" }, done: false });
      }
    });
    // 3) revisions due
    var due = allProblems().filter(function (p) {
      var r = state.dsa.problems[p.id];
      return r && r.status === 4;
    }).slice(0, 3);
    due.forEach(function (p) {
      tasks.push({ id: "rev-" + p.id, kind: "REVISE", title: "Revise: " + p.t, meta: "needs revision · 10 min", priority: 1, action: { label: "Open", go: "#/learn/dsa" }, done: false });
    });
    // 4) project milestone
    Object.keys(state.build.projects || {}).forEach(function (pid) {
      var pj = state.build.projects[pid];
      if (pj.approved && !pj.historical && pj.milestones) {
        tasks.push({ id: "prj-" + pid, kind: "BUILD", title: "Advance: " + (pj.title || pid), meta: "milestone: " + pj.milestones, priority: 2, action: { label: "Open", go: "#/build" }, done: false });
      }
    });
    // 5) career follow-ups
    (state.career.apps || []).forEach(function (a, ix) {
      if (a.followup && a.followup <= todayKey()) {
        tasks.push({ id: "app-" + ix, kind: "CAREER", title: "Follow-up: " + a.company, meta: a.role + " · due " + a.followup, priority: 1, action: { label: "Open", go: "#/career" }, done: false });
      }
    });
    // 6) custom
    (state.plan.custom || []).forEach(function (t, ix) {
      tasks.push({ id: "cus-" + ix, kind: "MINE", title: t.title, meta: "custom task", priority: 3, action: null, done: !!t.done, customIdx: ix });
    });
    return tasks.sort(function (a, b) { return a.priority - b.priority; });
  }

  /* ---------------- YOUR NEXT MOVE (spec §5) ---------------- */
  function nextMove() {
    var goal = DATA.roadmap.filter(function (r) { return r.id === state.roadmap.current; })[0] || DATA.roadmap[0];
    var ms = goal.milestones.filter(function (m) { return !state.roadmap.milestones[m.id]; })[0];
    var dueRevs = allProblems().filter(function (p) { return (state.dsa.problems[p.id] || {}).status === 4; }).length;
    var openUnits = nextTopics();
    if (dueRevs > 0) {
      return { title: "Revision pehle — " + dueRevs + " problems dobara solve karni hain", why: "Spaced revision sabse zyada effective hai abhi. Jo seekha use pakka karo — warna kal naya content usse overlap kar jaayega.", action: { label: "Revision shuru karo", go: "#/learn/dsa" } };
    }
    if (ms) {
      return { title: goal.title + " milestone: " + ms.name, why: "Ye tumhare roadmap ka next connected step hai — isse agla milestone unlock hoga. Long-term goal: " + goal.goal + ".", action: { label: "Is milestone pe kaam karo", go: ms.id.charAt(0) === "m" || ms.id.charAt(0) === "s" || ms.id.charAt(0) === "t" || ms.id.charAt(0) === "u" || ms.id.charAt(0) === "v" || ms.id.charAt(0) === "w" ? "#/roadmap" : "#/learn" } };
    }
    if (openUnits.length) {
      var u = openUnits[0];
      return { title: "Learn next: " + u.name, why: u.why + " — prerequisites satisfied hain, isliye abhi sahi samay hai.", action: { label: "Learning unit kholo", go: "#/learn" } };
    }
    return { title: "Aaj ka execution plan follow karo", why: "Sab milestones covered — practice aur build pe focus rakho.", action: { label: "Overview dekho", go: "#/overview" } };
  }

  /* ================= PAGES ================= */
  function pageHead(eyebrow, title, lede) {
    return '<div class="page-head"><div class="eyebrow">' + esc(eyebrow) + '</div><div class="h1">' + title + '</div>' + (lede ? '<div class="lede">' + esc(lede) + '</div>' : '') + '</div>';
  }
  function taskRow(t) {
    return '<div class="task' + (t.done ? " done" : "") + '" data-act="toggletask" data-id="' + esc(t.id) + '">' +
      '<div class="tick">✓</div><div style="flex:1"><div class="task-title">' + esc(t.title) + "</div>" +
      '<div class="task-meta"><span class="tag">' + esc(t.kind) + '</span><span class="tiny muted">' + esc(t.meta) + "</span></div></div>" +
      (t.action ? '<a class="btn small go" href="' + t.action.go + '">' + esc(t.action.label) + " →</a>" : "") + "</div>";
  }

  /* ---- A. OVERVIEW — the command centre ---- */
  function renderOverview() {
    var goal = DATA.roadmap.filter(function (r) { return r.id === state.roadmap.current; })[0] || DATA.roadmap[0];
    var msTotal = goal.milestones.length;
    var msDone = goal.milestones.filter(function (m) { return state.roadmap.milestones[m.id]; }).length;
    var tasks = deriveTasks();
    var nm = nextMove();
    var dc = dsaCounts();
    var unitProgress = (DATA.units || []).filter(function (u) { return (state.learning[u.id] || {}).status > 0; }).length;

    var h = pageHead("Overview · " + esc(goal.title), 'Good to see you, ' + esc(state.profile.name) + '. <span class="soft">What is your next move?</span>',
      goal.phase + " · " + goal.when + " · graduation " + state.profile.gradYear);

    if (!state.hintSeen) {
      h += '<div class="first-hint"><button class="hint-close" data-act="dismisshint" aria-label="Dismiss tip">✕</button>';
      h += '<b>Yahan se shuru karo:</b> 1) Upar "Your next move" padho · 2) Aaj ke tasks tick karo · 3) Roadmap se jud ke raho. Baaki sab baad mein.</div>';
    }
    h += '<div class="next-move"><div class="eyebrow">YOUR NEXT MOVE</div><h2>' + esc(nm.title) + "</h2>";
    h += '<div class="why">' + esc(nm.why) + "</div>";
    h += '<a class="btn" href="' + nm.action.go + '">' + esc(nm.action.label) + " →</a></div>";

    h += '<div class="grid cols-4" style="margin:16px 0">';
    h += '<div class="stat"><div class="v">' + msDone + "/" + msTotal + '</div><div class="k">Roadmap milestones</div></div>';
    h += '<div class="stat"><div class="v">' + dc.solved + '</div><div class="k">DSA solved · ' + dc.independent + " independent</div></div>";
    h += '<div class="stat"><div class="v">' + unitProgress + "/" + (DATA.units || []).length + '</div><div class="k">Learning units active</div></div>';
    h += '<div class="stat"><div class="v">' + (state.career.apps || []).length + '</div><div class="k">Applications tracked</div></div></div>';

    h += '<div class="card"><div class="spread"><div class="h2">Today’s execution</div><span class="tiny muted">' + tasks.filter(function (t) { return t.done; }).length + "/" + tasks.length + " done · priority-sorted</span></div>";
    if (!tasks.length) h += '<div class="empty"><div class="big">Aaj ka plan clear hai</div>Next move card se shuru karo.</div>';
    tasks.slice(0, 8).forEach(function (t) { h += taskRow(t); });
    h += '<div class="row" style="margin-top:12px"><input id="customTask" data-enter="addcustom" placeholder="Apna task add karo..." style="flex:1"><button class="btn" data-act="addcustom">Add</button></div></div>';

    h += '<div class="grid cols-2"><div class="card"><div class="h2">Coming up</div>';
    var goal2 = goal;
    var nextMs = goal2.milestones.filter(function (m) { return !state.roadmap.milestones[m.id]; });
    if (nextMs.length) {
      h += '<div class="list-item"><div style="flex:1"><div class="label">Next milestone</div>' + esc(nextMs[0].name) + "</div></div>";
      if (nextMs[1]) h += '<div class="list-item"><div style="flex:1"><div class="label">Then</div>' + esc(nextMs[1].name) + "</div></div>";
    } else {
      h += '<div class="empty"><div class="big">Semester milestones complete</div>Agle phase pe move karo.</div>';
    }
    (state.career.apps || []).filter(function (a) { return a.followup; }).slice(0, 2).forEach(function (a) {
      h += '<div class="list-item"><div style="flex:1"><div class="label">Follow-up · ' + esc(a.followup) + "</div>" + esc(a.company) + " · " + esc(a.role) + "</div></div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="h2">Progress with evidence</div>';
    h += '<div style="margin:12px 0"><div class="spread tiny"><span class="muted">' + esc(goal.title) + ' milestones</span><b>' + Math.round(msDone / Math.max(1, msTotal) * 100) + "%</b></div><div class='progress'><i style='width:" + Math.round(msDone / Math.max(1, msTotal) * 100) + "%'></i></div></div>";
    h += '<div style="margin:12px 0"><div class="spread tiny"><span class="muted">DSA independent-solving</span><b>' + Math.round(dc.independent / Math.max(1, dc.total) * 100) + "%</b></div><div class='progress acc'><i style='width:" + Math.round(dc.independent / Math.max(1, dc.total) * 100) + "%'></i></div></div>";
    h += '<div class="tiny muted">Numbers sirf logged evidence se bante hain — checkbox se mastery nahi banti.</div></div></div>';
    return h;
  }

  /* ---- E. ROADMAP ---- */
  function renderRoadmap() {
    var h = pageHead("Roadmap", 'Semester 4 → Graduation <span class="soft">2027 → 2029</span>',
      "Connected progression — har milestone agle ko unlock karta hai. Dates academic calendar ke hisaab se adapt ho sakti hain.");
    DATA.roadmap.forEach(function (p) {
      var isCur = p.id === state.roadmap.current;
      var done = p.milestones.filter(function (m) { return state.roadmap.milestones[m.id]; }).length;
      h += "<details" + (isCur ? " open" : "") + "><summary>" + esc(p.title) + " · " + esc(p.when) + (isCur ? ' <span class="tag acc">NOW</span>' : "") + ' <span class="tag">' + done + "/" + p.milestones.length + "</span></summary><div class='details-body'>";
      h += '<div class="notice"><b>' + esc(p.phase) + "</b> — " + esc(p.goal) + "</div>";
      h += '<div class="label" style="margin:14px 0 8px">MILESTONES (connected)</div>';
      p.milestones.forEach(function (m) {
        var on = !!state.roadmap.milestones[m.id];
        h += '<div class="task' + (on ? " done" : "") + '"><div class="tick" data-act="togglems" data-id="' + esc(p.id + ":" + m.id) + '">✓</div><div style="flex:1"><div class="task-title">' + esc(m.name) + "</div>";
        h += '<div class="task-meta"><span class="tiny muted">' + (m.next ? "next → " + esc((p.milestones.filter(function (x) { return x.id === m.next; })[0] || {}).name || m.next) : "final milestone of this phase") + "</span></div></div></div>";
      });
      [["objectives", "OBJECTIVES"], ["dsa", "DSA"], ["learn", "SOFTWARE ENGINEERING"], ["cs", "CS FUNDAMENTALS"], ["ml", "AI/ML"], ["oss", "OPEN SOURCE"], ["opportunities", "OPPORTUNITIES"], ["deliverables", "DELIVERABLES"], ["note", "DISCIPLINE"]].forEach(function (f) {
        if (!p[f[0]]) return;
        h += '<div class="label" style="margin:14px 0 6px">' + f[1] + "</div>";
        if (Array.isArray(p[f[0]])) p[f[0]].forEach(function (li) { h += '<div class="tiny muted" style="margin:3px 0">• ' + esc(li) + "</div>"; });
        else h += '<div class="tiny muted">' + esc(p[f[0]]) + "</div>";
      });
      if (!isCur) h += '<div class="row" style="margin-top:12px"><button class="btn small" data-act="setphase" data-id="' + p.id + '">Is phase pe move karo</button></div>';
      h += "</div></details>";
    });
    return h;
  }

  /* ---- B. LEARN ---- */
  var learnTab = "path";
  function renderLearn() {
    var h = pageHead("Learn", 'Connected learning engine', "Har topic WHY se NEXT tak juda hai. Mastery demonstrated understanding se banti hai — checkbox se nahi.");
    h += '<div class="tabs">' + [["path", "Learning Path"], ["dsa", "DSA Workspace"], ["cs", "CS Fundamentals"]].map(function (t) {
      return '<div class="tab' + (learnTab === t[0] ? " on" : "") + '" data-act="learntab" data-id="' + t[0] + '">' + t[1] + "</div>";
    }).join("") + "</div>";
    if (learnTab === "path") {
      h += '<div class="notice">Flow: <b>WHY → WHAT → LEARN → PRACTICE → BUILD → APPLY → VERIFY → NEXT</b>. Status 5 = Mastered (evidence chahiye).</div>';
      h += '<div class="legend">' + LEARN_STATES.map(function (s, i) { return '<span class="pill s' + i + '">' + s + "</span>"; }).join("") + "</div>";
      (DATA.units || []).forEach(function (u) {
        var rec = state.learning[u.id] || { status: 0 };
        var un = (u.req || []).every(function (r) { var rr = state.learning[r]; return !rr || rr.status >= 3; });
        h += "<details><summary>" + esc(u.name) + ' <span class="pill s' + (rec.status || 0) + '">' + esc(LEARN_STATES[rec.status] || "Not started") + "</span>" + (un ? "" : ' <span class="tag warn">prerequisites</span>') + "</summary><div class='details-body'>";
        if (!un) h += '<div class="notice bad">Prerequisites pending: ' + esc((u.req || []).join(", ")) + " — unhe Practiced tak le jao.</div>";
        h += '<div class="tiny"><b>WHY:</b> ' + esc(u.why) + "</div>";
        h += '<div class="tiny"><b>PROBLEM:</b> ' + esc(u.problem) + "</div>";
        h += '<div class="label" style="margin:12px 0 6px">WHAT TO LEARN</div>';
        (u.concepts || []).forEach(function (c) { h += '<div class="tiny muted" style="margin:3px 0">• ' + esc(c) + "</div>"; });
        h += '<div class="label" style="margin:12px 0 6px">RESOURCES</div>';
        (u.resources || []).forEach(function (r) {
          h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(r[0]) + "</b> · " + esc(r[1]) + "</div>" + (r[2] ? '<a class="btn small" href="' + esc(r[2]) + '" target="_blank" rel="noopener">Open</a>' : "") + "</div>";
        });
        [["practice", "PRACTICE"], ["build", "BUILD"], ["apply", "APPLY"], ["verify", "VERIFY / MASTERY"]].forEach(function (f) {
          if (u[f[0]]) h += '<div class="tiny" style="margin-top:8px"><b>' + f[1] + ":</b> <span class='muted'>" + esc(u[f[0]]) + "</span></div>";
        });
        if (u.next && u.next.length) h += '<div class="tiny" style="margin-top:8px"><b>NEXT:</b> <span class="muted">' + esc(u.next.join(", ")) + "</span></div>";
        h += '<div class="label" style="margin:14px 0 6px">STATUS</div><div class="row">';
        LEARN_STATES.forEach(function (sname, si) {
          h += '<button class="chip' + (rec.status === si ? " on" : "") + '" data-act="unitstate" data-id="' + u.id + '" data-s="' + si + '">' + sname + "</button>";
        });
        h += "</div>";
        h += '<div class="field" style="margin-top:12px"><label class="label">NOTES / UNDERSTANDING</label><textarea rows="2" data-bind="unitnotes:' + u.id + '">' + esc(rec.notes || "") + "</textarea></div>";
        h += '<div class="field"><label class="label">EVIDENCE (Mastered ke liye zaroori)</label><div class="row"><input data-bind="evinput:' + u.id + '" placeholder="kya banaya/solve kiya/prove kiya?"><button class="btn small" data-act="addev" data-id="' + u.id + '">Add</button></div></div>';
        (rec.evidence || []).forEach(function (ev) { h += '<div class="tiny muted" style="margin:3px 0">✓ ' + esc(ev) + "</div>"; });
        h += "</div></details>";
      });
    } else if (learnTab === "dsa") {
      var dc = dsaCounts();
      h += '<div class="grid cols-4" style="margin-bottom:16px">';
      [["Solved", dc.solved], ["Independent", dc.independent], ["Needs revision", dc.revise], ["Mastered", dc.mastered]].forEach(function (s) {
        h += '<div class="stat"><div class="v">' + s[1] + '</div><div class="k">' + s[0] + "</div></div>";
      });
      h += "</div>";
      h += '<div class="notice">Source of truth: <b>Striver A2Z Old Sheet — 455 problems</b> (kabhi replace/reorder nahi). Mastery = independent + revision + complexity + approach.</div>';
      h += '<div class="legend">' + DSA_STATES.map(function (s, i) { return '<span class="pill s' + i + '">' + s + "</span>"; }).join("") + "</div>";
      var topics = {};
      allProblems().forEach(function (p) { (topics[p.topic] = topics[p.topic] || []).push(p); });
      Object.keys(topics).forEach(function (tp) {
        var list = topics[tp];
        var tDone = list.filter(function (p) { return dsaStatus(p.id) >= 3; }).length;
        h += "<details><summary>" + esc(tp) + ' <span class="tag">' + tDone + "/" + list.length + "</span></summary><div class='details-body'>";
        list.forEach(function (p) {
          var r = state.dsa.problems[p.id] || {};
          h += '<div class="task' + (r.status >= 3 ? " done" : "") + '"><div class="tick" data-act="dsatick" data-id="' + esc(p.id) + '">✓</div><div style="flex:1"><div class="task-title">' + esc(p.t) + "</div>";
          h += '<div class="task-meta"><span class="pill s' + (r.status || 0) + '">' + esc(DSA_STATES[r.status || 0]) + '</span><span class="tiny muted">' + esc(p.d || "?") + (r.approach ? " · " + esc(r.approach) : "") + "</span></div>";
          h += '<div style="margin-top:6px"><div class="row"><input data-bind="dsatc:' + esc(p.id) + '" placeholder="complexity" value="' + esc(r.tc || "") + '" style="width:130px"><input data-bind="dsaap:' + esc(p.id) + '" placeholder="approach/pattern" value="' + esc(r.approach || "") + '" style="flex:1"><input data-bind="dsamist:' + esc(p.id) + '" placeholder="mistake / learning" value="' + esc(r.mistakes || "") + '" style="flex:1"></div></div></div>';
          var L = p.links || {};
          var ln = Object.keys(L).filter(function (k2) { return L[k2]; }).slice(0, 2);
          h += '<div class="go"><div class="row">' + ln.map(function (k2) { return '<a class="btn small" href="' + esc(L[k2]) + '" target="_blank" rel="noopener">' + esc(k2.toUpperCase()) + "</a>"; }).join("") + "</div></div></div>";
        });
        h += "</div></details>";
      });
    } else {
      var csTopics = [];
      (DATA.cs || []).forEach(function (s) { (s.topics || []).forEach(function (t2) { csTopics.push({ subj: s.subj, t: t2 }); }); });
      h += '<div class="notice">CS fundamentals — interview-oriented. Apne college subject ke saath notes banao.</div>';
      var bySub = {};
      csTopics.forEach(function (x) { (bySub[x.subj] = bySub[x.subj] || []).push(x.t); });
      Object.keys(bySub).forEach(function (subj) {
        h += "<details><summary>" + esc(subj) + ' <span class="tag">' + bySub[subj].length + " topics</span></summary><div class='details-body'>";
        bySub[subj].forEach(function (t2, ix) {
          var key = subj + "|" + ix;
          var on = !!(state.learning["cs:" + key] || {}).status;
          h += '<div class="task' + (on ? " done" : "") + '"><div class="tick" data-act="cstoggle" data-id="' + esc(key) + '">✓</div><div style="flex:1"><div class="task-title">' + esc(t2) + "</div></div></div>";
        });
        h += "</div></details>";
      });
    }
    return h;
  }

  /* ---- C. BUILD ---- */
  var buildTab = "projects";
  function renderBuild() {
    var h = pageHead("Build", 'Projects &amp; research', "Learning ko engineering mein convert karo. Har flagship naya challenge — purane projects historical records hain.");
    h += '<div class="tabs">' + [["projects", "Flagship Projects"], ["research", "Research Lab"], ["history", "Historical Portfolio"]].map(function (t) {
      return '<div class="tab' + (buildTab === t[0] ? " on" : "") + '" data-act="buildtab" data-id="' + t[0] + '">' + t[1] + "</div>";
    }).join("") + "</div>";
    if (buildTab === "projects") {
      h += '<div class="notice">Har semester ka EK flagship — naya, increasing engineering maturity ke saath. SEIDS/Shopwise/MATLAB jaise purane projects kabhi flagship nahi banenge (wo Historical mein hain).</div>';
      (DATA.roadmap || []).forEach(function (p) {
        var pid = p.id;
        var pj = state.build.projects[pid] || {};
        var isNew = !pj.title;
        h += "<details" + (pid === state.roadmap.current ? " open" : "") + "><summary>" + esc(p.title) + ' flagship <span class="tag' + (pj.approved ? " ok" : "") + '">' + (pj.approved ? "approved" : pj.title ? "in progress" : "not defined") + "</span></summary><div class='details-body'>";
        if (isNew) {
          h += '<div class="empty"><div class="big">Is semester ka flagship abhi decide nahi hua</div>Problem statement se shuru karo — koi bhi idea claim mat karo jab tak validate na ho.</div>';
        }
        [["title", "PROJECT NAME"], ["statement", "PROBLEM STATEMENT"], ["users", "TARGET USERS"], ["gap", "PROBLEM GAP (existing alternatives mein kya nahi)"], ["stack", "TECH STACK"], ["milestones", "DEVELOPMENT MILESTONES"], ["repo", "GITHUB REPO"], ["skills", "CONNECTED SKILLS / LEARNING"]].forEach(function (f) {
          h += '<div class="field"><label class="label">' + f[1] + '</label><input data-bind="proj:' + pid + ":" + f[0] + '" value="' + esc(pj[f[0]] || "") + '"></div>';
        });
        h += '<div class="label" style="margin:12px 0 6px">QUALITY GATES</div><div class="row">';
        [["architecture", "Architecture"], ["testing", "Testing"], ["deployment", "Deployed"], ["documentation", "Documented"], ["demo", "Demo"], ["evidence", "Evidence recorded"]].forEach(function (g) {
          var on = !!(pj.gates || {})[g[0]];
          h += '<button class="chip' + (on ? " on" : "") + '" data-act="projgate" data-id="' + pid + ":" + g[0] + '">' + (on ? "✓ " : "") + g[1] + "</button>";
        });
        h += "</div>";
        h += '<div class="row" style="margin-top:12px"><button class="btn small" data-act="projapprove" data-id="' + pid + '">' + (pj.approved ? "Un-approve" : "Approve as flagship") + '</button><button class="btn small ghost" data-act="projhist" data-id="' + pid + '">Historical mein bhejo</button></div>';
        h += "</div></details>";
      });
    } else if (buildTab === "research") {
      var R = state.build.research;
      h += '<div class="notice">Ongoing: <b>' + esc(R.direction) + "</b>. Rule: findings, hypotheses, results aur AI suggestions alag label ke saath. Kuch bhi fabricate nahi.</div>";
      h += '<div class="card"><div class="h2">Paper library</div>';
      (R.papers || []).forEach(function (p, ix) {
        h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(p.title) + '</b><div class="tiny muted">' + esc(p.authors || "—") + " · " + esc(p.venue || "") + " " + esc(p.year || "") + " · " + esc(p.status || "To Read") + "</div>" + (p.notes ? '<div class="tiny muted">' + esc(p.notes) + "</div>" : "") + "</div>";
        if (p.url) h += '<a class="btn small" href="' + esc(p.url) + '" target="_blank" rel="noopener">Paper</a>';
        h += '<button class="btn small ghost" data-act="delpaper" data-id="' + ix + '">✕</button></div>';
      });
      if (!(R.papers || []).length) h += '<div class="empty"><div class="big">Library khali hai</div>Jo paper padho uska record yahan rakho.</div>';
      h += '<div class="grid cols-2" style="margin-top:12px"><input id="ppTitle" data-enter="addpaper" placeholder="Paper title"><input id="ppAuthors" placeholder="Authors"><input id="ppVenue" placeholder="Venue / year"><input id="ppUrl" placeholder="URL"></div>';
      h += '<div class="field" style="margin-top:8px"><input id="ppNotes" placeholder="Problem, method, gap — kya seekha"></div>';
      h += '<button class="btn" data-act="addpaper">Add paper</button></div>';
      h += '<div class="card"><div class="h2">Experiments</div>';
      (R.experiments || []).forEach(function (x, ix) {
        h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(x.title) + '</b><div class="tiny muted">' + esc(x.method || "") + " · metric: " + esc(x.metric || "") + " · result: " + esc(x.result || "pending") + '</div></div><button class="btn small ghost" data-act="delexp" data-id="' + ix + '">✕</button></div>';
      });
      h += '<div class="grid cols-2" style="margin-top:12px"><input id="xpTitle" data-enter="addexp" placeholder="Experiment title"><input id="xpMethod" placeholder="Method / setup"><input id="xpMetric" placeholder="Metric"><input id="xpResult" placeholder="Result (pending allowed)"></div>';
      h += '<button class="btn" data-act="addexp" style="margin-top:8px">Log experiment</button></div>';
    } else {
      h += '<div class="notice">Purane academic/hackathon projects — preserved records. Inhe kabhi naye semester flagship ke roop mein use nahi kiya jaayega.</div>';
      h += '<div class="card">';
      [["SEIDS", "academic / hackathon project"], ["Shopwise", "academic project"], ["MATLAB Smart Data Analyzer", "academic project"]].forEach(function (hp) {
        h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(hp[0]) + '</b><div class="tiny muted">' + esc(hp[1]) + ' — historical record</div></div><span class="tag">archived</span></div>';
      });
      h += "</div>";
    }
    return h;
  }

  /* ---- D. CAREER ---- */
  var careerTab = "internships";
  function renderCareer() {
    var h = pageHead("Career", 'Opportunities &amp; professional growth', "Verified information only. Har opportunity uski required skills se judi hai.");
    h += '<div class="tabs">' + [["oss", "Open Source & GSoC"], ["internships", "Internships"], ["hackathons", "Hackathons"], ["placements", "Placements"], ["networking", "Networking"]].map(function (t) {
      return '<div class="tab' + (careerTab === t[0] ? " on" : "") + '" data-act="careertab" data-id="' + t[0] + '">' + t[1] + "</div>";
    }).join("") + "</div>";
    if (careerTab === "internships") {
      var opps = (DATA.opportunities && DATA.opportunities.internships) || [];
      h += '<div class="notice">Verified ' + esc(DATA.opportunities.verified) + ' · sources ke saath. Eligibility tumhare profile (2029 grad, Sem 4) ke hisaab se marked hai.</div>';
      h += '<div class="card"><div class="h2">Real internship opportunities</div>';
      opps.forEach(function (o, ix) {
        h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(o.name) + '</b>';
        h += '<div class="tiny muted">' + esc(o.when) + " · deadline: " + esc(o.deadline) + "</div>";
        h += '<div class="tiny muted">' + esc(o.note) + "</div>";
        h += '<div class="row" style="margin-top:5px"><span class="tag ' + (o.eligible ? "ok" : "warn") + '">' + (o.eligible ? "2029 batch ELIGIBLE" : "abhi nahi / baad mein") + '</span><span class="tag">' + esc(o.status) + "</span>";
        (o.skills || []).slice(0, 3).forEach(function (s) { h += '<span class="tag">' + esc(s) + "</span>"; });
        h += "</div></div>";
        h += '<a class="btn small" href="' + esc(o.source) + '" target="_blank" rel="noopener">Official page</a>';
        if (o.eligible) h += '<button class="btn small accent" data-act="addopp" data-kind="internships" data-id="' + ix + '">+ Track</button>';
        h += "</div>";
      });
      h += "</div>";
      h += '<div class="card"><div class="spread"><div class="h2">My applications</div><span class="tiny muted">' + (state.career.apps || []).length + " tracked</span></div>";
      (state.career.apps || []).forEach(function (a, ix) {
        h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(a.company) + '</b><div class="tiny muted">' + esc(a.role) + " · " + esc(a.status) + (a.followup ? " · follow-up " + esc(a.followup) : "") + (a.referrer ? " · ref: " + esc(a.referrer) : "") + "</div></div>";
        h += '<button class="btn small" data-act="appcycle" data-id="' + ix + '">' + esc(a.status) + " ↻</button>";
        h += '<button class="btn small ghost" data-act="delapp" data-id="' + ix + '">✕</button></div>';
      });
      if (!(state.career.apps || []).length) h += '<div class="empty"><div class="big">Koi application tracked nahi</div>Official source se verify karke add karo.</div>';
      h += '<div class="grid cols-2" style="margin-top:12px"><input id="apCompany" data-enter="addapp" placeholder="Company"><input id="apRole" role="Role"><input id="apFollow" placeholder="Follow-up date (YYYY-MM-DD)"><input id="apRef" placeholder="Referrer (optional)"></div>';
      h += '<button class="btn" data-act="addapp" style="margin-top:8px">Add application</button>';
      h += '<div class="tiny muted" style="margin-top:8px">Statuses: Discovered → Researching → Eligible → Preparing → Applied → Assessment → Interview → Rejected/Selected → Closed</div></div>';
    } else if (careerTab === "oss") {
      var G = state.career.oss || {};
      h += '<div class="card"><div class="h2">GSoC readiness (evidence-based)</div><div class="tiny muted">Selection koi guarantee nahi deta — sirf apni taiyari track karo. Initial target: Vacanza Holidays explore karna.</div>';
      [["org", "Organizations shortlisted/explored"], ["guide", "Contribution guidelines padhe"], ["issue", "Issue pe discussion kiya"], ["pr", "Pehla PR bheja"], ["review", "Review feedback address kiya"], ["merged", "Merged/meaningful contribution"], ["proposal", "Proposal draft ready"], ["verified", "Official timeline + eligibility verified"]].forEach(function (g) {
        var on = !!G[g[0]];
        h += '<div class="task' + (on ? " done" : "") + '"><div class="tick" data-act="osstoggle" data-id="' + g[0] + '">✓</div><div style="flex:1"><div class="task-title">' + esc(g[1]) + "</div></div></div>";
      });
      h += "</div>";
      h += '<div class="card"><div class="h2">Programs</div><div class="tiny muted">GSoC, LFX, Outreachy — official websites se timelines verify karo. Kabhi bhi stale deadline as current mat lo.</div></div>';
    } else if (careerTab === "hackathons") {
      var hks = (DATA.opportunities && DATA.opportunities.hackathons) || [];
      h += '<div class="notice">Verified ' + esc(DATA.opportunities.verified) + ' — recurring events ko "Upcoming/Recurring" label ke saath rakha hai, fabricated deadlines nahi.</div>';
      h += '<div class="card"><div class="h2">Real hackathons</div>';
      hks.forEach(function (o, ix) {
        h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(o.name) + '</b>';
        h += '<div class="tiny muted">' + esc(o.org) + " · " + esc(o.when) + "</div>";
        h += '<div class="tiny muted">deadline: ' + esc(o.deadline) + " · team: " + esc(o.team || "—") + " · " + esc(o.prize || "") + "</div>";
        h += '<div class="tiny muted">' + esc(o.note) + "</div>";
        h += '<div class="row" style="margin-top:5px"><span class="tag ' + (o.status === "Open" ? "ok" : "warn") + '">' + esc(o.status) + "</span>";
        (o.skills || []).slice(0, 3).forEach(function (s) { h += '<span class="tag">' + esc(s) + "</span>"; });
        h += "</div></div>";
        h += '<a class="btn small" href="' + esc(o.source) + '" target="_blank" rel="noopener">Source</a>';
        h += '<button class="btn small accent" data-act="addopp" data-kind="hackathons" data-id="' + ix + '">+ Track</button></div>';
      });
      h += '</div><div class="card"><div class="h2">Hackathon workflow</div><div class="tiny muted">Discover → eligibility → problem statement → team → build → submit → learn. Jeetna goal nahi — real problem solve karna hai.</div></div>';
    } else if (careerTab === "placements") {
      h += '<div class="card"><div class="h2">Placement preparation</div>';
      [["DSA revision + timed assessments", "#/learn/dsa"], ["CS fundamentals interview prep", "#/learn"], ["System design (Sem 7 se)", "#/roadmap"], ["Resume + projects evidence", "#/build"], ["Networking + referrals", "#/career"]].forEach(function (r) {
        h += '<div class="list-item"><div style="flex:1">' + esc(r[0]) + '</div><a class="btn small" href="' + r[1] + '">Open</a></div>';
      });
      h += '<div class="tiny muted" style="margin-top:8px">Company profiles, mock interviews aur PPO tracking yahin expand honge (Phase 6).</div></div>';
    } else {
      h += '<div class="card"><div class="spread"><div class="h2">Contacts</div><span class="tiny muted">' + (state.career.contacts || []).length + " relationships</span></div>";
      (state.career.contacts || []).forEach(function (c, ix) {
        h += '<div class="list-item"><div style="flex:1"><b class="tiny">' + esc(c.name) + '</b><div class="tiny muted">' + esc(c.org || "") + " · " + esc(c.status) + (c.followup ? " · next: " + esc(c.followup) : "") + "</div>" + (c.notes ? '<div class="tiny muted">' + esc(c.notes) + "</div>" : "") + "</div>";
        h += '<button class="btn small" data-act="contactcycle" data-id="' + ix + '">' + esc(c.status) + " ↻</button>";
        h += '<button class="btn small ghost" data-act="delcontact" data-id="' + ix + '">✕</button></div>';
      });
      if (!(state.career.contacts || []).length) h += '<div class="empty"><div class="big">Koi contact tracked nahi</div>Seniors, maintainers, recruiters — relationships matter.</div>';
      h += '<div class="grid cols-2" style="margin-top:12px"><input id="ctName" data-enter="addcontact" placeholder="Name"><input id="ctOrg" placeholder="Organization"><input id="ctStatus" placeholder="Status (To Connect)"><input id="ctFollow" placeholder="Next follow-up"></div>';
      h += '<button class="btn" data-act="addcontact" style="margin-top:8px">Add contact</button></div>';
    }
    return h;
  }

  /* ---- F. MY SPACE ---- */
  function renderSpace() {
    var h = pageHead("My Space", 'Profile, performance &amp; preferences', "Tumhara data, tumhare terms pe.");
    h += '<div class="grid cols-2"><div class="card"><div class="h2">Profile</div>';
    [["name", "Name"], ["degree", "Degree"], ["stage", "Current stage"], ["gradYear", "Graduation year"], ["goal", "Career goal"]].forEach(function (f) {
      h += '<div class="field"><label class="label">' + f[1] + '</label><input data-bind="profile:' + f[0] + '" value="' + esc(state.profile[f[0]] || "") + '"></div>';
    });
    h += "</div>";
    h += '<div class="card"><div class="h2">Preferences</div>';
    h += '<div class="row"><button class="chip' + (state.prefs.theme === "light" ? " on" : "") + '" data-act="theme" data-id="light">Light</button>';
    h += '<button class="chip' + (state.prefs.theme === "dark" ? " on" : "") + '" data-act="theme" data-id="dark">Dark</button></div>';
    h += '<div class="label" style="margin:16px 0 8px">DATA</div><div class="row">';
    h += '<button class="btn" data-act="export">Export backup</button><button class="btn" data-act="import">Import</button><input type="file" id="importFile" accept="application/json" style="display:none"></div>';
    h += '<div class="tiny muted" style="margin-top:8px">Backup JSON mein saara data — DSA history, projects, research, applications.</div>';
    h += '<div class="label" style="margin:16px 0 8px">MIGRATION LOG</div>';
    (state.history || []).forEach(function (x) { h += '<div class="tiny muted" style="margin:3px 0">• ' + esc(x.note) + "</div>"; });
    h += "</div></div>";
    return h;
  }

  /* ================= ROUTER + NAV ================= */
  var NAV = [
    { g: "OVERVIEW" },
    { k: "overview", l: "Overview", icon: "&#9679;" },
    { g: "LEARN" },
    { k: "learn", l: "Learn", icon: "∞" },
    { g: "BUILD" },
    { k: "build", l: "Build", icon: "⚡" },
    { g: "CAREER" },
    { k: "career", l: "Career", icon: "▸" },
    { g: "ROADMAP" },
    { k: "roadmap", l: "Roadmap 2027-29", icon: "▤" },
    { g: "MY SPACE" },
    { k: "space", l: "My Space", icon: "⚙" }
  ];
  var PAGES = { overview: renderOverview, learn: renderLearn, build: renderBuild, career: renderCareer, roadmap: renderRoadmap, space: renderSpace };

  /* ================= UX HELPERS ================= */
  function renderBottomNav(active) {
    var el = document.getElementById("bottomNav");
    if (!el) return;
    var items = [["overview", "Home", "&#9679;"], ["learn", "Learn", "&#8734;"], ["build", "Build", "&#9889;"], ["career", "Career", "&#9656;"], ["roadmap", "Roadmap", "&#9636;"], ["space", "Me", "&#9881;"]];
    el.innerHTML = items.map(function (it) {
      return '<a href="#/' + it[0] + '" class="' + (active === it[0] ? "active" : "") + '"><span>' + it[2] + "</span>" + it[1] + "</a>";
    }).join("");
  }
  function nextStepBar(page) {
    var map = {
      overview: ["Aaj ka ek kaam chuno — DSA ya current learning unit.", "#/learn/dsa", "DSA kholo"],
      learn: ["Padhna kaafi nahi — aaj kuch practice ya build karo.", "#/build", "Build kholo"],
      build: ["Project ka ek chhota step complete karo, phir evidence likho.", "#/roadmap", "Roadmap dekho"],
      career: ["Verified opportunities dekho — jo eligible ho, track karo.", "#/career/internships", "Internships dekho"],
      roadmap: ["Apna next move Overview pe hai — wahi se shuru karo.", "#/overview", "Overview kholo"],
      space: ["Data safe rakhna hai toh backup download kar lo.", "#/space", "Backup dekho"]
    };
    var m = map[page] || map.overview;
    return '<div class="next-step"><span>∞ <b>Next:</b> ' + esc(m[0]) + '</span><a href="' + m[1] + '">' + esc(m[2]) + " →</a></div>";
  }

  /* live data from the live-data branch — never touches default branch or user graph */
  function liveFetch(name) {
    var base = "https://raw.githubusercontent.com/VanshikaVashisth-life/AEVINITY/live-data/";
    var bust = "?t=" + Date.now();
    return fetch(base + name + bust)
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(function (j) {
        if (j) return j;
        return fetch(name + bust).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
      });
  }

  function renderNav(active) {
    var h = "";
    NAV.forEach(function (n) {
      if (n.g) { h += '<div class="side-group">' + esc(n.g) + "</div>"; return; }
      h += '<a href="#/' + n.k + '" class="' + (active === n.k ? "active" : "") + '"><span>' + n.icon + "</span> " + esc(n.l) + (active === n.k ? '<span class="dot"></span>' : "") + "</a>";
    });
    document.getElementById("sideNav").innerHTML = h;
  }

  function route() {
    var hash = (location.hash || "#/overview").replace("#/", "");
    var parts = hash.split("/");
    var page = PAGES[parts[0]] ? parts[0] : "overview";
    if (parts[1]) {
      if (page === "learn") learnTab = parts[1] === "dsa" ? "dsa" : parts[1] === "cs" ? "cs" : "path";
      if (page === "build") buildTab = parts[1] === "research" ? "research" : parts[1] === "history" ? "history" : "projects";
      if (page === "career") careerTab = ["oss", "internships", "hackathons", "placements", "networking"].indexOf(parts[1]) >= 0 ? parts[1] : "internships";
    }
    renderNav(page);
    renderBottomNav(page);
    document.getElementById("view").innerHTML = PAGES[page]() + nextStepBar(page);
    window.scrollTo(0, 0);
    var av = document.getElementById("avatarBtn");
    if (av) av.textContent = (state.profile.name || "V").trim().charAt(0).toUpperCase();
  }

  /* ================= COPILOT (spec: approval-based, contextual) ================= */
  function copilotAnswer(q) {
    var goal = DATA.roadmap.filter(function (r) { return r.id === state.roadmap.current; })[0] || DATA.roadmap[0];
    var ms = goal.milestones.filter(function (m) { return !state.roadmap.milestones[m.id]; });
    var dc = dsaCounts();
    var tasks = deriveTasks();
    var ql = (q || "").toLowerCase();
    if (/plan|week|schedule|time/.test(ql)) {
      return { text: "Is week ka realistic plan:\n\n1. DSA: daily " + (state.dsa.settings.dailyTarget || 2) + " problems (independent solving focus) + " + dc.revise + " revisions pending.\n2. Learning: " + (nextTopics()[0] || { name: "current unit" }).name + " complete karo.\n3. Build: " + goal.title + " ka next milestone.\n4. Career: applications/follow-ups check.\n\nRule: task count kam rakho, completion real rakho.", ask: null };
    }
    if (/weak|improve|better|mistake|dsa/.test(ql)) {
      return { text: "DSA analysis: " + dc.solved + " solved, " + dc.independent + " independent, " + dc.withHelp + " with help, " + dc.revise + " need revision, " + dc.mastered + " mastered.\n\nWeakness detect karne ka tarika: jin problems mein hint/editorial use hui — unhe 3 din baad bina dekhe dobara attempt karo. Wahi asli weak areas hain.", ask: null };
    }
    if (/next|learn|study|topic/.test(ql)) {
      var nt = nextTopics();
      return { text: "Abhi seekhne ke liye (prerequisites satisfied):\n" + nt.map(function (u) { return "- " + u.name + " — " + u.why; }).join("\n") + "\n\nKyun? Ye tumhare " + goal.title + " ke objectives se directly connected hain.", ask: null };
    }
    if (/project|build/.test(ql)) {
      return { text: "Current phase: " + goal.title + " — " + goal.phase + ". Ismein flagship project ka expectation: " + (goal.deliverables || []).join("; ") + ".\n\nRule: purane projects (SEIDS/Shopwise/MATLAB) recycle mat karo — naya problem, naya challenge.", ask: null };
    }
    return { text: "Main tumhare actual roadmap, DSA progress, learning units aur career records se advice deta hoon.\n\nAbhi ka next move: " + nextMove().title + "\n\nPooch sakti ho: 'plan for this week', 'what to learn next', 'DSA weaknesses', 'project guidance'.", ask: null };
  }

  function openCopilot() {
    var el = document.getElementById("drawer");
    var body = document.getElementById("drawerBody");
    var nm = nextMove();
    var h = '<div class="notice"><b>Your next move:</b> ' + esc(nm.title) + "<br>" + esc(nm.why) + "</div>";
    h += '<div class="label" style="margin:14px 0 8px">QUICK ASKS</div><div class="row">';
    ["What should I learn next?", "Plan my week", "DSA weaknesses", "Project guidance"].forEach(function (q) {
      h += '<button class="chip" data-act="copilotask" data-q="' + esc(q) + '">' + esc(q) + "</button>";
    });
    h += "</div><div id='copilotAnswer'></div>";
    h += '<div class="label" style="margin:18px 0 8px">APPROVAL RULES</div>';
    ["Recommend kar sakta hoon — apply/send khud nahi karta", "Roadmap ya data change karne se pehle poochta hoon", "Kabhi achievements invent nahi karta", "Verified records aur suggestions alag hote hain"].forEach(function (r) {
      h += '<div class="tiny muted" style="margin:4px 0">• ' + esc(r) + "</div>";
    });
    body.innerHTML = h;
    el.classList.add("open");
    document.getElementById("overlay").classList.add("open");
  }
  function closeDrawer() {
    document.getElementById("drawer").classList.remove("open");
    document.getElementById("overlay").classList.remove("open");
  }

  /* ================= SEARCH ================= */
  function searchIndex() {
    var out = [];
    NAV.forEach(function (n) { if (n.k) out.push({ t: n.l, s: "page", go: "#/" + n.k }); });
    (DATA.roadmap || []).forEach(function (p) {
      out.push({ t: p.title + " — " + p.phase, s: "roadmap", go: "#/roadmap" });
      (p.milestones || []).forEach(function (m) { out.push({ t: m.name, s: "milestone · " + p.title, go: "#/roadmap" }); });
    });
    (DATA.units || []).forEach(function (u) { out.push({ t: u.name, s: "learning · " + (u.why || "").slice(0, 60), go: "#/learn" }); });
    allProblems().forEach(function (p) { out.push({ t: p.t, s: "DSA · " + p.topic, go: "#/learn/dsa" }); });
    Object.keys(state.build.projects || {}).forEach(function (pid) {
      var pj = state.build.projects[pid];
      if (pj.title) out.push({ t: pj.title, s: "project", go: "#/build" });
    });
    (state.career.apps || []).forEach(function (a) { out.push({ t: a.company + " — " + a.role, s: "application", go: "#/career" }); });
    (state.career.contacts || []).forEach(function (c) { out.push({ t: c.name + " — " + (c.org || ""), s: "contact", go: "#/career" }); });
    return out;
  }
  function runSearch(q) {
    var res = searchIndex().filter(function (x) { return !q || (x.t + " " + x.s).toLowerCase().indexOf(q.toLowerCase()) >= 0; }).slice(0, 12);
    document.getElementById("searchResults").innerHTML = res.map(function (x) {
      return '<div class="list-item" style="cursor:pointer" data-act="gosearch" data-go="' + esc(x.go) + '"><div style="flex:1"><b class="tiny">' + esc(x.t) + '</b><div class="tiny muted">' + esc(x.s) + "</div></div><span class='tiny muted'>→</span></div>";
    }).join("") || '<div class="empty"><div class="big">Kuch nahi mila</div>Doosra keyword try karo.</div>';
  }

  /* ================= EVENTS ================= */
  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!t) return;
    var a = t.getAttribute("data-act"), id = t.getAttribute("data-id");
    if (a === "toggletask") {
      if (id.indexOf("cus-") === 0) {
        var ix = +id.slice(4);
        if (state.plan.custom[ix]) state.plan.custom[ix].done = !state.plan.custom[ix].done;
      }
      save(); route();
    } else if (a === "addcustom") {
      var inp = document.getElementById("customTask");
      if (inp && inp.value.trim()) { state.plan.custom.push({ title: inp.value.trim(), done: false }); save(); route(); }
    } else if (a === "togglems") {
      var pp = id.split(":");
      var pid = pp[0], mid = pp[1];
      var was = !!state.roadmap.milestones[mid];
      if (!was) {
        var ph = DATA.roadmap.filter(function (r) { return r.id === pid; })[0];
        var m = (ph ? ph.milestones : []).filter(function (x) { return x.id === mid; })[0];
        var ok = window.confirm("Milestone complete? Sirf tab tick karo jab genuinely hua ho:\n\n\"" + (m ? m.name : mid) + "\"");
        if (!ok) return;
      }
      state.roadmap.milestones[mid] = !was;
      save(); route();
    } else if (a === "setphase") {
      state.roadmap.current = id; save(); route(); toast("Active phase updated — roadmap connected hai, continuity banegi.");
    } else if (a === "learntab") { learnTab = id; route();
    } else if (a === "buildtab") { buildTab = id; route();
    } else if (a === "careertab") { careerTab = id; route();
    } else if (a === "unitstate") {
      var rec = unitRec(id), target = +t.getAttribute("data-s");
      if (target === 4 && !(rec.evidence || []).length) { toast("Mastered ke liye evidence add karo (checkbox mastery nahi hai)"); return; }
      rec.status = target;
      rec.history = rec.history || [];
      rec.history.push(todayKey() + ": " + LEARN_STATES[target]);
      save(); route();
    } else if (a === "addev") {
      var r2 = unitRec(id);
      var inpE = document.querySelector('[data-bind="evinput:' + id + '"]');
      if (inpE && inpE.value.trim()) {
        r2.evidence = r2.evidence || [];
        r2.evidence.push(todayKey() + ": " + inpE.value.trim());
        save(); route(); toast("Evidence recorded — mastery ab proof pe based hai");
      }
    } else if (a === "dsatick") {
      var r3 = dsaRec(id);
      setDsaStatus(id, r3.status >= 3 ? 0 : 3);
      route();
    } else if (a === "cstoggle") {
      var k2 = "cs:" + id;
      state.learning[k2] = state.learning[k2] || { status: 0, notes: "", evidence: [] };
      state.learning[k2].status = state.learning[k2].status ? 0 : 3;
      save(); route();
    } else if (a === "addpaper") {
      var ttl = (document.getElementById("ppTitle") || {}).value || "";
      if (!ttl.trim()) { toast("Paper title chahiye"); return; }
      state.build.research.papers.push({
        title: ttl.trim(),
        authors: (document.getElementById("ppAuthors") || {}).value || "",
        venue: (document.getElementById("ppVenue") || {}).value || "",
        url: (document.getElementById("ppUrl") || {}).value || "",
        notes: (document.getElementById("ppNotes") || {}).value || "",
        status: "To Read"
      });
      save(); route(); toast("Paper added");
    } else if (a === "delpaper") {
      if (!confirm("Ye paper record delete kar doon?")) return;
      state.build.research.papers.splice(+id, 1); save(); route();
    } else if (a === "addexp") {
      var xt = (document.getElementById("xpTitle") || {}).value || "";
      if (!xt.trim()) { toast("Experiment title chahiye"); return; }
      state.build.research.experiments.push({
        title: xt.trim(),
        method: (document.getElementById("xpMethod") || {}).value || "",
        metric: (document.getElementById("xpMetric") || {}).value || "",
        result: (document.getElementById("xpResult") || {}).value || "pending"
      });
      save(); route(); toast("Experiment logged — honest numbers only");
    } else if (a === "delexp") {
      if (!confirm("Ye experiment delete kar doon?")) return;
      state.build.research.experiments.splice(+id, 1); save(); route();
    } else if (a === "projgate") {
      var pg = id.split(":");
      if (!state.build.projects[pg[0]]) state.build.projects[pg[0]] = {};
      var pj2 = state.build.projects[pg[0]];
      pj2.gates = pj2.gates || {};
      pj2.gates[pg[1]] = !pj2.gates[pg[1]];
      save(); route();
    } else if (a === "projapprove") {
      if (!state.build.projects[id]) state.build.projects[id] = {};
      state.build.projects[id].approved = !state.build.projects[id].approved;
      save(); route();
    } else if (a === "projhist") {
      if (!state.build.projects[id]) state.build.projects[id] = {};
      state.build.projects[id].historical = true;
      save(); route(); toast("Historical portfolio mein move ho gaya");
    } else if (a === "addapp") {
      var co = (document.getElementById("apCompany") || {}).value || "";
      if (!co.trim()) { toast("Company naam chahiye"); return; }
      state.career.apps.push({
        company: co.trim(),
        role: (document.getElementById("apRole") || {}).value || "",
        status: "Discovered",
        followup: (document.getElementById("apFollow") || {}).value || "",
        referrer: (document.getElementById("apRef") || {}).value || "",
        date: todayKey(), notes: ""
      });
      save(); route(); toast("Application added — status tap se aage badhega");
    } else if (a === "addopp") {
      var kind = t.getAttribute("data-kind");
      var opp = ((DATA.opportunities || {})[kind] || [])[+id];
      if (!opp) return;
      state.career.apps.push({
        company: opp.org || opp.name,
        role: opp.name,
        status: opp.status === "Open" ? "Preparing" : "Researching",
        followup: "", referrer: "", date: todayKey(), notes: "Tracked from verified opportunities (" + (DATA.opportunities.verified || "") + ")"
      });
      save(); route(); toast("Tracked! Applications list mein add ho gaya");
    } else if (a === "appcycle") {
      var flow = ["Discovered", "Researching", "Eligible", "Preparing", "Applied", "Assessment", "Interview", "Selected", "Rejected", "Closed"];
      var app = state.career.apps[+id];
      var ix2 = flow.indexOf(app.status);
      app.status = flow[(ix2 + 1) % flow.length];
      save(); route();
    } else if (a === "delapp") {
      if (!confirm("Ye application delete kar doon?")) return;
      state.career.apps.splice(+id, 1); save(); route();
    } else if (a === "osstoggle") {
      state.career.oss = state.career.oss || {};
      state.career.oss[id] = !state.career.oss[id];
      save(); route();
    } else if (a === "addcontact") {
      var cn = (document.getElementById("ctName") || {}).value || "";
      if (!cn.trim()) { toast("Name chahiye"); return; }
      state.career.contacts.push({
        name: cn.trim(),
        org: (document.getElementById("ctOrg") || {}).value || "",
        status: (document.getElementById("ctStatus") || {}).value || "To Connect",
        followup: (document.getElementById("ctFollow") || {}).value || "",
        notes: "", log: []
      });
      save(); route();
    } else if (a === "contactcycle") {
      var flow2 = ["To Connect", "Connected", "Messaged", "Replied", "Call/Meet", "Referral", "Closed"];
      var ct = state.career.contacts[+id];
      ct.status = flow2[(flow2.indexOf(ct.status) + 1) % flow2.length];
      save(); route();
    } else if (a === "delcontact") {
      if (!confirm("Ye contact delete kar doon?")) return;
      state.career.contacts.splice(+id, 1); save(); route();
    } else if (a === "theme") {
      state.prefs.theme = id;
      document.documentElement.setAttribute("data-theme", id);
      save(); route();
    } else if (a === "export") {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = "aevinity-backup-" + todayKey() + ".json";
      document.body.appendChild(link); link.click();
      setTimeout(function () { URL.revokeObjectURL(url); if (link.remove) link.remove(); }, 500);
      toast("Backup downloaded");
    } else if (a === "import") {
      (document.getElementById("importFile") || {}).click && document.getElementById("importFile").click();
    } else if (a === "copilotask") {
      var q2 = t.getAttribute("data-q") || "";
      var ans = copilotAnswer(q2);
      var box = document.getElementById("copilotAnswer");
      if (box) box.innerHTML = '<div class="notice" style="margin-top:14px"><div class="label" style="margin-bottom:6px">' + esc(q2) + "</div>" + esc(ans.text).replace(/\n/g, "<br>") + "</div>";
    } else if (a === "gosearch") {
      document.getElementById("searchModal").style.display = "none";
      location.hash = t.getAttribute("data-go");
    }
  });

  document.addEventListener("input", function (ev) {
    var t = ev.target;
    var b = t.getAttribute && t.getAttribute("data-bind");
    if (!b) return;
    var parts = b.split(":");
    if (parts[0] === "unitnotes") { unitRec(parts[1]).notes = t.value; save(); }
    else if (parts[0] === "dsatc") { dsaRec(parts[1]).tc = t.value; save(); }
    else if (parts[0] === "dsaap") { dsaRec(parts[1]).approach = t.value; save(); }
    else if (parts[0] === "dsamist") { dsaRec(parts[1]).mistakes = t.value; save(); }
    else if (parts[0] === "proj") {
      if (!state.build.projects[parts[1]]) state.build.projects[parts[1]] = {};
      state.build.projects[parts[1]][parts[2]] = t.value; save();
    } else if (parts[0] === "profile") { state.profile[parts[1]] = t.value; save(); }
  });

  /* ================= BOOT ================= */
  window.AEVINITY = {
    state: function () { return state; }, save: save, route: route,
    deriveTasks: deriveTasks, nextMove: nextMove, dsaCounts: dsaCounts,
    setDsaStatus: setDsaStatus, dsaRec: dsaRec, unitRec: unitRec,
    LEARN_STATES: LEARN_STATES, DSA_STATES: DSA_STATES, searchIndex: searchIndex, migrate: migrate
  };

  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.setAttribute("data-theme", state.prefs.theme === "dark" ? "dark" : "light");
    route();
    document.getElementById("copilotFab").addEventListener("click", openCopilot);
    document.getElementById("drawerClose").addEventListener("click", closeDrawer);
    document.getElementById("overlay").addEventListener("click", closeDrawer);
    document.getElementById("avatarBtn").addEventListener("click", function () { location.hash = "#/space"; });
    document.getElementById("menuBtn").addEventListener("click", function () {
      document.getElementById("side").classList.toggle("open");
    });
    document.getElementById("themeBtn").addEventListener("click", function () {
      state.prefs.theme = state.prefs.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.prefs.theme);
      save();
    });
    var sBtn = document.getElementById("searchBtn");
    var sModal = document.getElementById("searchModal");
    var sInput = document.getElementById("searchInput");
    function openSearch() { sModal.style.display = "block"; sInput.value = ""; runSearch(""); sInput.focus(); }
    sBtn.addEventListener("click", openSearch);
    document.getElementById("searchOverlay").addEventListener("click", function () { sModal.style.display = "none"; });
    sInput.addEventListener("input", function () { runSearch(sInput.value); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && ev.target && ev.target.getAttribute) {
        var ent = ev.target.getAttribute("data-enter");
        if (ent) {
          ev.preventDefault();
          var btn = document.querySelector('[data-act="' + ent + '"]');
          if (btn) btn.click();
          return;
        }
      }
      if ((ev.ctrlKey || ev.metaKey) && (ev.key === "k" || ev.key === "K")) { ev.preventDefault(); openSearch(); }
      if (ev.key === "Escape") { sModal.style.display = "none"; closeDrawer(); }
    });
    var f = document.getElementById("importFile");
    if (f) f.addEventListener("change", function () {
      var file = f.files && f.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var next = JSON.parse(reader.result);
          if (next && next.dsa) {
            state = next;
            if (!state.learning) state.learning = {};
            save(); route();
            toast("Backup restored — " + Object.keys(state.dsa.problems || {}).length + " DSA records");
          } else {
            toast("Backup format samjha nahi — kuch restore nahi hua");
          }
        } catch (e) { toast("Import fail: " + e.message); }
      };
      reader.readAsText(file);
      f.value = "";
    });
    /* live data last + guarded — a network failure must never break the UI */
    try {
      liveFetch("livedata.json").then(function (ld) {
        if (!ld) return;
        var changed = false;
        Object.keys(ld).forEach(function (k) {
          if (ld[k] && typeof ld[k].live === "boolean" && state.liveRem[k] !== ld[k].live) {
            state.liveRem[k] = ld[k].live; changed = true;
          }
          if (ld[k] && ld[k].checked) state.liveChecked[k] = ld[k].checked;
        });
        if (changed) { save(); route(); }
      }).catch(function () {});
      liveFetch("contests.json").then(function (cj) {
        if (cj && cj.contests) {
          LIVE_CONTESTS = cj;
          if ((location.hash || "").indexOf("hackathons") >= 0 || (location.hash || "").indexOf("career") >= 0) route();
        }
      }).catch(function () {});
    } catch (e) {}
  });
})();
