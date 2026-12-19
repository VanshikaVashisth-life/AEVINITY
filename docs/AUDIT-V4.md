# AEVUM v4 — Master Build: Audit Classification (Stage 1)

*2026-12-19 · classification of existing modules per master spec §2*

| Module | State | Action |
|---|---|---|
| DSA tracker (455 A2Z, 6 statuses, metadata, revisions, sprint) | Working | RETAIN + upgrade (hint/editorial fields, analytics) |
| AI Path (370-topic curriculum) + CS Core + deep tracks | Working | RETAIN → becomes "Learning Studio" feed |
| Sem project workspaces + quality gates + approval | Working | RETAIN (projects map to spec's PeerPrep/PlagScan/EcoRoute/InfraWatch/AEL) |
| Research (lifecycle, paper tracker) | Working, needs depth | UPGRADE (experiments, findings separation, cattle-recognition track) |
| Opportunities (eligibility, live backend, 12-step, provenance) | Working | RETAIN |
| Applications + referral + prep checklists | Working | RETAIN |
| Company prep profiles, STAR bank, resume versions, ATS | Working | RETAIN |
| Contacts CRM + logs | Working | RETAIN |
| Copilot (rule-based + keyless AI + optional key) | Working | RETAIN + roadmap context |
| Insights (pace, trend, radar), readiness | Working | UPGRADE → 4 career-direction readiness views |
| Weekly review + Sunday ritual + streak/exam modes | Working | RETAIN + add monthly review |
| Themes/accounts/backup/PWA/CI | Working | RETAIN + design system v4 |
| Journey spine (phases) | Working but older timeline | REBUILD → exact Jan 2027–May 2029 phases |
| Learning units (WHY→NEXT, prerequisites, 8 skill states) | Missing | IMPLEMENT (Stage 5) |
| Emoji-heavy UI strings | Present | REMOVE per design spec §15 |
| Nested/duplicate nav history | Fixed (flat) | REORGANIZE to spec's 5 groups |

**Architecture decision (spec §16):** retain vanilla-JS SPA + localStorage + Actions cron + Vercel function — it is zero-build, tested (159+ checks), CI-backed and meets all requirements. Roadmap/learning content moves to structured `DATA` models (not UI-hardcoded) per spec.
