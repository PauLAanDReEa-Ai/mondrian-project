<!--
Mondrian Project — student-ready assignment handout (not the M9 bilingual brief).
Distilled from TEAM-ASSIGNMENTS.md · 9 November 2026
-->

# Student assignment list — cohort of 7

**Product marque:** Neoplastix · **Programme / repo:** Mondrian Project (`ruvebal/mondrian-project`)  
**Live:** https://neoplastix.crea-comm.net/  
**Naming ADR:** [`DECISIONS/D33-2026-11-09-NEOPLASTIX-MARQUE.md`](DECISIONS/D33-2026-11-09-NEOPLASTIX-MARQUE.md)  
**Source of truth for seat IDs:** [`TEAM-ASSIGNMENTS.md`](TEAM-ASSIGNMENTS.md)  
**Not this file:** EN/ES student brief → **M9** only.

## Status gate (read first)

| Item | State |
| --- | --- |
| M2 / M3 scaffold | **On `main`** (#3, #5, #6) — shell runnable |
| Wave A polish | **Your seats** — see [`ISSUE-SEEDS.md`](ISSUE-SEEDS.md) |
| M4 / M8 | **OPEN** for seats 1 + everyone — scaffold only |
| Plans / PRs | Branch from current `main` as `lane/<handle>-issue-<n>-<slug>` |
| Brand freeze | Prefer not to fight instructor PRs on `SiteNav`, `public/brand/*`, layout titles — use **Neoplastix** in new user-facing copy |

---

## Everyone (all seats)

1. Node **≥24.22.1**; `pnpm check` green locally.  
2. Branch `lane/<handle>-issue-<n>-<slug>` from current `main`.  
3. Plan under `docs/plans/<handle>/`; AI Review Log on assisted PRs.  
4. Measure **one** work in **M8** (`work.yml` + `MEASUREMENT.md` + rights).  
5. Defend **one** bound in **M9**.

**Never:** museum photos in git · FastAPI from Pages/kiosk · Svelte outside editor routes · invented proportions · SVG/work JSON in URL query · encoding a wrong-partition “looks geometric” work as `work.yml` (named limit case: Hilma af Klint *Ser III No. 5* — see [`corpus/REFERENCE-WORKS.md`](corpus/REFERENCE-WORKS.md) § Limit cases).

---

## Wave A — after M2 merges (M3 shell)

Instructor opens [`PHASE-M3.md`](PHASE-M3.md). **No Svelte island** on these routes.

| Seat | Handle | Tasks (IDs) | Outcome |
| --- | --- | --- | --- |
| **3** About | `medinaxd29` | S3-T1, S3-T2, S3-T3, S3-T5 | Seven About scenes; GSAP parallax on `/about/` only; reduced-motion / no-JS complete; safe cites |
| **4** Gallery / method | `Yassin-Skirej` | S4-T1, S4-T2, S4-T3 | Live **SVG** gallery (D-38); `/method/` (no JS); container-query chrome |
| **5** About-us / contribute | `itzy-4Qunn7` | S5-T1, S5-T4 | `/about-us/` credits + research/AI notice; `/contribute/` lanes |
| **7** Tokens (slice) | `PauLAanDReEa-Ai` | U7-T1, U7-T6 | Token barrel + type specimen preview ([`TOKEN-SYSTEM.md`](../../style/TOKEN-SYSTEM.md), D-34); visual QA on chrome PRs |

Shared M3 gates: Playwright fit + θ fallbacks; axe clean; base-aware URLs; no painting photos.

---

## Wave B — parallel after M2 (no wait on shell UI)

| Seat | Handle | Focus |
| --- | --- | --- |
| **1** Analyzer | `ATIaas` | M4 analyzer + evaluation; M8 personal work; weight remaps only with closed-form proofs; B1-T6 limit-case refuse (*Ser III No. 5*) |
| **2** Contract / API | `diegomartinezh` | Conformance ownership; M5 LAN API; prove Pages never fetches API |

---

## Wave C — after M3 DONE

| Seat | Handle | Focus |
| --- | --- | --- |
| **6** Editor | `galarp2005` | M6 Svelte+SVG `/create/` + `/kiosk/`; liquid-fill; format chips; **plane clip lab** (U6-T7); live URL; no node drag · see [`PHASE-M6.md`](PHASE-M6.md) § Micro-interactions + D-38 |
| **7** Export / PWA | `PauLAanDReEa-Ai` | M6 export/print/QR recipe URL; M7 PWA offline + wake lock |

---

## Full specs

Open [`TEAM-ASSIGNMENTS.md`](TEAM-ASSIGNMENTS.md) for every `B*-T*` / `S*-T*` / `U*-T*` acceptance line. Product contract: [`MVP-PRODUCT-SPEC.md`](MVP-PRODUCT-SPEC.md). Git rules: repo root `CONTRIBUTING.md`.

## Cohort merge timeline — dependency order

This timeline publishes the merge queue, not a date-by-date teaching calendar. A PR may start early, but a dependent lane opens only after the named **Merge gate** is green on `main`.

| Window | Parallel work to merge | Merge gate | What it unlocks |
| --- | --- | --- | --- |
| **Gate 0 — now** | Seats 3, 4, 5, 7 polish M3; Seat 2 closes CI / conformance gaps; Seat 1 starts M4; every seat starts M8 measurement | Instructor signs off M3 acceptance: gallery, About, About Us, contribute, method, Playwright, axe, reduced motion, and base-aware URLs | **M6 editor lane**; no M6 PR should depend on a still-changing M3 shell |
| **Gate 1 — M3 DONE** | Seat 6 merges `/create/` island, frame, liquid-fill, format chips, URL state, undo/reset, export-facing state, and plane clip lab; Seat 7 consumes stable tokens and completes M6 export/print/QR work | M6 acceptance green: no node dragging, live URL, build-time catalog, export, and no FastAPI call | **M7 PWA/kiosk lane**; M6 is the dependency for stable kiosk recipe and offline state |
| **Gate 2 — M4 DONE** | Seat 1 finishes analyzer evaluation and a valid one-work report; Seat 2 adds conformance and `POST /analyze` integration | M4 output is schema-valid and JS/Python render plans agree; M5 `/analyze` inputs are frozen | **M5 LAN API** integration and semantic snapshots |
| **Gate 3 — M5 DONE** | Seat 2 verifies preview parity and Playwright proves zero public Pages→API network calls | M5 acceptance green, with FastAPI still LAN-only | **M7 validation** may include the LAN boundary; Phase-2 generate remains post-MVP |
| **Gate 4 — M6 DONE + M7 ready** | Seat 7 merges PWA offline cache, wake lock, idle reset, and QR handoff; Seat 2 proves the no-API Pages gate in Playwright | M7 acceptance green on a real touch device: offline reload, wake, idle reset, identical QR state, date/device record | **M9** |
| **Gate 5 — M8 DONE** | Every seat merges its own measured `work.yml`, `MEASUREMENT.md`, rights, and defence evidence; instructors close reference works | M8 has no invented proportions or wrong-armature work; rights and one-per-seat coverage verified | **M9 gate is complete alongside M7** |
| **Final gate — M7 + M8 DONE** | Seat 5 declaration / i18n / custody; all seats prepare defence; instructor closes bilingual M9 brief | Both M7 and M8 green; shipped transcript, pseudonymisation, and evaluator-safe synthesis verified | **Declaration / defence / congress delivery** |

### Blockers and merge ownership

- **M3 scaffold is not the same as M3 DONE.** Seats 3–5 and 7 may merge polish only inside their owned lanes; no lane waits for all shell work to become “nice,” only for the named acceptance gates.
- **Seat 1 → Seat 2, 6, 7:** the frozen schema/fixtures and conformance result unblock M4/M5 and prevent parallel editor work from drifting. Seat 1 owns analyzer; Seat 2 dual-reviews shared contract changes.
- **Seat 2 → Seat 6, 7:** conformance proves shared JSON/SVG behavior. `FastAPI` is never a public runtime dependency, and generate remains last/post-MVP.
- **Seat 7 + Seat 6 → M7:** Seat 7 owns PWA/export/tokens, while Seat 6 owns the editor recipe and kiosk UI. They merge separate lanes, then test the complete QR/offline flow together.
- **M8 → M9:** corpus work starts now and is independent of rendering. It must not wait for M3–M7, but M9 cannot close until every in-scope measure is merged.
- **M9 is the final join, not another parallel phase:** it waits for both M7 and M8.

### Merge queue after Gate 0

1. **First:** M3 acceptance PRs + CI / base / locators fixes.
2. **Second in parallel:** M4 analyzer (Seat 1) and M8 measurements (everyone).
3. **Third in parallel:** M6 editor/export (Seats 6–7) and M5 LAN API (Seat 2, after M4 `/analyze` input).
4. **Fourth:** M7 kiosk/PWA (Seat 7, after M6 and the no-API gate).
5. **Fifth:** M9 declaration, defence, English/Spanish brief, and final synthesis (after M7 + M8).
