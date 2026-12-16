# AEVUM V2 — Implementation Plan (spec deliverables 1–7)

*2026-12-16 · repository-aware upgrade plan*

## 1. Repository audit ✅
See `docs/AUDIT.md` (inventory + declutter log) and `docs/RELEASE.md` (feature matrix). Live inspection of app.js (285KB), data.js, sheetdata.js, index.html, styles.css, api/post-linkedin.js, live_check.py + workflow, docs/, smoke.js completed 2026-12-16.

## 2. Existing feature inventory ✅
24 page routes; state keys: daily/week/weeksDone/months/dsa(probs,st,meta,solvedDate,stars,revIntervals)/apps/mad/checks/profile/gpa/exams/papers/contacts/starStories/resumes/semProj/appearance/liveRem/rev/sprint/cards/flash/freezes/li/mockHistory. Backend: Actions cron (livedata + contests), Vercel fn (LinkedIn), PWA, offline build, 98-check smoke suite.

## 3. Preservation matrix ✅
See AUDIT.md §3 — brand, routing, Ctrl+K, all working modules, `mad-state-v2` data, PWA, Actions, LinkedIn integration preserved. **All commits authored by VanshikaVashisth-life only.**

## 4. Architecture assessment
- **Strengths**: zero-build SPA (fast, durable), single-file test harness, serverless secrets handling, cron-based freshness, deep feature coverage.
- **Constraints**: localStorage persistence (per-device), no server auth (accounts = local namespaces), heuristic opportunity liveness, sheet dataset is old-era (see DSA-RECONCILIATION.md), app.js monolith (285KB — fine at this scale but future modules should follow existing function-block pattern).
- **Verdict**: architecture is sound — extend, don't rebuild (spec-aligned).

## 5. Data migration plan
- DSA dataset: mapping built (85.1%), progress export shipped; **swap pending user approval** (docs/DSA-RECONCILIATION.md).
- All new fields use additive defaults on load (merge pattern) — no schema resets.
- Opportunity provenance: additive fields (source/verified/confidence) — existing entries keep working.
- Rollback: git history + `AEVUM-backup.bundle` + user JSON export.

## 6. Prioritized implementation backlog
| # | Item | Spec part | Status |
|---|---|---|---|
| 1 | DSA strict statuses + metadata + intervals | 5 | ✅ |
| 2 | 8 semester flagship workspaces | 5 (projects) | ✅ seeded → next: approval flow + expanded fields |
| 3 | Research + paper tracker | 11 | ✅ |
| 4 | 12-step applications + contacts CRM | 14/16 | ✅ |
| 5 | STAR bank + resume versions | 17/18 | ✅ |
| 6 | Copilot (rule-based) + search | 20/21 | ✅ |
| 7 | **DSA dataset swap + archive view** | 4 | ⏳ awaiting approval |
| 8 | **Sem flagship proposal/approval + full fields** | 4 | ⏳ |
| 9 | **Opportunity provenance (source/verified/confidence)** | 14 | ⏳ |
| 10 | **Copilot optional generative layer (approval-gated)** | 20 | ⏳ |
| 11 | System design LLD/HLD depth, notification scheduling, PDF reports | 7/22/23 | backburner |

## 7. Testing & regression plan
- `smoke.js` (98 checks) runs before EVERY push: render integrity, div-balance all pages, engine math (milestones, pace, tax, SM-2, statuses), rules (mastered, Sunday, exam mode), persistence shapes.
- Per-phase: new feature tests + full regression + persistence spot-check + no-data-loss check.
- Honest reporting: features claimed only after tests pass; limitations documented in RELEASE.md.
