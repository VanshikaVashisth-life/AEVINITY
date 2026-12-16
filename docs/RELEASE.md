# AEVUM v2 — Release Notes (Phase 7)

*2026-12-16 · all commits authored by VanshikaVashisth-life · live: https://aevum-eternity.vercel.app*

## Delivered (spec Phases 0–6)

| Area | Highlights |
|---|---|
| **Audit** | docs/AUDIT.md — inventory, preservation matrix, gap map |
| **Command Center** | tasks-first home, stat cards, AI Copilot card, exam/Sunday modes, focus ring |
| **B.Tech journey** | 8-semester overview, marks calculator (real grading), exam tracker, **8 flagship project workspaces** (distinct + progressive) |
| **DSA (A2Z sheet)** | 455 verified problems (bugaddr a2z_old_sheet), **6 strict statuses**, per-problem metadata (approach/complexity/mistakes/confidence), strict mastered rule (independent + revision), configurable revision intervals, interview sprint |
| **CS Core** | 7 subjects incl. Software Engineering + Programming & Tools, interview questions |
| **AI/ML ecosystem** | 370-topic sequenced AI PATH + deep tracks + SM-2 flashcards |
| **Projects/Research** | pipeline + build guides; research lifecycle + paper tracker + submission targets |
| **Open source/GSoC** | timeline + prep |
| **Career** | eligibility engine + live-status backend + **12-step application flow** + contacts CRM + CTC calculator |
| **Interview prep** | mock interview simulator, **STAR story bank**, resume versions, ATS checker |
| **AI Copilot** | dedicated page + home card — advisory, approval-gated, data-driven quick asks |
| **Search** | Ctrl+K across pages, problems, papers, contacts, applications, exams |
| **Platform** | themes (light/dark, accents), accounts, notifications, calendar export, LinkedIn Post Studio (serverless), analytics (pace/trend/radar), placement readiness |

## Testing
- `smoke.js` — 95+ automated checks run before every push (renders, div-balance, engine math, rules, regressions)
- Every feature verified: input → persistence → edit → delete → search → cross-module sync

## Known limitations (honest)
- localStorage per-device (accounts namespace locally; no server auth yet)
- Copilot is rule-based advisory; LLM integration deliberately deferred (needs user key + stays approval-gated)
- Opportunity liveness heuristic + daily backend check; manual confirm loop remains
- Mobile: responsive CSS in place; deep QA pass recommended before listing publicly

## Next backlog
- Multi-device sync (opt-in cloud), LLM-backed Copilot, more CS/AI content depth, PDF reports, notification scheduling
