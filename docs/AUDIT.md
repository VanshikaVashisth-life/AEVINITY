# AEVUM — Phase 0 Audit & Preservation Plan

*Generated 2026-12-16 · covers the 27-part master spec against the live codebase.*

## 1. Tech stack & architecture (as built)

| Layer | Reality |
|---|---|
| Frontend | Vanilla JS SPA (IIFE), hash router, 20+ pages, zero build step |
| Styling | Custom design system (CSS tokens, light/dark themes, paper-cut identity) |
| Data | localStorage (`mad-state-v2` — stable key, user data preserved) + multi-account namespaces |
| Backend | GitHub Actions cron (live opportunity check + contest fetch → JSON) |
| Serverless | Vercel function `api/post-linkedin.js` (key-protected) |
| PWA | Service worker (network-first) + manifest |
| Tests | `smoke.js` — vm-sandbox suite (65+ checks) run before every push |
| Deployment | Vercel (https://aevum-eternity.vercel.app) · repo: VanshikaVashisth-life/AEVUM |

## 2. Existing-feature inventory (working — PRESERVE)

| Spec module | Status in app today | Preserve? |
|---|---|---|
| Command Center (home) | ✅ tasks-first dashboard, stats, focus ring, exam mode, Sunday mode | ✅ |
| B.Tech journey | ✅ 8-9 sem overview, marks calculator (real grading), exam tracker | ✅ extend |
| DSA A2Z tracker | ✅ 455 verified problems, 18 steps, links, stars, search, sprint | ✅ **extend → 6-status system** |
| CS Core | ✅ OS/DBMS/CN/OOP topics + interview questions | ✅ extend |
| System design | ✅ sysd track (fundamentals + exercises) | ✅ |
| Development roadmap | ✅ skills tracker with proofs | ✅ extend |
| AI/ML · GenAI · Agentic | ✅ 370-topic sequenced curriculum + 6 deep-dive tracks + flashcards | ✅ |
| Projects & portfolio | ✅ pipeline w/ per-task build guides | ✅ **extend → 8 sem flagship workspaces** |
| Research | ⚠️ thin (QUEST vertical, GSoC-adjacent) | → add paper tracker (Phase 3) |
| Open source & GSoC | ✅ timeline + prep + trackers | ✅ extend |
| Hackathons | ✅ calendar + winning formula + live contests backend | ✅ extend |
| Internships & applications | ✅ eligibility engine, live-status backend, tracker | ✅ extend → 12-step statuses |
| PPO | ✅ 30-60-90 playbook + journal hooks | ✅ |
| Networking & LinkedIn | ✅ LinkedIn Post Studio (serverless), DM templates | → add contacts CRM (Phase 4) |
| Interview prep | ✅ mock interview simulator, HR track, prep guides, flashcards | ✅ extend |
| Resume/GitHub/portfolio | ✅ checklists + ATS checker (role-based) | ✅ |
| Productivity | ✅ daily/weekly planner, review, pomodoro, streak freeze, Sunday ritual | ✅ |
| AI Copilot | ❌ missing | → Phase 6 (advisory, rule-based first) |
| Global search | ✅ Ctrl+K palette (pages + problems + actions) | ✅ extend cross-module |
| Notifications | ✅ bell + alerts + exam/deadline alerts | ✅ extend |
| Analytics | ✅ pace projection, weekly trend, struggle radar, readiness score | ✅ extend |

## 3. Preservation matrix — non-negotiables

- `mad-state-v2` key and all user data → **never reset** (new fields merge with defaults)
- Working features above → extend in place; no removals
- Brand: ribbon ∞, AEVUM wordmark, pastel-navy palette → preserved
- Commits: **author = VanshikaVashisth-life only**; no co-author trailers, no bot identities
- No fake data: seeded content is editable planning material, never fabricated progress

## 4. Gap map → phased implementation

| Phase | Deliverable | Spec part |
|---|---|---|
| **2 (this push)** | DSA 6-status system + problem metadata + strict mastered rule + configurable revision intervals | Part 5 |
| **3 (this push)** | 8-semester flagship project workspaces (distinct progressive ideas, full planning template) | Part 4 |
| 3+ | Research paper tracker, richer CS Core (SE + extras) | Parts 6, 11 |
| 4 | Application 12-step flow, networking contacts CRM, opportunity calendar depth | Parts 14, 16 |
| 5 | Interview/HR depth (STAR story bank), resume versions manager | Parts 17, 18 |
| 6 | AI Copilot (advisory, context-aware, approval-gated) + cross-module search expansion | Parts 20, 21 |
| 7 | Regression sweep, a11y, responsive verification, release notes | Part 27 |

## 5. Declutter pass (2026-12-16)

Re-analysis after the feature build-out. Removed:

| Removed | Why |
|---|---|
| Code Arena dead code (6 functions + 6 handler branches + delegation + keydown) | Feature deleted earlier; ~15KB of unreachable code |
| `pickProblem`/`pickOfDay`/`reroll` + `taskRow` | Old home widgets replaced by task-first focus card |
| Content page legacy (verticals grid, post templates, content calendar, weekly grid) | Superseded by LinkedIn Post Studio + auto-drafts |
| Home AI Copilot card | Redundant — dedicated `#/copilot` page in nav |

Result: app.js −15KB, zero dead references, nav focus preserved. **Nothing working was removed** — 98/98 regression checks pass.

## 6. Known limitations (honest)

- localStorage is per-device (opt-in Gist sync exists); multi-user ready by key-namespacing (accounts) but not server-auth
- Opportunity liveness is heuristic (page-signals) — manual confirmation loop exists for that reason
- AI Copilot will be rule-based/advisory first; LLM integration requires a user-provided key and stays approval-gated
- Live URL: aevum-eternity.vercel.app (the spec's URL matches the current deployment ✓)
