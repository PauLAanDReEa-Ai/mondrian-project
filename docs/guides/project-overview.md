# Neoplastix — pedagogical project overview

**Audience:** Front-End I cohort (UDIT 2026–27) · teach / self-study handout  
**Product marque:** [Neoplastix](https://neoplastix.crea-comm.net/)  
**Programme / repo:** Mondrian Project · [`ruvebal/mondrian-project`](https://github.com/ruvebal/mondrian-project)  
**Not this page:** the bilingual student *brief* ships in **M9** only. This is the architecture + cohort map you use *while building*.

> La Plastique nouvelle met ses rapports en équilibre esthétique et exprime par là l'harmonie nouvelle.  
> — *Le Néoplasticisme*. Paris: Éditions de l'Effort Moderne (Léonce Rosenberg), 1920.

## Public pitch (spoken script)

Live layout: [/overview/#ov-pitch](https://neoplastix.crea-comm.net/overview/#ov-pitch) — one theme per paragraph for a short board talk (product, ratios, game, classroom, cohort, measurement, architecture, takeaway, judgement).

## 1. What you are building

A touch-first web app where a visitor:

1. picks a measured Mondrian **texture** (catalog study),
2. chooses a **format** (aspect chip or free corner drag),
3. applies mathematical / colorimetric **variations**,
4. takes away a **personal version** (live URL recipe, print, file).

The product joke: the pattern **liquid-fills** a free-aspect frame — same ratios, new Mondrian. Public Pages never call a backend. Measured source data is never overwritten; visitor state is a separate recipe.

**Live roof:** https://neoplastix.crea-comm.net/  
**Seat briefs:** [/assignments/](https://neoplastix.crea-comm.net/assignments/)  
**How to run locally:** [stack fundamentals](https://github.com/ruvebal/mondrian-project/blob/main/docs/guides/stack-fundamentals.md)

## 2. Architecture (one picture)

```text
┌─────────────────────────────────────────────────────────────┐
│  Astro 7 MPA  (services/web)  → static HTML on GitHub Pages │
│  Shell: / /gallery/ /about/ /method/ /about-us/ /contribute/│
│  Assignments: /assignments/   Tokens: /design/tokens/         │
└───────────────┬─────────────────────────────┬───────────────┘
                │                             │
                │ hydrate only                │ import plan
                ▼                             ▼
┌───────────────────────────┐   ┌─────────────────────────────┐
│  Svelte 5 island          │   │  packages/matrix (vanilla)  │
│  packages/editor          │◀──│  work.yml → render plan     │
│  /create/<slug>/ /kiosk/  │   │  → SVG (+ Grid pedagogy)    │
└───────────────────────────┘   └──────────────▲──────────────┘
                                               │ same plan
┌───────────────────────────┐   ┌──────────────┴──────────────┐
│  packages/tokens (--nx-*) │   │  packages/works             │
│  chrome language          │   │  schema + measured YAML     │
└───────────────────────────┘   └──────────────▲──────────────┘
                                               │ build-time only
                                ┌──────────────┴──────────────┐
                                │  Python 3.12 (uv)           │
                                │  catalog → public/patterns/ │
                                │  analyzer / vary (M4+)      │
                                └─────────────────────────────┘

  FastAPI (services/api) = LAN teaching / analysis (M5).
  NEVER fetched by the public Pages / kiosk MVP path.
```

**Three computation paths (do not conflate):**

| Path | When | Who |
| --- | --- | --- |
| Build-time Python catalog | `pnpm catalog` / CI before Astro build | Analyzer + Contract |
| Client island (Svelte + matrix) | Resize, cheap variations, live URL | Editor + Design |
| FastAPI LAN | M5 analyze / preview; Phase-2 generate **last** | Contract |

## 3. Stack

| Layer | Pin / place | Owns |
| --- | --- | --- |
| **Node** | ≥24.22.1 (`.nvmrc`) | Runtime for pnpm / Astro / Vitest |
| **pnpm** | workspace root | JS packages |
| **Astro 7** | `services/web` | Static pages, content, routing (MPA, no SPA router) |
| **Vite** | *under* Astro + Vitest | Bundler / HMR / tests — **not** a product SPA |
| **Svelte 5** | `packages/editor` only | Create / kiosk island |
| **Vanilla ESM** | `packages/matrix` | Schema → plan → SVG; **no** `svelte` import |
| **JSON Schema** | `packages/works/schema/work.schema.json` | Single geometry contract |
| **Zod / pydantic** | hand-written **mirrors** | Never reverse: Python does not emit TypeScript |
| **Python 3.12** | `uv` | Catalog, derive/vary, analyzer |
| **GSAP** | `/about/` only | ScrollTrigger parallax (FE I S11 evidence) |
| **Tokens** | `packages/tokens` | `--nx-*` chrome; radius 0 |

Hard product rules: no museum photos in git; no SVG/work JSON in URL query; no invented proportions; no Svelte outside editor routes; optional plane `clip` (circle/triangle) is a silhouette **lab**, not a corpus ingest path.

## 4. Module roles

| Package / service | Role |
| --- | --- |
| `services/web` | Public site host (Astro). Publishes shell + assignments + islands. |
| `packages/matrix` | Geometry brain: validate, derive plan, render SVG/Grid, vary, hue, surface. |
| `packages/editor` | Svelte chrome around live SVG (frame, chips, undo — M6 completes). |
| `packages/works` | Schema + fixtures + student measured works (`works/<slug>/`). |
| `packages/works/python` | Catalog emission + Python derive parity. |
| `packages/analyzer` | Classical measurement → `work.yml` draft (M4). |
| `packages/tokens` | Design tokens barrel + specimen page. |
| `packages/neoplastic` | Landing squared-square mathematics (homage, not measured Mondrian). |
| `packages/mark-canvas` | Favicon / Canvas 2.5D marque helpers. |
| `services/api` | FastAPI LAN stub → M5. README: never Pages. |

## 5. Cohort design (seven seats · three waves)

Path ownership, not “you only touch that folder.” Full acceptance lines: [`TEAM-ASSIGNMENTS.md`](https://github.com/ruvebal/mondrian-project/blob/main/docs/DEV_PLAN/MONDRIAN/TEAM-ASSIGNMENTS.md). Browsable map: [/assignments/](https://neoplastix.crea-comm.net/assignments/).

| Seat | Handle | Wave | Owns |
| --- | --- | --- | --- |
| 1 Analyzer | `ATIaas` | B | Analyzer, catalog CLI, M8 measure |
| 2 Contract / API | `diegomartinezh` | B | Schema/OpenAPI mirrors, JS↔Python conformance, M5 LAN |
| 3 About story | `medinaxd29` | A | `/about/` scenes + GSAP parallax |
| 4 Gallery / method | `Yassin-Skirej` | A | `/gallery/` SVG + `/method/` |
| 5 About-us / contribute | `itzy-4Qunn7` | A | `/about-us/`, `/contribute/`, declaration |
| 6 Editor | `galarp2005` | C | `/create/`, `/kiosk/`, Svelte+SVG island |
| 7 Tokens / export / PWA | `PauLAanDReEa-Ai` | A→C | Token barrel, export/print/QR, M7 PWA |

**Everyone:** Node pin · `lane/<handle>-issue-<n>-<slug>` · plan under `docs/plans/<handle>/` · AI Review Log on assisted PRs · one measured work (M8) · one defended bound (M9).

**Dual-review:** every PR that touches `packages/works/schema/` or `packages/matrix/` needs Analyzer **and** Editor humans.

## 6. Dev plan for the cohort (M0–M9)

Cascade home (instructor pack, not a second syllabus): [`docs/DEV_PLAN/MONDRIAN/`](https://github.com/ruvebal/mondrian-project/blob/main/docs/DEV_PLAN/MONDRIAN/INDEX.md).

| Phase | Deliverable | Cohort status (Dec 2026) |
| --- | --- | --- |
| **M0** | Decisions, grounding, rights | DONE |
| **M1** | Repo, Astro+Svelte probe, CI/Pages, CODEOWNERS | DONE |
| **M2** | Schema, render plan, catalog, conformance | DONE |
| **M3** | Shell (gallery, About, method, about-us) | Scaffold DONE · **Wave A polish = seats** |
| **M4** | Classical analyzer | OPEN (seat 1) |
| **M5** | LAN API + “Pages never fetches API” | BLOCKED on M4 |
| **M6** | Editor: liquid-fill, format chips, export | READY · seat 6 (**U6-T1 on `main`**) |
| **M7** | Kiosk / PWA / QR recipe | BLOCKED on M6 |
| **M8** | Corpus: references + one work per student | OPEN (parallel from M2) |
| **M9** | Declaration, defence, bilingual brief | BLOCKED on M7+M8 |

**FE I calendar hooks (session order, not dated):** M2 ≈ S9 modules · M3 across S10–S12 · About GSAP = S11 · defence ≈ S13. The Svelte island is taught from this starter + comparative vocabulary later (S15) — React stays out of the product.

**Git surface today:** students work via **fork → PR into `main`**. Branch protection requires review + green `check`. Prefer rebase onto current `main` before asking for review.

## 7. Rubric (how you are graded)

There is **one** summative instrument for AI-critical work and oral defence across Web Atelier. Neoplastix does **not** invent a second score table.

| Instrument | What it judges | Where |
| --- | --- | --- |
| **AI Declaration & Oral Defence Rubric v2.0.3** | Critique, Verify, declaration honesty, oral defence | [Web Atelier shared rubric](https://ruvebal.github.io/web-atelier-udit/evaluation/shared/ai-declaration-oral-defence-rubric/) |
| **FE I track weights** | Deliverables + process/reflection for the course | [FE I 26–27 track](https://ruvebal.github.io/web-atelier-udit/tracks/en/udit/2627-fei/) · [How to pass](https://ruvebal.github.io/web-atelier-udit/tracks/en/fei/how-to-pass-this-track/) |
| **Seat acceptance lines** | Whether *your* Wave A–C tasks are done | [`TEAM-ASSIGNMENTS.md`](https://github.com/ruvebal/mondrian-project/blob/main/docs/DEV_PLAN/MONDRIAN/TEAM-ASSIGNMENTS.md) · [/assignments/](https://neoplastix.crea-comm.net/assignments/) |
| **AI operating evidence** | PR logs accumulate *before* M9 defence | [`AI-CRITICAL-OPERATING-ADDENDUM.md`](https://github.com/ruvebal/mondrian-project/blob/main/docs/DEV_PLAN/MONDRIAN/AI-CRITICAL-OPERATING-ADDENDUM.md) · PR template |

**Defence shape (M9):** you defend **one bound** you own (a schema invariant, an a11y gate, a liquid-fill claim, a “Pages never calls API” proof, a refused measurement…). Product quality and control of AI assistance are judged **separately**.

**Minimum AI hygiene this semester:**

- Plan before code (`docs/plans/<handle>/`).
- AI Review Log on assisted PRs (ACCEPT / REJECT / N/A with reason).
- At least **one defended REJECT** across the semester.
- Name human checks separately from assistant-run checks.
- AI-proposed proportions never become source measurements.

## 8. Where to start in class (30 minutes)

1. Open the live roof → `/gallery/` → `/create/kunsthaus-1930-rbby/`.
2. Clone / fork the repo · `nvm use` · `pnpm install` · `pnpm develop`.
3. Read your seat card on [/assignments/](https://neoplastix.crea-comm.net/assignments/).
4. Skim [CONTRIBUTING](https://github.com/ruvebal/mondrian-project/blob/main/CONTRIBUTING.md) for branch naming and dual-review.
5. Open one issue-sized PR in your lane only.

Deeper contracts: [MVP product spec](https://github.com/ruvebal/mondrian-project/blob/main/docs/DEV_PLAN/MONDRIAN/MVP-PRODUCT-SPEC.md) · [cascade INDEX](https://github.com/ruvebal/mondrian-project/blob/main/docs/DEV_PLAN/MONDRIAN/INDEX.md) · [stack fundamentals](https://github.com/ruvebal/mondrian-project/blob/main/docs/guides/stack-fundamentals.md).
