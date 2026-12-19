/* AEVUM — Endless by design · platform v3 (sidebar IA) */
(function () {
  "use strict";

  var KEY = "mad-state-v2";

  /* ---------- utils ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function keyOf(d) {
    var off = d.getTimezoneOffset();
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
  }
  function todayKey() { return keyOf(new Date()); }
  function setPath(o, p, v) {
    var ks = p.split("."), cur = o, i;
    for (i = 0; i < ks.length - 1; i++) { if (typeof cur[ks[i]] !== "object" || cur[ks[i]] === null) cur[ks[i]] = {}; cur = cur[ks[i]]; }
    cur[ks[ks.length - 1]] = v;
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  /* ---------- state ---------- */
  var LI_TPL_DEFAULT = "Day {day}  — {date}\n\nAaj ka grind:\n{problems}\n\n Solved today: {count} | Total: {total}\n Streak: {streak} din |  Focus: {step}\n\n{hashtags}";
  /* Semester flagship projects — distinct, progressive (spec Part 4). Editable seeds, not fabricated progress. */
  var SEM_PROJ_SEED = {
    s1: { title: "CampusFix — campus issue board", problem: "Hostel/campus complaints (mess, wifi, maintenance) ke liye koi central jagah nahi — WhatsApp groups mein kho jaate hain.", users: "Students + hostel admin", gap: "Tracking nahi, status pata nahi, accountability nahi", stack: "HTML/CSS/JS + localStorage + Vercel", features: "Complaint post + category + photo, status flow (open → in-progress → resolved), admin view", milestones: "W1 UI · W2 data + status flow · W3 deploy + README", repo: "", resume: "Built a campus issue-tracking PWA with a complaint status workflow", interview: "State management without a framework; localStorage schema design" },
    s2: { title: "SmartMess — menu, feedback & waste analytics", problem: "Mess ka menu fixed, feedback nahi milta, food waste ka koi data nahi.", users: "Mess committee + students", gap: "Data-driven menu planning nahi hoti", stack: "Python (Flask) + SQLite + Chart.js", features: "Weekly menu, feedback form, waste log, weekly analytics report", milestones: "W1 schema · W2 CRUD · W3 analytics · W4 deploy", repo: "", resume: "Full-stack mess analytics tool with feedback-driven weekly reports", interview: "Normalization (1NF-3NF), aggregate queries, schema trade-offs" },
    s3: { title: "AttendAI — attendance with anomaly insights", problem: "Attendance registers scattered; warning sirf end mein milti hai.", users: "Students + class rep", gap: "Subject-wise trend + early warning nahi", stack: "Node/Express + MongoDB + vanilla JS", features: "Daily marking, subject-wise %, 75% threshold alerts, trend charts", milestones: "W1 model · W2 API · W3 alerts + charts · W4 deploy", repo: "", resume: "Attendance analytics app with threshold alerting and trend visualization", interview: "REST design, indexing on date queries, aggregation pipeline" },
    s4: { title: "PeerPrep — mock interview matcher", problem: "Practice interviews ke liye partner dhundhna mushkil; scheduling messy.", users: "Coding clubs, juniors/seniors", gap: "Structured matching + feedback loop nahi", stack: "React + Node + Postgres", features: "Profile + slots, topic/level matching, session feedback, streak board", milestones: "W1 schema · W2 matching · W3 UI · W4 feedback flow", repo: "", resume: "Peer-to-peer mock interview platform with topic-based matching", interview: "Matching algorithm choice; race condition on slot booking" },
    s5: { title: "PlagScan-Lite — document similarity checker", problem: "Assignments/lab reports mein plagiarism manually check karna impossible.", users: "Faculty + students (self-check)", gap: "Lightweight self-check tool nahi", stack: "Python + TF-IDF + cosine similarity + Flask UI", features: "Text/PDF input, pairwise similarity, highlighted matching passages", milestones: "W1 preprocessing · W2 engine · W3 UI · W4 eval on samples", repo: "", resume: "NLP similarity tool (TF-IDF + cosine) with highlighted-match reporting", interview: "Vectorization, cosine similarity, pairwise cost, MinHash idea" },
    s6: { title: "EcoRoute — carbon-aware commute planner", problem: "Commute options ka carbon impact invisible — log default car use karte hain.", users: "Students + campus admin", gap: "Route + carbon trade-off koi nahi dikhata", stack: "Python (FastAPI) + graph algorithms + maps API", features: "Route options, CO2 estimate per mode, weekly savings dashboard", milestones: "W1 graph model · W2 routing · W3 carbon model · W4 dashboard", repo: "", resume: "Graph-based commute planner with CO2 trade-off analytics", interview: "Dijkstra vs A*, heuristic design, honest estimation assumptions" },
    s7: { title: "InfraWatch — microservice health dashboard", problem: "Bade projects mein services fail hoti hain aur pata late chalta hai.", users: "Dev teams (learning project)", gap: "Simple self-hosted health dashboard + alerts", stack: "Docker + Node services + metrics + React dashboard", features: "Service registry, heartbeat checks, latency charts, alert rules", milestones: "W1 dockerize · W2 metrics · W3 dashboard · W4 alerting", repo: "", resume: "Self-hosted microservice monitoring dashboard with heartbeat alerting", interview: "Health checks vs observability; polling vs push; retry trade-offs" },
    s8: { title: "Capstone — Adaptive Learning Engine", problem: "Sab ek hi pace pe padhte hain; weak topics pe data-driven focus nahi.", users: "Learners (demo cohort)", gap: "Mastery model + spaced repetition + recommender ek saath nahi", stack: "Python + ML (BKT-lite) + React + Postgres", features: "Knowledge state per topic, spaced-rep scheduling, next-topic recommender, eval report", milestones: "W1 data model · W2 BKT-lite · W3 scheduler + recommender · W4 eval + deploy", repo: "", resume: "Adaptive learning engine (knowledge tracing lite + SM-2) with evaluation report", interview: "BKT update rule; SM-2 vs half-life regression; eval design; automation ethics" }
  };
  var FLASH = [
    ["OS", "Deadlock kya hai? Conditions?", "Jab processes ek-doosre ka resource wait karein bina aage badhe. 4 conditions: Mutual exclusion, Hold & wait, No preemption, Circular wait. Prevention: koi bhi condition tod do (jaise resource ordering se circular wait)."],
    ["OS", "Semaphore vs mutex?", "Mutex = sirf lock/unlock, owner hota hai, binary. Semaphore = counter (counting bhi hota hai), koi owner nahi — signalling ke liye. Mutex = mutual exclusion, semaphore = synchronisation + resource counting."],
    ["OS", "Process vs thread?", "Process = alag address space, heavy. Thread = same process ke andar shared memory, light. Thread switch fast, process switch mehenga (TLB/cache flush). Ek thread crash → process crash; ek process crash → doosre safe."],
    ["OS", "Paging vs segmentation?", "Paging: fixed-size pages, physical memory ke fragments (frames) — external fragmentation nahi, internal ho sakti. Segmentation: variable-size logical units (code/data/stack) — external fragmentation. Modern OS: paged segmentation."],
    ["OS", "Virtual memory + thrashing?", "Virtual memory: process ko lagta hai poora address space hai, actually pages disk (swap) pe rehte hain. Thrashing: pages baar-baar swap hote hain, CPU utilisation gir jaata hai — kyunki working set RAM mein fit nahi. Fix: working set model, fewer processes."],
    ["OS", "Context switch kya hota hai, cost?", "Ek process ka state (PCB) save karna + doosre ka load. Cost: direct (save/restore time) + indirect (TLB/cache flush → memory access slow). Isliye threads ka switch sasta."],
    ["OS", "CPU scheduling algorithms?", "FCFS (convoy), SJF (optimal average, par pata nahi), SRTF (preemptive SJF), Round Robin (time quantum — response time best), Priority (starvation → aging), Multilevel feedback queue (real OS wala)."],
    ["OS", "Belady's anomaly?", "FIFO page replacement mein pages badhane par page faults BADH sakte hain. LRU/stack algorithms mein nahi hota. Isliye FIFO practical mein bekar."],
    ["DBMS", "ACID?", "Atomicity (all-or-nothing), Consistency (constraints valid), Isolation (concurrent transactions interfere na karein), Durability (commit = crash ke baad bhi safe). Inhe enforce karta hai: WAL + locking + buffer manager."],
    ["DBMS", "Normalization — 1NF, 2NF, 3NF, BCNF?", "1NF: atomic values, no repeating groups. 2NF: 1NF + no partial dependency (composite key ke hisse pe). 3NF: 2NF + no transitive dependency (non-key → non-key nahi). BCNF: har determinant candidate key ho. Practical: 3NF tak karo, read-heavy mein denormalize."],
    ["DBMS", "Indexing kya hai, B+ tree kyun?", "Index = sorted structure se lookup fast (O(log n)). B+ tree: balanced, disk-friendly (blocks/leaf nodes linked), range queries fast. Clustered index = data isi order mein (1 per table), non-clustered = alag pointer structure (multiple)."],
    ["DBMS", "Transaction isolation levels + anomalies?", "Read Uncommitted → dirty read. Read Committed → non-repeatable read. Repeatable Read → phantom. Serializable → sab safe, slow. Anomalies: dirty (uncommitted padh liya), non-repeatable (do baar alag value), phantom (row set badla)."],
    ["DBMS", "SQL vs NoSQL?", "SQL: structured, ACID, joins, schema fixed — banking, transactions. NoSQL: flexible schema, horizontal scale — document (Mongo), key-value (Redis), column (Cassandra), graph (Neo4j). CAP theorem: consistency vs availability tradeoff."],
    ["DBMS", "Clustered vs non-clustered index?", "Clustered = table ka data isi index ki order mein store hota hai — sirf EK per table (usually PK). Non-clustered = alag structure mein keys + pointer — multiple allowed. Clustered range scan fast; non-clustered mein lookup extra step."],
    ["DBMS", "JOIN types?", "INNER (match dono), LEFT (left sab + right match), RIGHT, FULL OUTER (dono sab), CROSS (cartesian), SELF (table khud se). Interview trap: LEFT JOIN ke baad WHERE vs ON ka farq — WHERE left rows bhi filter kar sakta hai."],
    ["DBMS", "WAL (Write-Ahead Logging)?", "Commit se PEHLE log disk pe likhna padta hai (redo/undo ke liye). Crash ke baad log se recovery: committed-but-not-written → redo; uncommitted → undo. Durability isi se aati hai."],
    ["CN", "OSI vs TCP/IP model?", "OSI 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. TCP/IP 4: Link, Internet, Transport, Application. OSI = theoretical reference, TCP/IP = jo actually chalta hai."],
    ["CN", "TCP vs UDP?", "TCP: connection-oriented, reliable, ordered, flow + congestion control, 3-way handshake — web, email, files. UDP: connectionless, fast, no guarantee — video calls, gaming, DNS. QUIC = UDP pe TCP jaisi reliability."],
    ["CN", "3-way handshake kyun zaroori?", "SYN → SYN-ACK → ACK: dono sides sequence numbers exchange karein + connection agree ho. 2-way mein purane duplicate packets se ghost connections ban sakti hain. Teardown: 4-way (FIN/ACK dono taraf)."],
    ["CN", "DNS resolution kaise hoti hai?", "Browser cache → OS cache → recursive resolver → root server → TLD (.com) → authoritative nameserver → IP milta hai. Phir TCP connect (port 80/443). TTL control karta hai caching."],
    ["CN", "HTTP vs HTTPS?", "HTTPS = HTTP + TLS. TLS: certificate se server verify (public/private key), phir symmetric session key negotiate (handshake) — data encrypted. HTTP = plaintext. Port 80 vs 443."],
    ["CN", "Browser mein URL type kiya — kya hota hai? (classic!)", "DNS lookup → TCP handshake → TLS handshake (HTTPS) → HTTP request → server process → response (HTML) → browser parse → CSS/JS/images ke liye aur requests → render tree → layout → paint. Interview mein steps bolna, depth mat ghuso."],
    ["CN", "Congestion control basics?", "TCP ka goal: network overload se bachao. Slow start (exponential growth) → congestion avoidance (linear) → loss pe multiplicative decrease. Tahoe/Reno/NewReno/CUBIC variants. Flow control (receiver) vs congestion control (network) alag cheez."],
    ["OOP", "OOP ke 4 pillars?", "Abstraction (sirf essential dikhao), Encapsulation (data + methods + hiding), Inheritance (reuse), Polymorphism (ek interface, many forms — compile-time overloading, runtime overriding)."],
    ["OOP", "Abstraction vs encapsulation?", "Abstraction = WHAT dikhana (design level, interface). Encapsulation = Kaise chhupana (implementation level, private + getters). Abstract class/interface = abstraction tool; private fields = encapsulation tool."],
    ["OOP", "Overloading vs overriding?", "Overloading: same method name, alag parameters — compile time (static). Overriding: child parent ka method redefine karta hai — runtime (dynamic dispatch, vtable). Overriding mein access modifier zyada restrictive nahi ho sakta."],
    ["OOP", "Diamond problem?", "Do parent classes ek hi grandparent se inherit, child dono se inherit → ambiguity (do copies). C++ mein virtual inheritance se solve (ek shared base). Java mein multiple class inheritance allowed hi nahi — interfaces se solve."],
    ["OOP", "SOLID principles?", "Single responsibility (ek class, ek kaam), Open-closed (extend open, modify closed), Liskov substitution (child parent ki jagah chale), Interface segregation (chhote focused interfaces), Dependency inversion (abstractions pe depend karo, concretions pe nahi)."],
    ["ML", "Bias-variance tradeoff?", "Bias = underfitting (model simple, assumptions strong). Variance = overfitting (noise bhi learn). Total error = bias² + variance + irreducible noise. Sweet spot beech mein — regularization, cross-validation se dhundo."],
    ["ML", "Overfitting ke fixes?", "More data, regularization (L1/L2), dropout, early stopping, cross-validation, simpler model, data augmentation, pruning (trees), ensemble (bagging reduces variance)."],
    ["ML", "L1 vs L2 regularization?", "L1 (Lasso): |w| add karta hai — sparse weights, feature selection hota hai. L2 (Ridge): w² add — weights chhote but zero nahi. Elastic Net = dono. Intuition: L1 ke diamond constraint se corners pe zero weights."],
    ["ML", "Gradient descent variants?", "Batch (poora data, stable slow), Stochastic (ek sample, noisy fast), Mini-batch (practical). Speedups: Momentum, RMSProp, Adam (momentum + adaptive LR — default choice). Learning rate sabse important hyperparameter."],
    ["ML", "Precision vs recall vs F1?", "Precision = TP/(TP+FP) — kitne predicted positive sahi. Recall = TP/(TP+FN) — kitne actual positive pakde. F1 = harmonic mean. Imbalanced data mein accuracy bekar — F1/PR-AUC use karo. Spam mein precision important (galat na jaaye), cancer mein recall (miss na ho)."],
    ["ML", "K-fold cross validation kyun?", "Data ko K parts, har baar ek test aur baaki train — K results ka average. Variance kam, data efficient. K=5 ya 10 standard. Time series mein NAIVE nahi — time-based split (past train, future test)."],
    ["ML", "Random Forest vs XGBoost?", "RF: parallel bagging of deep trees — variance reduce, overfitting kam. XGBoost: sequential boosting (errors pe focus) + regularization + shrinkage — usually zyada accurate, par tuning zyada. Tabular data pe boosting king."],
    ["ML", "CNN vs RNN vs Transformer — kab kya?", "CNN: images/spatial (local patterns, translation invariance). RNN/LSTM: sequences (par long dependencies weak, slow). Transformer: attention se long-range parallel — NLP + ab vision (ViT) bhi. Time series mein bhi transformer aa rahe."],
    ["GenAI", "RAG kya hai, kyun?", "Retrieval-Augmented Generation: pehle relevant docs retrieve (vector search), phir LLM ko context deke answer generate. Fyun: hallucination kam, up-to-date facts, private data, citations. Fine-tuning se zyada practical for knowledge."],
    ["GenAI", "Embeddings + vector DB?", "Embedding = text ka dense vector (semantic meaning). Similar = vector distance (cosine) chhoti. Vector DB (Pinecone/Weaviate/Chroma/FAISS) = ANN index se fast similarity search. Pipeline: text → chunks → embeddings → index → query → top-k → LLM."],
    ["GenAI", "Chunking strategies?", "Fixed size (simple, boundaries toot-ti), semantic (topic-wise best), recursive (headers/paragraphs respect), parent-child (small chunk retrieve, big chunk context). Size tradeoff: chhota = precise retrieval, bada = zyada context. Overlap rakho (10-20%)."],
    ["GenAI", "Fine-tuning vs RAG vs prompt engineering?", "Prompt eng: zero cost, pehle yahi try. RAG: knowledge chahiye, facts update hote hon. Fine-tuning: style/format/task-specific behaviour, domain language. Combo best: RAG + light fine-tune. Fine-tune se facts NAHI aate — wo RAG ka kaam."],
    ["GenAI", "ReAct agent loop?", "Reason + Act: Thought → Action (tool call) → Observation → repeat → Answer. LLM khud decide karta hai kya karna hai. LangGraph/LangChain agents isi pe bane. Guardrails chahiye: max steps, tool validation, cost limits."],
    ["GenAI", "Function calling / tools kaise kaam karte?", "LLM ko tools ka schema do (name, params, description) → model JSON decide karta hai → tum code execute karo → result wapas model ko → final answer. Model khud execute NAHI karta — sirf call suggest karta hai. Descriptions clear rakho."],
    ["GenAI", "Agent memory ke types?", "Short-term = current conversation (context window). Long-term = vector store mein past experiences/preferences. Working memory = scratchpad (current plan state). Episodic (past events), semantic (facts). Context window bharne pe summarization karo."],
    ["GenAI", "Hallucination kam kaise karo?", "RAG (grounded context), citations maango, temperature low, chain-of-thought, 'nahi pata' bolna sikhao, structured output, fact-checking step (LLM-as-judge), confidence scores. 100% eliminate nahi hota — isliye human-in-the-loop zaroori."],
    ["GenAI", "LLM evaluation kaise karte?", "Golden set (hand-labeled examples), LLM-as-judge (bada model rate kare), human eval sample, automated metrics (exact match, BLEU/ROUGE for text). Har prompt change pe regression run karo. Vibes pe ship mat karo!"]
  ];
  function seed() {
    return {
      version: 3,
      daily: {},
      week: {
        snap: {
          week: "W1 · 4-10 Dec 2026",
          dsa: "Step 2: sorting finish (merge, quick)",
          target: "10",
          dev: "GitHub repo 'A2Z-Progress' — weekly push (Sunday batch)",
          career: "Google STEP/ASDI check + resume v0",
          mad: "LOOP. daily + FIELD origin story"
        },
        review: {}
      },
      weeksDone: {},
      months: {},
      dsa: { total: 0, steps: { "1": "Done", "2": "In progress" }, contests: 0, probs: {} },
      apps: [],
      mad: { day: 0, followers: 0 },
      checks: { resume: {}, edge: {}, skills: {}, skillsTime: {}, build: {}, tracks: {} },
      profile: { year: 2, gradYear: 2029, women: true, cgpaBand: "8" },
      doneRem: {},
      freezes: {},
      units: {},
      journey: { phase: "p1", checks: {} },
      papers: [],
      subTargets: [],
      starStories: [],
      resumes: [],
      semProj: JSON.parse(JSON.stringify(SEM_PROJ_SEED)),
      appearance: { theme: "light", accent: "navy", reduceMotion: false },
      cards: {},
      flash: { deck: "all", queue: [], pos: 0, flipped: false },
      exams: [],
      sprint: { cur: null, n: 0, got: 0, miss: 0 },
      li: {
        active: "daily",
        templates: [{ id: "daily", name: "Daily LOOP.", body: LI_TPL_DEFAULT }],
        setup: { app: false, products: false, token: false, env: false, key: false },
        key: "",
        tokenDate: "",
        posts: []
      },
      dismissedWelcome: false
    };
  }
  var state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { state = seed(); }
  if (!state.daily || !state.week) state = seed();
  if (!state.dsa.probs) state.dsa.probs = {};
  if (!state.checks) state.checks = {};
  ["resume", "edge", "skills", "skillsTime", "build", "cs", "li", "gh", "pf", "tracks", "research", "gsoc"].forEach(function (k) { if (!state.checks[k]) state.checks[k] = {}; });
  if (!state.profile) state.profile = { year: 2, gradYear: 2029, women: true, cgpaBand: "8" };
  if (!state.doneRem) state.doneRem = {};
  if (!state.notes) state.notes = {};
  if (!state.aiAssign) state.aiAssign = { last: "", queue: [] };
  if (!state.rev) state.rev = {};
  if (!state.revDoneCount) state.revDoneCount = 0;
  if (!state.liveRem) state.liveRem = {};
  if (!state.li) state.li = {};
  if (!state.freezes) state.freezes = {};
  if (!state.units) state.units = {};
  if (!state.experiments) state.experiments = [];
  if (!state.journey) state.journey = { phase: "p1", checks: {} };
  if (!DATA.journey.some(function (j) { return j.id === state.journey.phase; })) state.journey.phase = "p1";
  if (!state.journey.checks) state.journey.checks = {};
  if (!state.papers) state.papers = [];
  if (!state.subTargets) state.subTargets = [];
  if (!state.contacts) state.contacts = [];
  if (!state.starStories) state.starStories = [];
  if (!state.resumes) state.resumes = [];
  if (!state.semProj) state.semProj = {};
  Object.keys(SEM_PROJ_SEED).forEach(function (sk) {
    if (!state.semProj[sk]) state.semProj[sk] = JSON.parse(JSON.stringify(SEM_PROJ_SEED[sk]));
    else Object.keys(SEM_PROJ_SEED[sk]).forEach(function (fk) { if (state.semProj[sk][fk] === undefined) state.semProj[sk][fk] = SEM_PROJ_SEED[sk][fk]; });
    ["research", "architecture", "testing", "deployment", "documentation", "demo", "evaluation"].forEach(function (fk) {
      if (state.semProj[sk][fk] === undefined) state.semProj[sk][fk] = "";
    });
    if (state.semProj[sk].approved === undefined) state.semProj[sk].approved = false;
  });
  if (!state.liveChecked) state.liveChecked = {};
  if (!state.aiLayer) state.aiLayer = { key: "", base: "", model: "" };
  if (!state.appPrep) state.appPrep = {};
  if (!state.compPrep) state.compPrep = {};
  if (!state.lastBackup) state.lastBackup = "";
  Object.keys(SEM_PROJ_SEED).forEach(function (sk) {
    if (state.semProj[sk] && !state.semProj[sk].gates) state.semProj[sk].gates = {};
  });
  (state.contacts || []).forEach(function (c8) { if (!c8.log) c8.log = []; });
  if (!state.appearance) state.appearance = {};
  if (!state.appearance.theme) state.appearance.theme = "light";
  if (!state.cards) state.cards = {};
  if (!state.flash) state.flash = { deck: "all", queue: [], pos: 0, flipped: false };
  if (!state.exams) state.exams = [];
  if (!state.sprint) state.sprint = { cur: null, n: 0, got: 0, miss: 0 };
  if (state.dsa.dailyTarget === undefined) state.dsa.dailyTarget = 0;
  if (!state.li.templates || !state.li.templates.length) state.li.templates = [{ id: "daily", name: "Daily LOOP.", body: LI_TPL_DEFAULT }];
  if (!state.li.setup) state.li.setup = {};
  if (!state.li.posts) state.li.posts = [];
  if (!state.li.active) state.li.active = state.li.templates[0].id;
  if (state.li.key === undefined) state.li.key = "";
  Object.keys(DATA.liveDefaults || {}).forEach(function (k) {
    if (state.liveRem[k] === undefined) state.liveRem[k] = DATA.liveDefaults[k];
  });
  Object.keys(state.daily).forEach(function (dk) {
    var rrec = state.daily[dk];
    if (rrec.auto) Object.keys(rrec.auto).forEach(function (k2) {
      if (k2.indexOf("r:") === 0 && rrec.auto[k2]) {
        var rid2 = k2.slice(2);
        DATA.reminders.forEach(function (r) {
          if (r.id === rid2 && r.type === "RESUME") state.doneRem[rid2] = true;
        });
      }
    });
  });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function dayRec(k) {
    if (!state.daily[k]) state.daily[k] = { tasks: [false, false, false], auto: {}, win: "", probs: 0, custom: [] };
    if (!state.daily[k].auto) state.daily[k].auto = {};
    if (!state.daily[k].custom) state.daily[k].custom = [];
    return state.daily[k];
  }
  function dsaDone(r) { return !!((r && r.auto && r.auto.dsa) || (r && r.tasks && r.tasks[0])); }
  function dayFrozen(k) { return !!(state.freezes && state.freezes[k]); }
  function streak() {
    var s = 0, d = new Date(), k = keyOf(d), r = state.daily[k];
    if (!dsaDone(r) && !dayFrozen(k)) d.setDate(d.getDate() - 1);
    for (var i = 0; i < 500; i++) {
      k = keyOf(d); r = state.daily[k];
      if (dsaDone(r)) s++;
      else if (dayFrozen(k)) { /* rest day — streak bana rehta hai, extend nahi hota */ }
      else break;
      d.setDate(d.getDate() - 1);
    }
    return s;
  }

  /* ---------- interview sprint ---------- */
  var sprintTick = null, sprintSecs = 0;
  function sprintProblem(id) {
    var out = null;
    SHEET.forEach(function (s) {
      s.subs.forEach(function (sub) {
        sub.problems.forEach(function (p) { if (p.id === id) out = { p: p, step: s.title }; });
      });
    });
    return out;
  }
  function sprintPick() {
    var pool = [];
    SHEET.forEach(function (s) {
      s.subs.forEach(function (sub) {
        sub.problems.forEach(function (p) { if (!state.dsa.probs[p.id]) pool.push(p); });
      });
    });
    if (!pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  /* ---------- flashcards ---------- */
  function flashIds(deck) {
    var t = todayKey(), out = [];
    FLASH.forEach(function (c, i) {
      if (deck !== "all" && c[0] !== deck) return;
      var s = state.cards["fc" + i];
      if (!s || !s.due || s.due <= t) out.push("fc" + i);
    });
    return out;
  }
  function flashCard(id) {
    var i = +String(id).slice(2), c = FLASH[i];
    return c ? { d: c[0], q: c[1], a: c[2] } : null;
  }
  function flashShuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }
  function flashEnsure() {
    if (!state.flash) state.flash = { deck: "all", queue: [], pos: 0, flipped: false };
    if (!state.flash.queue.length || state.flash.pos >= state.flash.queue.length) {
      state.flash.queue = flashShuffle(flashIds(state.flash.deck).slice());
      state.flash.pos = 0;
      state.flash.flipped = false;
    }
    return state.flash;
  }

  /* ---------- exam tracker ---------- */
  function examDays(d) {
    var dt = new Date(d + "T00:00:00");
    return Math.round((dt.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000);
  }
  function examModeInfo() {
    var soon = (state.exams || []).filter(function (ex) {
      if (ex.done) return false;
      var d = examDays(ex.date);
      return d >= -1 && d <= 5;
    });
    return { on: soon.length > 0, exams: soon };
  }

  /* ---------- placement readiness ---------- */
  function readiness() {
    var dsaTot = 0;
    SHEET.forEach(function (s) { s.subs.forEach(function (sub) { dsaTot += sub.problems.length; }); });
    var dsa = Math.round(totalSolved() / Math.max(1, dsaTot) * 100);
    var aiTot = 0, aiDone = 0;
    DATA.aipath.forEach(function (st, si) { st.groups.forEach(function (g, gi) {
      aiTot += g.topics.length;
      g.topics.forEach(function (tt, ti) { if (state.checks.tracks["ap-" + si + "-" + gi + "-" + ti]) aiDone++; });
    }); });
    var ai = Math.round(aiDone / Math.max(1, aiTot) * 100);
    var csTot = 0, csDone = 0;
    DATA.cs.forEach(function (s, si) {
      csTot += s.topics.length;
      s.topics.forEach(function (t, ti) { if (state.checks.cs["s" + si + "-" + ti]) csDone++; });
    });
    var cs = Math.round(csDone / Math.max(1, csTot) * 100);
    var projTot = 0, projDone = 0;
    DATA.pipeline.forEach(function (f) { var s2 = projStats(f); projTot += s2.total; projDone += s2.done; });
    var proj = Math.round(projDone / Math.max(1, projTot) * 100);
    var rTot = DATA.resume.length, rDone = 0;
    DATA.resume.forEach(function (r, i) { if (state.checks.resume[i]) rDone++; });
    var resume = Math.round(rDone / Math.max(1, rTot) * 100);
    var apps = Math.min(100, Math.round((state.apps.length || 0) / 10 * 100));
    var score = Math.round(dsa * 0.30 + ai * 0.15 + cs * 0.15 + proj * 0.15 + resume * 0.15 + apps * 0.10);
    var parts = [["DSA · A2Z sheet", dsa], ["AI Path", ai], ["CS Core", cs], ["Projects (FORGE)", proj], ["Resume", resume], ["Applications", apps]];
    var low = parts[0];
    parts.forEach(function (p) { if (p[1] < low[1]) low = p; });
    return { score: score, parts: parts, low: low };
  }

  /* ---------- quick search palette (Ctrl+K) ---------- */
  function paletteEntries() {
    var out = [];
    [["Aaj ki LinkedIn post", "#/content", "linkedin post studio"],
    ["Flashcards", "#/review", "revision cards flashcard"],
    ["Exam tracker", "#/roadmap", "exam countdown"],
    ["Marks calculator", "#/roadmap", "cgpa marks target sgpa"],
    ["CTC calculator", "#/tracker", "in-hand salary offer"],
    ["Placement readiness", "#/apex", "score blocker readiness"],
    ["Contests", "#/hackathons", "live contest codeforces leetcode"]].forEach(function (x) {
      out.push({ kind: "jump", label: x[0], href: x[1], kw: x[2] });
    });
    function walk(items) {
      (items || []).forEach(function (it) {
        if (it.children) walk(it.children);
        else if (it.href && it.label) out.push({ kind: "page", label: it.label, href: it.href });
      });
    }
    walk(NAV_TREE);
    return out;
  }
  function paletteSearch(q) {
    q = (q || "").trim().toLowerCase();
    var res = paletteEntries().filter(function (e) {
      return !q || e.label.toLowerCase().indexOf(q) >= 0 || (e.kw && e.kw.indexOf(q) >= 0);
    });
    if (q.length >= 2) {
      var probs = [];
      SHEET.forEach(function (s) {
        s.subs.forEach(function (sub) {
          sub.problems.forEach(function (p) {
            if (probs.length < 5 && p.t.toLowerCase().indexOf(q) >= 0) probs.push({ kind: "prob", label: p.t + " · " + s.title, href: "#/sheet", q: p.t });
          });
        });
      });
      res = probs.concat(res);
    }
    if (q.length >= 2) {
      (state.papers || []).forEach(function (p2) {
        if (res.length < 8 && (p2.title || "").toLowerCase().indexOf(q) >= 0) res.push({ kind: "PAPER", label: p2.title, href: "#/research" });
      });
      (state.contacts || []).forEach(function (c3) {
        if (res.length < 8 && (c3.name || "").toLowerCase().indexOf(q) >= 0) res.push({ kind: "PERSON", label: c3.name + " · " + (c3.org || ""), href: "#/ppo" });
      });
      (state.apps || []).forEach(function (a3) {
        if (res.length < 8 && (a3.company || "").toLowerCase().indexOf(q) >= 0) res.push({ kind: "APP", label: a3.company + " · " + (a3.role || ""), href: "#/tracker" });
      });
      (state.exams || []).forEach(function (e4) {
        if (res.length < 8 && (e4.name || "").toLowerCase().indexOf(q) >= 0) res.push({ kind: "EXAM", label: e4.name, href: "#/roadmap" });
      });
    }
    return res.slice(0, 8);
  }
  function paletteRender() {
    var inp = document.getElementById("paletteInput"), box = document.getElementById("paletteResults");
    if (!box) return;
    var res = paletteSearch(inp ? inp.value : "");
    var h = "";
    res.forEach(function (e, i) {
      h += '<div class="pal-item' + (i === 0 ? " first" : "") + '" data-action="palgo" data-href="' + esc(e.href) + '" data-q="' + esc(e.q || "") + '">';
      h += '<span class="pal-kind">' + (e.kind === "prob" ? "PROB" : e.kind === "jump" ? "GO" : "PAGE") + "</span>" + esc(e.label) + "</div>";
    });
    if (!res.length) h += '<div class="pal-item">Kuch nahi mila — page ya problem ka naam likho</div>';
    box.innerHTML = h;
  }
  function paletteOpen() {
    var ov = document.getElementById("palette");
    if (!ov) return;
    ov.classList.add("show");
    var inp = document.getElementById("paletteInput");
    if (inp) { inp.value = ""; inp.focus(); }
    paletteRender();
  }
  function paletteClose() {
    var ov = document.getElementById("palette");
    if (ov) ov.classList.remove("show");
  }

  /* ---------- calendar export (.ics + Google Calendar) ---------- */
  function ymLastDay(ym) {
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7);
    return ym + "-" + ("0" + new Date(y, m, 0).getDate()).slice(-2);
  }
  function icsStamp(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  function buildICS() {
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//AEVUM//EN//", "CALSCALE:GREGORIAN"];
    function pushEvent(uid, allDay, start, end, summary, desc) {
      lines.push("BEGIN:VEVENT", "UID:" + uid + "@aevum", "DTSTAMP:" + icsStamp(new Date()));
      if (allDay) lines.push("DTSTART;VALUE=DATE:" + start, "DTEND;VALUE=DATE:" + end);
      else lines.push("DTSTART:" + start, "DTEND:" + end);
      lines.push("SUMMARY:" + String(summary).replace(/[\n\r]/g, " "));
      if (desc) lines.push("DESCRIPTION:" + String(desc).replace(/[\n\r]/g, " "));
      lines.push("BEGIN:VALARM", "TRIGGER:-PT30M", "ACTION:DISPLAY", "DESCRIPTION:AEVUM reminder", "END:VALARM", "END:VEVENT");
    }
    var today = todayKey();
    allDeadlines().forEach(function (d, i) {
      if (!/^\d{4}-\d{2}(-\d{2})?$/.test(d.to || "")) return;
      var ymd = (d.to || "").length === 7 ? ymLastDay(d.to) : (d.to || "");
      if (!ymd || ymd < today) return;
      var endD = new Date(ymd + "T00:00:00"); endD.setDate(endD.getDate() + 1);
      pushEvent("dl" + i, true, ymd.replace(/-/g, ""), keyOf(endD).replace(/-/g, ""), "[" + (d.type || "PLAN") + "] " + d.title, d.link || "");
    });
    (state.exams || []).forEach(function (ex) {
      if (ex.done || !ex.date || ex.date < today) return;
      var endE = new Date(ex.date + "T00:00:00"); endE.setDate(endE.getDate() + 1);
      pushEvent(ex.id, true, ex.date.replace(/-/g, ""), keyOf(endE).replace(/-/g, ""), "EXAM: " + ex.name, ex.syl || "");
    });
    (LIVE_CONTESTS.contests || []).forEach(function (c, i) {
      if (c.start < Math.floor(Date.now() / 1000)) return;
      var stC = new Date(c.start * 1000), enC = new Date((c.start + (c.dur || 5400)) * 1000);
      pushEvent("ct" + i, false, icsStamp(stC), icsStamp(enC), "CONTEST: " + c.name, c.url || "");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  }
  function gcalLink(title, ymd, details) {
    var s = ymd.replace(/-/g, "");
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(title) +
      "&dates=" + s + "/" + s + "&details=" + encodeURIComponent(details || "");
  }

  /* ---------- ATS resume keyword check ---------- */
  var ATS_ROLES = {
    aiml: {
      name: "AI/ML role",
      trig: ["aiml", "ai/ml", "ai-ml", "ai ml", "machine learning", "deep learning", "genai", "generative", " ml ", "nlp", "computer vision"],
      kw: ["python", "machine learning", "deep learning", "numpy", "pandas", "matplotlib", "scikit-learn", "pytorch", "tensorflow", "sql", "statistics", "probability", "data analysis", "data preprocessing", "feature engineering", "nlp", "computer vision", "transformers", "llm", "generative ai", "rag", "git", "docker", "linux", "communication"]
    },
    sde: {
      name: "SDE / Software role",
      trig: ["software", "sde", "developer", "full stack", "backend", "frontend", "web dev", "coding", "programming"],
      kw: ["data structures", "algorithms", "c++", "java", "python", "oop", "object oriented", "operating system", "dbms", "sql", "git", "github", "problem solving", "system design", "javascript", "react", "node", "api", "testing", "projects", "communication", "teamwork"]
    },
    data: {
      name: "Data Analyst / DS role",
      trig: ["data analyst", "data science", "data scientist", "analytics", "power bi", "tableau", "business intelligence"],
      kw: ["python", "sql", "statistics", "probability", "machine learning", "pandas", "excel", "power bi", "tableau", "data visualization", "data cleaning", "regression", "classification", "clustering", "storytelling", "analytics", "communication", "problem solving"]
    },
    frontend: {
      name: "Frontend role",
      trig: ["frontend", "front-end", "front end", "react developer", "web designer", "ui developer"],
      kw: ["html", "css", "javascript", "react", "typescript", "responsive", "git", "figma", "redux", "accessibility", "testing", "communication", "frontend"]
    }
  };
  function normAts(s) {
    return " " + String(s).toLowerCase().replace(/[^a-z0-9+#]+/g, " ").replace(/\s+/g, " ") + " ";
  }
  function atsRoleChips() {    var h = '<div class="row" style="margin-top:8px"><span class="sub">Ya role se check karo:</span>';
    [["aiml", "AI/ML"], ["sde", "SDE"], ["data", "Data"], ["frontend", "Frontend"]].forEach(function (r) {
      h += '<button class="chip" data-action="atsrole" data-r="' + r[0] + '">' + r[1] + "</button>";
    });
    return h + "</div>";
  }
  function atsCheck() {
    var res = (((document.getElementById("atsResume") || {}).value) || "").toLowerCase();
    var jd = ((document.getElementById("atsJD") || {}).value) || "";
    var out = document.getElementById("atsOut");
    if (!out) return;
    if (!res || !jd) { out.innerHTML = '<div class="sub">Dono boxes bharo — resume text + job description (ya role).</div>'; return; }
    var roleNote = "", keys = [];
    if (jd.trim().split(/\s+/).length < 25) {
      var jl = (" " + jd.toLowerCase() + " ").replace(/[^a-z0-9/+#. ]/g, " ");
      var roleKey = null;
      Object.keys(ATS_ROLES).forEach(function (rk) {
        if (!roleKey && ATS_ROLES[rk].trig.some(function (tr) { return jl.indexOf(tr) >= 0; })) roleKey = rk;
      });
      if (!roleKey) {
        out.innerHTML = '<div class="sub">JD bahut chhoti hai — bas "' + esc(jd.trim().slice(0, 30)) + '". Ya toh POORI job description paste karo (LinkedIn/naukri posting se copy), ya neeche role button dabao:</div>' + atsRoleChips();
        return;
      }
      keys = ATS_ROLES[roleKey].kw.slice(0, 25);
      roleNote = "<b>Role-based check (" + ATS_ROLES[roleKey].name + ")</b> — real ATS jaisa exact match chahiye toh poori JD paste karo.";
    } else {
      var STOP = { the: 1, and: 1, for: 1, you: 1, are: 1, with: 1, our: 1, will: 1, can: 1, have: 1, this: 1, that: 1, from: 1, your: 1, who: 1, not: 1, but: 1, all: 1, any: 1, per: 1, its: 1, into: 1, more: 1, when: 1, what: 1, how: 1, why: 1, which: 1, their: 1, they: 1, them: 1, has: 1, had: 1, was: 1, were: 1, been: 1, would: 1, should: 1, could: 1, about: 1, over: 1, under: 1, between: 1, through: 1, during: 1, before: 1, after: 1, above: 1, below: 1, each: 1, every: 1, both: 1, few: 1, most: 1, other: 1, some: 1, such: 1, than: 1, too: 1, very: 1, just: 1, also: 1, only: 1, own: 1, same: 1, then: 1, now: 1, here: 1, there: 1, out: 1, off: 1, once: 1, get: 1, got: 1, may: 1, might: 1, must: 1, shall: 1, does: 1, did: 1, doing: 1, done: 1, being: 1, use: 1, used: 1, using: 1, work: 1, working: 1, team: 1, teams: 1, role: 1, roles: 1, job: 1, jobs: 1, position: 1, company: 1, candidates: 1, candidate: 1, experience: 1, years: 1, year: 1, skills: 1, skill: 1, required: 1, requirements: 1, requirement: 1, preferred: 1, strong: 1, good: 1, great: 1, excellent: 1, ability: 1, able: 1, ensure: 1, provide: 1, including: 1, include: 1, includes: 1, based: 1, new: 1, plus: 1, well: 1, least: 1, looking: 1, join: 1, help: 1, make: 1, build: 1, building: 1, develop: 1, development: 1, support: 1, create: 1, within: 1, across: 1, various: 1, etc: 1, via: 1 };
      var freq = {};
      jd.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ").split(/\s+/).forEach(function (w) {
        if (w.length < 3 || STOP[w]) return;
        freq[w] = (freq[w] || 0) + 1;
      });
      keys = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 25);
    }
    var missing = keys.filter(function (w) { return normAts(res).indexOf(normAts(w)) < 0; });
    var matched = keys.filter(function (w) { return normAts(res).indexOf(normAts(w)) >= 0; });
    var score = Math.round(matched.length / Math.max(1, keys.length) * 100);
    function chips(arr, cls) {
      return arr.map(function (w) { return '<span class="badge ' + cls + '">' + esc(w) + "</span>"; }).join(" ");
    }
    out.innerHTML =
      '<div class="hero"><div class="big">ATS match: <span class="accent">' + score + "%</span></div>" +
      '<div class="sub">' + matched.length + "/" + keys.length + " keywords mile resume mein. " + (score >= 70 ? "Solid! Bas formatting check kar lo." : score >= 40 ? "Theek hai — missing keywords add karo (sirf genuinely jo aata ho)." : "Weak — keywords resume mein mirror karo.") + (roleNote ? "<br>" + roleNote : "") + "</div></div>" +
      '<div class="tgroup">MISSING — ye add karo (agar sach mein aata hai)</div><div style="margin-top:6px">' + (missing.length ? chips(missing, "red") : "— sab match! ") + "</div>" +
      '<div class="tgroup" style="margin-top:10px">MATCHED</div><div style="margin-top:6px">' + (matched.length ? chips(matched, "green") : "—") + "</div>" +
      '<div class="sub" style="margin-top:8px">Tip: ATS simple text parse karta hai — fancy columns/graphics mat rakho. Keywords exact form mein daalo (JD mein "Python" hai toh "Python" likho). Missing skills pehle SEEKHO, phir resume mein daalo — warna interview mein pakde jaate.</div>';
  }

  /* ---------- optional generative layer for Copilot (approval-gated) ---------- */
  function askAI(q, cb) {
    var L = state.aiLayer || {};
    var hasKey = !!L.key;
    /* Keyless default: Pollinations OpenAI-compatible endpoint (no auth, CORS-friendly).
       With a key: standard /chat/completions on the configured provider. */
    var isPoll = !hasKey || (L.base || "").indexOf("pollinations") >= 0;
    var base = (L.base || (hasKey ? "https://api.openai.com/v1" : "https://text.pollinations.ai/openai")).replace(/\/+$/, "");
    var url = isPoll ? base : base + "/chat/completions";
    var headers = { "Content-Type": "application/json" };
    if (hasKey && !isPoll) headers["Authorization"] = "Bearer " + L.key;
    toast("AI se pooch rhi hoon...");
    fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        model: (L.model && L.model.trim()) ? L.model.trim() : (isPoll ? "openai" : "gpt-4o-mini"),
        messages: [
          { role: "system", content: "You are AEVUM Copilot - an advisory career coach for a B.Tech CSE-AIML student in India. Concise, practical, honest. You only advise; you never perform actions or claim you did." },
          { role: "user", content: q }
        ],
        max_tokens: 400
      })
    }).then(function (r) {
      return r.json().then(function (j) { return { status: r.status, j: j }; }).catch(function () { return { status: r.status, j: null }; });
    }).then(function (res) {
      var j = res.j || {};
      if (j.choices && j.choices[0] && j.choices[0].message) { cb(j.choices[0].message.content, true); return; }
      var msg = (j.error && j.error.message) || ("HTTP " + res.status);
      if (res.status === 401) msg = "Key invalid ya provider mismatch — " + base + " pe ye key kaam nahi karegi. Settings mein sahi provider ka preset dabao.";
      else if (res.status === 404 || /model/i.test(msg)) msg = "Model name galat lag rha hai — Settings mein model check karo.";
      else if (res.status === 429) msg = "Rate limit / quota — thodi der baad try karo.";
      cb("API: " + msg, false);
    }).catch(function (e) { cb("Network error: " + (e && e.message ? e.message : "") + " — internet check karo", false); });
  }

  /* ---------- Company prep profiles (interconnected with applications) ---------- */
  var COMP_SEED = {
    microsoft: { name: "Microsoft", process: "OA (Codility) → 2-3 technical rounds → AA → HR", dsa: "Medium-Hard; arrays, trees, graphs, DP + ek design discussion", cs: "OS + DBMS + OOP strong", oa: "2-3 problems, 60-90 min — time management crucial", tech: "DSA + project deep-dive; intern level design basics", hr: "Why MS? teamwork stories (STAR format)", exp: "LeetCode Microsoft tag + Glassdoor (dates verify karna)", link: "https://careers.microsoft.com", ref: "" },
    google: { name: "Google", process: "OA (role-wise) → 2-3 technical → Googleyness → hiring committee", dsa: "Hard; graphs, DP, greedy — clean code + complexity proofs", cs: "Algorithm depth matters; OS/network basics", oa: "STEP ke liye STEP OA; internships mein general OA", tech: "45-min DSA rounds — communication as important as code", hr: "Googleyness — curiosity + leadership examples", exp: "LeetCode Google tag + verified interview blogs", link: "https://careers.google.com", ref: "" },
    amazon: { name: "Amazon", process: "OA (workstyle + debugging + coding) → 2-4 LP-based rounds", dsa: "Medium-Hard; trees, graphs, heaps", cs: "OS + DBMS + design basics", oa: "Workstyle assessment + 2 coding problems + work simulation", tech: "DSA + har round mein Leadership Principles", hr: "STAR stories mapped to LPs (ownership, dive deep...)", exp: "Glassdoor + LeetCode Amazon tag", link: "https://amazon.jobs", ref: "" },
    tcs: { name: "TCS (NQT / CodeVita)", process: "NQT (aptitude + coding) → technical → HR", dsa: "Easy-Medium; arrays, strings, patterns; CodeVita = competitive level", cs: "CS fundamentals + aptitude dono strong", oa: "NQT: aptitude + hands-on coding (C/Java/Python)", tech: "Projects discussion + CS core basics", hr: "Standard HR — relocation, bonding questions ready rakho", exp: "TCS NQT official prep + YouTube experiences (dated dekho)", link: "https://learning.tcsionhub.in", ref: "" },
    startup: { name: "Startups (off-campus)", process: "Assignment → 1-2 technical → founder round", dsa: "Medium; practical problem-solving > puzzles", cs: "Full-stack practical knowledge", oa: "Take-home assignment (48-72h)", tech: "Build-with-me round; live coding common", hr: "Culture fit, ownership stories", exp: "LinkedIn + Wellfound (har posting verify karo)", link: "https://wellfound.com", ref: "" }
  };

  if (!state.compPrep || !Object.keys(state.compPrep).length) state.compPrep = JSON.parse(JSON.stringify(COMP_SEED));
  else Object.keys(COMP_SEED).forEach(function (ck) { if (!state.compPrep[ck]) state.compPrep[ck] = JSON.parse(JSON.stringify(COMP_SEED[ck])); });

  /* ---------- AI Copilot (advisory — spec Part 20) ---------- */
  function copilot() {
    var tips = [];
    var revs = dueRevisions();
    var mg = milestoneGoal();
    var dq = dsaDaily() || [];
    var doneToday = dq.filter(function (q) { return state.dsa.probs[q.id]; }).length;
    var rd = readiness();
    var exp = (state.exams || []).filter(function (e2) { return !e2.done && examDays(e2.date) >= 0 && examDays(e2.date) <= 7; });
    var pipe = (state.apps || []).filter(function (a2) { return ["Applied", "Assessment", "Interview"].indexOf(a2.status) >= 0; }).length;
    if (exp.length) tips.push({ t: "Exam week mode", d: exp[0].name + " " + (examDays(exp[0].date) === 0 ? "AAJ hai" : examDays(exp[0].date) + " din mein") + " — flashcards + starred problems pe focus.", href: "#/review" });
    if (revs.length >= 3) tips.push({ t: "Revision alert", d: revs.length + " revisions due — pehle ye karo, warna kal backlog ban jaayega.", href: "#/review" });
    if (mg && doneToday < mg.perDay) tips.push({ t: "Pace check", d: "Milestone (" + mg.target + " by " + mg.when + ") ke liye aaj " + (mg.perDay - doneToday) + " aur problems chahiye.", href: "#/sheet" });
    if (rd.low && rd.low[1] < 30) tips.push({ t: "Weakest area: " + rd.low[0], d: "Sirf " + rd.low[1] + "% — is week isko target karo (easy-first).", href: "#/apex" });
    if (pipe) tips.push({ t: "Applications follow-up", d: pipe + " active applications — follow-up dates check karo.", href: "#/tracker" });
    if (!tips.length) tips.push({ t: "Sab smooth chal rha hai", d: "Aaj ka plan follow karo — focus card upar hai.", href: "#/home" });
    return tips.slice(0, 3);
  }

  /* ---------- contests (live, backend se) ---------- */
  var LIVE_CONTESTS = { generated: "", contests: [] };
  function fmtCountdown(secs) {
    if (secs <= 0) return "shuru ho gaya";
    if (secs < 3600) return "in " + Math.round(secs / 60) + " min";
    if (secs < 86400) return "in " + Math.floor(secs / 3600) + "h " + Math.round((secs % 3600) / 60) + "m";
    return "in " + Math.floor(secs / 86400) + " din " + Math.floor((secs % 86400) / 3600) + "h";
  }

  /* ---------- CTC -> in-hand (FY 2026-27, new regime) ---------- */
  function ctcCalc() {
    var lpa = parseFloat((document.getElementById("ctcLPA") || {}).value) || 0;
    var basicPct = (parseFloat((document.getElementById("ctcBasic") || {}).value) || 40) / 100;
    var pfPct = (parseFloat((document.getElementById("ctcPF") || {}).value) || 12) / 100;
    var out = document.getElementById("ctcOut");
    if (!out) return;
    if (!lpa) { out.innerHTML = '<div class="sub">Pehle CTC daalo (LPA mein)</div>'; return; }
    var ctc = lpa * 100000;
    var basic = ctc * basicPct;
    var erPF = basic * 0.12, grat = basic * 0.0481;
    var gross = ctc - erPF - grat;
    var eePF = basic * pfPct;
    var taxable = Math.max(0, gross - 75000);
    var tax = 0;
    var slabs = [[400000, 800000, 0.05], [800000, 1200000, 0.10], [1200000, 1600000, 0.15], [1600000, 2000000, 0.20], [2000000, 2400000, 0.25], [2400000, Infinity, 0.30]];
    slabs.forEach(function (s2) {
      if (taxable > s2[0]) tax += (Math.min(taxable, s2[1]) - s2[0]) * s2[2];
    });
    if (taxable <= 1200000) tax = 0;
    else tax = Math.min(tax, taxable - 1200000); /* 87A/156 rebate + marginal relief */
    if (taxable > 5000000) tax *= 1.10; /* surcharge 10% */
    tax = Math.round(tax * 1.04); /* 4% cess */
    var pt = 2400;
    var annual = gross - eePF - tax - pt;
    var monthly = annual / 12;
    function r2(n) { return "&#8377;" + Math.round(n).toLocaleString("en-IN"); }
    out.innerHTML =
      '<div class="item"><div class="grow"><div class="d">CTC</div></div><div class="t">' + r2(ctc) + "</div></div>" +
      '<div class="item"><div class="grow"><div class="d">− Employer PF (12% basic) · Gratuity (4.81%)</div></div><div class="t">' + r2(erPF + grat) + "</div></div>" +
      '<div class="item"><div class="grow"><div class="d">= Gross salary</div></div><div class="t">' + r2(gross) + "</div></div>" +
      '<div class="item"><div class="grow"><div class="d">− Employee PF (' + Math.round(pfPct * 100) + "% basic)</div></div><div class=\"t\">" + r2(eePF) + "</div></div>" +
      '<div class="item"><div class="grow"><div class="d">− Income tax (new regime · on taxable ' + r2(taxable) + ")</div></div><div class=\"t\">" + r2(tax) + "</div></div>" +
      '<div class="item"><div class="grow"><div class="d">− Professional tax (approx)</div></div><div class="t">' + r2(pt) + "</div></div>" +
      '<div class="item"><div class="grow"><div class="t">Annual take-home</div></div><div class="t">' + r2(annual) + "</div></div>" +
      '<div class="item"><div class="grow"><div class="t">Monthly in-hand ≈</div></div><div class="t" style="color:#A8C6A1;font-size:16px">' + r2(monthly) + "</div></div>" +
      '<div class="sub" style="margin-top:8px">FY 2026-27 new regime: slabs 0-4L nil · 4-8L 5% · 8-12L 10% · 12-16L 15% · 16-20L 20% · 20-24L 25% · 24L+ 30% · std deduction &#8377;75k · &#8377;12L tak zero tax. Assumptions: basic = ' + Math.round(basicPct * 100) + "% of CTC, employer PF 12%, gratuity 4.81%. Bonus/RSU alag se add karo.</div>";
  }

  /* ---------- time ---------- */
  var W1_START = new Date(2026, 11, 4);
  var PLAN_START = new Date(2026, 11, 4), PLAN_END = new Date(2029, 4, 31);
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function weekIndex() {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.max(1, Math.floor((now - W1_START) / 604800000) + 1);
  }
  function monthLabel() {
    return new Date().toLocaleString("en-US", { month: "short" }) + " " + new Date().getFullYear();
  }
  function planWeek() { return Math.ceil(Math.max(1, Math.round((new Date().setHours(0,0,0,0) - PLAN_START) / 86400000) + 1) / 7); }
  function activeDays() {
    var n = 0;
    Object.keys(state.daily).forEach(function (k) {
      var r = state.daily[k];
      var active = (r.probs || 0) > 0 || (r.win && String(r.win).trim()) || (parseFloat(r.hours) || 0) > 0;
      if (!active && r.auto) {
        Object.keys(r.auto).forEach(function (k2) { if (r.auto[k2]) active = true; });
      }
      if (active) n++;
    });
    return n;
  }
  function weekHours() {
    var hrs = 0;
    for (var i = 0; i < 7; i++) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var r = state.daily[keyOf(d)];
      if (r) hrs += parseFloat(r.hours) || 0;
    }
    return Math.round(hrs * 10) / 10;
  }
  function journeyDay() {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var d = Math.round((now - PLAN_START) / 86400000) + 1;
    return d < 1 ? 0 : d;
  }
  function planDay() {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var total = Math.round((PLAN_END - PLAN_START) / 86400000) + 1;
    var day = Math.round((now - PLAN_START) / 86400000) + 1;
    if (day < 1) day = 1;
    if (day > total) day = total;
    return day + "/" + total;
  }
  function greet() {
    var hr = new Date().getHours();
    return hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  }
  function weekDates(idx) {
    var s = new Date(W1_START); s.setDate(s.getDate() + idx * 7);
    var e = new Date(s); e.setDate(e.getDate() + 6);
    return s.getDate() + " " + MON[s.getMonth()] + " - " + e.getDate() + " " + MON[e.getMonth()];
  }
  function curYM() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2);
  }
  function ymShift(ym, months) {
    var p = ym.split("-"), y = +p[0], m = +p[1] - 1 + months;
    y += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
    return y + "-" + ("0" + (m + 1)).slice(-2);
  }
  function activeReminders() {
    var c = curYM();
    return DATA.reminders.filter(function (r) { return r.from <= c && c <= r.to; });
  }
  function upcomingReminders() {
    var c = curYM(), n = ymShift(c, 1);
    return DATA.reminders.filter(function (r) { return r.from > c && r.from <= n; });
  }
  function nextDeadline() {
    function isLiveOrTask(r) { return r.type !== "APPLY" && r.type !== "HACKATHON" ? true : state.liveRem[r.id] === true; }
    var pool = activeReminders().filter(function (r) { return (r.type === "APPLY" || r.type === "HACKATHON") && isEligible(r.id) && !state.doneRem[r.id] && isLiveOrTask(r); });
    if (!pool.length) pool = upcomingReminders().filter(function (r) { return (r.type === "APPLY" || r.type === "HACKATHON") && isEligible(r.id) && !state.doneRem[r.id] && isLiveOrTask(r); });
    if (!pool.length) pool = activeReminders().filter(function (r) { return isEligible(r.id) && !state.doneRem[r.id]; });
    if (!pool.length) return null;
    var r = pool[0];
    var p = (r.to || r.from).split("-");
    var end = new Date(+p[0], +p[1], 0);
    var days = Math.round((end.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000);
    return { r: r, days: days };
  }
  function ymDaysLeft(ym) {
    var p = (ym || "").split("-");
    if (p.length < 2) return 999;
    var end = new Date(+p[0], +p[1], 0);
    return Math.round((end.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000);
  }
  function eligFor(key) { return (DATA.eligibility || {})[key] || null; }
  function isEligible(key) {
    var e = eligFor(key), p = state.profile || {};
    if (!e) return true;
    if (e.women && p.women === false) return false;
    if (e.yrs && p.year && e.yrs.indexOf(+p.year) < 0) return false;
    if (e.grads && p.gradYear && e.grads.indexOf(+p.gradYear) < 0) return false;
    if (e.cgpa && p.cgpaBand && +p.cgpaBand < e.cgpa) return false;
    return true;
  }
  function currentStepInfo() {
    var inProg = null, firstUn = null, fallback = null;
    DATA.dsaSteps.forEach(function (s) {
      var pg = stepProgress(s.step).split("/");
      var dn = +pg[0] >= +pg[1];
      var stt = (state.dsa.steps || {})[s.step] || "";
      if (!dn && !firstUn && stt !== "Done" && stt !== "Revised") firstUn = s;
      if (!dn && !fallback) fallback = s;
      if (stt === "In progress" && !dn) inProg = s;
    });
    var cur = inProg || firstUn || fallback || DATA.dsaSteps[DATA.dsaSteps.length - 1];
    var pg2 = stepProgress(cur.step).split("/");
    return { step: cur, remaining: Math.max(0, +pg2[1] - +pg2[0]), done: +pg2[0] >= +pg2[1] };
  }
  function allDeadlines() {
    var out = [];
    DATA.reminders.forEach(function (r) {
      out.push({ from: r.from, to: r.to, title: r.task, type: r.type, link: r.link, key: r.id });
    });
    DATA.pipeline.forEach(function (f) {
      var s = projStats(f);
      if (s.done < s.total) out.push({ from: f.to, to: f.to, title: "PROJECT: " + f.name + " — complete ho", type: "BUILD", link: "", key: f.name });
    });
    DATA.hackathons.forEach(function (hk) {
      if (hk.rolling || !hk.to) return;
      out.push({ from: hk.from || hk.to, to: hk.to, title: hk.name, type: "HACKATHON", link: hk.link, key: hk.name });
    });
    (DATA.women || []).forEach(function (w) {
      if (!w.to) return;
      out.push({ from: w.from || w.to, to: w.to, title: w.name, type: "APPLY", link: w.link, key: w.name });
    });
    (DATA.offcampus || []).forEach(function (o) {
      if (!o.to) return;
      out.push({ from: o.from || o.to, to: o.to, title: o.name, type: "APPLY", link: o.link, key: o.name });
    });
    out.sort(function (a, b) { return a.to < b.to ? -1 : a.to > b.to ? 1 : 0; });
    return out;
  }
  function provBadge(key) {
    var lv = (state.liveRem || {})[key];
    if (lv === true) return "&#9989; verified live" + (state.liveChecked && state.liveChecked[key] ? " (" + esc(state.liveChecked[key]) + ")" : "");
    if (lv === false) return "&#128338; recurring pattern — estimated window, official site pe confirm karo";
    return "&#10067; unverified — official source pe check karo";
  }
  function deadlineRow(d) {
    var days = ymDaysLeft(d.to);
    var urgent = days <= 30;
    var tb = TYPE_BADGE[d.type] || "";
    var h = '<div class="item"><div class="grow">';
    h += '<div class="m">' + esc(d.type || "PLAN") + " · by " + esc(d.to) + " · " + (days < 0 ? "window passed" : days === 0 ? "ABHI" : "in " + days + " days") + "</div>";
    h += '<div class="t"' + (urgent ? ' style="color:#D98A8A"' : "") + ">" + esc(d.title) + "</div>";
    h += '<div class="d">' + provBadge(d.key) + (isEligible(d.key) ? " &#183; &#9989; 2029 batch eligible" : " &#183; &#9888;&#65039; batch/year check karo") + "</div></div>";
    if (d.link) h += '<span class="btn small ' + (urgent ? "primary" : "ghost") + '" data-action="openlink" data-url="' + esc(d.link) + '">Open &#8599;</span>';
    return h + "</div>";
  }

  /* ---------- review ---------- */
  function weekStats() {
    var probs = 0, tasksDone = 0, days = 0, posts = 0, wins = 0, apps = 0, skills = 0, i;
    for (i = 0; i < 7; i++) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var rec = state.daily[keyOf(d)];
      if (rec) {
        days++;
        probs += (rec.probs || 0);
        if (rec.win && String(rec.win).trim()) wins++;
        if (rec.auto) {
          ["dsa", "career", "mad"].forEach(function (kk) { if (rec.auto[kk]) tasksDone++; });
          if (rec.auto.mad) posts++;
        }
      }
    }
    (state.apps || []).forEach(function (a) {
      if (!a.date) return;
      var dt = new Date(a.date + "T00:00:00");
      var diff = (Date.now() - dt.getTime()) / 86400000;
      if (diff >= 0 && diff < 7) apps++;
    });
    Object.keys(state.checks.skillsTime).forEach(function (key) {
      var v = state.checks.skillsTime[key];
      if (!v) return;
      var dt2 = new Date(v + "T00:00:00");
      var diff2 = (Date.now() - dt2.getTime()) / 86400000;
      if (diff2 >= 0 && diff2 < 7) skills++;
    });
    return { probs: probs, tasksDone: tasksDone, tasksTot: days * 3, posts: posts, wins: wins, apps: apps, skills: skills, streak: streak(), days: days };
  }
  function reviewFeedback(st, target) {
    var out = [];
    if (st.probs >= target) out.push(["good", "DSA target HIT: " + st.probs + "/" + target + " problems. Yahi pace rakhna!"]);
    else out.push(["warn", "DSA: " + st.probs + "/" + target + " (" + Math.round((100 * st.probs) / Math.max(1, target)) + "%). Thoda push — daily 2-3 minimum."]);
    var applyWindow = activeReminders().some(function (r) {
      return (r.type === "APPLY" || r.type === "HACKATHON") && isEligible(r.id) && !state.doneRem[r.id] && state.liveRem[r.id] !== false;
    });
    if (st.apps > 0) out.push(["good", st.apps + " applications is hafte. Numbers game — aise hi chalte raho."]);
    else if (applyWindow) out.push(["bad", "LIVE apply window chal raha hai aur is hafte 0 applications — abhi ye sabse important kaam hai. 3-5 bhejo (CAREER > Tracker)."]);
    else out.push(["warn", "Is hafte koi LIVE application window nahi thi — theek hai. Networking (1-2 DMs/week) chalti rahe."]);
    if (st.posts >= 2) out.push(["good", "AEVUM: " + st.posts + " posts — consistency = compounding audience."]);
    else out.push(["warn", "AEVUM: sirf " + st.posts + " post(s). Ek DRIFT. week-review post banta hai."]);
    if (st.streak >= 5) out.push(["good", "Streak " + st.streak + " din — solid! Yahi compound karta hai."]);
    else if (st.streak >= 2) out.push(["warn", "Streak " + st.streak + " din. 5+ target karo."]);
    else out.push(["bad", "Streak toot rahi hai. Daily 1 problem — non-negotiable."]);
    if (st.skills > 0) out.push(["good", st.skills + " skill(s) tick ki is hafte — proof ke saath."]);
    if (st.wins >= 3) out.push(["good", st.wins + " wins note kiye — content gold, posts mein use karo."]);
    return out;
  }
  function weekPost() {
    var st = weekStats(), target = parseInt(state.week.snap.target, 10) || 10;
    var rv = (state.week.review || {});
    return "Week " + weekIndex() + " in review.\n" +
      "Problems: " + st.probs + "/" + target + ".\n" +
      "Tasks done: " + st.tasksDone + "/" + st.tasksTot + ".\n" +
      "Posts: " + st.posts + " | Applications: " + st.apps + " | Streak: " + st.streak + " days.\n" +
      "Biggest win: " + (rv.q1 || "[yahan likho]") + "\n" +
      "Next week's one thing: " + (rv.q3 || "[yahan likho]") + "\n" +
      "[DRIFT.] #100DaysOfCode #buildinpublic";
  }
  function todaySolvedList() {
    var out = [];
    Object.keys(state.dsa.solvedDate || {}).forEach(function (id) {
      if (state.dsa.solvedDate[id] === todayKey() && state.dsa.probs[id]) {
        SHEET.forEach(function (s) { s.subs.forEach(function (sub) { sub.problems.forEach(function (p) {
          if (p.id === id) out.push({ p: p, step: s.title });
        }); }); });
      }
    });
    return out;
  }
  function todayPost() {
    var list = todaySolvedList();
    if (list.length) {
      var first = list[0];
      var lvl = first.p.d === "H" ? "Hard" : first.p.d === "M" ? "Medium" : "Easy";
      return "Day " + activeDays() + " | " + lvl + " problem down.\n" +
        "Today: " + first.p.t + " (" + first.step + ").\n" +
        "Solved " + list.length + " today \u00b7 " + totalSolved() + " total on the A2Z journey.\n" +
        "One pattern at a time. Endless by design.\n[LOOP.] #DSA #100DaysOfCode";
    }
    return "Day " + activeDays() + " | Aaj ka problem solve kiya \u2014 pattern: [yahan likho].\n" +
      "Trap: [edge case]. Lesson: [1 line].\n" +
      totalSolved() + " total on the A2Z journey. Endless by design.\n[LOOP.] #DSA #100DaysOfCode";
  }
  /* ---------- LinkedIn Post Studio ---------- */
  function liTpl() {
    var t = (state.li.templates || []).filter(function (x) { return x.id === state.li.active; })[0];
    return t || (state.li.templates || [])[0] || { id: "daily", name: "Daily LOOP.", body: LI_TPL_DEFAULT };
  }
  function liFill(body) {
    var list = todaySolvedList(), now = new Date();
    var rec = dayRec(todayKey());
    var vars = {};
    vars["{date}"] = now.getDate() + " " + MON[now.getMonth()] + " " + now.getFullYear();
    vars["{day}"] = String(activeDays());
    vars["{streak}"] = String(streak());
    vars["{count}"] = String(list.length);
    vars["{problems}"] = list.length ? list.map(function (x, i) {
      var lvl = x.p.d === "H" ? "Hard" : x.p.d === "M" ? "Medium" : "Easy";
      return (i + 1) + ". " + x.p.t + " (" + lvl + ")";
    }).join("\n") : "\u2014 (aaj revision/notes day)";
    vars["{problems_short}"] = list.length ? list.map(function (x) { return x.p.t; }).join(", ") : "\u2014";
    vars["{total}"] = String(totalSolved());
    vars["{step}"] = currentStepInfo().step.name || currentStepInfo().step.title || "—";
    vars["{win}"] = (rec.win || "\u2014");
    vars["{week}"] = "W" + planWeek();
    vars["{hashtags}"] = "#100DaysOfCode #DSA #C++ #buildinpublic";
    var out = body || "";
    Object.keys(vars).forEach(function (k) { out = out.split(k).join(vars[k]); });
    return out;
  }
  function liApiUrl() {
    var host = (window.location && window.location.hostname) || "";
    if ((location.protocol === "https:" || location.protocol === "http:") && host.indexOf("vercel.app") !== -1) return "api/post-linkedin";
    return "https://aevum-eternity.vercel.app/api/post-linkedin";
  }
  function liPostIt(text) {
    if (!text) { toast("Pehle post generate karo"); return; }
    if (!state.li.key) { toast("Setup incomplete \u2014 studio ke andar 'One-time setup' dekho"); return; }
    toast("Posting to LinkedIn...");
    fetch(liApiUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-aevum-key": state.li.key },
      body: JSON.stringify({ text: text })
    }).then(function (r) {
      return r.json().then(function (j) { return { s: r.status, j: j || {} }; });
    }).then(function (res) {
      if (res.j.ok) {
        state.li.posts.unshift({ date: todayKey(), text: text, id: res.j.id || "" });
        if (state.li.posts.length > 30) state.li.posts.pop();
        var rec2 = dayRec(todayKey());
        if (!rec2.postCounted) rec2.postCounted = true;
        rec2.auto.mad = true;
        state.mad.day++;
        save(); renderContent();
        toast("LinkedIn pe POSTED \u2713 \u2014 profile check karo!");
      } else {
        toast("Fail (" + res.s + "): " + (res.j.error || "unknown") + " \u2014 setup card dekho");
      }
    }).catch(function (e) { toast("Network error: " + (e && e.message ? e.message : "try again")); });
  }
  function liTokenDaysLeft() {
    if (!state.li.tokenDate) return -1;
    var d = new Date(state.li.tokenDate + "T00:00:00");
    return Math.round(60 - (new Date().setHours(0, 0, 0, 0) - d.getTime()) / 86400000);
  }
  function monthlyChart() {
    var months = [], i;
    for (i = 5; i >= 0; i--) {
      var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i);
      months.push({ label: MON[d.getMonth()], key: d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2), n: 0 });
    }
    Object.keys(state.daily).forEach(function (k) {
      var ym = k.slice(0, 7), n = (state.daily[k].probs || 0);
      months.forEach(function (m) { if (m.key === ym) m.n += n; });
    });
    var max = 10;
    months.forEach(function (m) { if (m.n > max) max = m.n; });
    var h = '<div class="mchart">';
    months.forEach(function (m) {
      var pct = Math.round((m.n / max) * 100);
      h += '<div class="mcol"><div class="mval">' + m.n + '</div><div class="mbar" style="height:' + Math.max(4, pct) + '%"></div><div class="mlab">' + esc(m.label) + "</div></div>";
    });
    return h + "</div>";
  }

  /* ---------- sheet data ---------- */
  var SHEET = (typeof SHEET_DATA !== "undefined") ? SHEET_DATA : [];
  var SHEET_BY_STEP = {};
  for (var si = 0; si < SHEET.length; si++) SHEET_BY_STEP[SHEET[si].step] = SHEET[si];
  function stepProgress(stepNo) {
    var sd = SHEET_BY_STEP[stepNo], n = 0, tot = 0;
    if (sd) sd.subs.forEach(function (sub) { sub.problems.forEach(function (p) { tot++; if (state.dsa.probs[p.id]) n++; }); });
    return n + "/" + tot;
  }
  function diffCounts() {
    var c = { E: 0, M: 0, H: 0, sE: 0, sM: 0, sH: 0 };
    SHEET.forEach(function (s) {
      s.subs.forEach(function (sub) {
        sub.problems.forEach(function (p) {
          var d = p.d || "M";
          if (c[d] === undefined) d = "M";
          c[d]++;
          if (state.dsa.probs[p.id]) c["s" + d]++;
        });
      });
    });
    return c;
  }
  function totalSolved() {
    var n = 0;
    SHEET.forEach(function (s) {
      s.subs.forEach(function (sub) {
        sub.problems.forEach(function (p) { if (state.dsa.probs[p.id]) n++; });
      });
    });
    return n;
  }
  var LINK_LABELS = [["b", "B"], ["y", "Y"], ["lc", "LC"], ["g", "G"], ["c", "C"], ["u", "TUF"]];
  /* ---------- DSA strict status system (spec Part 5) ---------- */
  var DSA_STATUS = ["Not Started", "Attempted", "Solved With Help", "Solved Independently", "Needs Revision", "Mastered"];
  var expDsa = "";
  function dsaMeta(id) {
    if (!state.dsa.meta) state.dsa.meta = {};
    if (!state.dsa.meta[id]) state.dsa.meta[id] = { approach: "", tc: "", sc: "", mistakes: "", learned: "", conf: "", time: "", attempts: "", revs: 0, retries: [], hint: "", editorial: "" };
    return state.dsa.meta[id];
  }
  function statusOf(id) {
    if (state.dsa.st && state.dsa.st[id] !== undefined) return +state.dsa.st[id];
    return state.dsa.probs[id] ? 3 : 0;
  }
  /* Clear, documented counting definitions (spec: fix DSA analytics) —
     Solved = status >= 2 (With Help or better) · Independent = status >= 3 · Mastered = 5 */
  function dsaCounts() {
    var c = { notStarted: 0, attempted: 0, withHelp: 0, independent: 0, revise: 0, mastered: 0, solved: 0, independentN: 0, total: 0 };
    SHEET.forEach(function (s) {
      s.subs.forEach(function (sub) {
        sub.problems.forEach(function (p) {
          c.total++;
          var metaP = state.dsa.meta && state.dsa.meta[p.id];
          var usedHelp = !!(metaP && (metaP.hint || metaP.editorial));
          var stt = statusOf(p.id);
          if (stt === 0) c.notStarted++;
          else if (stt === 1) c.attempted++;
          else if (stt === 2) { c.withHelp++; c.solved++; }
          else if (stt === 3) {
            c.solved++;
            if (usedHelp) { c.withHelp++; }
            else { c.independent++; c.independentN++; }
          }
          else if (stt === 4) { c.revise++; c.solved++; if ((dsaMeta(p.id).everIndependent)) c.independentN++; }
          else if (stt === 5) { c.mastered++; c.solved++; if ((dsaMeta(p.id).everIndependent)) c.independentN++; }
        });
      });
    });
    return c;
  }
  function setDsaStatus(id, target) {
    target = +target;
    var cur = statusOf(id);
    /* Transition rules (analytics integrity):
       Needs Revision & Mastered require an independent solve first.
       Mastered additionally requires at least one revision. */
    if ((target === 4 || target === 5) && cur < 3) {
      toast("Rule: '" + DSA_STATUS[target] + "' sirf independent solve ke baad — pehle 'Solved Independently' karo");
      return;
    }
    if (target === 5 && !(dsaMeta(id).revs > 0)) { toast("Strict rule: Mastered ke liye kam se kam 1 revision zaroori hai"); return; }
    var mHist = dsaMeta(id);
    if (!mHist.history) mHist.history = [];
    mHist.history.push(todayKey() + ": " + DSA_STATUS[cur] + " → " + DSA_STATUS[target]);
    if (target >= 3) mHist.everIndependent = true;
    if (!state.dsa.st) state.dsa.st = {};
    if (target === 1) {
      var mt = dsaMeta(id);
      if (!mt.retries) mt.retries = [];
      mt.retries.push(todayKey());
    }
    state.dsa.st[id] = target;
    if (target >= 3) {
      state.dsa.probs[id] = true;
      if (!state.dsa.solvedDate) state.dsa.solvedDate = {};
      if (!state.dsa.solvedDate[id]) state.dsa.solvedDate[id] = todayKey();
    } else if (target <= 1) {
      state.dsa.probs[id] = false;
    }
    save(); renderSheet();
  }
  function dsaDetail(p) {
    var m = dsaMeta(p.id), stt = statusOf(p.id);
    var h = '<div class="dsadet">';
    h += '<div class="row" style="gap:6px;flex-wrap:wrap">';
    for (var s = 0; s < DSA_STATUS.length; s++) {
      h += '<button class="chip' + (stt === s ? " on" : "") + '" data-action="dsast" data-id="' + esc(p.id) + '" data-s="' + s + '">' + DSA_STATUS[s] + "</button>";
    }
    h += "</div>";
    if (stt < 5) h += '<div class="sub" style="margin:8px 0 2px">Strict rule: <b>Mastered</b> = independent solve + kam se kam 1 revision. Dekhna != aana.</div>';
    h += '<div class="grid2" style="margin-top:8px">';
    h += '<div class="field"><label>Approach / pattern</label><input data-dsm="' + esc(p.id) + '" data-f="approach" value="' + esc(m.approach) + '" placeholder="two pointers, hashing..."></div>';
    h += '<div class="field"><label>Time complexity</label><input data-dsm="' + esc(p.id) + '" data-f="tc" value="' + esc(m.tc) + '" placeholder="O(n)"></div>';
    h += '<div class="field"><label>Space complexity</label><input data-dsm="' + esc(p.id) + '" data-f="sc" value="' + esc(m.sc) + '" placeholder="O(1)"></div>';
    h += '<div class="field"><label>Time taken</label><input data-dsm="' + esc(p.id) + '" data-f="time" value="' + esc(m.time) + '" placeholder="25 min"></div>';
    h += '<div class="field"><label>Attempts</label><input data-dsm="' + esc(p.id) + '" data-f="attempts" value="' + esc(m.attempts) + '" placeholder="1"></div>';
    h += '<div class="field"><label>Confidence (1-5)</label><input data-dsm="' + esc(p.id) + '" data-f="conf" value="' + esc(m.conf) + '" placeholder="4"></div>';
    h += '<div class="field"><label>Hint use (honesty)</label><input data-dsm="' + esc(p.id) + '" data-f="hint" value="' + esc(m.hint) + '" placeholder="koi hint liya? kya tha?"></div>';
    h += '<div class="field"><label>Editorial/solution dekhi?</label><input data-dsm="' + esc(p.id) + '" data-f="editorial" value="' + esc(m.editorial) + '" placeholder="haan/nahi + kya seekha"></div>';
    h += "</div>";
    h += '<div class="field"><label>Mistakes / edge cases</label><input data-dsm="' + esc(p.id) + '" data-f="mistakes" value="' + esc(m.mistakes) + '" placeholder="kahan phasa?"></div>';
    h += '<div class="field"><label>What I learned</label><input data-dsm="' + esc(p.id) + '" data-f="learned" value="' + esc(m.learned) + '"></div>';
    h += '<div class="sub" style="margin-top:8px"><b>Evidence for mastery:</b> ' +
      (stt >= 3 ? "&#9989; independent solve" : "&#10060; independent solve abhi nahi") + " &#183; " +
      ((m.revs || 0) > 0 ? "&#9989; " + (m.revs || 0) + " revision(s)" : "&#10060; revision pending") + " &#183; " +
      "confidence " + esc(m.conf || "—") + "/5 &#183; re-attempts: " + ((m.retries || []).length) +
      ((m.retries || []).length ? " (" + esc((m.retries || []).slice(-3).join(", ")) + ")" : "") + "</div>";
    h += '<div class="row" style="margin-top:6px"><span class="sub">Revisions done: ' + (m.revs || 0) + '</span>';
    h += '<button class="btn small ghost" data-action="dsax" data-id="' + esc(p.id) + '">Band karo &#9650;</button></div>';
    return h + "</div>";
  }
  function probRows(sub, filter) {
    var h = '<div class="subsec"><div class="m">' + esc(sub.title) + "</div>";
    var shown = 0;
    for (var i = 0; i < sub.problems.length; i++) {
      var p = sub.problems[i], on = !!state.dsa.probs[p.id], stt = statusOf(p.id);
      if (filter === "unsolved" && on) continue;
      if (filter === "solved" && !on) continue;
      if (filter === "starred" && !(state.dsa.stars || {})[p.id]) continue;
      if (filter === "help" && stt !== 2) continue;
      if (filter === "ind" && stt !== 3) continue;
      if (filter === "revneed" && stt !== 4) continue;
      if (filter === "mastered" && stt !== 5) continue;
      if (searchQ && p.t.toLowerCase().indexOf(searchQ.toLowerCase()) < 0) continue;
      shown++;
      h += '<div class="prow' + (on ? " done" : "") + '">';
      h += '<div class="check' + (on ? " on" : "") + '" data-action="probcheck" data-id="' + esc(p.id) + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="pt" data-action="dsax" data-id="' + esc(p.id) + '" style="cursor:pointer;flex:1">' + esc(p.t) + (p.d ? ' <span class="diff diff-' + esc(p.d) + '">' + esc(p.d) + "</span>" : "") + ' <span class="stchip st' + stt + '">' + DSA_STATUS[stt] + "</span></div>";
      h += '<span class="starchip' + ((state.dsa.stars || {})[p.id] ? " on" : "") + '" data-action="starprob" data-id="' + esc(p.id) + '">' + ((state.dsa.stars || {})[p.id] ? "&#9733;" : "&#9734;") + "</span>";
      h += '<div class="plinks">';
      for (var j = 0; j < LINK_LABELS.length; j++) {
        var L = LINK_LABELS[j];
        if (p[L[0]]) h += '<span class="lchip" data-action="openlink" data-url="' + esc(p[L[0]]) + '">' + L[1] + "</span>";
      }
      h += "</div></div>";
      if (expDsa === p.id) h += dsaDetail(p);
    }
    return shown ? h + "</div>" : "";
  }

  /* ---------- links ---------- */
  function tryCopy(txt) {
    function legacy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (e) { return false; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast("Copy ho gaya!"); }, function () {
        if (legacy()) toast("Copy ho gaya!"); else toast("Text select hai — Ctrl+C dabao");
      });
    } else {
      if (legacy()) toast("Copy ho gaya!"); else toast("Text select hai — Ctrl+C dabao");
    }
  }
  function showLinkSheet(url) {
    var ov = document.getElementById("linksheet");
    if (!ov) { ov = document.createElement("div"); ov.id = "linksheet"; document.body.appendChild(ov); }
    ov.innerHTML =
      '<div class="ov-back" data-action="closelink"></div>' +
      '<div class="ov-card">' +
      '<div class="kicker">link ready · copy &amp; paste</div>' +
      '<div class="ov-title">Ye link hai — copy karke apne browser mein kholo</div>' +
      '<div class="ov-url" id="ovUrl">' + esc(url) + "</div>" +
      '<div class="row" style="margin-top:18px">' +
      '<button class="btn primary" data-action="copylink" data-url="' + esc(url) + '">Copy link</button>' +
      '<button class="btn ghost" data-action="tryopen" data-url="' + esc(url) + '">Try open &#8599;</button>' +
      '<button class="btn ghost" data-action="closelink">Close</button>' +
      "</div></div>";
    ov.classList.add("show");
    tryCopy(url);
    setTimeout(function () {
      try {
        var el = document.getElementById("ovUrl");
        var r = document.createRange(); r.selectNodeContents(el);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      } catch (e) {}
    }, 60);
  }
  function openUrl(url) {
    var w = null;
    try { w = window.open(url, "_blank"); } catch (e) {}
    if (w) return;
    showLinkSheet(url);
  }

  /* ---------- shared UI ---------- */
  function head(kicker, title, sub) {
    return '<div class="kicker">' + esc(kicker) + "</div>" +
      '<div class="h1">' + title + "</div>" +
      (sub ? '<div class="sub">' + sub + "</div>" : "");
  }
  var sheetFilter = "all";
  var searchQ = "";
  function filterChips() {
    var solved = totalSolved(), tot = 0;
    SHEET.forEach(function (s) { s.subs.forEach(function (sub) { tot += sub.problems.length; }); });
    var starCount = Object.keys(state.dsa.stars || {}).length;
    var stc = dsaCounts();
    var items = [["all", "All " + stc.total], ["unsolved", "Unsolved " + (stc.total - stc.solved)], ["solved", "Solved " + stc.solved], ["starred", "Starred " + starCount], ["help", "With help " + stc.withHelp], ["ind", "Independent " + stc.independent], ["revneed", "Revise " + stc.revise], ["mastered", "Mastered " + stc.mastered]];
    var h = '<div class="chips">';
    items.forEach(function (it) {
      h += '<span class="chip' + (sheetFilter === it[0] ? " on" : "") + '" data-action="sheetfilter" data-t="' + it[0] + '">' + esc(it[1]) + "</span>";
    });
    return h + "</div>";
  }
  var TYPE_BADGE = { APPLY: "red", HACKATHON: "blue", RESUME: "green", OPEN: "amber", BUILD: "", LEARN: "" };
  function listRow(m, t, d, extra, badgeText) {
    var h = '<div class="item"><div class="grow">';
    if (m) h += '<div class="m">' + esc(m) + "</div>";
    h += '<div class="t">' + t + "</div>";
    if (d) h += '<div class="d">' + d + "</div>";
    h += "</div>" + (extra || "");
    if (badgeText) h += '<span class="badge amber">' + esc(badgeText) + "</span>";
    return h + "</div>";
  }

  /* ================================================================ FLAGSHIP ENGINE */
  function solveHistory() {
    var byDate = {};
    Object.keys(state.dsa.solvedDate || {}).forEach(function (id) {
      if (state.dsa.probs[id] && state.dsa.solvedDate[id]) byDate[state.dsa.solvedDate[id]] = (byDate[state.dsa.solvedDate[id]] || 0) + 1;
    });
    return byDate;
  }
  function paceStats() {
    var byDate = solveHistory(), i, d;
    var last14 = [];
    for (i = 13; i >= 0; i--) { d = new Date(); d.setDate(d.getDate() - i); last14.push(byDate[keyOf(d)] || 0); }
    var s14 = 0; last14.forEach(function (v) { s14 += v; });
    var avg = s14 / 14;
    var s7 = 0, p7 = 0;
    last14.slice(7).forEach(function (v) { s7 += v; });
    last14.slice(0, 7).forEach(function (v) { p7 += v; });
    var trend = s7 > p7 + 1 ? "speeding up " : s7 + 1 < p7 ? "slowing down " : "steady ";
    var tot = totalSolved(), remaining = Math.max(0, 455 - tot);
    var etaDays = avg > 0.05 ? Math.ceil(remaining / avg) : null;
    var eta = null;
    if (etaDays && etaDays < 2000) {
      d = new Date(); d.setDate(d.getDate() + etaDays);
      eta = d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear();
    }
    var active30 = 0;
    for (i = 0; i < 30; i++) { d = new Date(); d.setDate(d.getDate() - i); if ((byDate[keyOf(d)] || 0) > 0) active30++; }
    return { avg: avg, s7: s7, p7: p7, trend: trend, remaining: remaining, etaDays: etaDays, eta: eta, consistency: Math.round(active30 / 30 * 100) };
  }
  function weekBuckets() {
    var byDate = solveHistory(), out = [];
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var dow = (now.getDay() + 6) % 7;
    var mon = new Date(now); mon.setDate(mon.getDate() - dow);
    for (var w = 7; w >= 0; w--) {
      var start = new Date(mon); start.setDate(start.getDate() - w * 7);
      var cnt = 0;
      for (var j = 0; j < 7; j++) { var dd = new Date(start); dd.setDate(dd.getDate() + j); cnt += byDate[keyOf(dd)] || 0; }
      out.push({ label: (start.getMonth() + 1) + "/" + start.getDate(), n: cnt });
    }
    return out;
  }
  function drawWeekChart() {
    var cv = document.getElementById("weekChart");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
    var data = weekBuckets(), max = 5;
    data.forEach(function (b) { if (b.n > max) max = b.n; });
    ctx.clearRect(0, 0, W, H);
    var pad = 28, bw = (W - pad * 2) / data.length;
    data.forEach(function (b, i) {
      var h2 = Math.round((H - pad * 2) * (b.n / max));
      var x = pad + i * bw + bw * 0.18, y = H - pad - h2;
      ctx.fillStyle = i === data.length - 1 ? "#D98A8A" : "#F2E7E2";
      ctx.fillRect(x, y, bw * 0.64, Math.max(2, h2));
      ctx.fillStyle = "#F2E7E2"; ctx.font = "10px monospace"; ctx.textAlign = "center";
      ctx.fillText(String(b.n), x + bw * 0.32, y - 4);
      ctx.fillStyle = "#B9A8AE";
      ctx.fillText(b.label, x + bw * 0.32, H - 10);
    });
  }
  function struggleRadar() {
    var rows = [];
    SHEET.forEach(function (s) {
      var tot = 0, done = 0, star = 0;
      s.subs.forEach(function (sub) {
        sub.problems.forEach(function (p) {
          tot++;
          if (state.dsa.probs[p.id]) done++;
          if ((state.dsa.stars || {})[p.id]) star++;
        });
      });
      if (tot) rows.push({ name: s.title, step: s.step, pct: Math.round(done / tot * 100), star: star, tot: tot, done: done });
    });
    rows.sort(function (a, b) { return (b.star * 2 + (100 - b.pct)) - (a.star * 2 + (100 - a.pct)); });
    return rows.slice(0, 4);
  }
  function progressCard() {
    try {
      var cv = document.createElement("canvas");
      cv.width = 1000; cv.height = 1250;
      var x = cv.getContext("2d");
      var ps = paceStats(), mg = milestoneGoal();
      x.fillStyle = "#17252A"; x.fillRect(0, 0, 1000, 1250);
      x.strokeStyle = "#C48793"; x.lineWidth = 6; x.strokeRect(28, 28, 944, 1194);
      x.fillStyle = "#C48793"; x.font = "bold 48px Georgia";
      x.fillText("∞ AEVUM", 72, 132);
      x.fillStyle = "#2F3957"; x.font = "22px monospace";
      x.fillText("E N D L E S S   B Y   D E S I G N", 72, 172);
      x.fillStyle = "#2F3957"; x.font = "bold 78px Georgia";
      x.fillText("Day " + activeDays(), 72, 310);
      x.fillStyle = "#C48793"; x.font = "28px monospace";
      x.fillText("streak " + streak() + " din  ·  " + totalSolved() + "/455 problems", 72, 362);
      x.fillStyle = "#3A4E6B"; x.fillRect(72, 400, 856, 32);
      x.fillStyle = "#C48793"; x.fillRect(72, 400, 856 * Math.min(1, totalSolved() / 455), 32);
      var cells = [["Week", String(planWeek())], ["Posts", String(state.mad.day)], ["Revisions", String(state.revDoneCount || 0)], ["Level", "L" + (Math.floor(journeyPoints() / 30) + 1)]];
      cells.forEach(function (c2, i2) {
        var cx = 72 + i2 * 214;
        x.fillStyle = "#2F3957"; x.font = "bold 40px Georgia";
        x.fillText(c2[1], cx, 530);
        x.fillStyle = "#C48793"; x.font = "18px monospace";
        x.fillText(c2[0].toUpperCase(), cx, 562);
      });
      x.fillStyle = "#2F3957"; x.font = "26px monospace";
      if (mg) x.fillText(" " + mg.target + " problems by " + mg.when + " — aaj " + mg.perDay + " chahiye", 72, 680);
      if (ps.eta) x.fillText(" Is pace pe A2Z complete: " + ps.eta, 72, 730);
      x.fillText(" Trend: " + ps.trend + "  ·  consistency " + ps.consistency + "%", 72, 780);
      x.fillStyle = "#C48793"; x.font = "italic 26px Georgia";
      x.fillText("Complete hona zaroori nahi, chalta rehna zaroori hai.", 72, 1120);
      x.fillStyle = "#2F3957"; x.font = "20px monospace";
      x.fillText(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) + "  ·  aevum-eternity.vercel.app", 72, 1165);
      cv.toBlob(function (blob) {
        var url = URL.createObjectURL(blob), link = document.createElement("a");
        link.href = url; link.download = "aevum-progress-" + todayKey() + ".png";
        document.body.appendChild(link); link.click();
        setTimeout(function () { URL.revokeObjectURL(url); if (link.remove) link.remove(); }, 600);
      });
      toast("Progress card download ho rhi hai ");
    } catch (e) { toast("Card fail: " + (e && e.message ? e.message : "try again")); }
  }

  /* ================================================================ HOME */
  var expTask = "";
  function nextProblems(n) {
    var out = [], cur = currentStepInfo().step.step;
    var rest = [];
    SHEET.forEach(function (s) {
      s.subs.forEach(function (sub) {
        sub.problems.forEach(function (p) {
          if (state.dsa.probs[p.id]) return;
          var item = { p: p, step: s.step, sname: s.title };
          if (s.step === cur) out.push(item); else rest.push(item);
        });
      });
    });
    return out.concat(rest).slice(0, Math.max(1, n));
  }
  function dsaDaily() {
    var k = todayKey();
    if (!state.dsaAssign) state.dsaAssign = { last: "", queue: [] };
    if (state.dsaAssign.last !== k) state.dsaAssign = { last: k, queue: [] };
    var mg = milestoneGoal();
    var want = parseInt(state.dsa.dailyTarget, 10) || (mg ? mg.perDay : 0) || 2;
    if (examModeInfo().on) want = Math.min(2, want);
    if (new Date().getDay() === 0) want = Math.min(2, want); // SUNDAY = revision day — light new problems
    if (state.dsaAssign.queue.length > want) state.dsaAssign.queue = state.dsaAssign.queue.slice(0, want);
    if (new Date().getDay() === 0) {
      // Sunday: starred (tricky) problems ko priority — weak areas = revision
      state.dsaAssign.queue.sort(function (a, b) {
        var as = (state.dsa.stars || {})[a.id] ? 0 : 1, bs = (state.dsa.stars || {})[b.id] ? 0 : 1;
        return as - bs;
      });
    }
    var have = {};
    state.dsaAssign.queue.forEach(function (q) { have[q.id] = true; });
    if (state.dsaAssign.queue.length < want) {
      var cur = currentStepInfo().step.step, rest = [], pool = [];
      SHEET.forEach(function (s) {
        s.subs.forEach(function (sub) {
          sub.problems.forEach(function (p) {
            if (have[p.id]) return;
            var item = { id: p.id, p: p, step: s.step, sname: s.title };
            if (state.dsa.probs[p.id]) return;
            if (s.step === cur) pool.push(item); else rest.push(item);
          });
        });
      });
      pool = pool.concat(rest);
      var n = 0;
      while (state.dsaAssign.queue.length < want && n < pool.length) {
        state.dsaAssign.queue.push(pool[n]);
        have[pool[n].id] = true;
        n++;
      }
    }
    return state.dsaAssign.queue;
  }
  function milestoneGoal() {
    var tot = totalSolved(), MONN = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    var best = null;
    (DATA.milestones || []).forEach(function (m) {
      if (best || (m.dsa || 0) <= tot) return;
      var parts = String(m.when || "").split(" ");
      var dt = new Date(+parts[2], MONN[parts[1]] !== undefined ? MONN[parts[1]] : 0, +parts[0] || 28);
      if (isNaN(dt.getTime())) return;
      var daysLeft = Math.max(1, Math.ceil((dt.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000));
      if (daysLeft > 400) return;
      best = { target: m.dsa, when: m.when, date: dt, daysLeft: daysLeft, remaining: Math.max(0, m.dsa - tot), perDay: Math.ceil(Math.max(0, m.dsa - tot) / daysLeft) };
    });
    return best;
  }
  function navAlerts() {
    var a = {};
    var revs = dueRevisions();
    var g = milestoneGoal();
    if (new Date().getDay() === 0 && !(dayRec(todayKey()).auto || {}).sunday) a.review = "Sunday review due";
    if (revs.length) a.review = (a.review ? a.review + " · " : "") + revs.length + " revisions due";
    var dl = nextDeadline();
    if (dl && dl.days <= 3 && isEligible(dl.r.id)) a.apply = "deadline in " + dl.days + " din";
    var soon2 = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);
    var fu = (state.apps || []).filter(function (a8) { return a8.followup && a8.followup <= soon2; }).length;
    if (fu) a.tracker = (a.tracker ? a.tracker + " · " : "") + fu + " follow-up(s) due";
    if (!state.lastBackup) a.settings = "backup pending — Settings se export karo";
    var liveN = activeReminders().filter(function (r) { return isEligible(r.id) && !state.doneRem[r.id] && state.liveRem[r.id] !== false; }).length;
    if (liveN) a.apply = (a.apply ? a.apply + " · " : "") + liveN + " opportunities";
    (state.exams || []).forEach(function (ex) {
      var dd = examDays(ex.date);
      if (!ex.done && dd >= 0 && dd <= 3) a.roadmap = "EXAM in " + dd + " din!";
    });
    if (g && g.perDay > 0 && g.daysLeft <= 30) a.sheet = "aaj " + g.perDay + " problems chahiye";
    (aiDaily() || []).forEach(function (q) { if (q.date !== todayKey()) { a.aipath = "pending topics"; return; } });
    (buildDaily() || []).forEach(function (q) { if (q.date !== todayKey()) { a.projects = "build task pending"; return; } });
    return a;
  }
  function buildHow(task) {
    var HOW = {
      "GitHub repo + Vercel pe hello page deploy": "Kya karna hai: (1) github.com pe naya repo banao — naam 'a2z-tracker' (2) ek index.html file banao: sirf &lt;h1&gt;My A2Z Tracker&lt;/h1&gt; (3) Vercel.com → Add New → Project → ye repo import → Deploy (4) Live URL copy karo → repo ke About mein paste. DONE jab: browser mein URL kholo aur heading dikhe. ⏱ 30 min.",
      "HTML/CSS skeleton: header, steps grid, footer (dark theme)": " CONFUSION CLEAR: ye task tumhara APNA tracker banaana hai — AEVUM app ko samajhna NAHI hai! Ye alag portfolio project hai (repo: a2z-tracker). Kya karna hai: (1) index.html: header (title + 1-line tagline), beech mein 18 khali step cards ka grid, footer (2) style.css: dark background, light cards (3) phone mein kholo — teeno sections dikhne chahiye. ⏱ 45 min.",
      "Data model: 18 steps + problem counts (JSON file)": "Kya karna hai: (1) data.js banao — 18 objects: {step: 1, name: 'Learn the basics', total: 31} (Striver A2Z ke steps) (2) app.js mein se console.log(data) karo (3) DevTools (F12) → Console mein 18 objects dikhne chahiye. DONE jab: console mein data dikhe. ⏱ 30 min.",
      "Step cards with progress bars (done/total per step)": "Kya karna hai: (1) app.js: data se cards RENDER karo (2) har card mein progress bar: done ÷ total (3) done count localStorage se padho. DONE jab: refresh ke baad bars dikhein. ⏱ 45 min.",
      "Add-problem form + localStorage save": "Kya karna hai: (1) input box + 'Add' button (2) click pe done count +1 aur localStorage.setItem(...) (3) page refresh karo — count wahi rehna chahiye. DONE jab: refresh ke baad count same rahe. ⏱ 30 min.",
      "Overall progress hero + weekly streak counter": "Kya karna hai: (1) upar hero: total done / 455 + big % (2) streak: aaj tick kiya toh +1, miss toh reset — localStorage mein lastDate store karo. DONE jab: kal kholke streak badhe/reset ho. ⏱ 45 min.",
      "Mobile responsive + filters (all/unsolved/solved)": "Kya karna hai: (1) CSS media query: screen &lt; 600px pe grid 1 column (2) 3 filter buttons: All / Unsolved / Solved. DONE jab: phone mein sahi dikhe + filters chalein. ⏱ 45 min.",
      "README with screenshots + live link": "Kya karna hai: (1) README.md: project kya hai, live link, 2 screenshots (2) screenshot lo (Win+Shift+S) → repo mein drag. DONE jab: repo page pe README sahi dikhe. ⏱ 20 min.",
      "'Share progress' card (copy text for LinkedIn)": "Kya karna hai: (1) ek 'Share' button — click pe summary text copy (2) text: progress % + streak + link. DONE jab: copy karke paste kar sako. ⏱ 20 min.",
      "FORGE. post: 'I built my own DSA tracker'": "Kya karna hai: AEVUM app → Content → LinkedIn Post Studio → naya format ya ye line add karo: 'I built my own DSA tracker from scratch!  link'. Ek click mein post. DONE jab: LinkedIn pe live ho. ⏱ 15 min."
    };
    if (HOW[task]) return HOW[task];
    return "Is task ka chhota plan: (1) 1 line mein likho ki exact output kya dikhega (2) 25 min ka timer lagao aur shuru karo (3) VISUALLY check kiye bina done mat marko (4) atak gaye toh task ke exact words YouTube pe search karo — 90% baar koi chhota tutorial mil jaata hai. ⏱ 30-45 min.";
  }
  function topicGuide(topic, where) {
    var t = (topic || "").toLowerCase();
    if (t.indexOf("linux") >= 0 || t.indexOf("terminal") >= 0) return "45-min plan: (1) 15 min — Linux kyun: open source, servers, dev tools sab isi pe (2) 15 min — terminal kholo (Mac: Terminal, Windows: WSL ya Git Bash) aur ye commands chalao: ls, cd, mkdir, rm, pwd, touch, cat, grep, | (pipe) (3) 10 min — chmod + file permissions samjho (4) 5 min — ek line likho: 'terminal = computer se text mein baat karna'. DONE jab: ye commands bina dekhe chalao. Resource: 'Linux for Beginners' (YouTube, any 1-hour video).";
    if (t.indexOf("vs code") >= 0 || t.indexOf("vscode") >= 0) return "45-min plan: (1) 10 min — VS Code install karo + extensions: C/C++, Python (2) 20 min — ye shortcuts yaad karo: Ctrl+P (file), Ctrl+D (next select), Ctrl+/ (comment), F5 (debug), Ctrl+` (terminal) (3) 15 min — debugger: breakpoint lagao, F5 dabao, step over (F10) — variable values dekho. DONE jab: ek program pe breakpoint + step-through khud kar lo.";
    if (t.indexOf("git") >= 0) return "45-min plan: (1) 15 min — git kya hai: version control = undo ka time machine (2) 20 min — ye flow chalao: git init → add → commit → (GitHub pe repo banao) → push (3) 10 min — git status / git log padhna seekho. DONE jab: khud ka repo GitHub pe push kar do. Commands: git init, git add ., git commit -m 'msg', git remote add origin URL, git push -u origin main.";
    return "45-min plan: (1) 15 min — ye topic KYA hai: ek achhi article/video dekho (2) 15 min — ek chhota example KHUD run/write karo (copy nahi, type karo) (3) 10 min — 2 interview questions practice: 'ye kya hai?' + 'kab use karte ho?' (4) 5 min — 1-para notes yahin likho (neeche notes box hai). DONE jab: bina notes ke 2 line mein samjha sako. Stage ke resources neeche links mein hain.";
  }

  function buildDaily() {
    var k = todayKey();
    if (!state.buildAssign) state.buildAssign = { last: "", queue: [] };
    if (state.buildAssign.last !== k) {
      state.buildAssign.queue = state.buildAssign.queue.filter(function (q) { return q.date === k; });
    }
    if (new Date().getDay() === 0) {
      state.buildAssign.queue = []; // SUNDAY — FORGE rows nahi, kal se fresh
      state.buildAssign.last = k;
      return state.buildAssign.queue;
    }
    if (state.buildAssign.last === k) return state.buildAssign.queue;
    var bProj = null;
    DATA.pipeline.forEach(function (f) { if (!bProj && projStatus(f) === "active") bProj = f; });
    if (!bProj) DATA.pipeline.forEach(function (f) { if (!bProj && projStatus(f) === "upcoming") bProj = f; });
    if (!bProj) return state.buildAssign.queue;
    var assigned = state.buildAssign.queue;
    var used = {};
    assigned.forEach(function (q) { used[q.key] = true; });
    var newly = 0;
    bProj.phases.forEach(function (ph, pi) {
      ph.tasks.forEach(function (tt, ti) {
        var key = bProj.id + "-" + pi + "-" + ti;
        if (newly < 1 && !state.checks.build[key] && !used[key]) {
          assigned.push({ key: key, name: bProj.name, task: tt, date: k });
          used[key] = true;
          newly++;
        }
      });
    });
    state.buildAssign.last = k;
    return assigned;
  }
  function journeyPoints() {
    var pts = totalSolved();
    ["tracks", "skills", "cs", "resume", "edge", "build", "li"].forEach(function (lk) {
      Object.keys(state.checks[lk] || {}).forEach(function (k) { if (state.checks[lk][k]) pts++; });
    });
    return pts;
  }
  function fmtTime(s) {
    var m = Math.floor(s / 60), ss = s % 60;
    return ("0" + m).slice(-2) + ":" + ("0" + ss).slice(-2);
  }
  var timerSec = 1500, timerRunning = false, timerIv = null;
  function tickTimer() {
    if (!timerRunning) return;
    timerSec--;
    if (timerSec <= 0) {
      timerRunning = false; timerSec = 1500;
      if (timerIv) { clearInterval(timerIv); timerIv = null; }
      var trec = dayRec(todayKey());
      trec.hours = (parseFloat(trec.hours) || 0) + 0.4;
      save();
      toast("25 min FOCUS done! 0.4h study hours auto-log ho gaye. Break lo!");
    }
    var el = document.getElementById("timerDisp");
    if (el) el.textContent = fmtTime(timerSec);
  }
  function aiDaily() {
    var k = todayKey();
    if (!state.aiAssign) state.aiAssign = { last: "", queue: [] };
    if (state.aiAssign.last !== k) {
      state.aiAssign.queue = state.aiAssign.queue.filter(function (q) { return q.date === k; });
    }
    if (new Date().getDay() === 0) {
      state.aiAssign.queue = []; // SUNDAY — AI PATH rows nahi, sirf revision
      state.aiAssign.last = k;
      return state.aiAssign.queue;
    }
    if (state.aiAssign.last === k) return state.aiAssign.queue;
    var queue = state.aiAssign.queue, used = {};
    queue.forEach(function (q) { used[q.key] = true; });
    var c = curYM(), added = 0;
    var order = [];
    DATA.aipath.forEach(function (s, si) {
      order.push({ s: s, si: si, rank: (s.from <= c && c <= s.to) ? 0 : 1 });
    });
    order.sort(function (a, b) { return a.rank - b.rank; });
    order.forEach(function (o) {
      o.s.groups.forEach(function (g, gi) {
        g.topics.forEach(function (tt, ti) {
          var key = "ap-" + o.si + "-" + gi + "-" + ti;
          if (added < 1 && !state.checks.tracks[key] && !used[key]) {
            queue.push({ key: key, topic: tt, where: "Stage " + o.s.no + " · " + g.title, date: k });
            used[key] = true; added++;
          }
        });
      });
    });
    state.aiAssign.last = k;
    return queue;
  }
  var openStep = 1;
  function renderHome() {
    var k = todayKey(), rec = dayRec(k);
    var today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
    var exm = examModeInfo();
    var mg = milestoneGoal();

    /* ---------- task engine (unchanged sources) ---------- */
    var act = activeReminders().filter(function (r) { return isEligible(r.id) && !state.doneRem[r.id]; });
    var needsCheck = [], confirmed = [], notLive = [];
    act.forEach(function (rr) {
      var lv = state.liveRem[rr.id];
      var isApp = rr.type === "APPLY" || rr.type === "HACKATHON";
      if (isApp && lv === false) notLive.push(rr);
      else if (isApp && lv !== true) needsCheck.push(rr);
      else confirmed.push(rr);
    });
    var bQueue = buildDaily(), aiQ = aiDaily(), dsaQ = dsaDaily();
    var aiCap = exm.on ? 1 : 3, bCap = exm.on ? 1 : 3;
    var isSunday = new Date().getDay() === 0;
    var revs = dueRevisions();

    /* ---------- minimal header: greeting + links + one alert line ---------- */
    var h = "";
    var exAlerts = (state.exams || []).filter(function (ex) { return !ex.done && examDays(ex.date) >= 0 && examDays(ex.date) <= 3; });
    var exm = examModeInfo();
    var sk = streak();
    var mgTop = milestoneGoal();
    h += '<div class="brand-line"><svg class="ribbon-ink" viewBox="0 0 120 66" style="width:38px;height:21px" aria-hidden="true"><path d="M60 33C48 13 25 13 25 33s23 20 35 0 35-20 35 0-23 20-35 0z" fill="none" stroke="#2F3957" stroke-width="11" stroke-linecap="round" transform="translate(3,3)"/><path d="M60 33C48 13 25 13 25 33s23 20 35 0 35-20 35 0-23 20-35 0z" fill="none" stroke="#D9A5AD" stroke-width="11" stroke-linecap="round"/></svg>';
    h += '<span class="brand-word">AEVUM<span class="lux-dot">.</span></span><span class="brand-tag">ENDLESS BY DESIGN &#8734;</span></div>';
    h += '<div class="greet-min"><span class="gm-main">' + esc(greet()) + ", " + esc((state.profile || {}).name || "Vanshika") + '</span>';
    h += '<span class="gm-stats">' + esc(today) + " &#8734; streak <b>" + sk + "</b> &#183; <b>" + totalSolved() + "</b>/455 &#183; W" + planWeek() + "</span></div>";
    var curPhase = DATA.journey.filter(function (j) { return j.id === state.journey.phase; })[0] || DATA.journey[0];
    h += '<div class="alert-line">&#128205; <b>' + esc(curPhase.phase) + '</b> — ' + esc(curPhase.goal) + ' <a href="#/journey" style="float:right">poora roadmap &#8594;</a></div>';
    h += '<div class="mini-links"><a href="#/sheet">DSA</a> &#183; <a href="#/interviewkit">Interviews</a> &#183; <a href="#/apply">Opportunities</a> &#8734; <a href="#/tracker">Applications</a> &#8734; <a href="#/copilot">Copilot</a></div>';
    if (exm.on) h += '<div class="alert-line">&#128218; Exam mode — ' + esc((exm.exams[0] || {}).name || "papers") + " paas hai, halka load</div>";
    exAlerts.forEach(function (ex) {
      var ddx = examDays(ex.date);
      h += '<div class="alert-line red">&#9888;&#65039; ' + esc(ex.name) + (ddx === 0 ? " — AAJ!" : " — " + ddx + " din") + (ex.syl ? " &#183; " + esc(ex.syl) : "") + "</div>";
    });
    if (isSunday) h += '<div class="alert-line">&#9728;&#65039; Sunday = revision + backlog day</div>';

    /* ---------- TODAY'S FOCUS ---------- */
    function frow(o) {
      var attrs = o.act ? ' data-action="' + o.act + '" ' + (o.k || "") : "";
      return '<div class="frow' + (o.done ? " done" : "") + (o.pending ? " pending" : "") + '"' + attrs + '>' +
        '<span class="fcheck">' + (o.done ? "&#10003;" : "") + "</span>" +
        '<span class="ftxt"><b>' + o.title + "</b><span class=\"fmeta\">" +
        (o.chip ? '<span class="fchip">' + o.chip + "</span>" : "") +
        (o.time ? '<span class="ftime">&#9201; ' + o.time + "</span>" : "") +
        (o.link ? '<a class="fmini" href="' + o.link + '">kholo &#8594;</a>' : "") +
        "</span></span>" + (o.right || "") + "</div>";
    }
    var rows = [], doneN = 0;
    function push(o) { rows.push(o); if (o.done) doneN++; }

    var showQ = isSunday ? dsaQ.filter(function (tp) { return (state.dsa.stars || {})[tp.id]; }) : dsaQ.slice(0, 3);
    var hiddenQ = isSunday ? 0 : Math.max(0, dsaQ.length - 3);
    showQ.forEach(function (tp) {
      push({ done: !!state.dsa.probs[tp.id], act: "probcheck", k: 'data-id="' + esc(tp.id) + '"', title: esc(tp.p.t), chip: isSunday ? "REVISION · STARRED" : "PROBLEM", time: "~25 min", link: "#/sheet" });
    });
    if (hiddenQ) h += '<div class="sub">+' + hiddenQ + " aur problems queue mein hain — ye khatam karo, apne aap aage se aayengi.</div>";
    h += '<div class="row" style="margin-top:8px"><div class="field" style="flex:1"><label>Aaj kitni problems solve karni hain?</label><input data-path="dsa.dailyTarget" value="' + esc(state.dsa.dailyTarget || (mgTop ? mgTop.perDay : 2)) + '" placeholder="auto" inputmode="numeric"></div></div>';
    aiQ.slice(0, aiCap).forEach(function (q) {
      var exk2 = "exp-ai-" + q.key;
      push({ done: false, pending: q.date !== todayKey(), act: "aitick", k: 'data-key="' + esc(q.key) + '"', title: esc(q.topic), chip: "AI PATH", time: "~45 min", link: "#/aipath",
        right: '<span class="fbtn" data-action="taskexp" data-key="' + exk2 + '">' + (expTask === exk2 ? "&#9650; Band" : "Kaise?") + "</span>",
        expAfter: expTask === exk2 ? '<div class="taskexp">' + esc(topicGuide(q.topic, q.where)) + '<br><b>&#10003; tick = AI PATH page mein bhi auto-tick + revision schedule.</b></div>' : "" });
    });
    bQueue.slice(0, bCap).forEach(function (q) {
      var exk3 = "exp-b-" + q.key;
      push({ done: false, pending: q.date !== todayKey(), act: "buildtask", k: 'data-key="' + esc(q.key) + '"', title: esc(q.task), chip: "FORGE", time: "~40 min", link: "#/projects",
        right: '<span class="fbtn" data-action="taskexp" data-key="' + exk3 + '">' + (expTask === exk3 ? "&#9650; Band" : "Kaise?") + "</span>",
        expAfter: expTask === exk3 ? '<div class="taskexp">' + buildHow(q.task) + "</div>" : "" });
    });
    if (!isSunday) {
      push({ done: !!rec.auto.career, act: "task", k: 'data-k="career"', title: confirmed.length ? "Apply / track " + confirmed.length + " live opportunities" : "Networking: 1 connect + 1 DM", chip: "CAREER", time: "~20 min", link: "#/apply" });
      push({ done: !!rec.auto.mad, act: "task", k: 'data-k="mad"', title: "LOOP. post + 1 connect + 1 problem explain", chip: "DRIFT", time: "~10 min", link: "#/ppo" });
    }
    if (isSunday) push({ done: !!rec.auto.sunday, act: "task", k: 'data-k="sunday"', title: "GitHub weekly push + Review + content plan", chip: "SUNDAY", time: "~60 min", link: "#/review" });
    revs.slice(0, isSunday ? 5 : 3).forEach(function (r2) {
      push({ done: false, act: "revdone", k: 'data-key="' + esc(r2.key) + '"', title: "Review: " + esc(r2.r.label), chip: "REVIEW", time: "~5 min", link: "#/review",
        right: '<span class="fbtn" data-action="revforget" data-key="' + esc(r2.key) + '">Nahi yaad</span>' });
    });
    (rec.custom || []).forEach(function (ct, ci2) {
      push({ done: !!ct.done, act: "ctask", k: 'data-i="' + ci2 + '"', title: esc(ct.text), chip: "MY TASK", time: "",
        right: '<span class="fbtn" data-action="deltask" data-i="' + ci2 + '">&#10005;</span>' });
    });
    confirmed.slice(0, 3).forEach(function (rr) {
      push({ done: false, act: "remdone", k: 'data-id="' + esc(rr.id) + '"', title: esc(rr.task), chip: esc(rr.type), time: "by " + esc(rr.to),
        right: rr.link ? '<span class="fbtn" data-action="openlink" data-url="' + esc(rr.link) + '">Open</span>' : "" });
    });

    var pct = rows.length ? Math.round(doneN / rows.length * 100) : 0;
    h += '<div class="card focus-card"><div class="fc-head"><div class="grow">';
    h += '<div class="fc-title">Today&#8217;s focus</div>';
    h += '<div class="fc-sub">' + doneN + " of " + rows.length + " tasks complete" + (mgTop ? " &#183; &#127919; aaj " + mgTop.perDay + " problems chahiye (" + mgTop.target + " by " + esc(mgTop.when) + ")" : "") + "</div></div>";
    h += '<div class="ring" style="--p:' + pct + '"><span>' + doneN + "/" + rows.length + "</span></div></div>";
    rows.forEach(function (o) {
      if (o.htmlOnly) return;
      h += frow(o);
      if (o.expAfter) h += o.expAfter;
    });
    h += '<div class="fc-foot">';
    h += '<button class="btn small primary" data-action="timertoggle"><span id="timerDisp">' + fmtTime(timerSec) + "</span> &#183; " + (timerRunning ? "Pause" : "Focus") + "</button>";
    h += '<button class="btn small ghost" data-action="timerreset">Reset</button>';
    h += '<button class="btn small ' + (dayFrozen(k) ? "primary" : "ghost") + '" data-action="freeze">' + (dayFrozen(k) ? "Rest day ON" : "Rest day?") + "</button>";
    h += '<input class="win-input mini" data-path="daily.' + k + '.win" value="' + esc(rec.win) + '" placeholder="Aaj ka 1% win...">';
    h += '<input class="mini-in" data-path="daily.' + k + '.hours" value="' + esc(rec.hours || "") + '" placeholder="hours">';
    h += "</div>";
    h += '<div class="fc-add"><input id="newTask" class="mini-in wide" placeholder="Add another task..."><button class="btn small ghost" data-action="addtask">+ Add task</button></div>';
    if ((needsCheck.length + notLive.length) > 0) {
      h += '<details><summary class="tgroup" style="cursor:pointer">EXPECTED OPPORTUNITIES &#183; ' + (needsCheck.length + notLive.length) + " (auto-check chal rha hai)</summary><div class='details-body'>";
      needsCheck.concat(notLive).forEach(function (rr) {
        h += '<div class="task" style="opacity:.6" data-action="remdone" data-id="' + esc(rr.id) + '">';
        h += '<div class="box"></div><div class="txt"><b class="tagline">' + esc(rr.type) + " &#183; ABHI LIVE NAHI</b>" + esc(rr.task) + "</div></div>";
      });
      h += "</div></details>";
    }
    h += "</div>";

    h += '<div class="sig">&#8734; endless by design</div>';
    document.getElementById("page-home").innerHTML = h;
    save();
  }

  function renderSheet() {
    var solved = totalSolved(), tot = 0;
    SHEET.forEach(function (s) { s.subs.forEach(function (sub) { tot += sub.problems.length; }); });
    var dc = diffCounts();

    var h = head("loop. · a2z", "Sheet <span class='accent'>455</span>.", "Tumhari apni sheet — TUF style. Tap problem = done. B/Y/LC/G/C/TUF chips = links.");

    /* Interview Sprint */
    h += '<div class="card"><div class="card-title"><h2>Interview Sprint</h2><span class="tag">random · timer · self-rate</span></div>';
    h += '<div class="sub">Ek random problem · 15 min timer · khud rate karo. "Got it" = sheet mein tick + revision auto-schedule.</div>';
    var sp = state.sprint, spP = sp.cur ? sprintProblem(sp.cur) : null;
    if (spP) {
      var lvl = spP.p.d === "H" ? "Hard" : spP.p.d === "M" ? "Medium" : "Easy";
      h += '<div class="item" style="margin-top:8px"><div class="grow"><div class="m">' + esc(spP.step) + " · " + lvl + "</div>";
      h += '<div class="t">' + esc(spP.p.t) + "</div></div>";
      h += '<span class="badge amber" id="sprintClock">15:00</span></div>';
      h += '<div class="row" style="margin-top:8px">';
      h += '<button class="btn small primary" data-action="sprintstart">Timer start / pause</button>';
      h += '<button class="btn small ghost" data-action="sprintreset">Reset</button>';
      h += '<button class="btn small primary" data-action="sprintrate" data-r="got">Got it </button>';
      h += '<button class="btn small ghost" data-action="sprintrate" data-r="miss">Missed </button></div>';
    } else {
      h += '<div class="row" style="margin-top:8px"><button class="btn small primary" data-action="sprintpick"> Naya sprint problem</button></div>';
    }
    h += '<div class="sub" style="margin-top:8px">Sprints: ' + (sp.n || 0) + " · Got: " + (sp.got || 0) + " · Missed: " + (sp.miss || 0) + " · Success rate: " + (sp.n ? Math.round((sp.got / sp.n) * 100) : 0) + "%</div>";
    h += "</div>";

    h += '<div class="hero"><div class="big">' + solved + ' <span class="accent">/ ' + tot + "</span></div>";
    h += '<div class="bar" style="margin-top:12px"><i style="width:' + Math.round((solved / Math.max(1, tot)) * 100) + '%"></i></div>';
    h += '<div class="row" style="margin-top:12px">';
    h += '<span class="badge green">E ' + dc.sE + "/" + dc.E + "</span>";
    h += '<span class="badge amber">M ' + dc.sM + "/" + dc.M + "</span>";
    h += '<span class="badge red">H ' + dc.sH + "/" + dc.H + "</span>";
    h += '<button class="btn small primary" data-action="prob" data-d="1">+1</button>';
    h += '<button class="btn small ghost" data-action="contest">Contest +1</button>';
    h += '<span class="badge amber">contests: ' + state.dsa.contests + "</span></div></div>";

    h += '<div class="row" style="margin-top:10px"><button class="btn small ghost" data-action="dsaexport">&#11015;&#65039; Export DSA progress</button>';
    h += '<span class="sub">Statuses, metadata, solved dates, revisions — sab ka backup (migration-safe).</span></div>';
    h += '<div class="field" style="margin-top:16px"><label>Search problems (455 mein se)</label><input id="sheetSearch" data-search="1" placeholder="e.g. kadane, LRU, dijkstra, palindrome..." value="' + esc(searchQ) + '"></div>';
    h += filterChips();

    var cur = null;
    DATA.dsaSteps.forEach(function (s) { if ((state.dsa.steps || {})[s.step] === "In progress") cur = s; });
    if (cur) {
      h += '<div class="card focus"><div class="card-title"><h2>Current focus</h2><span class="tag">Step ' + cur.step + "</span></div>";
      h += '<div class="t big-t">' + esc(cur.name) + ' <span class="badge amber">' + stepProgress(cur.step) + "</span></div>";
      h += '<div class="d">' + esc(cur.topics) + "</div></div>";
    }

    h += '<div class="card"><div class="card-title"><h2>18 steps</h2><span class="tag">tap = sub-problems</span></div>';
    var shownSteps = 0;
    for (var i = 0; i < DATA.dsaSteps.length; i++) {
      var st = DATA.dsaSteps[i], val = (state.dsa.steps || {})[st.step] || "";
      var open = openStep === st.step;
      if (searchQ) {
        var hasMatch = false, sdChk = SHEET_BY_STEP[st.step];
        if (sdChk) sdChk.subs.forEach(function (sub) { sub.problems.forEach(function (p) {
          if (p.t.toLowerCase().indexOf(searchQ.toLowerCase()) >= 0) {
            var onChk = !!state.dsa.probs[p.id];
            if (!(sheetFilter === "unsolved" && onChk) && !(sheetFilter === "solved" && !onChk)) hasMatch = true;
          }
        }); });
        if (!hasMatch) continue;
        open = true;
      }
      shownSteps++;
      h += '<div class="item step-item' + (val === "Done" || val === "Revised" ? " done" : "") + '" data-action="stepopen" data-step="' + st.step + '">';
      h += '<div class="grow"><div class="m">STEP ' + st.step + " · " + esc(st.target) + "</div>";
      h += '<div class="t">' + esc(st.name) + ' <span class="badge amber">' + stepProgress(st.step) + "</span></div></div>";
      h += '<select data-path="dsa.steps.' + st.step + '" data-rerender="1">';
      ["", "Learning", "In progress", "Done", "Revised"].forEach(function (o) {
        h += '<option value="' + o + '"' + (val === o ? " selected" : "") + ">" + (o || "—") + "</option>";
      });
      h += "</select>";
      h += '<span class="chev">' + (open ? "&#9652;" : "&#9662;") + "</span></div>";
      if (open) {
        var sd = SHEET_BY_STEP[st.step];
        if (sd) {
          h += '<div class="subs"><div class="m">SUB-PROBLEMS · ' + esc(st.name) + " · " + stepProgress(st.step) + " done</div>";
          sd.subs.forEach(function (sub) { h += probRows(sub, sheetFilter); });
          h += '<div class="row" style="margin-top:12px">';
          h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(DATA.sheet.url) + '">Original sheet &#8599;</span></div></div>';
        }
      }
    }
    h += "</div>";

    if (searchQ && !shownSteps) {
      h += '<div class="card"><div class="sub"><b>"' + esc(searchQ) + '"</b> ke liye kuch nahi mila. Note: search problem TITLES mein hota hai (e.g. "LRU", "merge", "inversion", "palindrome") — topic words nahi.</div></div>';
    }

    h += "<details><summary>Milestones</summary><div class='details-body'><table><tr><th>When</th><th>DSA</th><th>Proof</th></tr>";
    DATA.milestones.forEach(function (m) {
      h += "<tr><td class='mono'>" + esc(m.when) + "</td><td class='mono'><b>" + m.dsa + "</b></td><td class='dim'>" + (state.dsa.total >= m.dsa ? "&#10003; " : "") + esc(m.other) + "</td></tr>";
    });
    h += "</table></div></details>";

    document.getElementById("page-sheet").innerHTML = h;
    save();
  }

  /* ================================================================ SKILLS */
  function renderSkills() {
    var totalDone = 0, totalItems = 0;
    var h = head("learn · skills", "Skills <span class='accent'>tracker</span>.", "DSA se aage ka poora plan — KAB seekhna hai, KAISE, aur PROOF kya hoga.");

    DATA.skills.forEach(function (tr, ti) {
      var d = 0;
      tr.items.forEach(function (it, ii) { if (state.checks.skills[ti + "-" + ii]) d++; });
      totalDone += d; totalItems += tr.items.length;
      h += '<div class="card"><div class="card-title"><h2>' + esc(tr.track) + '</h2><span class="tag">' + d + "/" + tr.items.length + "</span></div>";
      h += '<div class="bar green"><i style="width:' + Math.round((d / tr.items.length) * 100) + '%"></i></div>';
      tr.items.forEach(function (it, ii) {
        var key = ti + "-" + ii, on = !!state.checks.skills[key];
        h += '<div class="item' + (on ? " done" : "") + '">';
        h += '<div class="check' + (on ? " on" : "") + '" data-action="skillcheck" data-key="' + key + '">' + (on ? "&#10003;" : "") + "</div>";
        h += '<div class="grow"><div class="m">' + esc(it.from) + (it.to && it.to !== it.from ? " -> " + esc(it.to) : "") + "</div>";
        h += '<div class="t' + (on ? " done" : "") + '">' + esc(it.t) + '</div><div class="d">' + esc(it.res) + "</div>";
        if (it.how) h += '<div class="d"><b>Kaise:</b> ' + esc(it.how) + "</div>";
        if (it.proof) h += '<div class="d amber">&#10003; PROOF: ' + esc(it.proof) + "</div>";
        h += "</div>";
        if (it.url) h += '<span class="lchip" data-action="openlink" data-url="' + esc(it.url) + '">OPEN</span>';
        h += "</div>";
      });
      h += "</div>";
    });

    h += '<div class="hero"><div class="big">Total: <span class="accent">' + totalDone + "/" + totalItems + "</span></div>";
    h += '<div class="bar" style="margin-top:12px"><i style="width:' + Math.round((totalDone / Math.max(1, totalItems)) * 100) + '%"></i></div>';
    h += '<div class="sub">Sirf DSA se placement nahi hoti — CS core ~30% interviews, projects se shortlist, communication se offer.</div></div>';

    document.getElementById("page-skills").innerHTML = h;
    save();
  }

  /* ================================================================ PROJECTS */
  function projStats(f) {
    var total = 0, done = 0;
    f.phases.forEach(function (ph, pi) {
      ph.tasks.forEach(function (t, ti) {
        total++;
        if (state.checks.build[f.id + "-" + pi + "-" + ti]) done++;
      });
    });
    return { total: total, done: done };
  }
  function projStatus(f) {
    var s = projStats(f);
    if (s.done === s.total && s.total > 0) return "done";
    var c = curYM();
    if (f.from <= c && c <= f.to) return "active";
    if (c < f.from) return "upcoming";
    return "later";
  }
  function renderProjects() {
    var h = head("build. · pipeline", "Projects <span class='accent'>pipeline</span>.",
      "Hamesha kuch ban raha hota hai — Dec 2026 se Jun 2028 tak kabhi gap nahi. Har project ka A-to-Z plan neeche, tick karte jao.");

    /* ABHI BANAO — active ya next project */
    var active = null, next = null;
    DATA.pipeline.forEach(function (f) {
      var st = projStatus(f);
      if (!active && st === "active") active = f;
      if (!next && st === "upcoming") next = f;
    });
    var focus = active || next;
    if (focus) {
      var fs = projStats(focus);
      var nextTask = null;
      focus.phases.forEach(function (ph, pi) {
        if (nextTask) return;
        ph.tasks.forEach(function (t, ti) {
          if (!nextTask && !state.checks.build[focus.id + "-" + pi + "-" + ti]) nextTask = t;
        });
      });
      h += '<div class="hero"><div class="m">' + (active ? "ABHI BANAO" : "AGLA PROJECT") + " · " + esc(focus.from) + " -> " + esc(focus.to) + "</div>";
      h += '<div class="big" style="margin-top:8px">' + esc(focus.name) + "</div>";
      h += '<div class="sub">' + esc(focus.pitch) + "</div>";
      h += '<div class="bar green" style="margin-top:14px"><i style="width:' + Math.round((fs.done / Math.max(1, fs.total)) * 100) + '%"></i></div>';
      h += '<div class="row" style="margin-top:10px"><span class="badge amber">' + fs.done + "/" + fs.total + ' tasks</span><span class="badge green">' + esc(focus.tag) + "</span></div>";
      if (nextTask) h += '<div class="sub"><b>Next task:</b> ' + esc(nextTask) + "</div>";
      h += "</div>";
    }

    /* POORA PIPELINE — har project ka A-to-Z plan */
    var flaggedNext = false;
    DATA.pipeline.forEach(function (f) {
      var st = projStatus(f), fs = projStats(f);
      if (st === "upcoming" && !flaggedNext) { st = "next"; flaggedNext = true; }
      var badge = st === "active" ? '<span class="badge amber">ACTIVE</span>'
        : st === "next" ? '<span class="badge green">NEXT</span>'
        : st === "done" ? '<span class="badge green">DONE</span>'
        : '<span class="badge">LATER</span>';
      h += "<details" + (st === "active" || st === "next" ? " open" : "") + "><summary>" + esc(f.name) + " · " + fs.done + "/" + fs.total + "</summary><div class='details-body'>";
      h += '<div class="row" style="justify-content:space-between">';
      h += '<div class="grow"><div class="m">' + esc(f.from) + " -> " + esc(f.to) + " · " + esc(f.stack) + "</div>";
      h += '<div class="t">' + esc(f.name) + ' <span class="badge amber">' + esc(f.tag) + "</span></div>";
      h += '<div class="d">' + esc(f.pitch) + "</div>";
      h += '<div class="d amber">' + esc(f.why) + "</div></div>" + badge + "</div>";
      h += '<div class="bar green" style="margin-top:12px"><i style="width:' + Math.round((fs.done / Math.max(1, fs.total)) * 100) + '%"></i></div>';
      f.phases.forEach(function (ph, pi) {
        h += '<div class="tgroup">' + esc(ph.ph) + "</div>";
        ph.tasks.forEach(function (t, ti) {
          var key = f.id + "-" + pi + "-" + ti, on = !!state.checks.build[key];
          h += '<div class="item' + (on ? " done" : "") + '">';
          h += '<div class="check' + (on ? " on" : "") + '" data-action="buildcheck" data-key="' + key + '">' + (on ? "&#10003;" : "") + "</div>";
          h += '<div class="grow"><div class="t' + (on ? " done" : "") + '">' + esc(t) + "</div></div></div>";
        });
      });
      h += "</div></details>";
    });

    h += "<details><summary>Quality bar — flagship kya hota hai</summary><div class='details-body'>";
    DATA.bar.forEach(function (b) {
      h += '<div class="item"><div class="grow"><div class="d">' + esc(b) + "</div></div></div>";
    });
    h += "</div></details>";

    h += '<div class="card"><div class="card-title"><h2>Blueprints — alternates</h2></div>';
    DATA.flagship.forEach(function (f) {
      h += '<div class="item"><div class="grow"><div class="m">' + esc(f.win) + "</div>";
      h += '<div class="t">' + esc(f.name) + "</div>";
      h += '<div class="d">' + esc(f.pitch) + "</div>";
      h += '<div class="d"><b>Hard core:</b> ' + esc(f.hard) + "</div></div>";
      if (f.chosen) h += '<span class="badge amber">IN PIPELINE</span>';
      else if (f.hot) h += '<span class="badge amber">PICK</span>';
      h += "</div>";
    });
    h += "</div>";

    document.getElementById("page-projects").innerHTML = h;
    save();
  }

  /* ================================================================ PLAN */
  function renderPlan() {
    var ml = monthLabel(), wi = weekIndex();
    var h = head("plan · long game", "Plan <span class='accent'>system</span>.", "Snapshot weekly bharo (Review tab mein jaake), month plan mahine mein ek baar dekho.");

    h += '<div class="card"><div class="card-title"><h2>Is hafte ka plan</h2><span class="tag">W' + wi + " &#183; " + esc(weekDates(wi - 1)) + " (auto)</span></div>";
    h += '<div class="field"><label>DSA topic</label><input data-path="week.snap.dsa" value="' + esc(state.week.snap.dsa) + '"></div>';
    h += '<div class="grid2">';
    h += '<div class="field"><label>Problems target</label><input data-path="week.snap.target" value="' + esc(state.week.snap.target) + '"></div>';
    h += '<div class="field"><label>#1 Goal</label><input data-path="week.snap.career" value="' + esc(state.week.snap.career) + '"></div></div>';
    h += '<div class="field"><label>Build task</label><input data-path="week.snap.dev" value="' + esc(state.week.snap.dev) + '"></div>';
    h += '<div class="field"><label>AEVUM content plan</label><input data-path="week.snap.mad" value="' + esc(state.week.snap.mad) + '"></div>';
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Month plan</h2><span class="tag">now: ' + esc(ml) + "</span></div>";
    h += "<table><tr><th>Month</th><th>Focus</th><th>Status</th></tr>";
    for (var m = 0; m < DATA.months.length; m++) {
      var row = DATA.months[m], isNow = row.m === ml;
      h += "<tr" + (isNow ? ' class="now"' : "") + "><td class='mono'>" + esc(row.m) + "</td>";
      h += "<td><b>" + esc(row.dsa) + "</b><br><span class='dim'>" + esc(row.career) + "</span></td>";
      h += '<td><select data-path="months.' + esc(row.m) + '" data-rerender="1">';
      var stt = (state.months || {})[row.m] || "";
      ["", "On track", "Partial", "Missed"].forEach(function (o) {
        h += '<option value="' + o + '"' + (stt === o ? " selected" : "") + ">" + (o || "—") + "</option>";
      });
      h += "</select></td></tr>";
    }
    h += "</table></div>";

    h += '<div class="card"><div class="card-title"><h2>All 82 weeks &#183; Dec 2026 -> Graduation</h2><span class="tag">now: W' + wi + "</span></div>";
    for (var w = 0; w < DATA.weeks.length; w++) {
      var wk = DATA.weeks[w], done = (state.weeksDone || {})[wk.w];
      h += '<div class="item' + (done ? " done" : "") + '">';
      h += '<div class="check' + (done ? " on" : "") + '" data-action="weekdone" data-w="' + wk.w + '">' + (done ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="m">' + esc(wk.w) + " · " + esc(wk.w.charAt(0) === "W" ? weekDates(w) : wk.dates) + (w + 1 === wi ? ' <span class="now-tag">NOW</span>' : "") + "</div>";
      h += '<div class="t' + (done ? " done" : "") + '">' + esc(wk.dsa) + "</div>";
      h += '<div class="d">' + esc(wk.dev) + " · " + esc(wk.career) + "</div></div>";
      h += '<span class="badge amber">' + (wk.probs || "-") + "p</span></div>";
    }
    h += "</div>";

    document.getElementById("page-plan").innerHTML = h;
    save();
  }

  /* ================================================================ REVIEW */
  var contribMode = "365";
  function contribGrid() {
    var end = new Date(); end.setHours(0, 0, 0, 0);
    var start = new Date(end);
    if (contribMode === "365") {
      start.setDate(start.getDate() - 363);
      start.setDate(start.getDate() - start.getDay());
    } else {
      start = new Date(+contribMode, 0, 1);
      start.setDate(start.getDate() - start.getDay());
      var yEnd = new Date(+contribMode, 11, 31);
      end = yEnd < new Date() ? yEnd : new Date();
      end.setHours(0, 0, 0, 0);
    }
    var days = [], total = 0, activeN = 0, bestRun = 0, run = 0;
    var todayK = keyOf(new Date());
    for (var d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      var k = keyOf(d), rec = state.daily[k], n = 0, lvl = 0;
      if (rec) {
        n = (rec.probs || 0);
        if (rec.auto) ["dsa", "build", "career", "mad", "ai"].forEach(function (x) { if (rec.auto[x]) n++; });
        total += n;
      }
      if (n > 0) lvl = 1;
      if (n >= 3) lvl = 2;
      if (n >= 5) lvl = 3;
      if (n >= 8) lvl = 4;
      if (n > 0) { activeN++; run++; if (run > bestRun) bestRun = run; }
      else run = 0;
      days.push({ k: k, lvl: lvl, n: n, dom: d.getDate(), month: d.getMonth() });
    }
    var cols = [];
    for (var i = 0; i < days.length; i += 7) cols.push(days.slice(i, i + 7));
    var h = '<div class="calwrap"><div class="calrow"><div class="callabs"><span></span>';
    ["Mon", "Wed", "Fri"].forEach(function (lab) { h += '<span class="callab">' + lab + "</span>"; });
    h += '<span></span></div><div class="cal">';
    cols.forEach(function (col) {
      var mlab = "";
      col.forEach(function (c) { if (c.dom === 1 && !mlab) mlab = MON[c.month]; });
      h += '<div class="calcol"><div class="calmlab">' + esc(mlab) + "</div>";
      for (var r = 0; r < 7; r++) {
        var c2 = col[r];
        if (c2) h += '<div class="calcell l' + c2.lvl + (c2.k === todayK ? " today" : "") + '" title="' + esc(c2.k) + " &#183; " + (c2.n ? c2.n + " points" : "rest") + '"></div>';
        else h += '<div class="calcell empty"></div>';
      }
      h += "</div>";
    });
    h += '</div></div>';
    h += '<div class="calstats">';
    h += '<div class="cstat"><b>' + activeN + "</b><span>active days</span></div>";
    h += '<div class="cstat"><b>' + bestRun + "</b><span>longest streak</span></div>";
    h += '<div class="cstat"><b>' + total + "</b><span>activity points</span></div>";
    h += '<div class="cstat"><b>' + (contribMode === "365" ? "365d" : contribMode) + "</b><span>window</span></div>";
    h += "</div>";
    h += '<div class="callegend"><span class="calleg">Less <i class="calcell l0"></i><i class="calcell l1"></i><i class="calcell l2"></i><i class="calcell l3"></i><i class="calcell l4"></i> More</span>';
    h += '<span class="calscale">0 &#183; 1-2 &#183; 3-4 &#183; 5-7 &#183; 8+ pts/day</span></div>';
    h += "</div>";
    return h;
  }
  function renderReview() {
    var st = weekStats();
    var target = parseInt(state.week.snap.target, 10) || 10;
    var score = Math.round(Math.min(1, st.probs / Math.max(1, target)) * 30 +
      (st.tasksTot ? st.tasksDone / st.tasksTot : 0) * 30 +
      Math.min(1, st.posts / 2) * 20 +
      (st.apps > 0 ? 20 : 0));
    var grade = score >= 80 ? "A — on fire!" : score >= 60 ? "B — solid week" : score >= 40 ? "C — thoda push karo" : "D — fresh start karo";

    var h = head("drift. · sunday ritual", "Week <span class='accent'>review</span>.", "3 hisse: (1) numbers khud aa jayenge (2) app bataayegi kahan ho (3) tum 2 min mein apni baat likho. Bas.");

    /* Sunday ritual — explicit tick, bell auto-clears */
    var sunDone = !!((dayRec(todayKey()).auto || {}).sunday);
    h += '<div class="card tight' + (sunDone ? " done" : "") + '"><div class="row" style="justify-content:space-between"><div class="grow">';
    h += '<div class="m">SUNDAY RITUAL &#183; ye teen step</div>';
    h += '<div class="d">1. Neeche week score + feedback padho &#183; 2. Review questions fill karo &#183; 3. Flashcards ka ek round karo</div>';
    h += "</div>";
    if (sunDone) {
      h += '<span class="badge green">&#10003; DONE — bell se hat gaya</span></div>';
    } else {
      h += '<button class="btn primary" data-action="sundaydone">&#10003; Sunday ritual done</button></div>';
    }
    h += "</div>";

    /* INSIGHTS — flagship analytics engine (pace projection + trend + weak radar) */
    var ps = paceStats();
    h += '<div class="card"><div class="card-title"><h2>Insights</h2><span class="tag">pace · trend · radar</span></div>';
    h += '<div class="hero"><div class="big">' + ps.avg.toFixed(1) + ' <span class="accent">problems/day</span></div>';
    h += '<div class="sub">14-day average · Trend: ' + ps.trend + " · last 7 din: <b>" + ps.s7 + "</b> vs pehle ke 7: <b>" + ps.p7 + "</b> · 30-din consistency: <b>" + ps.consistency + "%</b></div></div>";
    var dc = dsaCounts();
    h += '<div class="item"><div class="grow"><div class="t">&#128202; DSA counting definitions (clear hai)</div>';
    h += '<div class="d"><b>Assisted ' + dc.withHelp + "</b> &#183; <b>Independent " + dc.independentN + "</b> (kabhi independent solve hua — history preserved) &#183; <b>Revision-pending " + dc.revise + "</b> &#183; <b>Mastered " + dc.mastered + "</b> (independent + revised) &#183; Solved total " + dc.solved + " = assisted + independent + revise + mastered &#183; baaki " + dc.attempted + " attempted, " + dc.notStarted + " not started</div></div></div>";
    h += '<div class="item"><div class="grow"><div class="t"> Pace projection (linear model)</div>';
    h += '<div class="d">Abhi ke pace (' + ps.avg.toFixed(1) + "/din) pe baaki <b>" + ps.remaining + " problems</b> ≈ " + (ps.etaDays ? "<b>" + ps.etaDays + " din</b>" : "—") + (ps.eta ? " → A2Z complete: <b>" + ps.eta + "</b>" : " — pace zero hai, 1 problem se shuru karo") + "</div></div></div>";
    h += '<div class="tgroup">WEEKLY TREND · problems per week (last 8)</div>';
    h += '<canvas id="weekChart" width="640" height="180" style="width:100%;max-width:640px;background:#2A3350;border-radius:12px;margin-top:6px"></canvas>';
    h += '<div class="tgroup">WEAK RADAR · yahan atak rahi ho (star density + pending)</div>';
    struggleRadar().forEach(function (rw) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(rw.name) + " — " + rw.pct + "% done</div>";
      h += '<div class="d">' + rw.star + " starred (tricky) · " + rw.done + "/" + rw.tot + " solved — iske easy problems pehle karo</div></div>";
      h += '<a class="btn small ghost" href="#/sheet">Practice</a></div>';
    });
    h += '<div class="sub" style="margin-top:8px">Engine: linear pace projection + star-density struggle radar + weekly trend. Research-backed: weak-area focus + spaced repetition = retention.</div>';
    h += "</div>";

    /* Mistake notebook + pattern mastery (interconnected with Sheet) */
    var mnote = [];
    Object.keys(state.dsa.meta || {}).forEach(function (id) {
      var m = state.dsa.meta[id];
      if ((m.mistakes || m.learned) && state.dsa.probs[id]) {
        var info = findProblem(id);
        mnote.push({ id: id, t: info ? info.p.t : id, m: m });
      }
    });
    h += '<div class="card"><div class="card-title"><h2>Mistake notebook</h2><span class="tag">' + mnote.length + " entries</span></div>";
    h += '<div class="sub">Jo galtiyan hui — wahi asli syllabus. Sheet ke problem detail panel mein likho, yahan sab ek jagah.</div>';
    if (!mnote.length) h += '<div class="sub">Abhi khali — Sheet mein kisi solved problem ke naam pe click karo aur "Mistakes / What I learned" bharo.</div>';
    mnote.slice(0, 8).forEach(function (e5) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(e5.t) + "</div>";
      if (e5.m.mistakes) h += '<div class="d">&#10060; ' + esc(e5.m.mistakes) + "</div>";
      if (e5.m.learned) h += '<div class="d">&#9989; ' + esc(e5.m.learned) + "</div>";
      h += "</div>";
      h += '<span class="btn small ghost" data-action="findprob" data-q="' + esc(e5.t) + '">Sheet mein kholo</span></div>';
    });
    h += "</div>";

    var patMap = {};
    Object.keys(state.dsa.meta || {}).forEach(function (id) {
      var m2 = state.dsa.meta[id];
      var pat = (m2.approach || "").trim();
      if (!pat) return;
      var key2 = pat.toLowerCase();
      if (!patMap[key2]) patMap[key2] = { name: pat, n: 0, mastered: 0, done: 0 };
      patMap[key2].n++;
      var stt2 = statusOf(id);
      if (stt2 >= 3) patMap[key2].done++;
      if (stt2 === 5) patMap[key2].mastered++;
    });
    var pats = Object.keys(patMap).map(function (k2) { return patMap[k2]; }).sort(function (a, b) { return b.n - a.n; });
    h += '<div class="card"><div class="card-title"><h2>Pattern mastery</h2><span class="tag">' + pats.length + " patterns</span></div>";
    h += '<div class="sub">Har problem ke detail mein "Approach/pattern" likhne se ye mastery banti hai.</div>';
    if (!pats.length) h += '<div class="sub">Abhi koi pattern tagged nahi — Sheet mein jaake approach likho (two pointers, sliding window...).</div>';
    pats.slice(0, 8).forEach(function (p6) {
      var pct2 = Math.round(p6.done / Math.max(1, p6.n) * 100);
      h += '<div class="item"><div class="grow"><div class="t">' + esc(p6.name) + "</div>";
      h += '<div class="bar" style="margin-top:6px"><i style="width:' + pct2 + '%"></i></div>';
      h += '<div class="d">' + p6.done + "/" + p6.n + " solved &#183; " + p6.mastered + " mastered</div></div>";
      h += '<span class="badge ' + (pct2 >= 70 ? "green" : pct2 >= 40 ? "amber" : "red") + '">' + pct2 + "%</span></div>";
    });
    h += "</div>";

    /* Career readiness — 4 directions (transparent) */
    h += '<div class="card"><div class="card-title"><h2>Career readiness</h2><span class="tag">evidence-based · no fake probabilities</span></div>';
    h += '<div class="sub">Ye guarantee nahi hai — sirf dikhata hai kahan evidence hai aur kahan gap. Numbers neeche ke proof se bante hain.</div>';
    readinessTracks().forEach(function (tr) {
      var avg = Math.round(tr.parts.reduce(function (a, p) { return a + p[1]; }, 0) / tr.parts.length);
      h += '<div class="item"><div class="grow"><div class="t">' + esc(tr.name) + "</div>";
      h += '<div class="bar" style="margin-top:6px"><i style="width:' + avg + '%"></i></div>';
      h += '<div class="d">' + tr.parts.map(function (p) { return esc(p[0]) + " " + p[1] + "%"; }).join(" &#183; ") + "</div>";
      h += '<div class="d">Next: ' + esc(tr.next) + "</div></div>";
      h += '<span class="badge ' + (avg >= 70 ? "green" : avg >= 40 ? "amber" : "red") + '">' + avg + "%</span></div>";
    });
    h += "</div>";

    /* Monthly review (spec §12) */
    var mNow = new Date();
    var mStart = new Date(mNow.getFullYear(), mNow.getMonth(), 1);
    var mSolved = 0;
    Object.keys(state.dsa.solvedDate || {}).forEach(function (id) {
      var dstr = state.dsa.solvedDate[id];
      if (dstr && dstr >= mStart.toISOString().slice(0, 10)) mSolved++;
    });
    h += '<div class="card"><div class="card-title"><h2>Monthly review</h2><span class="tag">' + esc(mNow.toLocaleDateString("en-IN", { month: "long", year: "numeric" })) + "</span></div>";
    h += '<div class="sub">Sirf logged activity se — fabricated summaries nahi.</div>';
    h += '<div class="item"><div class="grow"><div class="d">DSA problems solved this month: <b>' + mSolved + "</b></div></div></div>";
    h += '<div class="item"><div class="grow"><div class="d">Learning units progressed: <b>' + unitStatesM() + "</b> &#183; experiments logged: <b>" + (state.experiments || []).length + "</b> &#183; applications: <b>" + (state.apps || []).length + "</b></div></div></div>";
    h += '<div class="field"><label>Monthly reflection — kya chal raha, kya badalna hai?</label><textarea class="lita" rows="2" data-path="monthlyNotes">' + esc(state.monthlyNotes || "") + "</textarea></div>";
    h += '<div class="sub">Roadmap progress &#8594; Career Timeline. Skill gaps &#8594; Learning Studio. Weak topics &#8594; Insights radar.</div></div>';

    /* Flashcards — active recall */
    h += '<div class="card"><div class="card-title"><h2>Flashcards</h2><span class="tag">active recall</span></div>';
    h += '<div class="sub">Interview ka asli weapon — pehle khud answer bolo, phir flip karo. "Aata hai" = spaced repeat (3/7/21/60 din).</div>';
    h += '<div class="row" style="margin-top:8px">';
    ["all", "OS", "DBMS", "CN", "OOP", "ML", "GenAI"].forEach(function (d2) {
      h += '<button class="chip' + (state.flash.deck === d2 ? " on" : "") + '" data-action="flashdeck" data-d="' + d2 + '">' + (d2 === "all" ? "All" : d2) + "</button>";
    });
    h += "</div>";
    var fs2 = flashEnsure();
    var cur = fs2.queue.length && fs2.pos < fs2.queue.length ? flashCard(fs2.queue[fs2.pos]) : null;
    if (cur) {
      h += '<div class="item" style="margin-top:10px"><div class="grow">';
      h += '<div class="m">' + esc(cur.d) + " · card " + (fs2.pos + 1) + "/" + fs2.queue.length + "</div>";
      h += '<div class="t">' + esc(cur.q) + "</div>";
      if (fs2.flipped) h += '<div class="d" style="margin-top:8px;white-space:pre-wrap">' + esc(cur.a) + "</div>";
      h += "</div></div>";
      h += '<div class="row" style="margin-top:8px">';
      if (!fs2.flipped) {
        h += '<button class="btn primary" data-action="flashflip">Answer dikhao </button>';
      } else {
        h += '<button class="btn small primary" data-action="flashrate" data-r="know">Aata hai </button>';
        h += '<button class="btn small ghost" data-action="flashrate" data-r="nope">Nahi aaya </button>';
        h += '<button class="btn small ghost" data-action="flashrate" data-r="tomorrow">Kal phir</button>';
      }
      h += "</div>";
    } else {
      h += '<div class="item" style="margin-top:10px"><div class="grow"><div class="t">Aaj ka session complete! </div>';
      h += '<div class="d">Kal phir aana — spaced repetition isi liye hai.</div></div></div>';
    }
    var fcToday = Object.keys(state.cards).filter(function (id) { return state.cards[id].last === todayKey(); }).length;
    h += '<div class="sub" style="margin-top:8px">Aaj review kiye: ' + fcToday + " · " + FLASH.length + " cards · decks: OS, DBMS, CN, OOP, ML, GenAI</div>";
    h += "</div>";

    h += '<div class="hero"><div class="big">Week score: <span class="accent">' + score + "/100</span></div>";
    h += '<div class="sub" style="margin-top:8px"><b>' + esc(grade) + "</b> — pichhle 7 din ke tasks + problems + posts + applications se.</div></div>";

    h += '<div class="chips">';
    ["2026", "2027", "2028", "2029", "365"].forEach(function (ym2) {
      h += '<span class="chip' + (contribMode === ym2 ? " on" : "") + '" data-action="contribmode" data-t="' + ym2 + '">' + (ym2 === "365" ? "Last 365 days" : ym2) + "</span>";
    });
    h += "</div>";
    h += '<div class="card"><div class="card-title"><h2>Contribution journey</h2><span class="tag">har square = ek din</span></div>';
    h += contribGrid();
    h += '<div class="sub">Jitna gehra blue, din utna productive &#183; aaj ka din <b>gold ring</b> mein &#183; <b>Is hafte: ' + weekHours() + " study hours</b> (timer se auto-log hota hai).</div></div>";

    var revs2 = dueRevisions();
    h += '<div class="card"><div class="card-title"><h2>Revision queue</h2><span class="tag">' + revs2.length + " due</span></div>";
    if (!revs2.length) h += '<div class="sub">Revision queue saaf hai — badhiya! Naye solve items auto-schedule hote hain.</div>';
    revs2.forEach(function (r2) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(r2.r.label) + '</div><div class="d">cycle ' + ((r2.r.idx || 0) + 1) + "/" + REV_GAPS.length + " &#183; due " + esc(r2.r.due) + (r2.r.hist && r2.r.hist.length ? " &#183; history: " + esc(r2.r.hist.slice(-3).join(", ")) : "") + "</div></div>";
      h += '<span class="btn small primary" data-action="revdone" data-key="' + esc(r2.key) + '">Revised &#10003;</span>';
      h += '<span class="btn small ghost" data-action="revforget" data-key="' + esc(r2.key) + '">Nahi yaad</span></div>';
    });
    h += "</div>";

    h += '<div class="stats3"><div class="stat"><div class="n">' + st.probs + "/" + target + '</div><div class="l">Problems</div></div>';
    h += '<div class="stat"><div class="n">' + st.tasksDone + "/" + st.tasksTot + '</div><div class="l">Tasks done</div></div>';
    h += '<div class="stat"><div class="n">' + st.streak + '</div><div class="l">Streak</div></div></div>';
    h += '<div class="stats3"><div class="stat"><div class="n">' + st.apps + '</div><div class="l">Applications</div></div>';
    h += '<div class="stat"><div class="n">' + st.posts + '</div><div class="l">AEVUM posts</div></div>';
    h += '<div class="stat"><div class="n">' + st.skills + '</div><div class="l">Skills ticked</div></div></div>';
    h += '<div class="card"><div class="card-title"><h2>Monthly problems — last 6 months</h2><span class="tag">trend</span></div>';
    h += monthlyChart();
    h += '<div class="sub">Har month ka total. Consistency hi trend ko upar le jaati hai — spikes nahi, line chahiye.</div></div>';

    h += '<div class="card"><div class="card-title"><h2>2. Kahan ho tum — app ki raay</h2><span class="tag">green = theek, amber = dhyan, red = action</span></div>';
    h += '<div class="sub" style="margin-top:-6px">App khud tumhare pichhle 7 din ke data se analyze karke ye likhti hai — <b>green = theek</b>, <b>amber = dhyan do</b>, <b>red = action chahiye</b>.</div>';
    reviewFeedback(st, target).forEach(function (fb) {
      var cls = fb[0] === "good" ? "good" : fb[0] === "warn" ? "warn" : "bad";
      var lbl = fb[0] === "good" ? "ACHHA HAI" : fb[0] === "warn" ? "DHYAN DO" : "ACTION CHAHIYE";
      h += '<div class="item"><div class="fdot ' + cls + '">' + (fb[0] === "good" ? "&#10003;" : fb[0] === "warn" ? "!" : "&#10005;") + "</div>";
      h += '<div class="grow"><div class="m">' + lbl + '</div><div class="d">' + esc(fb[1]) + "</div></div></div>";
    });
    h += "</div>";

    var qs = ["Is week ka biggest win?", "Kya nahi hua — asli reason?", "Next week ka #1 priority (sirf ek!)", "Kya seekha jo yaad rahega?"];
    h += '<div class="card"><div class="card-title"><h2>3. Apni baat — sirf 2 min</h2></div>';
    for (var i = 0; i < qs.length; i++) {
      h += '<div class="field"><label>' + esc(qs[i]) + '</label><input data-path="week.review.q' + (i + 1) + '" value="' + esc((state.week.review || {})["q" + (i + 1)] || "") + '"></div>';
    }
    h += "</div>";

    var stars = Object.keys(state.dsa.stars || {});
    h += '<div class="card"><div class="card-title"><h2>4. Revision list — starred problems</h2><span class="tag">' + stars.length + " starred</span></div>";
    if (!stars.length) h += '<div class="sub">Sheet mein problems pe star (&#9734;) dabao — revise karne ke liye yahan aa jayengi.</div>';
    stars.slice(0, 10).forEach(function (pid) {
      var infoR = findProblem(pid);
      if (!infoR) return;
      h += '<div class="item"><div class="grow"><div class="m">' + esc(infoR.step) + '</div><div class="t">' + esc(infoR.p.t) + "</div></div>";
      if (infoR.p.lc) h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(infoR.p.lc) + '">Solve &#8599;</span>';
      h += '<span class="btn small danger" data-action="starprob" data-id="' + esc(pid) + '">Revised</span></div>';
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>5. AEVUM week post — auto drafted</h2><button class="btn small primary" data-action="weekpost">Copy post</button></div>';
    h += '<div class="tpl">' + esc(weekPost()) + "</div>";
    h += '<div class="sub">DRIFT. template tumhare data se bhara hai — copy karke LinkedIn pe daal do.</div></div>';

    document.getElementById("page-review").innerHTML = h;
    drawWeekChart();
    save();
  }

  /* ================================================================ APPLY */
  function renderApply() {
    var h = head("career · apply", "Apply <span class='accent'>calendar</span>.", "Kahan, kab, kaise — programs + poora career calendar ek jagah.");

    var dl = nextDeadline();
    if (dl) {
      h += '<div class="card tight deadline"><div class="row" style="justify-content:space-between">';
      h += '<div class="grow"><div class="m">ABHI ACTIVE · ' + (dl.days <= 7 ? "URGENT" : "coming up") + "</div>";
      h += '<div class="t">' + esc(dl.r.task) + "</div>";
      h += '<div class="d">' + dl.days + " days left</div></div>";
      if (dl.r.link) h += '<span class="btn small primary" data-action="openlink" data-url="' + esc(dl.r.link) + '">Apply &#8599;</span>';
      h += "</div></div>";
    }

    h += '<div class="card"><div class="card-title"><h2>All deadlines — chronological</h2><span class="tag">' + allDeadlines().length + " items</span></div>";
    allDeadlines().forEach(function (d) { h += deadlineRow(d); });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Programs &amp; windows</h2><span class="tag">tumhare profile ke hisaab se</span></div>';
    var notEligApply = DATA.apply.filter(function (x) { return !isEligible(x.name); });
    DATA.apply.filter(function (x) { return isEligible(x.name); }).forEach(function (ap) {
      h += '<div class="item"><div class="grow"><div class="m">' + esc(ap.window) + " · BY: " + esc(ap.by) + "</div>";
      h += '<div class="t">' + esc(ap.name) + '</div><div class="d">' + esc(ap.what) + "</div>";
      h += '<div class="d amber">' + esc(ap.strategy) + "</div></div>";
      h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(ap.link) + '">Open &#8599;</span>';
      if (ap.hot) h += '<span class="badge amber">HOT</span>';
      h += "</div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Women-only opportunities</h2><span class="tag">researched</span></div>';
    (DATA.women || []).filter(function (w) { return isEligible(w.name); }).forEach(function (w) {
      h += '<div class="item"><div class="grow"><div class="m">' + esc(w.by) + "</div>";
      h += '<div class="t">' + esc(w.name) + '</div><div class="d">' + esc(w.what) + "</div></div>";
      h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(w.link) + '">Open &#8599;</span>';
      if (w.hot) h += '<span class="badge amber">HOT</span>';
      h += "</div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Off-campus drives — Tier-3 reality</h2><span class="tag">researched</span></div>';
    (DATA.offcampus || []).filter(function (o) { return isEligible(o.name); }).forEach(function (o) {
      h += '<div class="item"><div class="grow"><div class="m">' + esc(o.by) + "</div>";
      h += '<div class="t">' + esc(o.name) + '</div><div class="d">' + esc(o.what) + "</div></div>";
      h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(o.link) + '">Open &#8599;</span>';
      if (o.hot) h += '<span class="badge amber">HOT</span>';
      h += "</div>";
    });
    h += '<div class="sub">Warning: koi bhi drive fees maange toh SCAM hai (TCS/Infosys kabhi fees nahi lete). Har form ke baad TPO ko inform karo.</div></div>';
    if (notEligApply.length || (DATA.women || []).some(function (w) { return !isEligible(w.name); }) || (DATA.offcampus || []).some(function (o) { return !isEligible(o.name); })) {
      h += "<details><summary>Aapke liye abhi eligible NAHI (reference — batch/year ke hisaab se badlega)</summary><div class='details-body'>";
      notEligApply.forEach(function (x) { h += listRow("NOT NOW", esc(x.name), '<span class="dim">' + esc(x.what) + "</span>"); });
      (DATA.women || []).filter(function (w) { return !isEligible(w.name); }).forEach(function (w) { h += listRow("NOT NOW", esc(w.name), '<span class="dim">' + esc(w.what) + "</span>"); });
      (DATA.offcampus || []).filter(function (o) { return !isEligible(o.name); }).forEach(function (o) { h += listRow("NOT NOW", esc(o.name), '<span class="dim">' + esc(o.what) + "</span>"); });
      h += "</div></details>";
    }

    h += '<div class="card"><div class="card-title"><h2>Career calendar — poora timeline</h2><span class="tag">auto: abhi highlight</span></div>';
    var sorted = DATA.reminders.slice().sort(function (a, b) { return a.from < b.from ? -1 : 1; });
    var c = curYM();
    sorted.forEach(function (r) {
      var active = r.from <= c && c <= r.to;
      var elig = isEligible(r.id);
      var doneIt = !!state.doneRem[r.id];
      h += '<div class="item' + (doneIt ? " done" : "") + '">';
      h += '<div class="check' + (doneIt ? " on" : "") + '" data-action="remdone" data-id="' + esc(r.id) + '">' + (doneIt ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="m">' + esc(r.from === r.to ? r.from : r.from + " -> " + r.to) + " · " + esc(r.type) + (active ? " · ACTIVE ABHI" : "") + (elig ? "" : " · NOT ELIGIBLE (you)") + "</div>";
      h += '<div class="t' + (doneIt ? " done" : "") + '">' + esc(r.task) + "</div></div>";
      if (r.link) h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(r.link) + '">Open &#8599;</span>';
      if (active && elig) h += '<span class="badge amber">NOW</span>';
      h += "</div>";
    });
    h += "</div>";

    document.getElementById("page-apply").innerHTML = h;
    save();
  }

  /* ================================================================ TRACKER */
  var STATUS_FLOW = ["Discovered", "Researching", "Eligible", "Preparing", "Ready to Apply", "Applied", "Assessment", "Interview", "Offer", "Rejected", "Withdrawn", "Closed"];
  function statusBadge(s) {
    var cls = "";
    if (s === "Offer") cls = " green";
    else if (s === "Interview") cls = " amber";
    else if (s === "Rejected" || s === "Ghosted") cls = " red";
    else if (s === "OA/Test") cls = " blue";
    return '<span class="badge' + cls + '">' + esc(s || "Not applied") + "</span>";
  }
  function renderTracker() {
    var h = head("career · tracker", "Application <span class='accent'>tracker</span>.", "Har application yahan daalo. Status tap = aage badhta hai.");

    var counts = { pipeline: 0, applied: 0, interview: 0, offer: 0 };
    state.apps.forEach(function (a) {
      var s5 = a.status || "";
      if (["Discovered", "Researching", "Eligible", "Preparing", "Ready to Apply", "Not applied"].indexOf(s5) >= 0) counts.pipeline++;
      else if (["Applied", "Assessment", "OA/Test"].indexOf(s5) >= 0) counts.applied++;
      else if (s5 === "Interview") counts.interview++;
      else if (s5 === "Offer") counts.offer++;
    });
    h += '<div class="stats4"><div class="stat"><div class="n">' + state.apps.length + '</div><div class="l">Total</div></div>';
    h += '<div class="stat"><div class="n">' + counts.pipeline + '</div><div class="l">In pipeline</div></div>';
    h += '<div class="stat"><div class="n">' + counts.interview + '</div><div class="l">Interviews</div></div>';
    h += '<div class="stat"><div class="n">' + counts.offer + '</div><div class="l">Offers</div></div></div>';

    /* CTC -> in-hand calculator */
    h += '<div class="card"><div class="card-title"><h2>CTC → In-hand Calculator</h2><span class="tag">FY 2026-27 · new regime</span></div>';
    h += '<div class="sub">Offer aaye toh actual salary kitni haath mein aayegi — pehle hi calculate kar lo.</div>';
    h += '<div class="grid2" style="margin-top:10px">';
    h += '<div class="field"><label>CTC (LPA)</label><input id="ctcLPA" placeholder="8" inputmode="decimal"></div>';
    h += '<div class="field"><label>Basic (% of CTC)</label><input id="ctcBasic" placeholder="40" inputmode="decimal"></div>';
    h += '<div class="field"><label>Employee PF (% of basic)</label><input id="ctcPF" placeholder="12" inputmode="decimal"></div>';
    h += '<div class="field" style="justify-content:flex-end"><button class="btn primary" data-action="ctccalc">Calculate</button></div></div>';
    h += '<div id="ctcOut" style="margin-top:8px"><div class="sub">CTC daalo aur Calculate dabao — full breakdown yahan dikhega.</div></div>';
    h += "</div>";

    /* Referral tracker — interconnected with Contacts CRM + company profiles */
    var refs = (state.apps || []).filter(function (ap) { return ap.referrer; });
    h += '<div class="card"><div class="card-title"><h2>Referral tracker</h2><span class="tag">' + refs.length + " with referral</span></div>";
    h += '<div class="sub">Applications jismein referrer hai. Referral status Contacts CRM mein log karo — yahan summary dikhti hai.</div>';
    if (!refs.length) h += '<div class="sub">Abhi koi referral nahi — application add waqt "Referrer" field bharo, ya Contacts CRM se referral maango (status cycle mein "Referral" step).</div>';
    refs.forEach(function (ap) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(ap.company) + " · " + esc(ap.role || "") + "</div>";
      h += '<div class="d">Referrer: ' + esc(ap.referrer) + " &#183; application status: " + esc(ap.status || "—") + (ap.followup ? " &#183; follow-up: " + esc(ap.followup) : "") + "</div></div>";
      h += '<a class="btn small ghost" href="#/ppo">CRM</a></div>';
    });
    h += "</div>";

    h += '<details' + (state.apps.length ? "" : " open") + "><summary>Add application</summary><div class='details-body'>";
    h += '<div class="grid2"><div class="field"><label>Company / Program</label><input id="fCompany" placeholder="Microsoft"></div>';
    h += '<div class="field"><label>Role</label><input id="fRole" placeholder="SWE Intern 2028"></div></div>';
    h += '<div class="grid3"><div class="field"><label>Type</label><select id="fType"><option>Internship</option><option>Full-time</option><option>Program</option><option>Hackathon</option><option>Research</option><option>Open source</option></select></div>';
    h += '<div class="field"><label>Source</label><select id="fSource"><option>Career portal</option><option>Referral</option><option>LinkedIn</option><option>Hackathon</option><option>Other</option></select></div>';
    h += '<div class="field"><label>Referrer</label><input id="fRef"></div></div>';
    h += '<div class="field"><label>Notes</label><input id="fNotes" placeholder="Job ID, link, follow-up date"></div>';
    h += '<div class="row" style="margin-top:12px"><button class="btn primary" data-action="addapp">Add</button></div></div></details>';

    h += '<div class="card"><div class="card-title"><h2>Saari applications</h2></div>';
    if (!state.apps.length) h += '<div class="sub">Abhi koi application nahi — upar se add karo.</div>';
    state.apps.forEach(function (ap, a) {
      h += '<div class="item"><div class="grow"><div class="m">' + esc(ap.type) + " · " + esc(ap.date) + " · " + esc(ap.source) + "</div>";
      h += '<div class="t">' + esc(ap.company) + " — " + esc(ap.role) + "</div>";
      if (ap.referrer) h += '<div class="d">Referrer: ' + esc(ap.referrer) + "</div>";
      if (ap.notes) h += '<div class="d">' + esc(ap.notes) + "</div>";
      h += "</div>";
      h += '<div data-action="cyclestatus" data-i="' + a + '" style="cursor:pointer">' + statusBadge(ap.status) + "</div>";
      h += '<button class="btn small danger" data-action="delapp" data-i="' + a + '">&#10005;</button></div>';
    });
    h += "</div>";

    document.getElementById("page-tracker").innerHTML = h;
    save();
  }

  /* ================================================================ HACKATHONS */
  function renderHackathons() {
    var h = head("arena. · events", "Hackathons <span class='accent'>calendar</span>.", "Saal mein 2-3 well-chosen > 10 random. Links ke saath — tap = kholo.");

    /* Live contests (backend se daily auto-update) */
    h += '<div class="card"><div class="card-title"><h2>Live contests</h2><span class="tag">' + (LIVE_CONTESTS.contests.length ? "auto-updated" : "loading...") + "</span></div>";
    if (!LIVE_CONTESTS.contests.length) {
      h += '<div class="sub">Contests backend se load ho rahe hain (Codeforces · LeetCode · CodeChef) — page refresh karke dekho.</div>';
    } else {
      LIVE_CONTESTS.contests.slice(0, 8).forEach(function (c) {
        var secs = c.start - Math.floor(Date.now() / 1000);
        var live = secs <= 0 && c.dur && secs + c.dur > 0;
        var w = new Date(c.start * 1000);
        var whenStr = w.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) + " · " + w.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
        h += '<div class="item"><div class="grow"><div class="m">' + esc(c.platform) + " · " + esc(whenStr) + (live ? " · LIVE NOW" : " · " + fmtCountdown(secs)) + "</div>";
        h += '<div class="t">' + esc(c.name) + "</div></div>";
        h += '<span class="btn small ' + (secs < 3 * 86400 ? "primary" : "ghost") + '" data-action="openlink" data-url="' + esc(c.url) + '">Contest &#8599;</span></div>';
      });
    }
    h += '<div class="sub" style="margin-top:8px">Pro tip: contest se 2-3 din pehle template practice karo (sliding window, binary search, graph BFS/DFS). Contest ke baad HAR question upsolve karo — real learning wahin hai.</div>';
    h += "</div>";

    DATA.hackathons.forEach(function (hk) {
      h += '<div class="item"><div class="grow"><div class="m">' + esc(hk.when) + "</div>";
      h += '<div class="t">' + esc(hk.name) + '</div><div class="d">' + esc(hk.why) + "</div></div>";
      if (hk.link) h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(hk.link) + '">Open &#8599;</span>';
      if (hk.hot) h += '<span class="badge amber">MUST</span>';
      h += "</div>";
    });

    h += '<div class="card"><div class="card-title"><h2>Winning formula</h2><span class="tag">20 / 60 / 20</span></div>';
    h += listRow("20% · PROBLEM", "Judge ka pain point + 48h feasible + demo wow", "Problem statement ka wording echo karo submission mein.");
    h += listRow("60% · BUILD", "3 features MAX. Mock data chalega. Design matters.", "Deploy pehle, features baad mein.");
    h += listRow("20% · DEMO", "3-min video: problem (30s) -> live demo (90s) -> architecture -> impact", "Practice 3 baar. Demo bekar = project bekar.");
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Team + after-party</h2></div>';
    h += listRow("TEAM", "Builder + Designer + Data/ML + Pitcher", "Pitcher role sabse under-rated hai.");
    h += listRow("JUDGING", "Impact 30% | Innovation 25% | Tech 25% | Presentation 20%", "Best project bhi pitch ke bina haarta hai.");
    h += listRow("AFTER", "Blog + LinkedIn post + resume bullet + Tracker mein entry", "Ye 30 min hi asli ROI hai.");
    h += "</div>";

    document.getElementById("page-hackathons").innerHTML = h;
    save();
  }

  /* ================================================================ OPEN SOURCE */
  function copilotAnswer(kind) {
    var dq = dsaDaily() || [];
    var done = dq.filter(function (q) { return state.dsa.probs[q.id]; }).length;
    var revs = dueRevisions();
    var mg = milestoneGoal();
    if (kind === "aaj") {
      return { t: "Aaj ka plan", d: "Focus card ke tasks follow karo — abhi " + done + "/" + dq.length + " problems done" + (revs.length ? ", " + revs.length + " revisions due" : "") + (mg ? ", milestone pace " + mg.perDay + "/din" : "") + ". Exam/Sunday mode apne aap adjust ho jaata hai." };
    }
    if (kind === "seekh") {
      var weak = struggleRadar()[0];
      var rd = readiness();
      return { t: "Focus area", d: "Weakest: <b>" + esc(weak ? weak.name : rd.low[0]) + "</b> " + (weak ? "(" + weak.pct + "% done, " + weak.star + " starred)" : "(" + rd.low[1] + "%)") + ". Strategy: iske EASY problems pehle, phir starred (tricky). Flashcards se concepts revise karo." };
    }
    if (kind === "ready") {
      var rd2 = readiness();
      return { t: "Interview readiness: " + rd2.score + "/100", d: rd2.parts.map(function (p) { return esc(p[0]) + " " + p[1] + "%"; }).join(" &#183; ") + ". Sabse bada gap: <b>" + esc(rd2.low[0]) + "</b> — Mock Interview (Prep page) se practice shuru karo." };
    }
    if (kind === "apply") {
      var live = activeReminders().filter(function (r) { return isEligible(r.id) && !state.doneRem[r.id]; });
      return { t: "Abhi kya apply karun", d: live.length ? live.length + " eligible opportunities active hain (Apply page). Priority: deadline &#8804; 30 din wali pehle. Har application tracker mein daalo." : "Abhi koi active eligible opportunity nahi — Contacts CRM + projects pe focus. Naya season aate hi Apply page auto-update hoti hai." };
    }
    return { t: "Is week ka plan", d: (mg ? "Milestone " + mg.target + " by " + mg.when + " — weekly pace ~" + (mg.perDay * 7) + " problems. " : "") + "Sunday = revision + backlog day. Week review (DRIFT) Sunday ko zaroor karna." };
  }
  function renderCopilot() {
    var h = head("copilot · advisory", 'AI <span class="accent">Copilot</span>.', "Tumhare real data se advice. Khud kuch APPLY nahi karta — decision hamesha tumhari.");
    h += '<div class="card"><div class="card-title"><h2>Quick asks</h2><span class="tag">data-driven answers</span></div>';
    h += '<div class="row" style="margin-top:8px">';
    [["aaj", "Aaj kya karun?"], ["seekh", "Kis topic pe focus karun?"], ["ready", "Interview ready hoon?"], ["apply", "Abhi kya apply karun?"], ["week", "Is week ka plan?"]].forEach(function (qq) {
      h += '<button class="chip' + (state.copilotAsk === qq[0] ? " on" : "") + '" data-action="copilotask" data-q="' + qq[0] + '">' + qq[1] + "</button>";
    });
    h += "</div>";
    if (state.copilotAsk) {
      var ans = copilotAnswer(state.copilotAsk);
      h += '<div class="taskexp" style="margin-top:12px"><b>' + esc(ans.t) + "</b><br>" + ans.d + "</div>";
    }
    h += "</div>";
    var L2 = state.aiLayer || {};
    h += '<div class="card"><div class="card-title"><h2>Ask AI</h2><span class="tag">' + (L2.key ? "optional layer connected" : "key chahiye — Settings") + "</span></div>";
    h += '<div class="sub">Built-in free AI — bilkul zero setup, key ki zarurat nahi. (Premium key optional hai Settings mein.) Rule-based engine bhi saath mein hai fallback ke liye. Sirf suggestions — koi action khud nahi.</div>';
    h += '<div class="row" style="margin-top:8px"><textarea class="lita" id="aiQ" rows="3" style="flex:1" placeholder="Kuch bhi poocho — concept, plan, resume line..."></textarea></div>';
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="askai">Ask AI</button></div>';
    if (state.aiLast) h += '<div class="taskexp" style="margin-top:10px"><b>AI suggestion (verify karo):</b><br>' + esc(state.aiLast) + "</div>";
    h += "</div>";
    h += '<div class="card"><div class="card-title"><h2>Suggestions</h2><span class="tag">priority order</span></div>';
    copilot().forEach(function (tip) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(tip.t) + '</div><div class="d">' + esc(tip.d) + "</div></div>";
      h += '<a class="btn small primary" href="' + tip.href + '">Dekho</a></div>';
    });
    h += '<div class="sub" style="margin-top:8px">Context: semester, progress, weak topics, projects, applications, deadlines — sab real data.</div>';
    h += "</div>";
    h += '<div class="card"><div class="card-title"><h2>Permission rules</h2><span class="tag">trust layer</span></div>';
    ["Suggest kar sakta hai — apply/send khud kabhi nahi.", "Plans, tasks, records mein change sirf TUMHARI approval se.", "Kabhi kaam khud complete mark nahi karta.", "Progress ya achievements invent nahi karta.", "Time-sensitive info pe source + date dikhta hai.", "Verified info aur suggestions alag se dikhte hain."].forEach(function (r4) {
      h += '<div class="item"><div class="check"></div><div class="grow"><div class="d">' + esc(r4) + "</div></div></div>";
    });
    h += "</div>";
    document.getElementById("page-copilot").innerHTML = h;
    save();
  }
  /* ===== Stage 5 — connected learning engine ===== */
  function unitState(id) {
    var u = (state.units || {})[id];
    return u ? (+u.state || 0) : 0;
  }
  function unitUnlocked(unit) {
    return (unit.req || []).every(function (r) { return unitState(r) >= 4; });
  }
  function unitById(id) {
    return DATA.units.filter(function (u) { return u.id === id; })[0];
  }
  function renderStudio() {
    var h = head("studio &#8734; endless", 'Learning <span class="accent">studio</span>.', "WHY &#8594; WHAT &#8594; LEARN &#8594; PRACTICE &#8594; BUILD &#8594; APPLY &#8594; VERIFY &#8594; NEXT. Checkbox nahi — evidence-based progress.");
    h += '<div class="card"><div class="card-title"><h2>Skill states</h2><span class="tag">evidence required for mastery</span></div>';
    h += '<div class="sub">' + DATA.skillStates.map(function (s, i) { return "<b>" + i + "</b> " + s; }).join(" &#183; ") + "</div>";
    h += '<div class="sub">Course dekh liya &#8800; concept aaya &#8800; exercise hui &#8800; independent implement &#8800; project mein apply &#8800; demonstrated. State 5+ ke liye <b>evidence</b> zaroori hai.</div></div>';
    DATA.units.forEach(function (u) {
      var st5 = unitState(u.id);
      var unlocked = unitUnlocked(u);
      var rec = (state.units || {})[u.id] || {};
      var ev = rec.evidence || [];
      h += '<details' + (st5 > 0 && st5 < 7 ? " open" : "") + "><summary>" + esc(u.name) + " &#183; " + esc(DATA.skillStates[st5] || "") + (unlocked ? "" : " &#183; LOCKED") + "</summary><div class='details-body'>";
      if (!unlocked) {
        h += '<div class="alert-line red">Prerequisites pending: ' + esc((u.req || []).map(function (r) { return (unitById(r) || { name: r }).name; }).join(", ")) + " — unhe Practicing+ tak le jao, tab unlock hoga.</div>";
      }
      h += '<div class="sub"><b>WHY:</b> ' + esc(u.why) + "</div>";
      h += '<div class="sub"><b>PROBLEM:</b> ' + esc(u.problem) + " &#183; <b>DEPTH:</b> " + esc(u.depth) + "</div>";
      if (u.objectives && u.objectives.length) {
        h += '<div class="tgroup">LEARNING OBJECTIVES</div>';
        u.objectives.forEach(function (o) { h += '<div class="item" style="padding:6px 4px"><div class="grow"><div class="d">&#8734; ' + esc(o) + "</div></div></div>"; });
      }
      if (u.concepts && u.concepts.length) {
        h += '<div class="tgroup">CONCEPTS</div><div class="row">';
        u.concepts.forEach(function (c) { h += '<span class="badge">' + esc(c) + "</span>"; });
        h += "</div>";
      }
      h += '<div class="tgroup">RESOURCES</div>';
      (u.resources || []).forEach(function (r) {
        h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d"><b>' + esc(r[0]) + "</b> &#183; " + esc(r[1]) + "</div></div>";
        if (r[2]) h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(r[2]) + '">Open</span>';
        h += "</div>";
      });
      [["practice", "PRACTICE"], ["build", "BUILD"], ["apply", "APPLY"], ["verify", "VERIFY"], ["project", "PROJECT CONNECTION"]].forEach(function (f) {
        if (!u[f[0]]) return;
        h += '<div class="sub"><b>' + f[1] + ":</b> " + esc(u[f[0]]) + "</div>";
      });
      if (u.next && u.next.length) {
        h += '<div class="sub"><b>NEXT (unlocks):</b> ' + esc(u.next.map(function (n) { return (unitById(n) || { name: n }).name; }).join(", ")) + "</div>";
      }
      h += '<div class="tgroup">STATE &#183; ' + esc(DATA.skillStates[st5]) + (st5 >= 5 && !ev.length ? " (evidence chahiye)" : "") + "</div>";
      h += '<div class="row" style="gap:5px;flex-wrap:wrap">';
      DATA.skillStates.forEach(function (sname, si) {
        h += '<button class="chip' + (st5 === si ? " on" : "") + '" data-action="unitstate" data-id="' + u.id + '" data-s="' + si + '">' + si + "</button>";
      });
      h += "</div>";
      h += '<div class="tgroup">EVIDENCE &#183; ' + ev.length + "</div>";
      ev.forEach(function (e, ei) {
        h += '<div class="item" style="padding:6px 4px"><div class="grow"><div class="d">&#9989; ' + esc(e) + "</div></div>";
        h += '<span class="btn small ghost" data-action="unitevdel" data-id="' + u.id + '" data-i="' + ei + '">&#10005;</span></div>';
      });
      h += '<div class="row" style="margin-top:6px"><input class="mini-in" style="flex:1" id="ev-' + u.id + '" placeholder="Evidence: kya banaya/solve kiya/prove kiya? (link ya proof)">';
      h += '<button class="btn small ghost" data-action="unitev" data-id="' + u.id + '">+ Evidence</button></div>';
      h += '<div class="field" style="margin-top:8px"><label>Personal notes / understanding</label><textarea class="lita" rows="2" data-unit="' + u.id + '">' + esc(rec.notes || "") + "</textarea></div>";
      h += "</div></details>";
    });
    document.getElementById("page-studio").innerHTML = h;
    save();
  }
  /* ===== Stage 7 — career readiness across 4 directions (transparent, evidence-based) ===== */
  function unitStatesM() {
    return (DATA.units || []).filter(function (u) { return unitState(u.id) > 0; }).length;
  }
  function readinessTracks() {
    var dc = dsaCounts();
    var dsaPct = Math.round((dc.independentN / Math.max(1, dc.total)) * 100);
    var unitStates = (DATA.units || []).map(function (u) { return unitState(u.id); });
    var unitAvg = unitStates.length ? Math.round(unitStates.reduce(function (a, b) { return a + b; }, 0) / (unitStates.length * 7) * 100) : 0;
    var csPct = Math.round(((state.checks.cs ? Object.keys(state.checks.cs).filter(function (k) { return state.checks.cs[k]; }).length : 0) / 53) * 100);
    var projPct = Math.round((state.semProj ? Object.keys(state.semProj).filter(function (sk) { var g = state.semProj[sk].gates || {}; return Object.keys(g).filter(function (gk) { return g[gk]; }).length >= 6; }).length : 0) / 8 * 100);
    var resPct = Math.round(((state.checks.research ? Object.keys(state.checks.research).filter(function (k) { return state.checks.research[k]; }).length : 0) / 10) * 100);
    var gsocPct = Math.round(((state.checks.gsoc ? Object.keys(state.checks.gsoc).filter(function (k) { return state.checks.gsoc[k]; }).length : 0) / 9) * 100);
    var mlUnits = ["ml-numpy", "ml-supervised", "research-methods"];
    var mlPct = Math.round(mlUnits.reduce(function (a, id) { return a + unitState(id); }, 0) / (mlUnits.length * 7) * 100);
    var mocks = (state.mockHistory || []).length;
    var appsN = (state.apps || []).length;
    return [
      { name: "Software Development Engineer", parts: [["DSA (independent)", dsaPct], ["CS fundamentals", csPct], ["Projects", projPct], ["Applications active", Math.min(100, appsN * 10)], ["Mock interviews", Math.min(100, mocks * 20)]], next: "DSA daily + projects + applications" },
      { name: "AI/ML Engineer", parts: [["ML learning units", mlPct], ["AI curriculum", unitAvg], ["ML project evidence", projPct], ["Research exposure", resPct]], next: "ML units + ek honest ML project" },
      { name: "Research opportunities", parts: [["Research lifecycle", resPct], ["Experiments logged", Math.min(100, (state.experiments || []).length * 20)], ["Papers tracked", Math.min(100, (state.papers || []).length * 15)], ["Methods unit", Math.round(unitState("research-methods") * 14)]], next: "Literature + baseline + honest experiments" },
      { name: "Open-source programs (GSoC)", parts: [["GSoC readiness", gsocPct], ["Contribution evidence", Math.min(100, ((state.checks.gsoc || {}).merged ? 60 : ((state.checks.gsoc || {}).pr ? 30 : 0)))], ["Git workflow unit", Math.round(unitState("gsoc-workflow") / 7 * 100)]], next: "Vacanza Holidays explore + pehla PR" }
    ];
  }
  function renderJourney() {
    var h = head("journey &#8734; endless", 'My <span class="accent">journey</span>.', "4th sem se 8th sem tak — tumhara apna roadmap. Ye direction hai, strict deadline nahi — exams aur speed ke according adjust karo.");
    var curJ = DATA.journey.filter(function (j) { return j.id === state.journey.phase; })[0] || DATA.journey[0];
    h += '<div class="card"><div class="card-title"><h2>Abhi kis phase mein ho?</h2><span class="tag">' + esc(curJ.phase) + "</span></div>";
    h += '<div class="row" style="margin-top:8px">';
    DATA.journey.forEach(function (j) {
      h += '<button class="chip' + (state.journey.phase === j.id ? " on" : "") + '" data-action="setphase" data-p="' + j.id + '">' + esc(j.phase) + "</button>";
    });
    h += "</div>";
    h += '<div class="sub" style="margin-top:8px"><b>Is phase ka goal:</b> ' + esc(curJ.goal) + " &#183; top priorities: " + esc(curJ.priority.slice(0, 3).join(" &#8594; ")) + "</div></div>";

    DATA.journey.forEach(function (j) {
      var jck = state.journey.checks || {};
      var dTotal = j.checkpoints.length, dDone = 0;
      j.checkpoints.forEach(function (c, ci) { if (jck[j.id + "-" + ci]) dDone++; });
      h += '<div class="card' + (j.id === state.journey.phase ? " focus" : "") + '"><div class="card-title"><h2>' + esc(j.phase) + " · " + esc(j.when || "") + "</h2>" + (j.id === state.journey.phase ? '<span class="tag">ABHI YAHAN</span>' : '<span class="tag">' + dDone + "/" + dTotal + "</span>") + "</div>";
      h += '<div class="sub"><b>Focus:</b> ' + esc(j.focus || "") + "</div>";
      h += '<div class="sub"><b>Goal:</b> ' + esc(j.goal) + "</div>";
      h += '<div class="tgroup">PRIORITY ORDER</div>';
      j.priority.forEach(function (p, i) {
        h += '<div class="item" style="padding:8px 4px"><div class="grow"><div class="d">' + (i + 1) + ". " + esc(p) + "</div></div></div>";
      });
      [["dsa", "DSA topics"], ["dev", "Development / ML"], ["extras", "Extras (hackathons, OSS, applications)"]].forEach(function (sec) {
        if (!j[sec[0]] || !j[sec[0]].length) return;
        h += '<div class="tgroup">' + sec[1] + "</div>";
        j[sec[0]].forEach(function (line) {
          h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d">&#8734; ' + esc(line) + "</div></div></div>";
        });
      });
      h += '<div class="tgroup">CHECKPOINTS &#183; ' + dDone + "/" + dTotal + " done</div>";
      j.checkpoints.forEach(function (c, ci) {
        var key = j.id + "-" + ci, on = !!jck[key];
        h += '<div class="item' + (on ? " done" : "") + '"><div class="check' + (on ? " on" : "") + '" data-action="journeycheck" data-key="' + key + '">' + (on ? "&#10003;" : "") + "</div>";
        h += '<div class="grow"><div class="t' + (on ? " done" : "") + '">' + esc(c) + "</div></div></div>";
      });
      if (j.projects && j.projects.length) {
        h += '<div class="tgroup">PROJECTS</div>';
        j.projects.forEach(function (pj) { h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d">&#9889; ' + esc(pj) + "</div></div></div>"; });
      }
      if (j.opportunities && j.opportunities.length) {
        h += '<div class="tgroup">OPPORTUNITIES</div>';
        j.opportunities.forEach(function (oj) { h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d">&#9656; ' + esc(oj) + "</div></div></div>"; });
      }
      h += '<div class="sub" style="margin-top:8px">Note: ' + esc(j.note) + "</div>";
      h += "</div>";
    });

    var ws = DATA.weekSchedule;
    h += '<div class="card"><div class="card-title"><h2>Weekly schedule</h2><span class="tag">college days 3-4 hrs</span></div>';
    h += '<div class="tgroup">DAILY SPLIT</div>';
    ws.daily.forEach(function (d) { h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d">' + esc(d[0]) + '</div></div><span class="badge">' + esc(d[1]) + "</span></div>"; });
    h += '<div class="tgroup">COLLEGE WEEK</div>';
    ws.college.forEach(function (d) { h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d"><b>' + esc(d[0]) + "</b> &#183; " + esc(d[1]) + "</div></div></div>"; });
    h += '<div class="tgroup">HOLIDAYS (~6 hrs)</div>';
    ws.holiday.forEach(function (d) { h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d">' + esc(d[0]) + '</div></div><span class="badge">' + esc(d[1]) + "</span></div>"; });
    h += "</div>";
    h += '<div class="card"><div class="card-title"><h2>Kya NAHI karna</h2><span class="tag">burnout se bacho</span></div>';
    ws.nots.forEach(function (n) {
      h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d">&#10060; ' + esc(n) + "</div></div></div>";
    });
    h += '<div class="sub" style="margin-top:8px"><b>Final priority map:</b> 4th = foundation &#8594; 5th = full-stack + CS &#8594; 6th = ML + prep &#8594; 7th = placements &#8594; 8th = offer/joining. Ek semester, ek week, ek step. &#8734;</div>';
    h += "</div>";
    document.getElementById("page-journey").innerHTML = h;
    save();
  }
  function renderResearch() {
    var h = head("quest. · research", 'Research <span class="accent">workspace</span>.', "Paper reading → gap → idea → experiments → submission. Jo hua wahi — kuch fabricate nahi.");
    var LIFE = ["Topic discovered", "Literature reviewed (5+ papers)", "Research gap identified", "Problem formulated", "Methodology decided", "Experiments / data ready", "Results analysed", "Paper drafted", "Submitted to venue", "Accepted"];
    var ldone = 0;
    LIFE.forEach(function (t2, i2) { if (state.checks.research["life" + i2]) ldone++; });
    h += '<div class="card"><div class="card-title"><h2>Research lifecycle</h2><span class="tag">' + ldone + "/" + LIFE.length + " steps</span></div>";
    h += '<div class="sub">Idea se publication tak — tick = sach mein hua.</div>';
    LIFE.forEach(function (t2, i2) {
      var on = !!state.checks.research["life" + i2];
      h += '<div class="item' + (on ? " done" : "") + '"><div class="check' + (on ? " on" : "") + '" data-action="rescheck" data-key="life' + i2 + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="t' + (on ? " done" : "") + '">' + esc(t2) + "</div></div></div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Paper reading tracker</h2><span class="tag">' + (state.papers || []).length + " papers</span></div>";
    (state.papers || []).forEach(function (p2, ix) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(p2.title) + "</div>";
      h += '<div class="d">' + esc(p2.authors || "—") + (p2.venue ? " · " + esc(p2.venue) : "") + (p2.year ? " · " + esc(p2.year) : "") + " · <b>" + esc(p2.status || "To Read") + "</b></div>";
      if (p2.notes) h += '<div class="d">&#128221; ' + esc(p2.notes) + "</div>";
      h += "</div>";
      if (p2.url) h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(p2.url) + '">Source</span>';
      h += '<span class="btn small ghost" data-action="paperstatus" data-i="' + ix + '">Status &#8635;</span>';
      h += '<span class="btn small ghost" data-action="delpaper" data-i="' + ix + '">&#10005;</span></div>';
    });
    if (!(state.papers || []).length) h += '<div class="sub">Abhi koi paper nahi — pehla add karo (jo paper padha uska problem + method + gap likhna zaroori).</div>';
    h += '<div class="grid2" style="margin-top:10px">';
    h += '<div class="field"><label>Paper title</label><input id="ppTitle" placeholder="Attention Is All You Need"></div>';
    h += '<div class="field"><label>Authors</label><input id="ppAuthors" placeholder="Vaswani et al."></div>';
    h += '<div class="field"><label>Year</label><input id="ppYear" placeholder="2017"></div>';
    h += '<div class="field"><label>Venue</label><input id="ppVenue" placeholder="NeurIPS"></div>';
    h += '<div class="field"><label>Source URL</label><input id="ppUrl" placeholder="https://arxiv.org/..."></div>';
    h += '<div class="field"><label>Notes — problem, method, gap</label><input id="ppNotes" placeholder="kya seekha?"></div>';
    h += "</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="addpaper">+ Add paper</button></div>';
    h += "</div>";

    /* Findings separation — spec §8: never mix evidence types */
    h += '<div class="card"><div class="card-title"><h2>Evidence separation</h2><span class="tag">honesty layer</span></div>';
    h += '<div class="sub">Har cheez alag label ke saath — kabhi mix mat karo:</div>';
    [["Published finding", "paper ka result (source + citation)"], ["My hypothesis", "tumhara idea — abhi unproven"], ["My experimental result", "tumhara run — numbers + setup ke saath"], ["AI suggestion", "copilot/AI se aaya — verify zaroori"], ["Unverified claim", "abhi tak confirm nahi"]].forEach(function (fp) {
      h += '<div class="item" style="padding:7px 4px"><div class="grow"><div class="d"><b>[' + esc(fp[0]) + "]</b> " + esc(fp[1]) + "</div></div></div>";
    });
    h += '<div class="sub" style="margin-top:6px">Idea ko kabhi automatically <b>novel contribution</b> label mat hone dena. Cattle facial recognition / lightweight ViT direction ke liye yehi discipline kaam aayegi.</div></div>';

    /* Experiment tracker */
    h += '<div class="card"><div class="card-title"><h2>Experiment tracker</h2><span class="tag">' + (state.experiments || []).length + " runs</span></div>";
    h += '<div class="sub">Runs log karo — method, metric, honest result. Fabricated results yahan jagah nahi rakhte.</div>';
    (state.experiments || []).forEach(function (xp, xi) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(xp.title) + "</div>";
      h += '<div class="d">method: ' + esc(xp.method || "—") + " &#183; metric: " + esc(xp.metric || "—") + " &#183; result: <b>" + esc(xp.result || "pending") + "</b> &#183; " + esc(xp.status || "planned") + "</div></div>";
      h += '<span class="btn small ghost" data-action="delexp" data-i="' + xi + '">&#10005;</span></div>';
    });
    h += '<div class="grid2" style="margin-top:8px">';
    h += '<div class="field"><label>Experiment title</label><input id="xpTitle" placeholder="Baseline: ResNet50 on dataset-v2"></div>';
    h += '<div class="field"><label>Method / setup</label><input id="xpMethod" placeholder="arch, dataset, split, seed"></div>';
    h += '<div class="field"><label>Metric</label><input id="xpMetric" placeholder="accuracy / mAP / latency"></div>';
    h += '<div class="field"><label>Result (honest — pending allowed)</label><input id="xpResult" placeholder="pending"></div>';
    h += "</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="addexp">+ Log experiment</button></div></div>';

    h += '<div class="card"><div class="card-title"><h2>Submission targets</h2><span class="tag">' + (state.subTargets || []).length + " targets</span></div>";
    h += '<div class="sub">Venue + deadline note karo — reminders ke liye Exam tracker / Calendar export.</div>';
    h += '<div class="row" style="margin-top:8px"><input id="ppSub" class="lita" style="flex:1" placeholder="e.g. IEEE conference — deadline 15 Mar 2027">';
    h += '<button class="btn small primary" data-action="addsub">+ Add</button></div>';
    (state.subTargets || []).forEach(function (s3, i3) {
      h += '<div class="item"><div class="grow"><div class="d">' + esc(s3) + "</div></div>";
      h += '<span class="btn small ghost" data-action="delsub" data-i="' + i3 + '">&#10005;</span></div>';
    });
    h += "</div>";
    document.getElementById("page-research").innerHTML = h;
    save();
  }
  function renderOpensource() {
    var h = head("open. · gsoc & oss", "Open <span class='accent'>source</span>.", "Tier-3 ka tier-1 tag. GSoC 2027 attempt + 2028 target — poora plan.");

    h += '<div class="card"><div class="card-title"><h2>GSoC timeline (2026 actual vs 2027 expected)</h2></div>';
    h += "<table><tr><th>Stage</th><th>2026</th><th>2027 (expected)</th><th>Action</th></tr>";
    DATA.gsoc.timeline.forEach(function (t) {
      h += "<tr><td><b>" + esc(t.stage) + '</b></td><td class="mono dim">' + esc(t.when26) + '</td><td class="mono">' + esc(t.when27) + '</td><td class="dim">' + esc(t.action) + "</td></tr>";
    });
    h += "</table></div>";

    h += '<div class="card"><div class="card-title"><h2>Prep plan</h2></div>';
    DATA.gsoc.prep.forEach(function (p, i) {
      h += listRow("STEP " + (i + 1), esc(p), "");
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Plan B — parallel tracks</h2></div>';
    DATA.gsoc.planb.forEach(function (b) {
      h += listRow(esc(b.when), esc(b.name), "",
        '<span class="btn small ghost" data-action="openlink" data-url="' + esc(b.link) + '">Open &#8599;</span>');
    });
    h += "</div>";

    h += '<div class="sub">Key insight: GSoC mein sabse zyada weight "mentor ko pehle se jaanna + merged PRs" ko milta hai. Proposal se pehle ka 2-3 mahina hi asli selection hai.</div>';

    /* GSoC selection-readiness — evidence-based (spec §9) */
    var GS = [["org", "Organization shortlist banaya (Vacanza Holidays explore kiya)"], ["guide", "Contribution guidelines + README padhe"], ["code", "Repository architecture samjha"], ["issue", "Ek suitable issue pe discussion/comment kiya"], ["pr", "Pehla PR bheja (docs/testing/bugfix)"], ["review", "Maintainer feedback address kiya"], ["merged", "Kam se kam ek merged/meaningful contribution"], ["proposal", "Proposal draft taiyar (technical plan ke saath)"], ["timeline", "Official GSoC timeline + eligibility verified"]];
    var gsDone = 0;
    h += '<div class="card"><div class="card-title"><h2>GSoC readiness</h2><span class="tag">evidence-based checklist</span></div>';
    h += '<div class="sub">Selection guarantee koi nahi de sakta — sirf apni taiyari track karo. Har tick = asli kaam.</div>';
    GS.forEach(function (g) {
      var ong = !!state.checks.gsoc[g[0]];
      if (ong) gsDone++;
      h += '<div class="item' + (ong ? " done" : "") + '"><div class="check' + (ong ? " on" : "") + '" data-action="gsoccheck" data-k="' + g[0] + '">' + (ong ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="t' + (ong ? " done" : "") + '">' + esc(g[1]) + "</div></div></div>";
    });
    h += '<div class="sub">' + gsDone + "/" + GS.length + " ready &#183; initial exploration target: <b>Vacanza Holidays</b></div></div>";
    document.getElementById("page-opensource").innerHTML = h;
    save();
  }

  /* ================================================================ CONTENT */
  function renderContent() {
    var h = head("mad. · brand", "Content <span class='accent'>system</span>.", "Endless by design. Daily LOOP. = engine; baaki verticals roadmap se feed hote hain.");

    /* ---- LinkedIn Post Studio ---- */
    h += '<div class="card"><div class="card-title"><h2>LinkedIn Post Studio</h2><span class="tag">1-click post</span></div>';
    h += '<div class="sub">Apna format banao → daily post auto-generate (aaj ke solved problems se) → ek click mein LinkedIn pe post.</div>';
    h += '<div class="row" style="margin-top:10px">';
    (state.li.templates || []).forEach(function (tp) {
      h += '<button class="chip' + (state.li.active === tp.id ? " on" : "") + '" data-action="lischip" data-id="' + esc(tp.id) + '">' + esc(tp.name) + "</button>";
    });
    h += '<button class="btn small ghost" data-action="linew">+ Naya format</button>';
    h += '<button class="btn small ghost" data-action="lidel">Delete</button></div>';
    h += '<div class="tgroup" style="margin-top:12px">FORMAT · placeholders (button click = insert)</div>';
    h += '<div class="row" style="margin-top:6px">';
    ["{date}", "{day}", "{streak}", "{count}", "{problems}", "{problems_short}", "{total}", "{step}", "{win}", "{week}", "{hashtags}"].forEach(function (p) {
      h += '<button class="chip liphrase" data-action="liph" data-p="' + p + '">' + p + "</button>";
    });
    h += '</div>';
    h += '<textarea class="lita" id="liTpl" rows="8">' + esc(liTpl().body) + '</textarea>';
    h += '<div class="row" style="margin-top:8px">';
    h += '<button class="btn small primary" data-action="lisave">Format save</button>';
    h += '<button class="btn small ghost" data-action="ligen">Aaj ki post generate</button></div>';
    h += '<div class="tgroup" style="margin-top:14px">POST · <span id="liCount">' + liFill(liTpl().body).length + " / 3000</span></div>";
    h += '<textarea class="lita" id="liPost" rows="10">' + esc(liFill(liTpl().body)) + '</textarea>';
    h += '<div class="row" style="margin-top:8px">';
    h += '<button class="btn primary" data-action="lipost"> 1-click Post to LinkedIn</button>';
    h += '<button class="btn small ghost" data-action="licopy">Copy</button>';
    h += '<button class="btn small ghost" data-action="liopen">LinkedIn kholo (paste-ready)</button></div>';
    var tdl = liTokenDaysLeft();
    if (tdl >= 0) {
      h += '<div class="sub" style="margin-top:8px">Token ' + esc(state.li.tokenDate) + " ko set hua — ~" + tdl + " din bache";
      if (tdl <= 10) h += ' <span class="badge red">Jaldi naya token generate karo (Vercel env update)</span>';
      h += "</div>";
    }
    h += '<div class="tgroup" style="margin-top:14px">ONE-TIME SETUP (backend)</div>';
    var liSteps = [
      ["app", "LinkedIn Developer app banao — developers.linkedin.com → My Apps → Create app", "https://developers.linkedin.com/apps"],
      ["products", "Products tab → 'Share on LinkedIn' + 'Sign In with LinkedIn using OpenID Connect' add karo", ""],
      ["token", "Auth tab → OAuth 2.0 tools → Access token generate (scopes: w_member_social openid profile)", ""],
      ["env", "Vercel → Settings → Environment Variables → LINKEDIN_TOKEN (token) + AEVUM_POST_KEY (neeche wali key) → phir redeploy", "https://vercel.com/dashboard"],
      ["key", "Wahi key yahan paste karo aur Test dabao"]
    ];
    liSteps.forEach(function (s) {
      var on = !!state.li.setup[s[0]];
      h += '<div class="item"><div class="check' + (on ? " on" : "") + '" data-action="lisetup" data-k="' + s[0] + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="d">' + esc(s[1]) + "</div></div>";
      if (s[2]) h += '<span class="btn small ghost" data-action="openlink" data-url="' + s[2] + '">Open &#8599;</span>';
      h += "</div>";
    });
    h += '<div class="row" style="margin-top:10px">';
    h += '<input id="liKey" class="lita" style="flex:1" placeholder="AEVUM_POST_KEY yahan paste karo..." value="' + esc(state.li.key || "") + '">';
    h += '<button class="btn small primary" data-action="lisavekey">Key save</button>';
    h += '<button class="btn small ghost" data-action="litest">Test connection</button></div>';
    h += '<div class="sub" style="margin-top:8px">Key kuch secret rakho (jaise vx-7f3k9m) — kisi ko mat dena. Pro tip: LinkedIn engagement subah 8-10 aur sham 5-7 peak pe hoti hai.</div>';
    if ((state.li.posts || []).length) {
      h += '<div class="tgroup" style="margin-top:14px">POST HISTORY · ' + state.li.posts.length + "</div>";
      state.li.posts.slice(0, 5).forEach(function (p) {
        h += '<div class="item"><div class="grow"><div class="d">' + esc(p.date) + " · " + esc(p.text.split("\n")[0].slice(0, 70)) + "</div></div>";
        h += '<span class="badge green">POSTED</span></div>';
      });
    }
    h += "</div>";

    h += '<div class="hero"><div class="big">LOOP. <span class="accent">Day ' + activeDays() + "</span> · posts " + state.mad.day + "</div>";
    h += '<div class="row" style="margin-top:12px">';
    h += '<button class="btn small primary" data-action="post">Aaj ki post done +1</button>';
    h += '<button class="btn small ghost" data-action="foll">Followers: ' + state.mad.followers + "</button></div></div>";
    h += '<div class="card"><div class="card-title"><h2>Aaj ka LOOP. post — auto drafted</h2><button class="btn small primary" data-action="todaypost">Copy</button></div>';
    h += '<div class="tpl">' + esc(todayPost()) + "</div>";
    h += '<div class="sub">Tumhare aaj ke solved problems se bana hai — edit karke post kar do.</div></div>';

    
    h += '<div class="card"><div class="card-title"><h2>Weekly posting grid</h2></div>';
    h += "<table><tr><th>Day</th><th>Post 1</th><th>Post 2</th></tr>";
    DATA.mad.weekGrid.forEach(function (g) {
      h += "<tr><td class='mono'>" + esc(g.day) + "</td><td>" + esc(g.p1) + '</td><td class="dim">' + esc(g.p2) + "</td></tr>";
    });
    h += "</table></div>";

    document.getElementById("page-content").innerHTML = h;
    save();
  }

  /* ================================================================ CHECKLISTS */
  function renderChecklists() {
    var h = head("me · playbooks", "Checklists <span class='accent'>24/7</span>.", "Golden rules, EDGE differentiators, resume checklist — sab tickable.");

    h += "<details open><summary>Golden rules</summary><div class='details-body'>";
    DATA.rules.forEach(function (r, i) {
      h += '<div class="item"><div class="grow"><div class="d">' + (i + 1) + ". " + esc(r) + "</div></div></div>";
    });
    h += "</div></details>";

    h += "<details><summary>EDGE — 15 differentiators</summary><div class='details-body'>";
    DATA.edge.forEach(function (e, i) {
      var on = state.checks.edge[i];
      h += '<div class="item"><div class="check' + (on ? " on" : "") + '" data-action="chk" data-list="edge" data-i="' + i + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="d">' + esc(e) + "</div></div></div>";
    });
    h += "</div></details>";

    h += "<details><summary>Resume checklist</summary><div class='details-body'>";
    DATA.resume.forEach(function (r, i) {
      var on = state.checks.resume[i];
      h += '<div class="item"><div class="check' + (on ? " on" : "") + '" data-action="chk" data-list="resume" data-i="' + i + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="d">' + esc(r) + "</div></div></div>";
    });
    h += "</div></details>";

    h += "<details><summary>GitHub checklist</summary><div class='details-body'>";
    (DATA.checklists2.github || []).forEach(function (g, i) {
      var on = !!state.checks.gh["gh" + i];
      h += '<div class="item' + (on ? " done" : "") + '">';
      h += '<div class="check' + (on ? " on" : "") + '" data-action="itemcheck" data-list="gh" data-key="gh' + i + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="t' + (on ? " done" : "") + '">' + esc(g) + "</div></div></div>";
    });
    h += "</div></details>";

    h += "<details><summary>Portfolio checklist</summary><div class='details-body'>";
    (DATA.checklists2.portfolio || []).forEach(function (p, i) {
      var on = !!state.checks.pf["pf" + i];
      h += '<div class="item' + (on ? " done" : "") + '">';
      h += '<div class="check' + (on ? " on" : "") + '" data-action="itemcheck" data-list="pf" data-key="pf' + i + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="t' + (on ? " done" : "") + '">' + esc(p) + "</div></div></div>";
    });
    h += "</div></details>";

    h += '<div class="card"><div class="card-title"><h2>Quick links</h2></div><div class="row">';
    DATA.links.forEach(function (l) {
      h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(l.url) + '">' + esc(l.name) + " &#8599;</span>";
    });
    h += "</div></div>";

    document.getElementById("page-checklists").innerHTML = h;
    save();
  }

  /* ================================================================ SETTINGS */
  function renderSettings() {
    var h = head("me · settings", "Settings &amp; <span class='accent'>backup</span>.", "Data is device ke browser mein save hota hai.");

    /* Account + Appearance — real app settings */
    h += '<div class="card"><div class="card-title"><h2>Account</h2><a class="btn small ghost" href="#/profile">Edit profile</a></div>';
    h += '<div class="sub">' + esc((state.profile || {}).name || "Vanshika") + " &#183; " + esc((state.profile || {}).tag || "CSE-AIML · 2029") + " &#183; grad " + esc((state.profile || {}).gradYear || 2029) + "</div></div>";

    var ap = state.appearance || {};
    h += '<div class="card"><div class="card-title"><h2>Appearance</h2><span class="tag">theme · accent · motion</span></div>';
    h += '<div class="tgroup">THEME</div><div class="row">';
    [["light", "&#9728;&#65039; Light"], ["dark", "&#127769; Dark"]].forEach(function (t2) {
      h += '<button class="chip' + ((ap.theme || "light") === t2[0] ? " on" : "") + '" data-action="settheme" data-t="' + t2[0] + '">' + t2[1] + "</button>";
    });
    h += "</div>";
    h += '<div class="tgroup">ACCENT</div><div class="row">';
    [["navy", "Navy"], ["bronze", "Bronze"], ["steel", "Steel"]].forEach(function (t3) {
      h += '<button class="chip' + ((ap.accent || "navy") === t3[0] ? " on" : "") + '" data-action="setaccent" data-t="' + t3[0] + '">' + t3[1] + "</button>";
    });
    h += "</div>";
    h += '<div class="row" style="margin-top:12px"><button class="btn small ' + (ap.reduceMotion ? "primary" : "ghost") + '" data-action="togglereduce">Animations: ' + (ap.reduceMotion ? "OFF" : "ON") + "</button>";
    h += '<span class="sub">Theme, accent aur motion — sab yahin se.</span></div>';
    h += "</div>";

    /* Copilot AI layer (optional, approval-gated) */
    var L = state.aiLayer || {};
    h += '<div class="card"><div class="card-title"><h2>Copilot AI layer (optional)</h2><span class="tag">generative · approval-gated</span></div>';
    h += '<div class="sub">Rule-based copilot hamesha free hai. AI answers ke liye apni API key daalo — sirf is browser mein save hoti hai, server pe nahi. AI kabhi khud apply/send nahi karta.</div>';
    h += '<div class="grid2" style="margin-top:8px">';
    h += '<div class="field"><label>API key (OpenAI-compatible)</label><input id="aiKey" type="password" value="' + esc(L.key || "") + '" placeholder="sk-..."></div>';
    h += '<div class="field"><label>Base URL (optional)</label><input id="aiBase" value="' + esc(L.base || "") + '" placeholder="https://api.openai.com/v1"></div>';
    h += '<div class="field"><label>Model</label><input id="aiModel" value="' + esc(L.model || "") + '" placeholder="gpt-4o-mini"></div>';
    h += "</div>";
    h += '<div class="tgroup">PRESET (provider choose karo)</div><div class="row">';
    [["openai", "OpenAI"], ["groq", "Groq (free tier)"], ["openrouter", "OpenRouter"]].forEach(function (pv) {
      h += '<button class="chip" data-action="aipreset" data-p="' + pv[0] + '">' + pv[1] + "</button>";
    });
    h += "</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="saveailayer">Save AI layer</button>';
    h += '<button class="btn ghost" data-action="aitest">Test key</button></div>';
    h += '<div class="sub" style="margin-top:6px">Key galat bol rha hai? 99% provider mismatch hota hai — OpenAI ki key sirf OpenAI pe chalti hai, Gemini/Claude ki nahi. Upar preset dabao phir Test.</div>';
    if (state.aiLast) h += '<div class="taskexp" style="margin-top:8px">' + esc(state.aiLast) + "</div>";
    h += "</div>";

    /* DSA revision intervals */
    h += '<div class="card"><div class="card-title"><h2>DSA revision intervals</h2><span class="tag">spaced repetition</span></div>';
    h += '<div class="sub">Din mein, comma separated (default 1, 3, 7, 14, 30). Configurable — flashcards ka SM-2 alag chalta hai.</div>';
    h += '<div class="row" style="margin-top:8px"><input class="lita" style="flex:1" data-intervals="1" value="' + esc((state.dsa.revIntervals || [1, 3, 7, 14, 30]).join(", ")) + '"></div></div>';

    /* Data health */
    h += '<div class="card"><div class="card-title"><h2>Data health</h2><span class="tag">backup + validation</span></div>';
    h += '<div class="sub">Last backup: <b>' + esc(state.lastBackup || "kabhi nahi ") + "</b> &#183; har ~7 din mein backup lo (bell yaad dilati hai). Migration-safe: export kabhi bhi valid JSON hai.</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn small primary" data-action="validatedata">Validate data</button>';
    h += '<button class="btn small ghost" data-action="export">Export backup</button></div></div>';

    /* Calendar export */
    h += '<div class="card"><div class="card-title"><h2>Calendar export</h2><span class="tag">.ics + Google</span></div>';
    h += '<div class="sub">Saare upcoming deadlines, exams aur live contests — ek click mein phone/laptop calendar mein (30 min reminders ke saath).</div>';
    h += '<div class="row" style="margin-top:10px">';
    h += '<button class="btn primary" data-action="icsdl"> Download .ics file</button>';
    h += '<button class="btn ghost" data-action="gcalall">Google Calendar — next deadline</button></div>';
    h += '<div class="sub" style="margin-top:8px">.ics file: Google/Apple/Outlook sab mein import hoti hai. Phone mein: file kholo → calendar choose → done.</div>';
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Backup &amp; restore</h2></div>';
    h += '<div class="row"><button class="btn primary" data-action="export">Backup download (JSON)</button>';
    h += '<button class="btn ghost" data-action="exportnotes">Notes export (.txt)</button>';
    h += '<button class="btn ghost" data-action="import">Restore from file</button>';
    h += '<button class="btn danger" data-action="reset">Sab reset</button></div>';
    h += '<div class="sub">Mahine mein 1 baar backup zaroor lo. Naya device? Wahan pehle offline file kholo, phir ye backup restore karo.</div></div>';

    h += '<div class="card"><div class="card-title"><h2>Eligibility profile</h2><span class="tag">opportunities filter</span></div>';
    h += '<div class="sub">Ye decide karta hai ki kaunsi opportunities tumhare liye hain — app sirf wahi dikhayega jisme tum eligible ho.</div>';
    h += '<div class="grid2"><div class="field"><label>Abhi ka year</label><select id="pfYear">';
    [1, 2, 3, 4].forEach(function (y) { h += '<option value="' + y + '"' + (+state.profile.year === y ? " selected" : "") + ">Year " + y + "</option>"; });
    h += '</select></div><div class="field"><label>Graduation year</label><select id="pfGrad">';
    [2028, 2029, 2030, 2031].forEach(function (g) { h += '<option value="' + g + '"' + (+state.profile.gradYear === g ? " selected" : "") + ">" + g + "</option>"; });
    h += '</select></div></div>';
    h += '<div class="grid2"><div class="field"><label>Women-only opportunities chahiye?</label><select id="pfWomen">';
    h += '<option value="yes"' + (state.profile.women !== false ? " selected" : "") + '>Haan</option><option value="no"' + (state.profile.women === false ? " selected" : "") + ">Nahi</option>";
    h += '</select></div><div class="field"><label>CGPA band</label><select id="pfCgpa">';
    [["6", "6-7"], ["7", "7-8"], ["8", "8+"]].forEach(function (cb) { h += '<option value="' + cb[0] + '"' + (String(state.profile.cgpaBand) === cb[0] ? " selected" : "") + ">" + cb[1] + "</option>"; });
    h += '</select></div></div>';
    h += '<div class="row" style="margin-top:12px"><button class="btn primary" data-action="saveprofile">Save profile</button></div></div>';

    h += '<div class="card"><div class="card-title"><h2>Cloud sync — phone &#8596; laptop</h2><span class="tag">GitHub Gist</span></div>';
    h += '<div class="sub">Data browser mein save hota hai — isliye phone aur laptop alag-alag rakhte hain. Cloud sync se dono devices ek jaise rahenge. Ek baar setup, phir 2 taps.</div>';
    h += '<div class="field"><label>GitHub Personal Access Token (scope: gist)</label><input id="syncToken" type="password" placeholder="ghp_..." value="' + esc(ghToken()) + '"></div>';
    h += '<div class="sub">Token kaise banayein: github.com/settings/tokens &#8594; "Generate new token (classic)" &#8594; sirf <b>gist</b> scope tick &#8594; copy. Token tumhare device mein hi rehta hai (koi aur nahi dekh sakta).</div>';
    h += '<div class="row" style="margin-top:12px"><button class="btn small primary" data-action="savesync">Token save</button>';
    h += '<button class="btn small ghost" data-action="syncpush">Push (cloud pe daalo)</button>';
    h += '<button class="btn small ghost" data-action="syncpull">Pull (cloud se lao)</button></div>';
    h += '<div class="d" id="syncStatus" style="margin-top:12px;font-weight:700">' + (state.lastSync ? "Last sync: " + esc(state.lastSync) : "Abhi sync nahi hua.") + "</div>";
    h += '<div class="sub">Flow: jis device pe abhi kaam kiya hai wahan <b>PUSH</b> &#8594; doosre device pe <b>PULL</b>. Phone ke purane data ko bhi aise hi cloud pe la sakti ho (phone: Push &#8594; laptop: Pull).</div></div>';

    h += '<div class="card"><div class="card-title"><h2>About</h2></div>';
    h += listRow("PLATFORM", "AEVUM — Endless by design · personal learning platform", "");
    h += listRow("JOURNEY", activeDays() + " active days · streak " + streak() + " din · Week " + planWeek(), "");
    h += listRow("LAST BACKUP", state.lastBackup ? esc(state.lastBackup) + (state.lastBackup === todayKey() ? " (aaj!)" : "") : "kabhi nahi — abhi lo!", "");
    h += listRow("STREAK", streak() + " din (DSA)", "");
    h += listRow("SOLVED", totalSolved() + " / 455 problems", "");
    h += "</div>";

    h += '<div class="sub">Aaj ka mantra: <b>Endless by design</b> — complete hona zaroori nahi, chalta rehna zaroori hai.</div>';

    document.getElementById("page-settings").innerHTML = h;
    save();
  }

  /* ================================================================ SEM OVERVIEW */
  var SEM_RANGES = [
    ["2026-07", "2026-12"], ["2027-01", "2027-05"], ["2027-05", "2027-07"], ["2027-07", "2027-12"],
    ["2027-12", "2028-01"], ["2028-01", "2028-05"], ["2028-05", "2028-07"], ["2028-07", "2028-12"],
    ["2029-01", "2029-05"]
  ];
  function semCollect(i) {
    var r = SEM_RANGES[i] || ["", ""], from = r[0], to = r[1];
    var projs = DATA.pipeline.filter(function (f) { return f.from <= to && f.to >= from && projStats(f).done < projStats(f).total; });
    var dls = allDeadlines().filter(function (d) { return d.to >= from && d.from <= to && isEligible(d.key) && !state.doneRem[d.key]; });
    var hacks = DATA.hackathons.filter(function (hk) { return !hk.rolling && hk.to && hk.to >= from && hk.from <= to; });
    var women = (DATA.women || []).filter(function (w) { return w.to && w.to >= from && w.from <= to && isEligible(w.name); });
    var sks = [];
    DATA.skills.forEach(function (tr) { tr.items.forEach(function (it) { if (it.from <= to && (it.to || it.from) >= from) sks.push(it.t); }); });
    return { projs: projs, dls: dls, hacks: hacks, women: women, sks: sks };
  }
  function semCard(s, i, isNow) {
    var col = semCollect(i);
    var h = '<div class="card' + (isNow ? " focus" : "") + '">';
    h += '<div class="card-title"><h2>' + esc(s.sem) + '</h2>' + (isNow ? '<span class="now-tag">ABHI CHAL RAHA</span>' : '<span class="tag">' + col.dls.length + " deadlines</span>") + "</div>";
    h += '<div class="t big-t amber">' + esc(s.phase) + "</div>";
    h += listRow("DSA TARGET", esc(s.dsa), "");
    h += listRow("DEV + AIML", esc(s.dev), "");
    h += listRow("CAREER", esc(s.career), "");
    h += listRow("NON-NEGOTIABLES", esc(s.rules), "");
    if (col.projs.length) {
      h += '<div class="tgroup">IS SEM KE PROJECTS</div>';
      col.projs.forEach(function (f) {
        var fs2 = projStats(f);
        h += listRow(esc(f.from) + " -> " + esc(f.to), esc(f.name), "", '<span class="badge amber">' + fs2.done + "/" + fs2.total + "</span>");
      });
    }
    if (col.dls.length) {
      h += '<div class="tgroup">IS SEM KI DEADLINES (' + col.dls.length + ")</div>";
      col.dls.slice(0, 8).forEach(function (d) {
        h += listRow(esc(d.type) + " · by " + esc(d.to), esc(d.title), "",
          d.link ? '<span class="btn small ghost" data-action="openlink" data-url="' + esc(d.link) + '">Open &#8599;</span>' : "");
      });
      if (col.dls.length > 8) h += '<div class="sub">+' + (col.dls.length - 8) + " aur — Apply page ke calendar mein.</div>";
    }
    if (col.hacks.length) {
      h += '<div class="tgroup">IS SEM KE HACKATHONS</div>';
      col.hacks.slice(0, 5).forEach(function (hk) {
        h += listRow(esc(hk.when), esc(hk.name), "",
          hk.link ? '<span class="btn small ghost" data-action="openlink" data-url="' + esc(hk.link) + '">Open &#8599;</span>' : "");
      });
    }
    if (col.women.length) {
      h += '<div class="tgroup">WOMEN-ONLY OPPORTUNITIES</div>';
      col.women.forEach(function (w) {
        h += listRow(esc(w.by), esc(w.name), "",
          w.link ? '<span class="btn small ghost" data-action="openlink" data-url="' + esc(w.link) + '">Open &#8599;</span>' : "");
      });
    }
    if (col.sks.length) {
      h += '<div class="tgroup">SKILLS JO SEEKHNI HAIN</div>';
      h += '<div class="d">' + esc(col.sks.join("  ·  ")) + "</div>";
    }
    h += "</div>";
    return h;
  }
  var gpaOpenSem = -1;
  function renderRoadmap() {
    var c = curYM();
    var h = head("plan · sem overview", "Sem-wise <span class='accent'>overview</span>.",
      "Har semester ka POORA snapshot — targets + deadlines + projects + hackathons + women-only opportunities + skills. Sab data se auto-judta hai.");

    /* Exam tracker */
    var exams = (state.exams || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    h += '<div class="card"><div class="card-title"><h2>Exam tracker</h2><span class="tag">countdown + syllabus</span></div>';
    h += '<div class="sub">Har exam ka date + syllabus daalo — countdown dikhega. Marks target neeche calculator se jodo.</div>';
    exams.forEach(function (ex) {
      var dd = examDays(ex.date), over = dd < 0;
      h += '<div class="item' + (ex.done ? " done" : "") + '">';
      h += '<div class="check' + (ex.done ? " on" : "") + '" data-action="examdone" data-id="' + esc(ex.id) + '">' + (ex.done ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="t' + (ex.done ? " done" : "") + '">' + esc(ex.name) + "</div>";
      h += '<div class="d">' + esc(ex.date) + (ex.syl ? " · " + esc(ex.syl) : "") + "</div></div>";
      h += '<span class="badge ' + (over ? "green" : dd <= 3 ? "red" : dd <= 10 ? "amber" : "") + '">' + (over ? "ho gaya" : dd === 0 ? "AAJ!" : "in " + dd + " din") + "</span>";
      h += '<span class="btn small ghost" data-action="gcalsingle" data-id="' + esc(ex.id) + '">GCal</span>';
      h += '<span class="btn small ghost" data-action="delexam" data-id="' + esc(ex.id) + '">&#10005;</span></div>';
    });
    h += '<div class="row" style="margin-top:10px">';
    h += '<input id="exName" class="lita" style="flex:2" placeholder="Exam (jaise DBMS mid-sem)">';
    h += '<input id="exDate" class="lita" style="flex:1" type="date">';
    h += '<input id="exSyl" class="lita" style="flex:2" placeholder="Syllabus (units)">';
    h += '<button class="btn small primary" data-action="addexam">Add exam</button></div>';
    h += "</div>";

    /* Semester flagship projects — 8 workspaces, progressive */
    h += '<div class="card"><div class="card-title"><h2>Semester flagship projects</h2><span class="tag">8 semesters · progressive</span></div>';
    h += '<div class="sub">Har semester ka APNA project — naya challenge, higher complexity. Sab editable — apne ideas replace kar do.</div>';
    ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].forEach(function (sk, ix) {
      var pj = state.semProj[sk] || {};
      h += "<details><summary>SEM " + (ix + 1) + " &#183; " + esc(pj.title || "Untitled") + (pj.approved ? " &#183; &#9989; APPROVED flagship" : " &#183; proposal — approve karo") + "</summary><div class='details-body'>";
      h += '<div class="field"><label>Project title</label><input data-semp="' + sk + '.title" value="' + esc(pj.title || "") + '"></div>';
      h += '<div class="field"><label>Problem statement</label><textarea class="lita" rows="2" data-semp="' + sk + '.problem">' + esc(pj.problem || "") + "</textarea></div>";
      h += '<div class="grid2">';
      h += '<div class="field"><label>Target users</label><input data-semp="' + sk + '.users" value="' + esc(pj.users || "") + '"></div>';
      h += '<div class="field"><label>Gap (existing solutions mein kya nahi)</label><input data-semp="' + sk + '.gap" value="' + esc(pj.gap || "") + '"></div>';
      h += '<div class="field"><label>Tech stack</label><input data-semp="' + sk + '.stack" value="' + esc(pj.stack || "") + '"></div>';
      h += '<div class="field"><label>Milestones</label><input data-semp="' + sk + '.milestones" value="' + esc(pj.milestones || "") + '"></div>';
      h += '<div class="field"><label>GitHub repo</label><input data-semp="' + sk + '.repo" value="' + esc(pj.repo || "") + '" placeholder="github.com/username/..."></div>';
      h += '<div class="field"><label>Core features</label><input data-semp="' + sk + '.features" value="' + esc(pj.features || "") + '"></div>';
      h += "</div>";
      h += '<div class="field"><label>Resume line</label><input data-semp="' + sk + '.resume" value="' + esc(pj.resume || "") + '"></div>';
      h += '<div class="field"><label>Connected skills / learning units (jo is project se seekhoge)</label><input data-semp="' + sk + '.skills" value="' + esc(pj.skills || "") + '" placeholder="jaise: py-oop, fastapi-basics, sql-basics"></div>';
      h += '<div class="field"><label>Interview explanation (decision + trade-off)</label><input data-semp="' + sk + '.interview" value="' + esc(pj.interview || "") + '"></div>';
      h += '<div class="grid2">';
      h += '<div class="field"><label>Research (existing solutions)</label><input data-semp="' + sk + '.research" value="' + esc(pj.research || "") + '"></div>';
      h += '<div class="field"><label>Architecture</label><input data-semp="' + sk + '.architecture" value="' + esc(pj.architecture || "") + '"></div>';
      h += '<div class="field"><label>Testing plan</label><input data-semp="' + sk + '.testing" value="' + esc(pj.testing || "") + '"></div>';
      h += '<div class="field"><label>Deployment</label><input data-semp="' + sk + '.deployment" value="' + esc(pj.deployment || "") + '"></div>';
      h += '<div class="field"><label>Documentation</label><input data-semp="' + sk + '.documentation" value="' + esc(pj.documentation || "") + '"></div>';
      h += '<div class="field"><label>Demo / evaluation</label><input data-semp="' + sk + '.demo" value="' + esc(pj.demo || "") + '"></div>';
      h += "</div>";
      var GATES = [["research", "Research done"], ["competitor", "Competitor analysis"], ["arch", "Architecture review"], ["milestones", "Milestones tracked"], ["testing", "Test coverage"], ["deploy", "Deployed"], ["demo", "Demo ready"], ["resume", "Resume-ready review"]];
      var gDone = 0;
      h += '<div class="tgroup">QUALITY GATES &#183; 8/8 = flagship ready</div>';
      GATES.forEach(function (g8) {
        var on8 = !!(pj.gates || {})[g8[0]];
        if (on8) gDone++;
        h += '<div class="item' + (on8 ? " done" : "") + '" style="padding:8px 4px"><div class="check' + (on8 ? " on" : "") + '" data-action="gatecheck" data-s="' + sk + '" data-g="' + g8[0] + '">' + (on8 ? "&#10003;" : "") + "</div>";
        h += '<div class="grow"><div class="d">' + g8[1] + "</div></div></div>";
      });
      h += '<div class="sub">' + gDone + "/8 gates passed</div>";
      h += '<div class="row" style="margin-top:10px">';
      h += '<button class="btn ' + (pj.approved ? "ghost" : "primary") + '" data-action="approveproj" data-s="' + sk + '">' + (pj.approved ? "&#9989; Approved — hatao" : "&#10003; Isse flagship approve karo") + "</button>";
      h += '<span class="sub">Approval = ye project is semester ka official flagship. Tab tak ye proposal hai.</span></div>';
      h += "</div></details>";
    });
    h += "</div>";
    var curIdx = -1;
    SEM_RANGES.forEach(function (r, i) { if (r[0] <= c && c <= r[1]) curIdx = i; });

    if (curIdx >= 0) h += semCard(DATA.semesters[curIdx], curIdx, true);

    DATA.semesters.forEach(function (s, i) {
      if (i === curIdx) return;
      var col = semCollect(i);
      h += "<details><summary>" + esc(s.sem) + " · " + esc(s.phase) + " — " + col.dls.length + " deadlines</summary><div class='details-body'>";
      h += semCard(s, i, false);
      h += "</div></details>";
    });
    if (!state.gpa) state.gpa = { target: "8.5", sems: [] };
    if (!state.gpa.sems || !state.gpa.sems.length) state.gpa.sems = [];
    while (state.gpa.sems.length < 8) state.gpa.sems.push({ subs: [] });
    /* migration: purana fixed-model -> flexible comps */
    if (state.gpa.sems[0].subs && state.gpa.sems[0].subs[0] && !state.gpa.sems[0].subs[0].comps) {
      state.gpa.sems.forEach(function (sem) {
        sem.subs = (sem.subs || []).map(function (sub) {
          if (sub.comps) return sub;
          var comps = [];
          [["c", "Class perf", 20], ["a", "Assignments", 20], ["p", "Practical", 30], ["m", "Mini project", 20], ["x", "External", 30], ["s", "End Sem", 80]].forEach(function (fd) {
            if (sub[fd[0]] !== undefined && sub[fd[0]] !== null) comps.push({ n: fd[1], max: String(fd[2]), got: String(sub[fd[0]] || "") });
          });
          if (!comps.length) comps = [{ n: "End Sem", max: "80", got: "" }];
          return { name: sub.name || "Subject", cr: sub.cr || "3", comps: comps };
        });
      });
    }
    var gp = state.gpa;
    function mNum(v) { return parseFloat(v); }
    function subComp(sub) {
      var got = 0, max = 0, leftMax = 0, complete = sub.comps.length > 0;
      sub.comps.forEach(function (c2) {
        var mx = mNum(c2.max) || 0;
        max += mx;
        if (c2.got === "" || isNaN(mNum(c2.got))) { complete = false; leftMax += mx; }
        else got += mNum(c2.got);
      });
      return { got: got, max: max, leftMax: leftMax, complete: complete };
    }
    function sgpaFrom(pct) {
      if (pct >= 90) return 10; if (pct >= 80) return 9; if (pct >= 70) return 8;
      if (pct >= 60) return 7; if (pct >= 50) return 6; if (pct >= 40) return 5; return 0;
    }
    function semCredits(sem) {
      var cr = 0;
      (sem.subs || []).forEach(function (sub) { cr += parseFloat(sub.cr) || 0; });
      return cr || (parseFloat(sem.cr) || 20);
    }
    function semDirect(sem) {
      return sem.sg !== "" && sem.sg !== undefined && !isNaN(parseFloat(sem.sg));
    }
    var totPts = 0, totCr = 0, crAll = 0;
    gp.sems.forEach(function (sem) {
      var effCr = semCredits(sem);
      crAll += effCr;
      if (semDirect(sem)) {
        totPts += parseFloat(sem.sg) * effCr; totCr += effCr;
      } else {
        (sem.subs || []).forEach(function (sub) {
          var cr = parseFloat(sub.cr) || 0;
          var sc = subComp(sub);
          if (sc.complete && sc.max > 0) { totPts += sgpaFrom((sc.got / sc.max) * 100) * cr; totCr += cr; }
        });
      }
    });
    var cgpa = totCr ? totPts / totCr : 0;
    var crLeft = crAll - totCr;
    var tgt = parseFloat(gp.target) || 8.5;
    var reqAvg = crLeft > 0 ? Math.max(0, (tgt * crAll - totPts) / crLeft) : 0;
    var needSgpa = Math.min(10, Math.ceil(reqAvg > 0 ? reqAvg : tgt));
    var needPct = ({ 10: 90, 9: 80, 8: 70, 7: 60, 6: 50, 5: 40 })[needSgpa] || 90;

    h += '<div class="card"><div class="card-title"><h2>Marks calculator &#183; flexible per subject</h2><span class="tag">koi bhi pattern</span></div>';
    h += '<div class="row" style="margin-bottom:8px">';
    h += '<span class="badge amber">CGPA abhi: ' + (totCr ? cgpa.toFixed(2) : "—") + "</span>";
    h += '<span class="badge green">Target: ' + esc(gp.target) + '</span><span class="badge">Credits: ' + totCr + "/" + crAll + "</span>";
    h += (crLeft > 0 ? '<span class="badge red">Har subject mein ~' + needPct + "% chahiye</span>" : "") + "</div>";
    h += '<div class="field"><label>Target CGPA</label><input data-path="gpa.target" data-rerender="1" value="' + esc(gp.target) + '"></div>';
    if (crLeft > 0) {
      h += '<div class="tgroup">SEM-WISE SGPA TARGETS &#183; target ' + esc(gp.target) + " ke liye (even distribution)</div>";
      gp.sems.forEach(function (sem, si4) {
        var semCr2 = semCredits(sem);
        if (!semCr2) return;
        var gotSg = "", semDone = false;
        if (semDirect(sem)) {
          gotSg = parseFloat(sem.sg).toFixed(2); semDone = true;
        } else if ((sem.subs || []).length) {
          var spts = 0, scr = 0, allDone = true;
          (sem.subs || []).forEach(function (sub) {
            var cr = parseFloat(sub.cr) || 0;
            var sc = subComp(sub);
            if (sc.complete && sc.max > 0) { spts += sgpaFrom((sc.got / sc.max) * 100) * cr; scr += cr; }
            else allDone = false;
          });
          if (allDone && scr) { gotSg = (spts / scr).toFixed(2); semDone = true; }
        }
        h += '<div class="item"><div class="grow"><div class="t">SEM ' + (si4 + 1) + "</div>";
        h += '<div class="d">' + (semDone ? "<b>SGPA " + gotSg + "</b> — jo aaya, wo count &#10003;" : "<b>~" + reqAvg.toFixed(2) + " SGPA</b> chahiye &#8776; " + needPct + "% &#8776; ~" + Math.round(needPct / 100 * 200) + "/200 marks (har subject avg)") + "</div></div>";
        h += (semDone ? '<span class="badge green">DONE</span>' : '<span class="badge amber">TARGET</span>') + "</div>";
      });
      h += '<div class="sub" style="margin-top:8px">Note: agar ek subject mein 9 SGPA aaye toh doosre mein 10 chahiye — average banao. Sem-wise exact split marks daalte hi auto-adjust ho jaayega.</div>';
    }
    h += '<div class="sub" style="margin-bottom:8px">Har subject ka apna pattern set karo: <b>+ Component</b> se koi bhi cheez add karo (Sessional, Viva, External, Project...), max marks khud set karo. Jismein external nahi — us component ko hata do (×). Grade ladder: 90+ = 10, 80+ = 9, 70+ = 8, 60+ = 7, 50+ = 6 SGPA.</div>';

    gp.sems.forEach(function (sem, si2) {
      if (!sem.subs) sem.subs = [];
      var semPts = 0, semCr = 0, doneSubs = 0;
      var effCr2 = semCredits(sem);
      if (semDirect(sem)) {
        semPts = parseFloat(sem.sg) * effCr2; semCr = effCr2; doneSubs = sem.subs.length;
      } else {
        sem.subs.forEach(function (sub) {
          var cr = parseFloat(sub.cr) || 0;
          var sc = subComp(sub);
          if (sc.complete && sc.max > 0) { semPts += sgpaFrom((sc.got / sc.max) * 100) * cr; semCr += cr; doneSubs++; }
        });
      }
      var semSgpa = semCr ? (semPts / semCr) : 0;
      var openIt = si2 === gpaOpenSem;
      h += "<details" + (openIt ? " open" : "") + "><summary data-action='semopen' data-si='" + si2 + "'>SEM " + (si2 + 1) + " &#183; " + (semDirect(sem) ? "SGPA " + parseFloat(sem.sg).toFixed(2) + " (direct)" : doneSubs + "/" + sem.subs.length + " done &#183; " + (semCr ? "SGPA " + semSgpa.toFixed(2) : "abhi khali")) + "</summary><div class='details-body'>";
      h += '<div class="row" style="margin-bottom:8px">';
      h += '<div class="field" style="margin:0"><label>Sem SGPA (jo sem ho gaye — seedha yahan)</label><input data-gpa="' + si2 + '" data-field="sem_sg" value="' + esc(sem.sg || "") + '" placeholder="—" style="width:110px"></div>';
      h += '<div class="field" style="margin:0"><label>Sem credits (agar subjects nahi)</label><input data-gpa="' + si2 + '" data-field="sem_cr" value="' + esc(sem.cr || "") + '" placeholder="20" style="width:90px"></div>';
      h += '<div class="sub" style="margin:0;flex:1;min-width:200px">Ya neeche subjects ke marks bharo — dono mein se koi EK. Jo sem ho gaya uska seedha SGPA daal do, aage ke targets auto-adjust!</div></div>';
      sem.subs.forEach(function (sub, sj2) {
        var sc = subComp(sub);
        var pct = sc.max ? (sc.got / sc.max) * 100 : 0;
        var sg2 = sc.complete ? sgpaFrom(pct) : null;
        h += '<div class="item" style="display:block"><div class="grid2">';
        h += '<div class="field"><label>Subject</label><input data-gpa="' + si2 + "-" + sj2 + '" data-field="name" value="' + esc(sub.name) + '"></div>';
        h += '<div class="field"><label>Credits</label><input data-gpa="' + si2 + "-" + sj2 + '" data-field="cr" value="' + esc(sub.cr) + '"></div></div>';
        sub.comps.forEach(function (comp, ci2) {
          h += '<div class="comprow">';
          h += '<input class="cn" data-gpa="' + si2 + "-" + sj2 + '" data-field="cn:' + ci2 + '" value="' + esc(comp.n) + '" placeholder="Component">';
          h += '<span class="cmax">max <input data-gpa="' + si2 + "-" + sj2 + '" data-field="cx:' + ci2 + '" value="' + esc(comp.max) + '"></span>';
          h += '<span class="cgot"><input data-gpa="' + si2 + "-" + sj2 + '" data-field="cv:' + ci2 + '" value="' + esc(comp.got) + '" placeholder="—"></span>';
          h += '<button class="btn small danger" data-action="delcomp" data-si="' + si2 + '" data-sj="' + sj2 + '" data-ci="' + ci2 + '">&#10005;</button></div>';
        });
        var hint = "";
        if (!sc.complete && sc.max > 0) {
          var needTotal = Math.round(needPct / 100 * sc.max);
          var rem = needTotal - sc.got;
          if (rem <= 0) {
            hint = '<span class="badge green">Target SAFE &#10003; — is subject se ' + needPct + "% ban jayega (SGPA " + needSgpa + "+)</span>";
          } else if (rem > sc.leftMax) {
            var bestTot = sc.got + sc.leftMax, bestPct = Math.round(bestTot / sc.max * 100);
            hint = '<span class="badge red">Chahiye: ' + rem + " marks (baaki " + sc.leftMax + " mein) &#183; possible NAHI. Best possible: " + bestTot + "/" + sc.max + " = " + bestPct + "% = SGPA " + sgpaFrom(bestPct) + " &#8212; baaki subjects mein compensate karo</span>";
          } else {
            hint = '<span class="badge amber">End sem/baaki mein: ~' + rem + "/" + sc.leftMax + " marks chahiye (target " + needPct + "% = SGPA " + needSgpa + "+)</span>";
          }
        }
        h += '<div class="row" style="margin-top:8px"><span class="badge ' + (sc.complete ? (sg2 >= 8 ? "green" : sg2 >= 6 ? "amber" : "red") : "") + '">' + sc.got + "/" + sc.max + (sc.complete ? " &#183; " + pct.toFixed(0) + "% &#183; SGPA " + sg2 : "") + "</span>" + hint;
        h += '<button class="btn small ghost" data-action="addcomp" data-si="' + si2 + '" data-sj="' + sj2 + '">+ Component</button>';
        h += '<button class="btn small danger" data-action="delsub" data-si="' + si2 + '" data-sj="' + sj2 + '">Subject &#10005;</button></div></div>';
      });
      h += '<div class="row" style="margin-top:10px"><button class="btn small primary" data-action="addsub" data-si="' + si2 + '">+ Subject</button>';
      h += '<span class="badge ' + (semCr ? "green" : "") + '">SEM SGPA: ' + (semCr ? semSgpa.toFixed(2) : "—") + "</span></div>";
      h += "</div></details>";
    });

    h += '<div class="sub" style="margin-top:12px"><b>Marks plan:</b> target ' + tgt + " CGPA ke liye har subject mein ~" + needPct + "% safe hai (grade ladder: 80+ = 9 SGPA, 90+ = 10). Agar target 9+ hai toh zyada tar subjects mein 85-90%+ chahiye — kuch 9, kuch 10, average " + tgt + "+. Assignment/practical/project marks FREE hain — ye lose mat karo. Har subject ka hint bataata hai ki baaki components mein kitne marks chahiye — aur agar impossible ho toh honestly bol deta hai.</div>";
    h += "</div>";

    h += '<div class="sub">Fallback rule: agar plan 2-3 hafte peeche hai to DSA + apply-karna dono zinda rakho — ye do cheezein kabhi compromise nahi.</div>';

    document.getElementById("page-roadmap").innerHTML = h;
    save();
  }


  /* ================= LEARNING TRACK PAGES ================= */
  var TRACK_IDS = ["aiml", "genai", "agents", "rag", "sysd", "hrprep"];
  function trackById(id) { var t = null; (DATA.tracks || []).forEach(function (x) { if (x.id === id) t = x; }); return t; }
  function renderTrack(id) {
    var t = trackById(id);
    var el = document.getElementById("page-track");
    if (!t || !el) return;
    var done = 0, tot = 0;
    t.sections.forEach(function (s) { s.subs.forEach(function (sub) {
      tot += sub.problems.length + String(sub.topics).split(" · ").length;
    }); });
    t.sections.forEach(function (s, si) {
      s.subs.forEach(function (sub, ssi) {
        sub.problems.forEach(function (pr, pi) { if (state.checks.tracks[id + "-" + si + "-" + ssi + "-" + pi]) done++; });
        String(sub.topics).split(" · ").forEach(function (tt, ti) { if (state.checks.tracks[id + "-" + si + "-" + ssi + "-t" + ti]) done++; });
      });
    });
    var h = head(t.kicker, esc(t.name), esc(t.why) + " <b>Window: " + esc(t.from) + " -> " + esc(t.to) + "</b>");
    h += '<div class="hero"><div class="big">Progress: <span class="accent">' + done + "/" + tot + "</span></div>";
    h += '<div class="bar" style="margin-top:12px"><i style="width:' + Math.round((done / Math.max(1, tot)) * 100) + '%"></i></div>';
    var cNow = curYM();
    var wbadge = (t.from <= cNow && cNow <= t.to) ? '<span class="badge amber">ABHI ISKA TIME HAI</span>'
      : (cNow < t.from ? '<span class="badge blue">' + esc(t.from) + " se shuru</span>"
      : '<span class="badge">window done — revision mode</span>');
    h += '<div class="row" style="margin-top:12px">' + wbadge + '<span class="badge">' + esc(t.from) + " -> " + esc(t.to) + '</span><span class="badge green">concepts + practice</span></div></div>';

    t.sections.forEach(function (s, si) {
      var sdone = 0, stot = 0;
      s.subs.forEach(function (sub, ssi) {
        sub.problems.forEach(function (pr, pi) { stot++; if (state.checks.tracks[id + "-" + si + "-" + ssi + "-" + pi]) sdone++; });
        String(sub.topics).split(" · ").forEach(function (tt, ti) { stot++; if (state.checks.tracks[id + "-" + si + "-" + ssi + "-t" + ti]) sdone++; });
      });
      h += '<div class="card"><div class="card-title"><h2>' + esc(s.title) + '</h2><span class="tag">' + sdone + "/" + stot + " done</span></div>";
      h += '<div class="bar green"><i style="width:' + Math.round((sdone / Math.max(1, stot)) * 100) + '%"></i></div>';
      s.subs.forEach(function (sub, ssi) {
        h += '<div class="subsec"><div class="m">' + esc(sub.title) + "</div>";
        h += '<div class="m2">CONCEPTS — samjho, phir tick</div>';
        String(sub.topics).split(" · ").forEach(function (tt, ti) {
          var key = id + "-" + si + "-" + ssi + "-t" + ti, on = !!state.checks.tracks[key];
          h += '<div class="prow' + (on ? " done" : "") + '">';
          h += '<div class="check' + (on ? " on" : "") + '" data-action="trackcheck" data-key="' + key + '">' + (on ? "&#10003;" : "") + "</div>";
          h += '<div class="pt">' + esc(tt) + ' <span class="diff diff-M">CONCEPT</span></div>';
          h += "</div>";
        });
        h += '<div class="m2" style="margin-top:14px">PRACTICE — problems + challenges</div>';
        sub.problems.forEach(function (pr, pi) {
          var key = id + "-" + si + "-" + ssi + "-" + pi, on = !!state.checks.tracks[key];
          h += '<div class="prow' + (on ? " done" : "") + '">';
          h += '<div class="check' + (on ? " on" : "") + '" data-action="trackcheck" data-key="' + key + '">' + (on ? "&#10003;" : "") + "</div>";
          h += '<div class="pt">' + esc(pr.n) + (pr.tag ? ' <span class="diff diff-M">CHALLENGE</span>' : "") + "</div>";
          if (pr.l) h += '<div class="plinks"><span class="lchip" data-action="openlink" data-url="' + esc(pr.l) + '">OPEN</span></div>';
          h += "</div>";
        });
        h += "</div>";
      });
      h += "</div>";
    });

    if (t.res && t.res.length) {
      h += '<div class="card"><div class="card-title"><h2>Resources</h2></div><div class="row">';
      t.res.forEach(function (r) {
        h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(r.url) + '">' + esc(r.name) + " &#8599;</span>";
      });
      h += "</div></div>";
    }
    if (t.qs && t.qs.length) {
      h += '<div class="card"><div class="card-title"><h2>Interview questions — practice</h2></div>';
      t.qs.forEach(function (q) {
        h += '<div class="item"><div class="grow"><div class="d">' + esc(q) + "</div></div></div>";
      });
      h += "</div>";
    }
    h += '<div class="sub">Flow: subtopics samjho -> subproblems solve karo (tick!) -> questions practice. Jab window aaye tab shuru karo.</div>';
    el.innerHTML = h;
    save();
  }


  /* ================= AI PATH — master sequence ================= */
  function renderAiPath() {
    var done = 0, tot = 0;
    DATA.aipath.forEach(function (st, si) {
      st.groups.forEach(function (g, gi) { tot += g.topics.length; });
    });
    DATA.aipath.forEach(function (st, si) {
      st.groups.forEach(function (g, gi) {
        g.topics.forEach(function (tt, ti) { if (state.checks.tracks["ap-" + si + "-" + gi + "-" + ti]) done++; });
      });
    });
    var h = head("loop. · ai path", 'AI <span class="accent">path</span>.',
      "Poora Agentic AI curriculum — 9 stages ka SEQUENCE. Har topic tickable. Jab stage ka window aaye, tab us stage ko kholo.");
    h += navChips("loop", "aipath");
    h += '<div class="hero"><div class="big">Progress: <span class="accent">' + done + "/" + tot + "</span></div>";
    h += '<div class="bar" style="margin-top:12px"><i style="width:' + Math.round((done / Math.max(1, tot)) * 100) + '%"></i></div>';
    h += '<div class="sub">9 stages · 26 groups · ' + tot + ' topics. Sequence matters — 01 se 09 tak. Deep-dive material alag tabs mein hai (ML & AIML, GenAI, Agents, RAG).</div></div>';
    var cNow = curYM();
    DATA.aipath.forEach(function (st, si) {
      var sdone = 0, stot = 0;
      st.groups.forEach(function (g, gi) {
        stot += g.topics.length;
        g.topics.forEach(function (tt, ti) { if (state.checks.tracks["ap-" + si + "-" + gi + "-" + ti]) sdone++; });
      });
      var active = st.from <= cNow && cNow <= st.to;
      h += "<details" + (active ? " open" : "") + "><summary>STAGE " + esc(st.no) + " &#183; " + esc(st.name) + " — " + sdone + "/" + stot + (active ? " &#183; ABHI ISKA TIME" : "") + "</summary><div class='details-body'>";
      h += '<div class="m">' + esc(st.window) + " &#183; " + esc(st.note) + "</div>";
      st.groups.forEach(function (g, gi) {
        var gdone = 0;
        g.topics.forEach(function (tt, ti) { if (state.checks.tracks["ap-" + si + "-" + gi + "-" + ti]) gdone++; });
        h += '<div class="subsec"><div class="m">' + esc(g.title) + " — " + gdone + "/" + g.topics.length + "</div>";
        g.topics.forEach(function (tt, ti) {
          var key = "ap-" + si + "-" + gi + "-" + ti, on = !!state.checks.tracks[key];
          h += '<div class="prow' + (on ? " done" : "") + '">';
          h += '<div class="check' + (on ? " on" : "") + '" data-action="trackcheck" data-key="' + key + '">' + (on ? "&#10003;" : "") + "</div>";
          h += '<div class="pt">' + esc(tt) + ' <span class="diff diff-M">TOPIC</span></div></div>';
        });
        h += '<div class="field"><label>Notes — short revision notes yahan likho (auto-save)</label>';
        h += '<textarea data-path="notes.ap-' + si + "-" + gi + '" style="min-height:64px">' + esc((state.notes["ap-" + si + "-" + gi]) || "") + "</textarea></div>";
        h += "</div>";
      });
      var trk = trackById({ "02": "aiml", "03": "genai", "04": "genai", "05": "agents", "06": "rag", "07": "agents", "08": "agents", "09": "sysd" }[st.no] || "");
      if (trk && trk.res && trk.res.length) {
        h += '<div class="tgroup">IS STAGE KE RESOURCES</div><div class="row">';
        trk.res.forEach(function (r2) {
          h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(r2.url) + '">' + esc(r2.name) + " &#8599;</span>";
        });
        h += "</div>";
      }
      if (trk && trk.qs && trk.qs.length) {
        h += '<div class="tgroup">INTERVIEW QUESTIONS — practice</div>';
        trk.qs.forEach(function (q2) {
          h += '<div class="item"><div class="grow"><div class="d">' + esc(q2) + "</div></div></div>";
        });
      }
      h += "</div></details>";
    });
    h += '<div class="sub">Tip: ek stage kholo -> topics padhte jao -> tick. Resources + interview questions har stage ke andar hain.</div>';
    document.getElementById("page-aipath").innerHTML = h;
    save();
  }

  /* ================================================================ CS CORE */
  function renderCscore() {
    var h = head("learn · cs core", "CS <span class='accent'>core</span>.", "Interviews ka ~30% yahin se aata hai. Har subject ke topics tick karo + interview questions practice karo.");
    var totalDone = 0, totalItems = 0;

    DATA.cs.forEach(function (s, si) {
      var d = 0;
      s.topics.forEach(function (t, ti) { if (state.checks.cs["s" + si + "-" + ti]) d++; });
      totalDone += d; totalItems += s.topics.length;
      h += '<div class="card"><div class="card-title"><h2>' + esc(s.subj) + '</h2><span class="tag">' + d + "/" + s.topics.length + "</span></div>";
      h += '<div class="d amber" style="margin-bottom:10px">' + esc(s.why) + "</div>";
      h += '<div class="bar green"><i style="width:' + Math.round((d / s.topics.length) * 100) + '%"></i></div>';
      s.topics.forEach(function (t, ti) {
        var key = "s" + si + "-" + ti, on = !!state.checks.cs[key];
        h += '<div class="item' + (on ? " done" : "") + '">';
        h += '<div class="check' + (on ? " on" : "") + '" data-action="itemcheck" data-list="cs" data-key="' + key + '">' + (on ? "&#10003;" : "") + "</div>";
        h += '<div class="grow"><div class="t' + (on ? " done" : "") + '">' + esc(t) + "</div></div></div>";
      });
      h += '<div class="field"><label>Notes — ' + esc(s.subj) + ' revision notes</label>';
      h += '<textarea data-path="notes.cs-' + si + '" style="min-height:64px">' + esc((state.notes["cs-" + si]) || "") + "</textarea></div>";
      h += '<div class="row" style="margin-top:12px"><span class="btn small ghost" data-action="openlink" data-url="' + esc(s.url) + '">' + esc(s.res) + " &#8599;</span></div>";
      h += '<div class="tgroup">INTERVIEW QUESTIONS — practice</div>';
      (s.qs || []).forEach(function (q) {
        h += '<div class="item"><div class="grow"><div class="d">' + esc(q) + "</div></div></div>";
      });
      h += "</div>";
    });

    h += '<div class="hero"><div class="big">CS progress: <span class="accent">' + totalDone + "/" + totalItems + "</span></div>";
    h += '<div class="bar" style="margin-top:12px"><i style="width:' + Math.round((totalDone / Math.max(1, totalItems)) * 100) + '%"></i></div>';
    h += '<div class="sub">Revision plan: Oct-Nov 2027 mein OS+CN, Dec mein MCQ sprint. Notes banao — interview se pehle wahi revise hota hai.</div></div>';

    document.getElementById("page-cscore").innerHTML = h;
    save();
  }

  /* ================================================================ PPO + NETWORK */
  function renderPpo() {
    var h = head("career · ppo & network", "PPO + <span class='accent'>networking</span>.", "Internship se job banane wala playbook + cold DM templates + referral math.");

    h += '<div class="hero"><div class="big">PPO <span class="accent">playbook</span></div>';
    h += '<div class="sub">PPO = performance (40%) + visibility (30%) + relationships (30%). Sirf code accha kaafi nahi.</div></div>';

    DATA.ppo.phases.forEach(function (ph) {
      h += '<div class="card"><div class="card-title"><h2>' + esc(ph.ph) + "</h2></div>";
      ph.tips.forEach(function (tip, i) {
        h += '<div class="item"><div class="grow"><div class="d">' + esc(tip) + "</div></div></div>";
      });
      h += "</div>";
    });

    h += '<div class="card"><div class="card-title"><h2>DON\'Ts</h2></div>';
    DATA.ppo.donts.forEach(function (d) {
      h += '<div class="item"><div class="fdot bad">&#10005;</div>';
      h += '<div class="grow"><div class="d">' + esc(d) + "</div></div></div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>LinkedIn checklist</h2><span class="tag">tick karo</span></div>';
    DATA.ppo.linkedin.forEach(function (l, i) {
      var on = !!state.checks.li["li" + i];
      h += '<div class="item' + (on ? " done" : "") + '">';
      h += '<div class="check' + (on ? " on" : "") + '" data-action="itemcheck" data-list="li" data-key="li' + i + '">' + (on ? "&#10003;" : "") + "</div>";
      h += '<div class="grow"><div class="t' + (on ? " done" : "") + '">' + esc(l) + "</div></div></div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Cold DM / email templates</h2><span class="tag">personalize zaroor</span></div>';
    DATA.ppo.templates.forEach(function (tp) {
      h += '<div style="margin-top:12px"><div class="row" style="justify-content:space-between">';
      h += '<div class="t">' + esc(tp.name) + '</div><button class="btn small ghost" data-action="tplcopy" data-name="' + esc(tp.name) + '">Copy</button></div>';
      h += '<div class="tpl">' + esc(tp.text) + "</div></div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Referral math</h2></div>';
    h += '<div class="d amber">' + esc(DATA.ppo.math) + "</div></div>";

    /* Networking contacts CRM (spec Part 16) */
    h += '<div class="card"><div class="card-title"><h2>Networking contacts</h2><span class="tag">' + (state.contacts || []).length + " contacts</span></div>";
    h += '<div class="sub">Real relationships track karo — naam, context, follow-up. Status tap = aage badhta hai.</div>';
    (state.contacts || []).forEach(function (ct, ix) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(ct.name) + "</div>";
      h += '<div class="d">' + esc(ct.org || "—") + (ct.role ? " · " + esc(ct.role) : "") + " · <b>" + esc(ct.status) + "</b>" + (ct.followup ? " · follow-up: " + esc(ct.followup) : "") + "</div>";
      if (ct.context) h += '<div class="d">&#128172; ' + esc(ct.context) + "</div>";
      if (ct.notes) h += '<div class="d">&#128221; ' + esc(ct.notes) + "</div>";
      if ((ct.log || []).length) h += '<div class="d">&#128220; last: ' + esc(ct.log[ct.log.length - 1]) + "</div>";
      if (ct.status === "Referral" || ct.status === "Call/Meet") h += '<div class="d">&#127942; referral path active &#183; company profile se prep jodo</div>';
      h += "</div>";
      if (ct.url) h += '<span class="btn small ghost" data-action="openlink" data-url="' + esc(ct.url) + '">Profile</span>';
      h += '<span class="btn small ghost" data-action="addlog" data-i="' + ix + '">+ Log</span>';
      h += '<span class="btn small ghost" data-action="contactcycle" data-i="' + ix + '">' + esc(ct.status) + " &#8635;</span>";
      h += '<span class="btn small ghost" data-action="delcontact" data-i="' + ix + '">&#10005;</span></div>';
    });
    h += '<div class="grid2" style="margin-top:10px">';
    h += '<div class="field"><label>Name</label><input id="ctName" placeholder="Priya Sharma"></div>';
    h += '<div class="field"><label>Organization</label><input id="ctOrg" placeholder="Microsoft"></div>';
    h += '<div class="field"><label>Role</label><input id="ctRole" placeholder="SDE 2 / Recruiter / Alumni"></div>';
    h += '<div class="field"><label>LinkedIn URL</label><input id="ctUrl" placeholder="linkedin.com/in/..."></div>';
    h += '<div class="field"><label>Context — kaise mili, kya common</label><input id="ctCtx" placeholder="hackathon judge, seniors ke through..."></div>';
    h += '<div class="field"><label>Follow-up date</label><input id="ctFollow" placeholder="2026-12-25"></div>';
    h += '<div class="field"><label>Notes</label><input id="ctNotes" placeholder="kya baat hui, kya next"></div>';
    h += "</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="addcontact">+ Add contact</button></div>';
    h += "</div>";
    document.getElementById("page-ppo").innerHTML = h;
    save();
  }

  /* ---------- cloud sync (GitHub Gist) — phone <-> laptop ---------- */
  function ghToken() { try { return localStorage.getItem("mad-gh-token") || ""; } catch (e) { return ""; } }
  function setGhToken(t) { try { localStorage.setItem("mad-gh-token", t); } catch (e) {} }
  function syncStatus(msg, good) {
    var el = document.getElementById("syncStatus");
    if (el) { el.textContent = msg; el.style.color = good ? "#A8C6A1" : ""; }
  }
  function ghHeaders(token) {
    return { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" };
  }
  function findGist(token) {
    return fetch("https://api.github.com/gists?per_page=100", { headers: ghHeaders(token) })
      .then(function (r) { if (!r.ok) throw new Error("auth"); return r.json(); })
      .then(function (list) {
        for (var i = 0; i < list.length; i++) {
          if (list[i].files && list[i].files["mad-state.json"]) return list[i].id;
        }
        return null;
      });
  }
  function syncPush() {
    var token = ghToken();
    if (!token) { syncStatus("Pehle token save karo (neeche)."); return; }
    syncStatus("Push ho raha hai...");
    var content = JSON.stringify(state, null, 2);
    findGist(token).then(function (id) {
      return fetch("https://api.github.com/gists" + (id ? "/" + id : ""), {
        method: id ? "PATCH" : "POST",
        headers: ghHeaders(token),
        body: JSON.stringify({
          description: "AEVUM \u2014 Track \u00b7 Cover \u00b7 Niche \u00b7 state backup (auto)",
          public: false,
          files: { "mad-state.json": { content: content } }
        })
      });
    }).then(function (r) {
      if (!r.ok) throw new Error("push");
      state.lastSync = todayKey(); save();
      syncStatus("\u2713 Push ho gaya! (cloud backup safe hai \u00b7 " + todayKey() + ")", true);
    }).catch(function () {
      syncStatus("Push fail \u2014 token check karo (gist scope hona chahiye).");
    });
  }
  function syncPull() {
    var token = ghToken();
    if (!token) { syncStatus("Pehle token save karo (neeche)."); return; }
    syncStatus("Pull ho raha hai...");
    findGist(token).then(function (id) {
      if (!id) throw new Error("none");
      return fetch("https://api.github.com/gists/" + id, { headers: ghHeaders(token) });
    }).then(function (r) { if (!r.ok) throw new Error("get"); return r.json(); })
    .then(function (g) {
      var next = JSON.parse(g.files["mad-state.json"].content);
      if (next && next.daily) {
        state = next;
        if (!state.dsa.probs) state.dsa.probs = {};
        if (!state.checks) state.checks = {};
        ["resume", "edge", "skills", "skillsTime", "build", "cs", "li", "gh", "pf", "tracks"].forEach(function (kk) { if (!state.checks[kk]) state.checks[kk] = {}; });
        save(); route();
        syncStatus("\u2713 Pull ho gaya \u2014 data sync! (" + todayKey() + ")", true);
      } else throw new Error("bad");
    }).catch(function (e) {
      syncStatus(e && e.message === "none" ? "Cloud pe backup nahi mila \u2014 pehle doosre device se PUSH karo." : "Pull fail \u2014 token check karo.");
    });
  }

  /* ================= NAV CHIPS (verticals ke sub-tabs) ================= */
  var NAV_CHIPS = {
    loop: [["sheet", "Sheet"], ["aipath", "AI Path"], ["cscore", "CS Core"], ["sysd", "Sys Design"], ["hrprep", "HR"]],
    forge: [["projects", "Projects"], ["skills", "Skills"]],
    career: [["apply", "Apply"], ["prep", "Prep"], ["interviewkit", "Interview Kit"], ["tracker", "Tracker"], ["ppo", "PPO & Network"]],
    plan: [["roadmap", "Roadmap"], ["plan", "Plan"], ["review", "Review"]],
    me: [["apex", "Milestones"], ["content", "Content"], ["checklists", "Checklists"], ["settings", "Settings"]]
  };
  function navChips(group, active) {
    var items = NAV_CHIPS[group] || [];
    if (!items.length) return "";
    var h = '<div class="cluster-tabs">';
    items.forEach(function (it) {
      h += '<a class="ctab' + (active === it[0] ? " on" : "") + '" href="#/' + it[0] + '">' + esc(it[1]) + "</a>";
    });
    return h + "</div>";
  }

  /* ================= CODE ARENA — TUF-style practice ================= */
  var LANGS = [
    { id: "c++", label: "C++ 17", name: "main.cpp" },
    { id: "python", label: "Python 3", name: "main.py" },
    { id: "java", label: "Java", name: "Main.java" },
    { id: "javascript", label: "JavaScript", name: "main.js" }
  ];
  function findProblem(pid) {
    var found = null;
    SHEET.forEach(function (s) { s.subs.forEach(function (sub) { sub.problems.forEach(function (p) { if (p.id === pid) found = { p: p, step: s.title, sub: sub.title }; }); }); });
    return found;
  }

  function pistonRun(src, lang, stdin) {
    var L = { id: "c++", name: "main.cpp" };
    LANGS.forEach(function (x) { if (x.id === lang) L = x; });
    return fetch("https://emkc.org/api/v2/piston/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: L.id, version: "*", files: [{ name: L.name, content: src }], stdin: stdin || "" })
    }).then(function (r) { return r.json(); });
  }
  function normOut(s) {
    return String(s || "").replace(/\r/g, "").split("\n").map(function (l) { return l.replace(/\s+$/, ""); }).join("\n").trim();
  }

  /* ================= OPPORTUNITY PREP ================= */
  function renderPrep() {
    var h = head("career · prep", "Apply <span class='accent'>prep</span>.",
      "Har opportunity ka poora sach: kaise hota hai, kya padhna hai, kya tips. Dashboard saaf — sab kuch yahan hai.");
    h += navChips("career", "prep");

    /* Mock interview simulator */
    h += '<div class="card"><div class="card-title"><h2>Mock Interview Simulator</h2><span class="tag">45 min · timed · report</span></div>';
    if (!state.mock) {
      h += '<div class="sub">Real interview jaisa pressure: intro + 2 random DSA problems + 3 rapid-fire CS/AI questions + self-eval report. Week mein 1-2 mocks = interview fear khatam.</div>';
      h += '<div class="row" style="margin-top:10px"><button class="btn primary" data-action="mocknew"> Mock shuru karo (45 min)</button></div>';
      if ((state.mockHistory || []).length) {
        h += '<div class="tgroup">PAST MOCKS · progress</div>';
        state.mockHistory.slice(0, 5).forEach(function (mh) {
          h += '<div class="item"><div class="grow"><div class="d">' + esc(mh.date) + " · weak: " + esc(mh.weak || "—") + "</div></div>";
          h += '<span class="badge ' + (mh.score >= 70 ? "green" : mh.score >= 40 ? "amber" : "red") + '">' + mh.score + "%</span></div>";
        });
      }
    } else {
      var mk = state.mock;
      h += '<div class="tgroup">ROUND 1 · INTRO (5 min) — awaaz mein bolo!</div>';
      h += '<div class="sub">Apna intro + best project ka 60-sec story bolo (khud ke saamne aloud). Phir rate karo.</div>';
      h += '<div class="row">';
      [["got", "Accha gaya "], ["partial", "Theek-thak"], ["miss", "Rat gaya "]].forEach(function (r6) {
        h += '<button class="btn small ' + (mk.rated.i === r6[0] ? "primary" : "ghost") + '" data-action="mockrate" data-s="i" data-r="' + r6[0] + '">' + r6[1] + "</button>";
      });
      h += "</div>";
      h += '<div class="tgroup">ROUND 2 · DSA (2 × 15 min) — timer on rakho</div>';
      (mk.picks || []).forEach(function (p2, ix) {
        h += '<div class="item"><div class="grow"><div class="m">PROBLEM ' + (ix + 1) + " · " + esc(p2.step) + "</div>";
        h += '<div class="t">' + esc(p2.t) + (p2.d ? ' <span class="diff diff-' + esc(p2.d) + '">' + esc(p2.d) + "</span>" : "") + "</div></div></div>";
        h += '<div class="row" style="margin-bottom:8px">';
        [["got", "Solve "], ["partial", "Approach mili"], ["miss", "Nahi hua"]].forEach(function (r7) {
          h += '<button class="btn small ' + (mk.rated["d" + ix] === r7[0] ? "primary" : "ghost") + '" data-action="mockrate" data-s="d' + ix + '" data-r="' + r7[0] + '">' + r7[1] + "</button>";
        });
        h += "</div>";
      });
      h += '<div class="tgroup">ROUND 3 · RAPID FIRE (10 min) — flashcards jaisa</div>';
      (mk.cards || []).forEach(function (cid, ix) {
        var c2 = flashCard(cid);
        if (!c2) return;
        h += '<div class="item"><div class="grow"><div class="m">Q' + (ix + 1) + " · " + esc(c2.d) + "</div><div class=\"t\">" + esc(c2.q) + "</div></div></div>";
        h += '<div class="row" style="margin-bottom:8px">';
        [["got", "Aata "], ["partial", "Adhoora"], ["miss", "Nahi aata"]].forEach(function (r8) {
          h += '<button class="btn small ' + (mk.rated["q" + ix] === r8[0] ? "primary" : "ghost") + '" data-action="mockrate" data-s="q' + ix + '" data-r="' + r8[0] + '">' + r8[1] + "</button>";
        });
        h += "</div>";
      });
      h += '<div class="row" style="margin-top:10px">';
      h += '<button class="btn primary" data-action="mockend">Finish → report </button>';
      h += '<button class="btn ghost" data-action="mockreset">Cancel</button></div>';
    }
    h += "</div>";

    /* Company prep profiles — interconnected with applications */
    h += '<div class="card"><div class="card-title"><h2>Company prep profiles</h2><span class="tag">' + Object.keys(state.compPrep || {}).length + " companies</span></div>";
    h += '<div class="sub">Process, focus areas, experiences (sources ke saath) — aur Tracker ki applications seedha yahan linked dikhti hain.</div>';
    Object.keys(state.compPrep || {}).forEach(function (ck) {
      var c9 = state.compPrep[ck];
      var nmWord = (c9.name || "").toLowerCase().split(" ")[0];
      var linked = (state.apps || []).filter(function (a9) { return (a9.company || "").toLowerCase().indexOf(nmWord) >= 0; }).length;
      h += "<details><summary>" + esc(c9.name) + (linked ? " &#183; " + linked + " application(s) tracker mein" : " &#183; abhi apply nahi kiya") + "</summary><div class='details-body'>";
      [["process", "Hiring process"], ["dsa", "DSA difficulty & patterns"], ["cs", "CS Core focus"], ["oa", "OA preparation"], ["tech", "Technical interview"], ["hr", "HR round"], ["exp", "Experiences (sources ke saath)"], ["link", "Official careers link"], ["ref", "Referral / contact status"]].forEach(function (f9) {
        h += '<div class="field"><label>' + f9[1] + '</label><input data-comp="' + ck + "." + f9[0] + '" value="' + esc(c9[f9[0]] || "") + '"></div>';
      });
      var CG = [["process", "Process clear hai"], ["plan", "DSA/OA plan ready"], ["practice", "OA practice ki"], ["stories", "STAR stories ready"]];
      var cgDone = 0;
      h += '<div class="tgroup">PREP PROGRESS &#183; placement readiness</div>';
      CG.forEach(function (cg) {
        var ong = !!((c9.done || {})[cg[0]]);
        if (ong) cgDone++;
        h += '<div class="item" style="padding:7px 4px"><div class="check' + (ong ? " on" : "") + '" data-action="compcheck" data-k="' + ck + '" data-g="' + cg[0] + '">' + (ong ? "&#10003;" : "") + "</div>";
        h += '<div class="grow"><div class="d">' + cg[1] + "</div></div></div>";
      });
      h += '<div class="sub">' + cgDone + "/4 ready &#183; STAR stories ke liye Interview Kit &#8594; STAR story bank</div>";
      h += "</div></details>";
    });
    h += "</div>";

    /* Application prep checklist (interconnected: opportunities → prep → tracker) */
    h += '<div class="card"><div class="card-title"><h2>Application prep checklist</h2><span class="tag">har application ke liye</span></div>';
    var appNames = (state.apps || []).map(function (a9) { return a9.company; }).filter(Boolean);
    h += '<div class="sub">JD analyze → resume tailor → referral → apply → follow-up. Har step tracked.</div>';
    if (!appNames.length) h += '<div class="sub">Pehle Tracker mein application add karo — phir yahan uski preparation track hogi.</div>';
    var PREP_STEPS = ["JD analyzed (keywords nikaale)", "Resume tailored (ATS check kiya)", "Referral/contact explore kiya", "Applied (confirmation saved)", "Follow-up date set"];
    appNames.slice(0, 6).forEach(function (cn2, ix2) {
      var st9 = state.appPrep[cn2] || {};
      var done9 = PREP_STEPS.filter(function (s9, i9) { return st9["s" + i9]; }).length;
      h += '<div class="item"><div class="grow"><div class="t">' + esc(cn2) + "</div>";
      h += '<div class="d">' + done9 + "/" + PREP_STEPS.length + " steps &#183; " + PREP_STEPS.map(function (s9, i9) { return (st9["s" + i9] ? "&#9989; " : "&#9898; ") + s9; }).join(" &#183; ") + "</div></div>";
      h += '<button class="btn small ghost" data-action="prepcycle" data-c="' + esc(cn2) + '">Next step &#10003;</button></div>';
    });
    h += "</div>";

    /* Resume versions manager (spec Part 18) */
    h += '<div class="card"><div class="card-title"><h2>Resume versions</h2><span class="tag">' + (state.resumes || []).length + " versions</span></div>";
    h += '<div class="sub">Har role ke liye tailored resume — kaunsa version, kab, kya badla.</div>';
    (state.resumes || []).forEach(function (r3, ix) {
      h += '<div class="item"><div class="grow"><div class="t">' + esc(r3.role) + (r3.company ? " · " + esc(r3.company) : "") + "</div>";
      h += '<div class="d">' + esc(r3.date || "") + (r3.notes ? " · " + esc(r3.notes) : "") + "</div></div>";
      h += '<span class="btn small ghost" data-action="delresume" data-i="' + ix + '">&#10005;</span></div>';
    });
    h += '<div class="grid2" style="margin-top:10px">';
    h += '<div class="field"><label>Role</label><input id="rsRole" placeholder="SDE Intern / AIML Intern"></div>';
    h += '<div class="field"><label>Company (optional)</label><input id="rsCo" placeholder="Microsoft"></div>';
    h += '<div class="field"><label>Notes — kya tailor kiya</label><input id="rsNotes" placeholder="projects reorder, keywords add"></div>';
    h += "</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="addresume">+ Add version</button></div>';
    h += "</div>";

    /* ATS resume keyword check */
    h += '<div class="card"><div class="card-title"><h2>ATS Resume Checker</h2><span class="tag">JD keyword match</span></div>';
    h += '<div class="sub">Resume text + job description paste karo — ATS jaisa keyword match dikhega + missing keywords.</div>';
    h += '<div class="field" style="margin-top:10px"><label>Resume text (copy-paste)</label><textarea class="lita" id="atsResume" rows="5" placeholder="Apna resume ka poora text yahan paste karo..."></textarea></div>';
    h += '<div class="field"><label>Job description (JD) — poori posting paste karo, ya sirf role likho (jaise "aiml intern")</label><textarea class="lita" id="atsJD" rows="5" placeholder="LinkedIn/naukri ki job description paste karo... ya role name likho"></textarea></div>';
    h += '<div class="row" style="margin-top:6px"><span class="sub">Quick roles:</span>';
    [["aiml", "AI/ML"], ["sde", "SDE"], ["data", "Data"], ["frontend", "Frontend"]].forEach(function (r) {
      h += '<button class="chip" data-action="atsrole" data-r="' + r[0] + '">' + r[1] + "</button>";
    });
    h += "</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="atscheck">Check ATS match &#128269;</button></div>';
    h += '<div id="atsOut" style="margin-top:8px"></div>';
    h += "</div>";
    DATA.prep.forEach(function (g) {
      h += "<details><summary>" + esc(g.name) + " &#183; " + esc(g.when) + "</summary><div class='details-body'>";
      h += '<div class="tgroup">PROCESS — kaise hota hai</div>';
      g.rounds.forEach(function (r2, i2) { h += listRow("ROUND " + (i2 + 1), esc(r2), ""); });
      h += '<div class="tgroup">KYA PADHNA HAI</div>';
      g.study.forEach(function (s2) { h += listRow("", esc(s2), ""); });
      h += '<div class="tgroup">TIPS</div>';
      g.tips.forEach(function (tp2) { h += listRow("", esc(tp2), ""); });
      h += "</div></details>";
    });
    h += '<div class="sub">Aur kisi opportunity ka prep chahiye toh bolo — add kar deti hoon!</div>';
    document.getElementById("page-prep").innerHTML = h;
    save();
  }

  /* ================= INTERVIEW KIT ================= */
  function renderInterviewKit() {
    var h = head("career · interview kit", 'Interview <span class="accent">kit</span>.',
      "Interview se 1 din pehle aur us din — sab kuch ek jagah. 10 min mein ready.");
    h += navChips("career", "interviewkit");

    h += '<div class="card"><div class="card-title"><h2>Interview day checklist</h2></div>';
    ["Resume ka latest PDF ready (2 copies)", "Job description 2 baar padh liya", "Company research: product, news, values",
     "STAR stories ready (neeche)", "Questions jo UNSE poochhni hain (neeche)", "Pen + water + charger",
     "Login 15 min pehle (video interviews)", "Phone silent + notifications OFF"].forEach(function (c2, i2) {
      h += listRow("CHECK " + (i2 + 1), esc(c2), "");
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>60-second intro</h2><span class="tag">apne shabdon mein</span></div>';
    h += '<div class="field"><textarea data-path="notes.intro" style="min-height:90px">' + esc((state.notes || {}).intro || "") + "</textarea></div>";
    h += '<div class="sub">Formula: kaun ho -> kya padh rahi ho -> 1-2 achievements -> kya karna chahti ho. Roj 1 baar bolke dekho.</div></div>';

    h += '<div class="card"><div class="card-title"><h2>STAR stories bank</h2><span class="tag">HR tab mein details</span></div>';
    ["Failure / toughest challenge", "Team conflict / leadership", "Deadline pressure", "Quick learning", "Biggest achievement"].forEach(function (s2, i2) {
      h += '<div class="field"><label>' + esc(s2) + '</label><textarea data-path="notes.star' + (i2 + 1) + '" style="min-height:56px">' + esc((state.notes || {})["star" + (i2 + 1)] || "") + "</textarea></div>";
    });
    h += "</div>";

    h += '<div class="card"><div class="card-title"><h2>Last-hour DSA patterns</h2></div>';
    ["Two pointers", "Sliding window", "Binary search (incl. on answers)", "BFS/DFS + connected components",
     "Topological sort", "Dijkstra / shortest paths", "DP: 1D, grid, LIS, knapsack", "Heaps (Kth largest, merge)",
     "Monotonic stack", "Fast-slow pointer + LRU"].forEach(function (pp, i2) {
      h += listRow("PATTERN " + (i2 + 1), esc(pp), "");
    });
    h += '<div class="row" style="margin-top:10px"><span class="btn small ghost" data-action="openlink" data-url="https://leetcode.com">LeetCode warmup &#8599;</span></div></div>';

    h += '<div class="card"><div class="card-title"><h2>Questions jo UNSE poochhni hain</h2></div>';
    ["Team ka din kaisa hota hai?", "Naye logon ka first 90 days kaisa hota hai?", "Role ki sabse badi challenge kya hai?",
     "Success kaise measure karte ho?", "Aage 6 months mein team ka roadmap kya hai?"].forEach(function (q2, i2) {
      h += listRow("Q" + (i2 + 1), esc(q2), "");
    });
    h += "</div>";
    h += '<div class="sub">Mantra: slow bolo, pehle socho phir code karo, approach loud bolo. All the best!</div>';

    /* STAR story bank (spec Part 17) — genuine experiences only */
    h += '<div class="card"><div class="card-title"><h2>STAR story bank</h2><span class="tag">' + (state.starStories || []).length + " stories</span></div>";
    h += '<div class="sub">Behavioral interviews = apni ASLI stories. Invent mat karo — jo hua wahi, STAR format mein.</div>';
    (state.starStories || []).forEach(function (s4, ix) {
      h += "<details><summary>" + esc(s4.q) + "</summary><div class='details-body'>";
      h += '<div class="d"><b>Situation:</b> ' + esc(s4.sit) + "</div>";
      h += '<div class="d"><b>Task:</b> ' + esc(s4.task) + "</div>";
      h += '<div class="d"><b>Action:</b> ' + esc(s4.act) + "</div>";
      h += '<div class="d"><b>Result:</b> ' + esc(s4.res) + "</div>";
      h += '<div class="row" style="margin-top:8px"><button class="btn small ghost" data-action="delstar" data-i="' + ix + '">Delete story</button></div>';
      h += "</div></details>";
    });
    h += '<div class="grid2" style="margin-top:10px">';
    h += '<div class="field"><label>Question</label><select id="stQ">' + ["Tell me about yourself", "Strengths & weaknesses", "Why this company?", "Failure & learning", "Leadership example", "Team conflict", "Tight deadline / pressure", "Ethical dilemma", "Biggest achievement", "Adaptability / change"].map(function (qq) { return "<option>" + qq + "</option>"; }).join("") + "</select></div>";
    h += '<div class="field"><label>Custom question (optional)</label><input id="stQc" placeholder="agar alag sawaal ho"></div>';
    h += '<div class="field"><label>Situation</label><input id="stSit" placeholder="context kya tha"></div>';
    h += '<div class="field"><label>Task</label><input id="stTask" placeholder="tumhari zimmedari"></div>';
    h += '<div class="field"><label>Action</label><input id="stAct" placeholder="tumne KIYA kya"></div>';
    h += '<div class="field"><label>Result — honest, measurable</label><input id="stRes" placeholder="kya hua, kya seekha"></div>';
    h += "</div>";
    h += '<div class="row" style="margin-top:8px"><button class="btn primary" data-action="addstar">+ Add story</button></div>';
    h += "</div>";
    document.getElementById("page-interviewkit").innerHTML = h;
    save();
  }

  /* ================= SPACED REPETITION + APEX ================= */
  var REV_GAPS = (state.dsa && state.dsa.revIntervals && state.dsa.revIntervals.length >= 3) ? state.dsa.revIntervals.slice() : [1, 3, 7, 14, 30];
  function scheduleRev(key, label) {
    if (!state.rev[key]) state.rev[key] = { idx: 0, hist: [] };
    if (!state.rev) state.rev = {};
    var d = new Date(); d.setDate(d.getDate() + REV_GAPS[0]);
    state.rev[key] = { label: label, idx: 0, due: keyOf(d) };
  }
  function dueRevisions() {
    var t = todayKey(), out = [];
    Object.keys(state.rev || {}).forEach(function (k) {
      if (state.rev[k] && state.rev[k].due <= t) out.push({ key: k, r: state.rev[k] });
    });
    return out;
  }
  function apexStats() {
    var ai = 0;
    Object.keys(state.checks.tracks || {}).forEach(function (k) {
      if (k.indexOf("ap-") === 0 && state.checks.tracks[k]) ai++;
    });
    var hours = 0;
    Object.keys(state.daily).forEach(function (k) {
      hours += parseFloat(state.daily[k].hours) || 0;
    });
    return {
      solved: totalSolved(), streak: streak(), ai: ai, posts: state.mad.day,
      apps: state.apps.length, level: Math.floor(journeyPoints() / 30) + 1,
      revisions: state.revDoneCount || 0, hours: Math.round(hours)
    };
  }
  function renderApex() {
    var st2 = apexStats(), unlocked = 0;
    (DATA.badges || []).forEach(function (b) { if ((st2[b.type] || 0) >= b.n) unlocked++; });
    var h = head("me · apex.", 'Milestones <span class="accent">&amp; badges</span>.',
      "Gamified progress — jo unlock hota hai wo khud highlight ho jaata hai. Target: sab kholo!");
    h += navChips("me", "apex");
    h += '<div class="hero"><div class="big">Unlocked: <span class="accent">' + unlocked + "/" + (DATA.badges || []).length + "</span></div>";
    h += '<div class="bar" style="margin-top:12px"><i style="width:' + Math.round((unlocked / Math.max(1, DATA.badges.length)) * 100) + '%"></i></div>';
    h += '<div class="sub">Har badge real progress se unlock hota hai — problems, streaks, posts, topics, revisions, hours.</div></div>';

    /* Placement readiness score */
    var rd = readiness();
    h += '<div class="card"><div class="card-title"><h2>Placement readiness</h2><span class="tag">live score</span></div>';
    h += '<div class="hero"><div class="big">' + rd.score + ' <span class="accent">/ 100</span></div>';
    h += '<div class="bar" style="margin-top:12px"><i style="width:' + rd.score + '%"></i></div>';
    h += '<div class="sub">Sab kuch tumhare real data se. Abhi ka sabse bada blocker: <b>' + esc(rd.low[0]) + " (" + rd.low[1] + "%)</b> — ispe pehle focus karo.</div></div>";
    rd.parts.forEach(function (p) {
      h += '<div class="item"><div class="grow"><div class="d">' + esc(p[0]) + "</div>";
      h += '<div class="bar" style="margin-top:6px"><i style="width:' + p[1] + '%"></i></div></div>';
      h += '<span class="badge ' + (p[1] >= 70 ? "green" : p[1] >= 40 ? "amber" : "red") + '">' + p[1] + "%</span></div>";
    });
    h += '<div class="sub" style="margin-top:8px">Formula: DSA 30% · AI Path 15% · CS Core 15% · Projects 15% · Resume 15% · Applications 10%.</div>';
    h += '<div class="row" style="margin-top:8px"><button class="btn small primary" data-action="progcard"> Progress card banao (PNG download)</button></div>';
    h += "</div>";
    h += '<div class="vgrid">';
    (DATA.badges || []).forEach(function (b) {
      var ok = (st2[b.type] || 0) >= b.n;
      h += '<div class="vcard' + (ok ? " badge-on" : " badge-off") + '">';
      h += '<div class="vn">' + (ok ? "&#127942; " : "&#128274; ") + esc(b.name) + "</div>";
      h += '<div class="vt">' + esc(b.desc) + "</div>";
      h += '<div class="vm">' + (ok ? "UNLOCKED" : "TARGET: " + b.n) + "</div></div>";
    });
    h += "</div>";
    document.getElementById("page-apex").innerHTML = h;
    save();
  }

  /* ================================================================ router */
  /* ================================================================ APP SHELL */
  function applyAppearance() {
    var a = state.appearance || {};
    document.documentElement.setAttribute("data-theme", a.theme === "dark" ? "dark" : "light");
    document.documentElement.setAttribute("data-accent", a.accent || "navy");
    if (a.reduceMotion) document.documentElement.classList.add("reduce-motion");
    else document.documentElement.classList.remove("reduce-motion");
  }
  function initials() {
    var nm = (state.profile && state.profile.name) || "Vanshika";
    return nm.trim().split(/\s+/).map(function (x) { return x[0]; }).slice(0, 2).join("").toUpperCase();
  }
  function bestStreak() {
    var best = 0, run = 0;
    Object.keys(state.daily).sort().forEach(function (k) {
      if (dsaDone(state.daily[k])) { run++; if (run > best) best = run; }
      else run = 0;
    });
    return best;
  }
  function closeMenus() {
    ["bellMenu", "userMenu"].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.classList.remove("show");
    });
  }
  function renderChrome() {
    var p = state.profile || {};
    var nm = (p.name || "Vanshika").trim();
    var av = document.getElementById("topAvatar"); if (av) av.textContent = initials();
    var tn = document.getElementById("topName"); if (tn) tn.textContent = nm.split(/\s+/)[0];
    var n = Object.keys(navAlerts()).length;
    var bd = document.getElementById("bellDot");
    if (bd) { bd.textContent = n ? String(n) : ""; bd.style.display = n ? "inline-flex" : "none"; }
    var sf = document.getElementById("sideFoot");
    if (sf) sf.innerHTML =
      '<div class="streak-chip"><span class="sc-ico">&#128293;</span><div><b>' + streak() + ' day streak</b><small>Aaj kuch tick karo toh continue.</small></div></div>' +
      '<a class="side-user" href="#/profile"><span class="avatar big">' + initials() + '</span>' +
      '<span class="su-txt"><b>' + esc(nm) + '</b><small>' + esc(p.tag || "CSE-AIML · 2029") + '</small></span><span class="chev2">&#8250;</span></a>';
  }
  function bellMenuFill() {
    var el = document.getElementById("bellMenu");
    if (!el) return;
    var alerts = navAlerts();
    var h = '<div class="drop-title">Alerts</div>';
    Object.keys(alerts).forEach(function (k) {
      h += '<a class="drop-item" href="' + ({ review: "#/review", apply: "#/apply", roadmap: "#/roadmap", sheet: "#/sheet", aipath: "#/aipath", projects: "#/projects" }[k] || "#/home") + '"><span class="di-dot"></span>' + esc(alerts[k]) + "</a>";
    });
    if (!Object.keys(alerts).length) h += '<div class="drop-item dim">Sab theek chal rha hai &#10024;</div>';
    el.innerHTML = h;
  }
  /* ---------- accounts (lightweight — is device pe multiple users) ---------- */
  var ACCTS_KEY = "mad-accounts-v1";
  function loadAccts() {
    try {
      var a = JSON.parse(localStorage.getItem(ACCTS_KEY));
      if (a && a.list && a.list.length) return a;
    } catch (e) {}
    return { active: "van", list: [{ id: "van", name: (state.profile && state.profile.name) || "Vanshika" }] };
  }
  function saveAccts(a) { try { localStorage.setItem(ACCTS_KEY, JSON.stringify(a)); } catch (e) {} }
  function acctKey(id) { return id === "van" ? KEY : KEY + "::" + id; }
  function switchAccount(id) {
    var a = loadAccts();
    try { localStorage.setItem(acctKey(a.active), JSON.stringify(state)); } catch (e) {}
    a.active = id;
    saveAccts(a);
    closeMenus();
    location.hash = "#/home";
    location.reload();
  }
  function userMenuFill() {
    var el = document.getElementById("userMenu");
    if (!el) return;
    var dark = (state.appearance || {}).theme === "dark";
    var accts = loadAccts();
    var h = '<div class="drop-title">' + esc((state.profile && state.profile.name) || "Vanshika") + "</div>" +
      '<a class="drop-item" href="#/profile">&#128100; Profile</a>' +
      '<a class="drop-item" href="#/settings">&#9881;&#65039; Settings</a>' +
      '<button class="drop-item" data-action="themetoggle">' + (dark ? "&#9728;&#65039; Light mode" : "&#127769; Dark mode") + "</button>" +
      '<button class="drop-item" data-action="export">&#11015;&#65039; Backup download</button>' +
      '<div class="drop-title">Switch account</div>';
    accts.list.forEach(function (ac) {
      h += '<button class="drop-item' + (ac.id === accts.active ? " on" : "") + '" data-action="switchacct" data-id="' + esc(ac.id) + '">&#128101; ' + esc(ac.name) + (ac.id === accts.active ? " &#10003;" : "") + "</button>";
    });
    h += '<button class="drop-item" data-action="newacct">＋ New account</button>';
    el.innerHTML = h;
  }
  function renderProfile() {
    var p = state.profile || {};
    var h = head("me · account", 'Profile <span class="accent">card</span>.', "Tumhara account — naam, tagline, links. Sab kuch app mein.");
    h += '<div class="card"><div class="profile-head">';
    h += '<span class="avatar xl">' + initials() + "</span><div>";
    h += '<div class="ph-name">' + esc(p.name || "Vanshika") + "</div>";
    h += '<div class="ph-tag">' + esc(p.tag || "CSE-AIML · 2029") + "</div></div></div>";
    h += '<div class="grid2" style="margin-top:14px">';
    h += '<div class="field"><label>Name</label><input id="pfName" value="' + esc(p.name || "") + '" placeholder="Vanshika"></div>';
    h += '<div class="field"><label>Tagline</label><input id="pfTag" value="' + esc(p.tag || "") + '" placeholder="CSE-AIML · 2029"></div>';
    h += '<div class="field"><label>GitHub</label><input id="pfGit" value="' + esc(p.github || "") + '" placeholder="github.com/username"></div>';
    h += '<div class="field"><label>LinkedIn</label><input id="pfLi" value="' + esc(p.linkedin || "") + '" placeholder="linkedin.com/in/username"></div>';
    h += "</div>";
    h += '<div class="field"><label>Bio</label><textarea id="pfBio" rows="3" placeholder="Kuch lines apne baare mein...">' + esc(p.bio || "") + "</textarea></div>";
    h += '<div class="row" style="margin-top:10px"><button class="btn primary" data-action="saveprofile2">Save profile</button>';
    h += '<button class="btn ghost" data-action="progcard">&#128444;&#65039; Progress card</button></div>';
    h += "</div>";
    h += '<div class="stats4">';
    h += '<div class="stat"><div class="n">' + activeDays() + '</div><div class="l">Active days</div></div>';
    h += '<div class="stat"><div class="n">' + streak() + '</div><div class="l">Streak</div></div>';
    h += '<div class="stat"><div class="n">' + totalSolved() + '</div><div class="l">Problems</div></div>';
    h += '<div class="stat"><div class="n">' + state.mad.day + '</div><div class="l">Posts</div></div>';
    h += "</div>";
    document.getElementById("page-profile").innerHTML = h;
    save();
  }

  var TITLES = {
    aipath: "AI Path", apex: "Milestones",
    prep: "Apply Prep", interviewkit: "Interview Kit",
    aiml: "ML & AIML", genai: "Generative AI", agents: "Agentic AI", rag: "RAG Engineering",
    sysd: "System Design + LLD", hrprep: "HR & Behavioral",
    home: "Home", sheet: "Sheet · LOOP.", cscore: "CS Core", skills: "Skills", projects: "Projects · FORGE.",
    roadmap: "Roadmap", plan: "Plan", review: "Review · DRIFT.", ppo: "PPO & Network",
    apply: "Apply", tracker: "Tracker",
    hackathons: "Hackathons · ORBIT.", opensource: "Open Source · BEYOND.", content: "Content · AEVUM.",
    checklists: "CheckLists", settings: "Settings", profile: "Profile", research: "Research", copilot: "AI Mentor", journey: "Career Timeline", studio: "Learning Studio"
  };
  var RENDER = {
    aipath: renderAiPath,
    apex: renderApex,
    prep: renderPrep,
    interviewkit: renderInterviewKit,
    aiml: function () { renderTrack("aiml"); },
    genai: function () { renderTrack("genai"); },
    agents: function () { renderTrack("agents"); },
    rag: function () { renderTrack("rag"); },
    sysd: function () { renderTrack("sysd"); },
    hrprep: function () { renderTrack("hrprep"); },
    home: renderHome, sheet: renderSheet, cscore: renderCscore, skills: renderSkills, projects: renderProjects, roadmap: renderRoadmap, ppo: renderPpo,
    roadmap: renderRoadmap, plan: renderPlan, review: renderReview, cscore: renderCscore, ppo: renderPpo, apply: renderApply, tracker: renderTracker,
    hackathons: renderHackathons, opensource: renderOpensource, content: renderContent,
    checklists: renderChecklists, settings: renderSettings, profile: renderProfile, research: renderResearch, copilot: renderCopilot, journey: renderJourney, studio: renderStudio
  };
  var NAV_TREE = [
    { group: "OVERVIEW" },
    { icon: "&#9679;", label: "Command Center", href: "#/home", key: "home" },
    { icon: "&#9678;", label: "Career Timeline", href: "#/journey", key: "journey" },
    { icon: "&#9670;", label: "Milestones", href: "#/apex", key: "apex" },
    { group: "LEARNING" },
    { icon: "&#8734;", label: "Learning Studio", href: "#/studio", key: "studio" },
    { icon: "&#9654;", label: "AI Curriculum", href: "#/aipath", key: "aipath" },
    { icon: "&#9783;", label: "DSA Lab", href: "#/sheet", key: "sheet" },
    { icon: "&#9638;", label: "CS Fundamentals", href: "#/cscore", key: "cscore" },
    { group: "BUILD" },
    { icon: "&#9889;", label: "Project Studio", href: "#/projects", key: "projects" },
    { icon: "&#9878;", label: "Research Lab", href: "#/research", key: "research" },
    { group: "OPPORTUNITIES" },
    { icon: "&#9733;", label: "Open Source & GSoC", href: "#/opensource", key: "opensource" },
    { icon: "&#9656;", label: "Opportunities", href: "#/apply", key: "apply" },
    { icon: "&#9635;", label: "Applications", href: "#/tracker", key: "tracker" },
    { icon: "&#9998;", label: "Interviews", href: "#/interviewkit", key: "interviewkit" },
    { group: "INTELLIGENCE" },
    { icon: "&#8635;", label: "Career Readiness", href: "#/review", key: "review" },
    { icon: "&#10022;", label: "AI Mentor", href: "#/copilot", key: "copilot" },
    { icon: "&#9881;", label: "Settings", href: "#/settings", key: "settings" }
  ];
  var navOpen = {};
  function renderSideNav(activeKey) {
    var el = document.getElementById("sideNav");
    if (!el) return;
    var alerts = navAlerts();
    var dot = function (key) { return alerts[key] ? '<span class="nav-dot" title="' + esc(alerts[key]) + '"></span>' : ""; };
    var ICO = {
      "Home": ["#C48793", "#E3EBF6"], "Learn": ["#C48793", "#E3EBF6"],
      "Build": ["#A8C6A1", "#E9F1EC"], "Career": ["#C48793", "#F6EAE0"],
      "Events": ["#D9A5AD", "#DCE6F3"], "Plan": ["#B9A8AE", "#2A3452"],
      "Me": ["#D98A8A", "#F6E4E4"]
    };
    function ico(label, glyph) {
      var c = ICO[label] || ["#B9A8AE", "#2A3452"];
      return '<i class="side-ico" style="background:' + c[1] + ";color:" + c[0] + '">' + glyph + "</i>";
    }
    var h = "";
    NAV_TREE.forEach(function (item, gi) {
      if (item.group) { h += '<div class="side-group">' + esc(item.group) + "</div>"; return; }
      if (!item.children) {
        h += '<a class="side-item' + (activeKey === item.key ? " active" : "") + '" href="' + item.href + '">' + ico(item.label, item.icon) + esc(item.label) + dot(item.key) + "</a>";
        return;
      }
      var hasActive = item.children.some(function (c) { return c.key === activeKey; });
      var childDot = item.children.some(function (c) { return alerts[c.key]; });
      var open = navOpen[gi] === undefined ? hasActive : navOpen[gi];
      h += '<div class="side-parent' + (hasActive ? " active-parent" : "") + '" data-action="navtoggle" data-g="' + gi + '">';
      h += ico(item.label, item.icon) + esc(item.label) + (childDot ? '<span class="nav-dot"></span>' : "") + '<span class="chev2">' + (open ? "&#9652;" : "&#9662;") + "</span></div>";
      if (open) {
        h += '<div class="side-children">';
        item.children.forEach(function (c) {
          h += '<a class="side-item child' + (activeKey === c.key ? " active" : "") + '" href="' + c.href + '">' + esc(c.label) + dot(c.key) + "</a>";
        });
        h += "</div>";
      }
    });
    el.innerHTML = h;
  }

  var PAGE_GROUP = { sheet: "loop", cscore: "loop", aiml: "loop", genai: "loop", agents: "loop", rag: "loop", sysd: "loop", hrprep: "loop", projects: "forge", skills: "forge", apply: "career", prep: "career", interviewkit: "career", tracker: "career", ppo: "career", roadmap: "plan", plan: "plan", review: "plan",     apex: "me", content: "me", checklists: "me", settings: "me", profile: "me", research: "arena", copilot: "home", journey: "plan", studio: "loop" };
  function route() {
    var name = (location.hash || "#/home").replace("#/", "").split("?")[0];
    if (!RENDER[name]) name = "home";
    var pages = document.querySelectorAll(".page"), i;
    for (i = 0; i < pages.length; i++) {
      var isTrackPage = pages[i].id === "page-track" && TRACK_IDS.indexOf(name) >= 0;
      pages[i].classList.toggle("on", isTrackPage || pages[i].id === "page-" + name);
    }
    var navs = document.querySelectorAll("[data-nav]");
    for (i = 0; i < navs.length; i++) navs[i].classList.toggle("active", navs[i].getAttribute("data-nav") === name);
    var tt = document.getElementById("topTitle");
    if (tt) tt.textContent = TITLES[name] || "AEVUM";
    var sf = document.getElementById("sideFoot");
      sf.innerHTML = '<div class="fl">&#128293; streak <b>' + streak() + '</b> din</div><div class="fl">active days <b>' + activeDays() + "</b> &#183; W" + planWeek() + "</div>";
    try { RENDER[name](); } catch (e) {
      var errEl = document.getElementById("page-" + name) || document.getElementById("page-track");
      if (errEl) errEl.innerHTML = '<div class="card"><div class="sub">Load issue: ' + esc(e.message) + " — Ctrl+Shift+R se refresh karo.</div></div>";
    }
    renderSideNav(name);
    renderChrome();
    var pgEl = document.getElementById("page-" + name) || document.getElementById("page-track");
    if (pgEl && PAGE_GROUP[name] && pgEl.insertAdjacentHTML) {
      pgEl.insertAdjacentHTML("afterbegin", navChips(PAGE_GROUP[name], name));
    }
    window.scrollTo(0, 0);
  }

  /* ================================================================ events */
  document.addEventListener("click", function (ev) {
    if (ev.target.closest("a, select, input, textarea")) return;
    var t = ev.target.closest("[data-action]");
    if (!t) return;
    var a = t.getAttribute("data-action"), k = todayKey(), rec;

    if (a === "togglesidebar") {
      var sb = document.getElementById("sidebar"), bd = document.getElementById("sideBackdrop");
      if (sb) sb.classList.toggle("open");
      if (bd) bd.classList.toggle("show");
    } else if (a === "closesidebar") {
      var sb2 = document.getElementById("sidebar"), bd2 = document.getElementById("sideBackdrop");
      if (sb2) sb2.classList.remove("open");
      if (bd2) bd2.classList.remove("show");
    } else if (a === "task") {
      rec = dayRec(k); var tk = t.getAttribute("data-k");
      rec.auto[tk] = !rec.auto[tk];
      if (tk === "mad") {
        if (rec.auto[tk] && !rec.postCounted) { state.mad.day++; rec.postCounted = true; }
        else if (!rec.auto[tk] && rec.postCounted) { state.mad.day = Math.max(0, state.mad.day - 1); rec.postCounted = false; }
      }
      save(); renderHome();
      var allRows = document.querySelectorAll("#page-home .task"), dnRows = document.querySelectorAll("#page-home .task.done");
      if (allRows.length && allRows.length === dnRows.length) toast("Aaj ke SAARE tasks done! Endless by design!");
    } else if (a === "prob") {
      var d = +t.getAttribute("data-d");
      state.dsa.total = Math.max(0, state.dsa.total + d);
      rec = dayRec(k); rec.probs = Math.max(0, rec.probs + d);
      if (d > 0) rec.auto.dsa = true;
      save(); route();
    } else if (a === "probcheck") {
      var pid = t.getAttribute("data-id");
      var was = !!state.dsa.probs[pid];
      state.dsa.probs[pid] = !was;
      if (!state.dsa.solvedDate) state.dsa.solvedDate = {};
      state.dsa.solvedDate[pid] = !was ? todayKey() : null;
      if (!was) {
        var infoS = findProblem(pid);
        scheduleRev("dp-" + pid, "DSA: " + (infoS ? infoS.p.t : pid));
      }
      state.dsa.total = Math.max(0, state.dsa.total + (was ? -1 : 1));
      rec = dayRec(k); rec.probs = Math.max(0, rec.probs + (was ? -1 : 1));
      if (!was) rec.auto.dsa = true;
      save(); route();
    } else if (a === "copilotask") {
      state.copilotAsk = t.getAttribute("data-q");
      save(); renderCopilot();
    } else if (a === "addstar") {
      var sq = ((document.getElementById("stQc") || {}).value || "").trim() || ((document.getElementById("stQ") || {}).value || "Story");
      var sit = ((document.getElementById("stSit") || {}).value || "").trim();
      if (!sit) { toast("Situation toh likho — asli experience, invented nahi"); return; }
      state.starStories.unshift({
        q: sq,
        sit: sit,
        task: ((document.getElementById("stTask") || {}).value || "").trim(),
        act: ((document.getElementById("stAct") || {}).value || "").trim(),
        res: ((document.getElementById("stRes") || {}).value || "").trim()
      });
      save(); renderInterviewKit(); toast("STAR story added ");
    } else if (a === "delstar") {
      state.starStories.splice(+t.getAttribute("data-i"), 1); save(); renderInterviewKit();
    } else if (a === "addresume") {
      var rr2 = ((document.getElementById("rsRole") || {}).value || "").trim();
      if (!rr2) { toast("Role likho"); return; }
      state.resumes.unshift({
        role: rr2,
        company: ((document.getElementById("rsCo") || {}).value || "").trim(),
        notes: ((document.getElementById("rsNotes") || {}).value || "").trim(),
        date: todayKey()
      });
      save(); renderPrep(); toast("Resume version added ");
    } else if (a === "delresume") {
      state.resumes.splice(+t.getAttribute("data-i"), 1); save(); renderPrep();
    } else if (a === "addexp") {
      var xt = ((document.getElementById("xpTitle") || {}).value || "").trim();
      if (!xt) { toast("Experiment title daalo"); return; }
      if (!state.experiments) state.experiments = [];
      state.experiments.unshift({ title: xt, method: ((document.getElementById("xpMethod") || {}).value || "").trim(), metric: ((document.getElementById("xpMetric") || {}).value || "").trim(), result: ((document.getElementById("xpResult") || {}).value || "").trim() || "pending", status: "logged" });
      save(); renderResearch(); toast("Experiment logged ✓ — honest numbers only");
    } else if (a === "delexp") {
      state.experiments.splice(+t.getAttribute("data-i"), 1); save(); renderResearch();
    } else if (a === "gsoccheck") {
      var gk = t.getAttribute("data-k");
      state.checks.gsoc[gk] = !state.checks.gsoc[gk];
      save(); renderOpensource();
    } else if (a === "unitstate") {
      var uid = t.getAttribute("data-id"), us = +t.getAttribute("data-s");
      var urec = state.units[uid] || (state.units[uid] = { state: 0, evidence: [], notes: "" });
      if (us >= 5 && !(urec.evidence || []).length) {
        toast("State 5+ ke liye evidence chahiye — neeche proof add karo (honest progress)");
      } else {
        urec.state = us;
        save(); renderStudio();
        toast("State: " + DATA.skillStates[us] + " (" + (unitById(uid) || {}).name + ")");
      }
    } else if (a === "unitev") {
      var uid2 = t.getAttribute("data-id");
      var evv = ((document.getElementById("ev-" + uid2) || {}).value || "").trim();
      if (!evv) { toast("Evidence likho — kya kiya, proof ke saath"); return; }
      if (!state.units[uid2]) state.units[uid2] = { state: 0, evidence: [], notes: "" };
      if (!state.units[uid2].evidence) state.units[uid2].evidence = [];
      state.units[uid2].evidence.push(todayKey() + ": " + evv);
      save(); renderStudio(); toast("Evidence added ✓");
    } else if (a === "unitevdel") {
      var uid3 = t.getAttribute("data-id"), evi = +t.getAttribute("data-i");
      if (state.units[uid3] && state.units[uid3].evidence) state.units[uid3].evidence.splice(evi, 1);
      save(); renderStudio();
    } else if (a === "setphase") {
      state.journey.phase = t.getAttribute("data-p");
      save(); renderJourney(); toast("Phase set: " + t.getAttribute("data-p") + " ");
    } else if (a === "journeycheck") {
      var jk = t.getAttribute("data-key");
      if (!state.journey.checks) state.journey.checks = {};
      state.journey.checks[jk] = !state.journey.checks[jk];
      save(); renderJourney();
    } else if (a === "rescheck") {
      var rkey = t.getAttribute("data-key");
      state.checks.research[rkey] = !state.checks.research[rkey];
      save(); renderResearch();
    } else if (a === "addpaper") {
      var pt = ((document.getElementById("ppTitle") || {}).value || "").trim();
      if (!pt) { toast("Paper title daalo"); return; }
      state.papers.unshift({
        title: pt,
        authors: ((document.getElementById("ppAuthors") || {}).value || "").trim(),
        year: ((document.getElementById("ppYear") || {}).value || "").trim(),
        venue: ((document.getElementById("ppVenue") || {}).value || "").trim(),
        url: ((document.getElementById("ppUrl") || {}).value || "").trim(),
        notes: ((document.getElementById("ppNotes") || {}).value || "").trim(),
        status: "To Read"
      });
      save(); renderResearch(); toast("Paper added  — notes zaroor likhna");
    } else if (a === "delpaper") {
      state.papers.splice(+t.getAttribute("data-i"), 1); save(); renderResearch();
    } else if (a === "paperstatus") {
      var pidx = +t.getAttribute("data-i");
      var FLOWP = ["To Read", "Reading", "Read", "Summarised"];
      if (state.papers[pidx]) {
        var ci6 = FLOWP.indexOf(state.papers[pidx].status || "To Read");
        state.papers[pidx].status = FLOWP[(ci6 + 1) % FLOWP.length];
        save(); renderResearch();
      }
    } else if (a === "addsub") {
      var sv = ((document.getElementById("ppSub") || {}).value || "").trim();
      if (!sv) { toast("Venue + deadline likho"); return; }
      state.subTargets.push(sv); save(); renderResearch();
    } else if (a === "delsub") {
      state.subTargets.splice(+t.getAttribute("data-i"), 1); save(); renderResearch();
    } else if (a === "addcontact") {
      var cn = ((document.getElementById("ctName") || {}).value || "").trim();
      if (!cn) { toast("Naam daalo"); return; }
      state.contacts.unshift({
        name: cn,
        org: ((document.getElementById("ctOrg") || {}).value || "").trim(),
        role: ((document.getElementById("ctRole") || {}).value || "").trim(),
        url: ((document.getElementById("ctUrl") || {}).value || "").trim(),
        context: ((document.getElementById("ctCtx") || {}).value || "").trim(),
        notes: ((document.getElementById("ctNotes") || {}).value || "").trim(),
        log: [], last: "",
        status: "To Connect",
        followup: ((document.getElementById("ctFollow") || {}).value || "").trim()
      });
      save(); renderPpo(); toast("Contact added ");
    } else if (a === "delcontact") {
      state.contacts.splice(+t.getAttribute("data-i"), 1); save(); renderPpo();
    } else if (a === "contactcycle") {
      var cidx = +t.getAttribute("data-i");
      var FLOWC = ["To Connect", "Connected", "Messaged", "Replied", "Call/Meet", "Referral", "Closed"];
      if (state.contacts[cidx]) {
        var ci7 = FLOWC.indexOf(state.contacts[cidx].status || "To Connect");
        state.contacts[cidx].status = FLOWC[(ci7 + 1) % FLOWC.length];
        save(); renderPpo();
      }
    } else if (a === "compcheck") {
      var cck = t.getAttribute("data-k"), ccg = t.getAttribute("data-g");
      if (state.compPrep && state.compPrep[cck]) {
        if (!state.compPrep[cck].done) state.compPrep[cck].done = {};
        state.compPrep[cck].done[ccg] = !state.compPrep[cck].done[ccg];
        save(); renderPrep();
      }
    } else if (a === "gatecheck") {
      var gsk = t.getAttribute("data-s"), gk = t.getAttribute("data-g");
      if (state.semProj && state.semProj[gsk]) {
        if (!state.semProj[gsk].gates) state.semProj[gsk].gates = {};
        state.semProj[gsk].gates[gk] = !state.semProj[gsk].gates[gk];
        save(); renderRoadmap();
      }
    } else if (a === "findprob") {
      searchQ = t.getAttribute("data-q") || "";
      if (location.hash === "#/sheet") route(); else location.hash = "#/sheet";
    } else if (a === "addlog") {
      var lgi = +t.getAttribute("data-i");
      var msg = prompt("Interaction note? (kya baat hui, kya next)");
      if (msg && state.contacts && state.contacts[lgi]) {
        if (!state.contacts[lgi].log) state.contacts[lgi].log = [];
        state.contacts[lgi].log.push(todayKey() + ": " + msg.trim());
        state.contacts[lgi].last = todayKey();
        save(); renderPpo();
      }
    } else if (a === "prepcycle") {
      var pcv = t.getAttribute("data-c");
      if (!state.appPrep[pcv]) state.appPrep[pcv] = {};
      for (var ps9 = 0; ps9 < 5; ps9++) {
        if (!state.appPrep[pcv]["s" + ps9]) { state.appPrep[pcv]["s" + ps9] = true; break; }
      }
      save(); renderPrep(); toast("Prep step done ");
    } else if (a === "validatedata") {
      var nP = Object.keys((state.dsa || {}).probs || {}).length, nR = Object.keys(state.rev || {}).length;
      var okAll = !!state.daily && Array.isArray(state.apps) && !!state.gpa && !!state.semProj && !!state.dsa;
      toast(okAll ? "Data valid  — " + nP + " problems · " + nR + " revisions · " + (state.contacts || []).length + " contacts" : "Data shape issue — backup se restore karo!");
    } else if (a === "approveproj") {
      var psk = t.getAttribute("data-s");
      if (state.semProj && state.semProj[psk]) {
        state.semProj[psk].approved = !state.semProj[psk].approved;
        save(); renderRoadmap();
        toast(state.semProj[psk].approved ? "Flagship approved " : "Wapas proposal");
      }
    } else if (a === "saveailayer") {
      state.aiLayer = {
        key: ((document.getElementById("aiKey") || {}).value || "").trim(),
        base: ((document.getElementById("aiBase") || {}).value || "").trim(),
        model: ((document.getElementById("aiModel") || {}).value || "").trim()
      };
      save(); renderSettings(); toast("AI layer saved ");
    } else if (a === "askai") {
      var aq = ((document.getElementById("aiQ") || {}).value || "").trim();
      if (!aq) { toast("Kuch toh poocho"); return; }
      var L3 = state.aiLayer || {};
      askAI(aq, function (ans, okFlag) {
        if (!okFlag) {
          var ql = aq.toLowerCase();
          var kind3 = "week";
          if (/aaj|today|abhi kya/.test(ql)) kind3 = "aaj";
          else if (/focus|topic|kis|weak|seekh|padh|revision/.test(ql)) kind3 = "seekh";
          else if (/interview|ready|taiyar/.test(ql)) kind3 = "ready";
          else if (/apply|kahan|opportunity|job|intern/.test(ql)) kind3 = "apply";
          var ra = copilotAnswer(kind3);
          ans = "[AI offline — rule-based jawab] " + ra.t + ": " + ra.d.replace(/<[^>]*>/g, "");
        }
        state.aiLast = ans; save(); renderCopilot();
      });
    } else if (a === "aipreset") {
      var pp = t.getAttribute("data-p");
      var PRESETS = {
        openai: { base: "https://api.openai.com/v1", model: "gpt-4o-mini" },
        groq: { base: "https://api.groq.com/openai/v1", model: "llama-3.3-70b-versatile" },
        openrouter: { base: "https://openrouter.ai/api/v1", model: "openai/gpt-4o-mini" }
      };
      var P = PRESETS[pp];
      if (P) {
        if (!state.aiLayer) state.aiLayer = { key: "", base: "", model: "" };
        state.aiLayer.base = P.base;
        state.aiLayer.model = P.model;
        save(); renderSettings();
        toast(pp + " preset set  — apni key paste karo → Save → Test");
      }
    } else if (a === "aitest") {
      if (!state.aiLayer || !state.aiLayer.key) { toast("Pehle key paste + Save karo"); return; }
      askAI("ping — sirf 'ok' likho", function (ans) {
        var good = ans && ans.indexOf("API:") !== 0 && ans.indexOf("Network") !== 0;
        state.aiLast = (good ? " Key SAHI hai — test response: " : " Problem: ") + ans;
        save(); renderSettings();
        toast(good ? "Key working " : "Key issue — reason neeche dikha");
      });
    } else if (a === "dsaexport") {
      try {
        var payload = {
          exported: todayKey(), app: "AEVUM",
          problems: state.dsa.probs || {}, statuses: state.dsa.st || {},
          meta: state.dsa.meta || {}, solvedDate: state.dsa.solvedDate || {},
          stars: state.dsa.stars || {}, revIntervals: state.dsa.revIntervals || null,
          revisions: state.rev || {}
        };
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob), link = document.createElement("a");
        link.href = url; link.download = "aevum-dsa-progress-" + todayKey() + ".json";
        document.body.appendChild(link); link.click();
        setTimeout(function () { URL.revokeObjectURL(url); if (link.remove) link.remove(); }, 500);
        toast("DSA progress exported  — safe backup");
      } catch (e) { toast("Export fail: " + (e && e.message ? e.message : "try again")); }
    } else if (a === "dsax") {
      var dx = t.getAttribute("data-id");
      expDsa = (expDsa === dx) ? "" : dx;
      renderSheet();
    } else if (a === "dsast") {
      setDsaStatus(t.getAttribute("data-id"), t.getAttribute("data-s"));
    } else if (a === "remdone") {
      var rid = t.getAttribute("data-id");
      state.doneRem[rid] = !state.doneRem[rid];
      save(); route();
      if (state.doneRem[rid]) toast("Done — permanently! Kal phir nahi dikhega.");
    } else if (a === "liveyes") {
      state.liveRem[t.getAttribute("data-id")] = true; save(); route(); toast("Theek hai — ab ye actionable list mein hai!");
    } else if (a === "liveno") {
      state.liveRem[t.getAttribute("data-id")] = false; save(); route(); toast("OK — jab live aayega tabhi dikhega.");
    } else if (a === "dismisswelcome") {
      state.dismissedWelcome = true; save(); renderHome();
    } else if (a === "saveprofile") {
      var yv = (document.getElementById("pfYear") || {}).value || "2";
      var gv = (document.getElementById("pfGrad") || {}).value || "2029";
      var wv = (document.getElementById("pfWomen") || {}).value || "yes";
      var cv = (document.getElementById("pfCgpa") || {}).value || "8";
      state.profile = { year: +yv, gradYear: +gv, women: wv === "yes", cgpaBand: cv };
      save(); renderSettings(); toast("Profile updated — ab sirf eligible opportunities dikhengi!");
    } else if (a === "buildtask") {
      var bk = t.getAttribute("data-key");
      state.checks.build[bk] = true;
      if (state.buildAssign) state.buildAssign.queue = state.buildAssign.queue.filter(function (q) { return q.key !== bk; });
      save(); route(); toast("Build task done! Kal naya chhota task aa jaayega.");
    } else if (a === "addtask") {
      var ntk = ((document.getElementById("newTask") || {}).value) || "";
      ntk = ntk.trim();
      if (!ntk) { toast("Pehle task likho"); return; }
      rec = dayRec(k); rec.custom.push({ text: ntk, done: false });
      save(); renderHome(); toast("Task added ");
    } else if (a === "ctask") {
      rec = dayRec(k);
      var cix = +t.getAttribute("data-i");
      if (rec.custom[cix]) rec.custom[cix].done = !rec.custom[cix].done;
      save(); renderHome();
    } else if (a === "deltask") {
      rec = dayRec(k);
      rec.custom.splice(+t.getAttribute("data-i"), 1);
      save(); renderHome();
    } else if (a === "taskexp") {
      var exk = t.getAttribute("data-key");
      expTask = (expTask === exk) ? "" : exk;
      renderHome();
    } else if (a === "revforget") {
      var rfk = t.getAttribute("data-key");
      var ritem = (state.rev || {})[rfk];
      if (ritem) {
        ritem.ef = Math.max(1.3, (ritem.ef || 2.5) - 0.2);
        if (!ritem.hist) ritem.hist = [];
        ritem.hist.push(todayKey() + " \u2717 forgot");
        ritem.iv = 1; ritem.idx = 0;
        var dd4 = new Date(); dd4.setDate(dd4.getDate() + 1);
        ritem.due = keyOf(dd4);
        save(); route(); toast("Koi nahi — kal phir. Ease factor kam hui (SM-2).");
      }
    } else if (a === "mocknew") {
      var picks2 = nextProblems(2).map(function (x) { return { id: x.id, t: x.p.t, step: x.sname, d: x.p.d }; });
      var cards2 = flashIds("all").slice(0, 3);
      state.mock = { at: todayKey(), picks: picks2, cards: cards2, rated: {} };
      save(); renderPrep(); toast("Mock shuru! 45 min — all the best ");
    } else if (a === "mockrate") {
      if (state.mock) { state.mock.rated[t.getAttribute("data-s")] = t.getAttribute("data-r"); save(); renderPrep(); }
    } else if (a === "mockend") {
      if (!state.mock) return;
      var pts6 = 0, tot6 = 0, weak6 = [];
      Object.keys(state.mock.rated).forEach(function (sk) {
        tot6++;
        var rv = state.mock.rated[sk];
        if (rv === "got") pts6 += 2;
        else if (rv === "partial") { pts6 += 1; weak6.push(sk); }
        else weak6.push(sk);
      });
      var score6 = tot6 ? Math.round(pts6 / (tot6 * 2) * 100) : 0;
      var nm6 = { i: "intro", d0: "DSA 1", d1: "DSA 2", q0: "CS Q1", q1: "CS Q2", q2: "CS Q3" };
      if (!state.mockHistory) state.mockHistory = [];
      state.mockHistory.unshift({ date: todayKey(), score: score6, weak: weak6.map(function (w) { return nm6[w] || w; }).join(", ") });
      state.mock = null; save(); renderPrep();
      toast("Mock done! Score: " + score6 + "% — report upar hai ");
    } else if (a === "mockreset") {
      state.mock = null; save(); renderPrep();
    } else if (a === "progcard") {
      progressCard();
    } else if (a === "fixstreak") {
      var nS = prompt("Ab tak kitne din ki streak chal rahi hai? (jitne din post/kaam kiya)", "12");
      if (nS !== null && !isNaN(+nS) && +nS > 0) {
        for (var di = 0; di < Math.min(365, +nS); di++) {
          var dd2 = new Date(); dd2.setDate(dd2.getDate() - di);
          var r2 = dayRec(keyOf(dd2));
          r2.auto.dsa = true;
        }
        save(); route(); toast("Streak backfill ho gayi!");
      }
    } else if (a === "fixposts") {
      var nP = prompt("Ab tak kitni posts ho gayi hain?", String(state.mad.day));
      if (nP !== null && !isNaN(+nP)) {
        state.mad.day = Math.max(0, +nP); save(); route(); toast("Posts count updated!");
      }
    } else if (a === "timertoggle") {
      timerRunning = !timerRunning;
      if (timerRunning && !timerIv) timerIv = setInterval(tickTimer, 1000);
      renderHome();
    } else if (a === "timerreset") {
      timerRunning = false; timerSec = 1500;
      if (timerIv) { clearInterval(timerIv); timerIv = null; }
      renderHome();
    } else if (a === "navtoggle") {
      var gi = +t.getAttribute("data-g");
      var curOpen = navOpen[gi] === undefined ? true : navOpen[gi];
      navOpen[gi] = !curOpen;
      renderSideNav((location.hash || "").replace("#/", "").split("?")[0]);
    } else if (a === "starprob") {
      var sid = t.getAttribute("data-id");
      if (!state.dsa.stars) state.dsa.stars = {};
      if (state.dsa.stars[sid]) delete state.dsa.stars[sid]; else state.dsa.stars[sid] = true;
      save(); route();
    } else if (a === "exportnotes") {
      var lines = ["AEVUM NOTES — " + todayKey()];
      Object.keys(state.notes || {}).forEach(function (k) {
        if (state.notes[k]) lines.push("\n## " + k + "\n" + state.notes[k]);
      });
      var blob = new Blob([lines.join("\n")], { type: "text/plain" });
      var url = URL.createObjectURL(blob), lk = document.createElement("a");
      lk.href = url; lk.download = "aevum-notes-" + todayKey() + ".txt";
      document.body.appendChild(lk); lk.click(); lk.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      toast("Notes export ho gaye!");
    } else if (a === "aitick") {
      var akey = t.getAttribute("data-key");
      state.checks.tracks[akey] = true;
      scheduleRev("ar-" + akey, "AI Path: " + (t.textContent || "topic").trim());
      if (state.aiAssign) state.aiAssign.queue = state.aiAssign.queue.filter(function (q) { return q.key !== akey; });
      save(); route(); toast("AI Path topic done! Kal naya topic aa jaayega.");
    } else if (a === "revdone") {
      var rk = t.getAttribute("data-key");
      var item = (state.rev || {})[rk];
      if (item) {
        item.ef = Math.max(1.3, (item.ef || 2.5) + 0.1);
        item.iv = Math.min(90, Math.max(2, Math.round((item.iv || 3) * item.ef)));
        if (!item.hist) item.hist = [];
        item.hist.push(todayKey() + " \u2713 revised");
        item.idx = (item.idx || 0) + 1;
        if (item.idx >= REV_GAPS.length) { delete state.rev[rk]; }
        else { var dd3 = new Date(); dd3.setDate(dd3.getDate() + item.iv); item.due = keyOf(dd3); }
        state.revDoneCount = (state.revDoneCount || 0) + 1;
        if (rk.indexOf("dp-") === 0) { dsaMeta(rk.slice(3)).revs = (dsaMeta(rk.slice(3)).revs || 0) + 1; }
      }
      save(); route(); toast("Revision done! Agla cycle pe schedule ho gaya.");
    } else if (a === "contribmode") {
      contribMode = t.getAttribute("data-t"); renderReview();
    } else if (a === "semopen") {
      var sio = +t.getAttribute("data-si");
      gpaOpenSem = (gpaOpenSem === sio) ? -1 : sio;
    } else if (a === "addcomp") {
      var aci = +t.getAttribute("data-si"), acj = +t.getAttribute("data-sj");
      if (state.gpa && state.gpa.sems[aci] && state.gpa.sems[aci].subs[acj]) {
        state.gpa.sems[aci].subs[acj].comps.push({ n: "Sessional", max: "25", got: "" });
        gpaOpenSem = aci; save(); renderRoadmap();
      }
    } else if (a === "delcomp") {
      var dci = +t.getAttribute("data-si"), dcj = +t.getAttribute("data-sj"), dck = +t.getAttribute("data-ci");
      if (state.gpa && state.gpa.sems[dci] && state.gpa.sems[dci].subs[dcj]) {
        state.gpa.sems[dci].subs[dcj].comps.splice(dck, 1);
        gpaOpenSem = dci; save(); renderRoadmap();
      }
    } else if (a === "addsub") {
      var sIdx = +t.getAttribute("data-si");
      if (state.gpa && state.gpa.sems[sIdx]) {
        state.gpa.sems[sIdx].subs.push({ name: "Subject " + (state.gpa.sems[sIdx].subs.length + 1), cr: "3", comps: [{ n: "Class perf", max: "20", got: "" }, { n: "Assignments", max: "20", got: "" }, { n: "External", max: "30", got: "" }, { n: "End Sem", max: "80", got: "" }] });
        gpaOpenSem = sIdx; save(); renderRoadmap();
      }
    } else if (a === "delsub") {
      var sI = +t.getAttribute("data-si"), sJ = +t.getAttribute("data-sj");
      if (state.gpa && state.gpa.sems[sI]) { state.gpa.sems[sI].subs.splice(sJ, 1); gpaOpenSem = sI; save(); renderRoadmap(); }
    } else if (a === "contest") {
      state.dsa.contests++; save(); route(); toast("Contest logged!");
    } else if (a === "sheetfilter") {
      sheetFilter = t.getAttribute("data-t"); renderSheet();
    } else if (a === "stepopen") {
      var so = +t.getAttribute("data-step");
      openStep = openStep === so ? 0 : so;
      renderSheet();
    } else if (a === "weekdone") {
      var w = t.getAttribute("data-w");
      state.weeksDone[w] = !state.weeksDone[w]; save(); renderPlan();
    } else if (a === "chk") {
      var list = t.getAttribute("data-list"), ix = t.getAttribute("data-i");
      state.checks[list][ix] = !state.checks[list][ix]; save(); renderChecklists();
    } else if (a === "trackcheck") {
      var tkey = t.getAttribute("data-key");
      var nowOn = !state.checks.tracks[tkey];
      state.checks.tracks[tkey] = nowOn;
      if (!nowOn && tkey.indexOf("ap-") === 0) {
        var p5 = tkey.split("-");
        var stg = DATA.aipath[+p5[1]];
        var g5 = stg && stg.groups[+p5[2]];
        var tt5 = g5 && g5.topics[+p5[3]];
        if (tt5) {
          if (!state.aiAssign) state.aiAssign = { last: "", queue: [] };
          var ex5 = state.aiAssign.queue.some(function (q) { return q.key === tkey; });
          if (!ex5) state.aiAssign.queue.unshift({ key: tkey, topic: tt5, where: "Stage " + stg.no + " · " + (g5.title || ""), date: todayKey() });
          toast("Wapas queue mein aa gaya — home pe dikhega");
        }
      }
      save(); route();
    } else if (a === "skillcheck") {
      var skk = t.getAttribute("data-key");
      var wasSk = !!state.checks.skills[skk];
      state.checks.skills[skk] = !wasSk;
      state.checks.skillsTime[skk] = wasSk ? null : todayKey();
      save(); renderSkills();
    } else if (a === "buildcheck") {
      var bkk = t.getAttribute("data-key");
      var bOn = !state.checks.build[bkk];
      state.checks.build[bkk] = bOn;
      if (!bOn) {
        var bp = bkk.split("-");
        var proj2 = DATA.pipeline.filter(function (f) { return f.id === bp[0]; })[0];
        var ph2 = proj2 && proj2.phases[+bp[1]];
        var tk2 = ph2 && ph2.tasks[+bp[2]];
        if (tk2) {
          if (!state.buildAssign) state.buildAssign = { last: "", queue: [] };
          var exb = state.buildAssign.queue.some(function (q) { return q.key === bkk; });
          if (!exb) state.buildAssign.queue.unshift({ key: bkk, name: proj2.name, task: tk2, date: todayKey() });
          toast("Build task wapas queue mein");
        }
      }
      save(); renderProjects();
    } else if (a === "itemcheck") {
      var ilist = t.getAttribute("data-list"), ikey = t.getAttribute("data-key");
      state.checks[ilist][ikey] = !state.checks[ilist][ikey];
      save(); route();
    } else if (a === "tplcopy") {
      var tn = t.getAttribute("data-name");
      DATA.ppo.templates.forEach(function (tp) { if (tp.name === tn) tryCopy(tp.text); });
    } else if (a === "openlink") {
      openUrl(t.getAttribute("data-url"));
    } else if (a === "closelink") {
      var ovx = document.getElementById("linksheet");
      if (ovx) ovx.classList.remove("show");
    } else if (a === "copylink") {
      tryCopy(t.getAttribute("data-url"));
    } else if (a === "tryopen") {
      var u2 = t.getAttribute("data-url"), w2 = null;
      try { w2 = window.open(u2, "_blank"); } catch (e) {}
      if (!w2) toast("Viewer block kar raha hai — copy karke real browser mein kholo");
    } else if (a === "weekpost") {
      tryCopy(weekPost());
    } else if (a === "todaypost") {
      tryCopy(todayPost());
    } else if (a === "addapp") {
      var company = ((document.getElementById("fCompany") || {}).value || "").trim();
      if (!company) { toast("Company naam daalo"); return; }
      state.apps.unshift({
        company: company,
        role: ((document.getElementById("fRole") || {}).value || "").trim() || "-",
        type: (document.getElementById("fType") || {}).value || "Internship",
        source: (document.getElementById("fSource") || {}).value || "Career portal",
        referrer: ((document.getElementById("fRef") || {}).value || "").trim(),
        notes: ((document.getElementById("fNotes") || {}).value || "").trim(),
        date: todayKey(),
        status: "Applied"
      });
      save(); renderTracker(); toast("Application added!");
    } else if (a === "delapp") {
      state.apps.splice(+t.getAttribute("data-i"), 1); save(); renderTracker();
    } else if (a === "cyclestatus") {
      var ai = +t.getAttribute("data-i"), cur = state.apps[ai].status || "Not applied";
      var idx = STATUS_FLOW.indexOf(cur);
      state.apps[ai].status = idx === -1 || idx === STATUS_FLOW.length - 1 ? "Applied" : STATUS_FLOW[idx + 1];
      save(); renderTracker();
    } else if (a === "post") {
      rec = dayRec(k);
      if (!rec.postCounted) rec.postCounted = true;
      rec.auto.mad = true;
      state.mad.day++;
      save(); route(); toast("Post count badha! Ab " + state.mad.day + " posts.");
    } else if (a === "foll") {
      var f = prompt("LinkedIn followers?", String(state.mad.followers));
      if (f !== null && !isNaN(+f)) { state.mad.followers = Math.max(0, +f); save(); renderContent(); }
    } else if (a === "lischip") {
      state.li.active = t.getAttribute("data-id"); save(); renderContent();
    } else if (a === "linew") {
      var lnm = prompt("Format ka naam?", "Naya format");
      if (lnm === null) return;
      var nid = "tpl" + Date.now();
      state.li.templates.push({ id: nid, name: lnm || "Naya format", body: LI_TPL_DEFAULT });
      state.li.active = nid; save(); renderContent();
    } else if (a === "lidel") {
      if (state.li.templates.length <= 1) { toast("Kam se kam ek format chahiye"); return; }
      if (!confirm("Ye format delete kar doon?")) return;
      state.li.templates = state.li.templates.filter(function (x) { return x.id !== state.li.active; });
      state.li.active = state.li.templates[0].id; save(); renderContent();
    } else if (a === "liph") {
      var lta = document.getElementById("liTpl"), ph = t.getAttribute("data-p");
      if (lta) {
        var ps = lta.selectionStart === undefined ? lta.value.length : lta.selectionStart;
        var pe = lta.selectionEnd === undefined ? ps : lta.selectionEnd;
        lta.value = lta.value.slice(0, ps) + ph + lta.value.slice(pe);
        lta.focus(); lta.selectionStart = lta.selectionEnd = ps + ph.length;
      }
    } else if (a === "lisave") {
      var stp = document.getElementById("liTpl");
      if (stp) { liTpl().body = stp.value; save(); toast("Format saved "); }
    } else if (a === "ligen") {
      var stp2 = document.getElementById("liTpl"), lpo = document.getElementById("liPost");
      if (stp2 && lpo) {
        lpo.value = liFill(stp2.value);
        var lc = document.getElementById("liCount");
        if (lc) { lc.textContent = lpo.value.length + " / 3000"; lc.style.color = lpo.value.length > 3000 ? "#D98A8A" : ""; }
        toast("Post generate ho gayi — edit karke post karo");
      }
    } else if (a === "licopy") {
      var lpc = document.getElementById("liPost");
      if (lpc) tryCopy(lpc.value);
    } else if (a === "liopen") {
      var lpo2 = document.getElementById("liPost");
      if (lpo2) {
        tryCopy(lpo2.value);
        openUrl("https://www.linkedin.com/feed/?shareActive=true&text=" + encodeURIComponent(lpo2.value));
        toast("Text copy ho gaya — composer mein paste kar dena");
      }
    } else if (a === "lipost") {
      var lpw = document.getElementById("liPost");
      liPostIt((lpw && lpw.value || "").trim());
    } else if (a === "lisetup") {
      var sk = t.getAttribute("data-k");
      state.li.setup[sk] = !state.li.setup[sk];
      if (sk === "token" && state.li.setup[sk] && !state.li.tokenDate) state.li.tokenDate = todayKey();
      save(); renderContent();
    } else if (a === "lisavekey") {
      var lk = document.getElementById("liKey");
      if (lk) {
        state.li.key = (lk.value || "").trim();
        state.li.setup.key = !!state.li.key;
        save(); renderContent(); toast("Key saved ");
      }
    } else if (a === "litest") {
      if (!state.li.key) { toast("Pehle key save karo"); return; }
      toast("Testing connection...");
      fetch(liApiUrl(), { method: "GET", headers: { "x-aevum-key": state.li.key } }).then(function (r) {
        return r.json().then(function (j) { return { s: r.status, j: j || {} }; });
      }).then(function (res) {
        if (res.j.ok) {
          state.li.setup.env = true; save(); renderContent();
          toast("Connection OK  " + (res.j.tokenOk ? "— token bhi set hai, ab post ready!" : "— par LINKEDIN_TOKEN env missing"));
        } else {
          toast("Fail: " + (res.j.error || res.s) + " — setup steps check karo");
        }
      }).catch(function (e) { toast("Network error: " + (e && e.message ? e.message : "try again")); });
    } else if (a === "freeze") {
      var fk = todayKey();
      if (state.freezes[fk]) delete state.freezes[fk];
      else state.freezes[fk] = true;
      save(); renderHome();
      toast(state.freezes[fk] ? "Rest day ON — streak safe  (healthy breaks research-backed hain)" : "Freeze hataya");
    } else if (a === "sprintpick") {
      var pick = sprintPick();
      if (!pick) { toast("Saare problems solve ho gaye — kya baat hai! "); return; }
      state.sprint.cur = pick.id;
      sprintSecs = 15 * 60;
      if (sprintTick) { clearInterval(sprintTick); sprintTick = null; }
      save(); renderSheet();
    } else if (a === "sprintstart") {
      if (sprintTick) { clearInterval(sprintTick); sprintTick = null; toast("Timer paused"); return; }
      if (!sprintSecs) sprintSecs = 15 * 60;
      sprintTick = setInterval(function () {
        sprintSecs--;
        var c2 = document.getElementById("sprintClock");
        if (c2) c2.textContent = ("0" + Math.floor(Math.max(0, sprintSecs) / 60)).slice(-2) + ":" + ("0" + (Math.max(0, sprintSecs) % 60)).slice(-2);
        if (sprintSecs <= 0) {
          clearInterval(sprintTick); sprintTick = null;
          var c4 = document.getElementById("sprintClock");
          if (c4) c4.textContent = "TIME OVER";
          toast("Time over! Ab rate karo — Got it ya Missed.");
        }
      }, 1000);
    } else if (a === "sprintreset") {
      if (sprintTick) { clearInterval(sprintTick); sprintTick = null; }
      sprintSecs = 15 * 60;
      var c3 = document.getElementById("sprintClock");
      if (c3) c3.textContent = "15:00";
    } else if (a === "sprintrate") {
      var r5 = t.getAttribute("data-r"), cid = state.sprint.cur;
      state.sprint.n = (state.sprint.n || 0) + 1;
      if (r5 === "got") {
        state.sprint.got = (state.sprint.got || 0) + 1;
        if (cid) {
          state.dsa.probs[cid] = true;
          if (!state.dsa.solvedDate) state.dsa.solvedDate = {};
          state.dsa.solvedDate[cid] = todayKey();
          var spInf = sprintProblem(cid);
          scheduleRev("p:" + cid, "Problem: " + ((spInf && spInf.p) ? spInf.p.t : cid));
        }
        toast("Shabaash! Sheet mein tick + revision scheduled ");
      } else {
        state.sprint.miss = (state.sprint.miss || 0) + 1;
        toast("Koi nahi — kal phir try karna. Pattern dobara dekho.");
      }
      state.sprint.cur = null;
      if (sprintTick) { clearInterval(sprintTick); sprintTick = null; }
      sprintSecs = 0;
      save(); renderSheet();
    } else if (a === "ctccalc") {
      ctcCalc();
    } else if (a === "flashdeck") {
      state.flash.deck = t.getAttribute("data-d");
      state.flash.queue = []; state.flash.pos = 0; state.flash.flipped = false;
      save(); renderReview();
    } else if (a === "flashflip") {
      state.flash.flipped = true; save(); renderReview();
    } else if (a === "flashrate") {
      var rr = t.getAttribute("data-r"), fid = state.flash.queue[state.flash.pos];
      if (fid) {
        var cs6 = state.cards[fid] || { gap: 0 };
        cs6.last = todayKey();
        if (rr === "know") {
          cs6.gap = Math.min((cs6.gap || 0) + 1, 3);
          var dnx = new Date(); dnx.setDate(dnx.getDate() + REV_GAPS[cs6.gap]);
          cs6.due = keyOf(dnx);
        } else if (rr === "tomorrow") {
          var dnx2 = new Date(); dnx2.setDate(dnx2.getDate() + 1);
          cs6.due = keyOf(dnx2);
        } else {
          cs6.gap = 0; cs6.due = todayKey();
          state.flash.queue.push(fid);
        }
        state.cards[fid] = cs6;
      }
      state.flash.pos++;
      state.flash.flipped = false;
      save(); renderReview();
    } else if (a === "addexam") {
      var en = ((document.getElementById("exName") || {}).value || "").trim();
      var ed = ((document.getElementById("exDate") || {}).value || "").trim();
      if (!en || !ed) { toast("Exam naam + date dono chahiye"); return; }
      state.exams.push({ id: "ex" + Date.now(), name: en, date: ed, syl: ((document.getElementById("exSyl") || {}).value || "").trim(), done: false });
      save(); renderRoadmap(); toast("Exam added — countdown shuru!");
    } else if (a === "delexam") {
      state.exams = state.exams.filter(function (x) { return x.id !== t.getAttribute("data-id"); });
      save(); renderRoadmap();
    } else if (a === "examdone") {
      var eid = t.getAttribute("data-id");
      state.exams.forEach(function (x) { if (x.id === eid) x.done = !x.done; });
      save(); renderRoadmap();
    } else if (a === "palopen") {
      paletteOpen();
    } else if (a === "palclose") {
      paletteClose();
    } else if (a === "palgo") {
      var phref = t.getAttribute("data-href"), pq = t.getAttribute("data-q");
      paletteClose();
      if (pq) searchQ = pq;
      if (location.hash === phref) route(); else location.hash = phref;
    } else if (a === "icsdl") {
      try {
        var blob = new Blob([buildICS()], { type: "text/calendar" });
        var url = URL.createObjectURL(blob), link = document.createElement("a");
        link.href = url; link.download = "aevum-calendar.ics";
        document.body.appendChild(link); link.click();
        setTimeout(function () { URL.revokeObjectURL(url); if (link.remove) link.remove(); }, 500);
        toast("Calendar file ready — phone/calendar app mein import karo ");
      } catch (e) { toast("Download fail: " + (e && e.message ? e.message : "try again")); }
    } else if (a === "gcalall") {
      var dl3 = nextDeadline();
      if (!dl3) { toast("Koi upcoming deadline nahi mili"); return; }
      openUrl(gcalLink(dl3.r.task, ymLastDay(dl3.r.to), "AEVUM deadline — " + (dl3.r.type || "")));
    } else if (a === "gcalsingle") {
      var exid2 = t.getAttribute("data-id");
      (state.exams || []).forEach(function (x) {
        if (x.id === exid2) openUrl(gcalLink("EXAM: " + x.name, x.date, x.syl || ""));
      });
    } else if (a === "atscheck") {
      atsCheck();
    } else if (a === "atsrole") {
      var rk2 = t.getAttribute("data-r");
      if (ATS_ROLES[rk2]) {
        var jbox = document.getElementById("atsJD");
        if (jbox) jbox.value = ATS_ROLES[rk2].name + " — " + ATS_ROLES[rk2].trig.slice(0, 3).join(", ");
        atsCheck();
      }
    } else if (a === "sundaydone") {
      var srec = dayRec(todayKey());
      srec.auto.sunday = true;
      save(); route();
      toast("Sunday ritual done  — bell se alert hat gaya!");
    } else if (a === "switchacct") {
      switchAccount(t.getAttribute("data-id"));
    } else if (a === "newacct") {
      var anm = prompt("Naye account ka naam?");
      if (!anm || !anm.trim()) return;
      var acs = loadAccts();
      var nid = "a" + Date.now();
      acs.list.push({ id: nid, name: anm.trim() });
      saveAccts(acs);
      switchAccount(nid);
    } else if (a === "themetoggle") {
      if (!state.appearance) state.appearance = {};
      state.appearance.theme = state.appearance.theme === "dark" ? "light" : "dark";
      applyAppearance(); closeMenus(); save(); route();
      toast(state.appearance.theme === "dark" ? "Dark mode on " : "Light mode on ");
    } else if (a === "settheme") {
      if (!state.appearance) state.appearance = {};
      state.appearance.theme = t.getAttribute("data-t");
      applyAppearance(); save(); renderSettings();
    } else if (a === "setaccent") {
      if (!state.appearance) state.appearance = {};
      state.appearance.accent = t.getAttribute("data-t");
      applyAppearance(); save(); renderSettings();
    } else if (a === "togglereduce") {
      if (!state.appearance) state.appearance = {};
      state.appearance.reduceMotion = !state.appearance.reduceMotion;
      applyAppearance(); save(); renderSettings();
    } else if (a === "bellmenu") {
      var bm = document.getElementById("bellMenu");
      var wasOpen = bm && bm.classList.contains("show");
      closeMenus();
      if (bm && !wasOpen) { bellMenuFill(); bm.classList.add("show"); }
    } else if (a === "usermenu") {
      var um = document.getElementById("userMenu");
      var wasOpen2 = um && um.classList.contains("show");
      closeMenus();
      if (um && !wasOpen2) { userMenuFill(); um.classList.add("show"); }
    } else if (a === "saveprofile2") {
      var p2 = state.profile || {};
      p2.name = ((document.getElementById("pfName") || {}).value || "").trim() || p2.name || "Vanshika";
      p2.tag = ((document.getElementById("pfTag") || {}).value || "").trim();
      p2.github = ((document.getElementById("pfGit") || {}).value || "").trim();
      p2.linkedin = ((document.getElementById("pfLi") || {}).value || "").trim();
      p2.bio = ((document.getElementById("pfBio") || {}).value || "").trim();
      state.profile = p2;
      save(); renderChrome(); renderProfile(); toast("Profile saved ");
    } else if (a === "export") {
      state.lastBackup = todayKey();
      save();
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url; link.download = "mad-backup-" + todayKey() + ".json";
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      state.lastBackup = todayKey(); save();
      toast("Backup downloaded!");
    } else if (a === "import") {
      document.getElementById("importFile").click();
    } else if (a === "savesync") {
      var tk = ((document.getElementById("syncToken") || {}).value || "").trim();
      if (!tk) { toast("Token daalo pehle"); return; }
      setGhToken(tk); toast("Token save ho gaya!");
    } else if (a === "syncpush") {
      syncPush();
    } else if (a === "syncpull") {
      syncPull();
    } else if (a === "reset") {
      if (confirm("Sab data delete hoga. Sure?")) { state = seed(); save(); route(); toast("Reset done."); }
    }
  });

  document.addEventListener("input", function (ev) {
    var t = ev.target;
    if (t.getAttribute && t.getAttribute("data-search") === "1") {
      searchQ = t.value;
      renderSheet();
      var el = document.getElementById("sheetSearch");
      if (el && el.focus) { el.focus(); var v = el.value; el.value = ""; el.value = v; }
    }
  });

  document.addEventListener("change", function (ev) {
    var t = ev.target;
    if (t && t.hasAttribute && t.hasAttribute("data-gpa")) {
      var pair = t.getAttribute("data-gpa").split("-");
      var gi3 = +pair[0], fld = t.getAttribute("data-field");
      gpaOpenSem = gi3;
      if (pair.length === 1) {
        if (state.gpa && state.gpa.sems[gi3]) {
          state.gpa.sems[gi3][fld.replace("sem_", "")] = t.value;
          save(); renderRoadmap();
        }
        return;
      }
      var gj3 = +pair[1];
      var sub2 = state.gpa && state.gpa.sems[gi3] && state.gpa.sems[gi3].subs[gj3];
      if (sub2) {
        if (fld === "name" || fld === "cr") sub2[fld] = t.value;
        else {
          var parts = fld.split(":"), ci3 = +parts[1];
          if (sub2.comps[ci3]) {
            if (parts[0] === "cn") sub2.comps[ci3].n = t.value;
            else if (parts[0] === "cx") sub2.comps[ci3].max = t.value;
            else if (parts[0] === "cv") sub2.comps[ci3].got = t.value;
          }
        }
        save(); renderRoadmap();
      }
      return;
    }
    if (t && t.hasAttribute && t.hasAttribute("data-comp")) {
      var cp2 = t.getAttribute("data-comp").split(".");
      if (state.compPrep && state.compPrep[cp2[0]]) { state.compPrep[cp2[0]][cp2[1]] = t.value; save(); }
      return;
    }
    if (t && t.hasAttribute && t.hasAttribute("data-dsm")) {
      dsaMeta(t.getAttribute("data-dsm"))[t.getAttribute("data-f")] = t.value; save(); return;
    }
    if (t && t.hasAttribute && t.hasAttribute("data-unit")) {
      var uid4 = t.getAttribute("data-unit");
      if (!state.units[uid4]) state.units[uid4] = { state: 0, evidence: [], notes: "" };
      state.units[uid4].notes = t.value; save(); return;
    }
    if (t && t.hasAttribute && t.hasAttribute("data-semp")) {
      var sp3 = t.getAttribute("data-semp").split(".");
      if (state.semProj && state.semProj[sp3[0]]) { state.semProj[sp3[0]][sp3[1]] = t.value; save(); }
      return;
    }
    if (t && t.getAttribute && t.getAttribute("data-intervals") === "1") {
      var pints = t.value.split(",").map(function (x) { return parseInt(x, 10); }).filter(function (x) { return x > 0 && x < 365; });
      if (pints.length >= 3) { state.dsa.revIntervals = pints; REV_GAPS = pints; save(); toast("Revision intervals: " + pints.join(" / ") + " din "); }
      return;
    }
    if (t && t.getAttribute && t.getAttribute("data-path")) {
      setPath(state, t.getAttribute("data-path"), t.value);
      save();
      if (t.getAttribute("data-rerender")) route();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    var f = document.getElementById("importFile");
    if (f) {
      f.addEventListener("change", function (ev) {
        var file = ev.target.files && ev.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var next = JSON.parse(reader.result);
            if (next && next.daily) {
              state = next;
              if (!state.dsa.probs) state.dsa.probs = {};
              if (!state.checks) state.checks = {};
              ["resume", "edge", "skills", "skillsTime", "build", "cs", "li", "gh", "pf", "tracks"].forEach(function (kk) { if (!state.checks[kk]) state.checks[kk] = {}; });
              if (!state.checks.research) state.checks.research = {};
              if (!state.contacts) state.contacts = [];
              save();
              var nP2 = Object.keys(state.dsa.probs || {}).length;
              toast("Backup restored  — " + nP2 + " problems · " + Object.keys(state.daily || {}).length + " days · " + (state.contacts.length) + " contacts");
              route();
            } else toast("File sahi nahi");
          } catch (e) { toast("File sahi nahi"); }
        };
        reader.readAsText(file);
        f.value = "";
      });
    }
    applyAppearance();
    route();
    renderChrome();
    fetch("livedata.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (ld) {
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
    fetch("contests.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (cj) {
      if (cj && cj.contests) {
        LIVE_CONTESTS = cj;
        if ((location.hash || "").indexOf("hackathons") >= 0) renderHackathons();
      }
    }).catch(function () {});
    var palIn = document.getElementById("paletteInput");
    if (palIn) {
      palIn.addEventListener("input", paletteRender);
      palIn.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          var first = document.querySelector("#paletteResults .pal-item");
          if (first && first.getAttribute("data-action")) first.click();
        }
      });
    }
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  });

  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && (ev.key === "k" || ev.key === "K")) {
      ev.preventDefault();
      var ov = document.getElementById("palette");
      if (ov && ov.classList.contains("show")) paletteClose(); else paletteOpen();
    } else if (ev.key === "Escape") {
      paletteClose();
    }
  });

  window.addEventListener("hashchange", route);
})();
