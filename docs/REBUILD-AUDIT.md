# AEVUM REBUILD — Phase 1: Audit (existing product)

## Stack (verified)
Vanilla JS SPA (app.js ~300KB IIFE), hash router, localStorage `mad-state-v2`, data.js (content), sheetdata.js (455 A2Z problems — SOURCE OF TRUTH, keep), Vercel static + api/post-linkedin.js, GitHub Actions (live-check + tests), PWA.

## Classification
| Existing | Decision | Why |
|---|---|---|
| sheetdata.js (455 A2Z, links) | **RETAIN** | spec: do not replace/reorder |
| DSA progress (probs/st/meta/solvedDate/rev) | **MIGRATE** | valuable history |
| Learning units + skill states | **REBUILD** (cleaner model, spec §7) | |
| Journey roadmap (7 phases) | **REBUILD** → spec §6 (Sem4→Sem8 2027-2029) | |
| Sem project workspaces + gates | **MIGRATE** → BUILD/projects | keep records; new flagships start fresh |
| Old built projects (SEIDS/Shopwise/MATLAB etc.) | **MOVE** → Historical portfolio | spec: never reuse as flagship |
| Research (papers/experiments/lifecycle) | **MIGRATE** → BUILD/research | |
| Applications/contacts/company prep/STAR/resume/ATS | **MIGRATE** → CAREER | |
| Opportunities + eligibility + live backend + cron | **RETAIN** (data + backend) | verified-source discipline |
| Copilot (rule + keyless AI) | **REBUILD** → contextual drawer + approval gates (spec §11) | |
| Old home/hero/lahars/sticky/quote/extras | **REMOVE** | clutter, inconsistent |
| 20+ nav items, tracks pages, content studio, checklists, apex | **MERGE/REMOVE** | spec §4: 6 sections only |
| Old themes (navy/teal/blue/pink experiments) | **REPLACE** with one design system | |
| stale dead code (LANGS etc.) | **REMOVE** | |

## Data migration plan
`mad-state-v2` → new `aevum-v1` on first load: dsa history, projects, papers, experiments, applications, contacts, units, profile, appearance. Old key left untouched (rollback).

## Architecture decision
Retain vanilla-JS + localStorage (product is personal-first; no auth needed; spec allows explicit decision). Data lives in ONE state store + structured DATA models. Single execution engine (tasks) used everywhere (spec §12: no second task system).
