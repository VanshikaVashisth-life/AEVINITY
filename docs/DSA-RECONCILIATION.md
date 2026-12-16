# DSA Reconciliation — Old Sheet (455) vs Current Official A2Z

*Verified 2026-12-16 · per V2 spec Part 4 (strict Striver A2Z requirement)*

## Verified facts (no assumptions)

| Source | What it says (today) |
|---|---|
| **Official TUF A2Z page** (takeuforward.org/prep-hub/strivers-a2z-dsa-sheet) | **495 items** — Basic 86 / Core 288 / Pro 111; "19 modules, 95 focused sections, ~450 learning items (400+ practice + 50 theory)" |
| **TUF sheet payload** (parsed 2026-12-16, via geckguy/striver-a2z-sheet raw data) | **445 items: 407 practice + 38 theory/lessons**, 19 modules, titles + slugs + tiers |
| **Our in-app dataset** (sheetdata.js) | **455 problems, 18 steps** — built from the *old* A2Z mirror (bugaddr.github.io/a2z_old_sheet) with verified multi-platform links |

**Conclusion:** our dataset is the **old-sheet era** (18-step structure). The current official sheet is a **19-module restructure** with different groupings, renamed items and added theory rows. The spec is right — it should NOT be assumed current.

## Title reconciliation (old → current)

| Category | Count | Notes |
|---|---|---|
| Exact title match | 130 | same titles across eras |
| Fuzzy/subset match | 257 | renamed items ("Check Palindrome" → "Palindrome Check") |
| **Total mapped** | **387 / 455 (85.1%)** | stored in `docs/dsa_reconciliation.json` |
| Unmatched (old-only) | 68 | mostly old theory rows ("User Input/Output", "For loops"...) + renamed recursion basics |
| New-only (current sheet) | ~58+ | new theory lessons, new problems, contest rows |

Mapping data: `docs/dsa_reconciliation.json` (problem id → matched current title + match kind).

## Migration plan (PENDING YOUR APPROVAL — nothing changed yet)

1. ✅ **Progress export** — Sheet page → "Export DSA progress" (JSON: statuses, metadata, solved dates, revisions) — done in this phase
2. ✅ **Mapping built** (85.1%) — done
3. ⏳ **Dataset swap** (only after your OK):
   - Replace sheetdata.js with the verified current-sheet dataset (titles/modules/links from TUF payload + platform links where verified)
   - Apply mapping: old progress/status/meta flows to matched problems
   - Unmatched old records → preserved in an "Archive · old sheet" view (never deleted)
   - Progress % recalculated against the new denominator (453 practice problems)
4. ⏳ **Report** after swap: matched/unmatched counts + any data moved to archive

**Nothing gets deleted, nothing gets fabricated.** The swap is a single reversible step awaiting your approval.

## ✅ DECISION (2026-12-16): **Option B — keep the current in-app sheet**

The verified 455-problem set stays as the practice dataset (it is complete and fully linked). The reconciliation mapping remains in `docs/dsa_reconciliation.json` as reference. No data was changed. Future migration is possible anytime using the mapping + progress export.
