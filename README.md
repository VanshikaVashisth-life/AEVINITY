<div align="center">

![AEVINITY — endless by design](assets/aevinity-hero.png)

# ∞ AEVINITY

**E N D L E S S &nbsp; B Y &nbsp; D E S I G N**

*Latin for **eternity*** — isliye logo **∞**, isliye tagline *endless*, aur journey bhi.
Ek personal learning OS jo daily bolta hai — *"aaj kya karna hai."*

[![live](https://img.shields.io/badge/live-aevinity--endless.vercel.app-3E6494)](https://aevum-eternity.vercel.app)
![stack](https://img.shields.io/badge/stack-vanilla%20JS-22324B)
![build](https://img.shields.io/badge/build-zero-orange)
![tests](https://img.shields.io/badge/tests-65%20checks-green)

**🚀 [Open the app](https://aevum-eternity.vercel.app)**

</div>

---

## 🧪 Try it — 2 tarike

| | Kaise | Kab |
|---|---|---|
| **🌐 Live app** | **https://aevum-eternity.vercel.app** — kholo aur bas, shuru | abhi, kuch bhi install nahi |
| **📦 Offline file** | [AEVINITY-App-offline.html](AEVINITY-App-offline.html) download karo → browser mein kholo | internet ke bina bhi — single file, poora app |



> **Problem:** ek CS student ke goals 6 jagah bikhre hote hain — Notion, Excel, TUF, Google Calendar, LinkedIn drafts. Har tool ek slice deta hai, koi nahi bolta *"aaj KYA karna hai."*
>
> **AEVINITY** = DSA (Striver A2Z 455), CS Core, AI curriculum, projects pipeline, opportunities, content system — sab ek jagah, zero login. Daily use hota hai.

---

## 🧠 Architecture & key decisions

```
┌────────────────────────────────────────────────────┐
│  Browser (vanilla JS SPA — zero build, zero deps)  │
│  ├─ app.js      ~4.5k lines · hash router · 16 pages│
│  ├─ data.js     researched content + curriculum     │
│  ├─ sheetdata.js 455 problems (A2Z)                 │
│  └─ localStorage (key: mad-state-v2)                │
├────────────────────────────────────────────────────┤
│  GitHub Actions (cron 06:30 UTC daily)             │
│  └─ live_check.py → livedata.json + contests.json   │
│     (opportunity liveness + CF/LC/CC contests)      │
├────────────────────────────────────────────────────┤
│  Vercel (static + serverless function)              │
│  └─ api/post-linkedin.js → LinkedIn Posts API       │
└────────────────────────────────────────────────────┘
```

**1. Vanilla JS, zero build step.** Trade-off: no React ecosystem, but instant loads, no toolchain rot, and the app runs from a single HTML file offline. For a personal daily-use tool, dependency-free > trendy.

**2. localStorage as the database.** Solo user, no auth needed, works offline (PWA). Trade-off: no cross-device sync — accepted consciously (cloud sync via GitHub Gist was built and deliberately left opt-in).

**3. Backend logic on GitHub Actions cron, not a server.** Opportunity windows and contest schedules change daily — a cron job scraping with reader-proxy + public APIs commits JSON that the client merges. Cost: ₹0. Trade-off: up to 24h staleness — acceptable for deadlines, not for real-time.

**4. Secrets stay server-side.** The LinkedIn posting path is a Vercel function holding `LINKEDIN_TOKEN` + a shared key; the client never sees tokens. LinkedIn's "little text" format is escaped server-side (reserved chars like `( ) { } @` would otherwise eat the post text).

**5. Spaced repetition (SM-2 lite).** Ease factor per item (`EF' = EF + 0.1` on recall, `−0.2` on miss, floor 1.3), interval = `iv × EF` capped at 90 days. Research basis: without spaced review, ~70–80% of learned material fades within a month.

## 📊 The analytics engine (interview favorite)

- **Pace projection** — 14-day moving average of `solvedDate` events → linear ETA for "455 kab khatam". Miss a day and tomorrow's target auto-recalculates (milestone-driven: `perDay = ceil(remaining / daysLeft)`).
- **Struggle radar** — per-step star-density + completion % → surfaces the topics where I'm actually stuck, and recommends easy-first practice.
- **Weekly trend** — hand-rolled canvas chart (no chart library).

## 🗺️ Features (29 routes)

**Platform utilities:** **status transitions are rule-enforced** (Needs Revision/Mastered require an independent solve; history preserved separately) · one-click **backup/export + restore** (Settings), DSA progress export, data validation, automatic backup reminders · **Company-wise interview prep profiles** (process, DSA patterns, OA, tech/HR rounds, sourced experiences) · **Opportunity verification timestamps** (verified live / estimated / unverified + last-checked dates) · **Referral tracking** (referrer per application + contacts CRM + referral summary).

| Section | What it does |
|---|---|
| **HOME** | Smart daily dashboard — next problems (problem-level, not topic), custom todos, AI-path + build tasks with carry-over, deadline engine, "Aaj ka focus" with due alerts |
| **SHEET (LOOP.)** | A2Z 455 · E/M/H · search · starred · tap-to-solve · interview sprint (random problem + timer + self-rating) |
| **AI PATH** | 9-stage Agentic AI curriculum · 370 topics · notes · expandable how-to guides |
| **CS CORE / SKILLS** | OS/DBMS/CN/OOP topics · skill tracker with proofs |
| **PROJECTS (FORGE.)** | Pipeline with per-task build guides ("Kaise? ▼") |
| **PLAN / REVIEW** | Sem overview · marks calculator (real uni grading) · exam tracker · insights (pace/trend/radar) · flashcards (45, SM-2) · contribution graph |
| **APPLY / TRACKER** | Eligibility-filtered opportunities · live-status backend · application tracker · CTC→in-hand calculator (FY 2026-27 slabs) |
| **INTERVIEW KIT** | Mock interview simulator (timed rounds + scored report) · ATS resume checker |
| **CONTENT** | LinkedIn Post Studio — custom format templates, one-click publish via serverless backend |
| **APEX** | Placement readiness score · badges · shareable progress card (canvas PNG) |

## 🔑 Key flows

1. **Morning:** open → "Aaj ka focus" (red alerts) → tick today's problems (syncs to sheet) → 25-min pomodoro.
2. **Sunday:** review auto-due → week score → flashcard session → LinkedIn week post (auto-drafted).
3. **Monthly:** milestone recalcs pace targets; token/deadline trackers warn early.

## 🚀 Setup & development

```bash
git clone https://github.com/VanshikaVashisth-life/AEVUM && cd AEVINITY
node tests/smoke.js     # 119+ regression checks (same suite as CI)
python3 serve.py        # → http://localhost:4173
```

**Deploy:** push to GitHub → Vercel (Framework: Other) — auto-deploys.
**LinkedIn posting (optional):** Vercel env vars `LINKEDIN_TOKEN` + `INFINYX_POST_KEY` (a.k.a. `AEVINITY_POST_KEY` — code accepts both).
**Backup & recovery:** Settings → *Export backup* (JSON) + *Restore from file* + *Validate data*; Sheet → *Export DSA progress*. Import shows a summary (problems/days/contacts). Bell reminds weekly.
**CI:** `test.yml` runs the regression suite on every push; `live-check.yml` refreshes opportunity/contest data daily.

## ⚠️ Known limitations / next

- localStorage is per-device (opt-in Gist sync exists) — multi-device is the #1 follow-up.
- Opportunity liveness is heuristic (page-signals), not official APIs — manual confirm loop exists for that reason.
- **Testing**: automated regression suite — **127+ checks** (`tests/smoke.js`) runs on **every push via GitHub Actions** (`.github/workflows/test.yml`): render integrity, div-balance across all pages, engine math (milestones, pace, tax, SM-2 spaced revision), rules (mastered, Sunday/exam modes), persistence shapes, handlers.

---

**AEVINITY — Endless by design.** Complete hona zaroori nahi, chalta rehna zaroori hai. ⚡
