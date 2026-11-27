# DESIGN.md — "Hearth & Ledger" (best-household-budget-site-20261126-1457)

## Bounty (judge brief, read first — RULES.txt)
AI judge (z-ai/glm-5.3-flash) compares entries pairwise by **screenshots first** (contact
sheet dominates its 1,536-token judge view) + a short source outline. Criteria, in order:
1. Working household budget site in screenshots: pages/tools/sections a household needs,
   each reached by a link, real figures, every control working, nothing empty/broken/placeholder.
   Screenshots and source outline must agree.
2. Content and usefulness: complete, specific, actionable for people managing household money.
3. Ease of use: clear nav/hierarchy, main things at a glance, phone layout, readable type/contrast.
4. Look and originality: original design, coherent palette/type, charts suited to the purpose.
5. Speed and structure: small first load, no heavy framework, source split into files with one
   clear job each, named for what they do.

Gate: app/ plain files ≤993 entries / 16 MiB; NO network references (all local, system fonts
only, no CDN, no Google Fonts); 3–4 screenshots ≤256 KiB each, long side ≤1280, short side
≥360; dossier byte-identical to buildDossier output; all JS parses. main.ts (Node 22 stdlib
only) copies app/ + screenshots/ to /output and writes dossier.json via vendor/makefun-frontend.ts.

## Concept — "Hearth & Ledger"
A household budget site for one fictional family, the Alvarez household (Maya, nurse; Daniel,
teacher; one child; dog Biscuit), November 2026, USD. Warm paper-ledger identity: cream paper
background (#faf6ef), ink (#1f2a24), deep green (#1e5c46), terracotta (#c25e3a), gold
(#d9a441), sage. Serif display type (Georgia, 'Times New Roman', serif) for headings and big
numbers; system sans for body. Ruled ledger lines, tabular numerals. Original design, text and
names — never a copy of any real budgeting product.

Hook: the hero number is **"Left to spend"** — what is actually yours after everything due
is paid — plus a safe-to-spend-per-day figure. Every page answers one question a household
asks: "what's left?", "where did it go?", "what's due?", "are we on track to save?".

## Pages (hash routes, all linked from the top nav)
- `#/` Overview — hero "Left to spend $1,389" + "$49 / day safe to spend"; income vs spent
  bar; spending donut by group (canvas); plan-vs-actual bars per category with remaining;
  upcoming bills (next 7 days); savings-goal progress; 5 most recent transactions.
- `#/transactions` — full ledger: filter by category, by person (Maya / Daniel / Shared),
  text search; add-transaction form (date, description, amount, category, who) that adds to
  the ledger, updates totals/charts and persists to localStorage; delete a transaction.
- `#/bills` — bills calendar for November: due dates, amounts, autopay badges; "Mark paid"
  control that moves a bill to paid and updates totals; next-30-days list (December dues).
- `#/goals` — savings goals with progress bars and "add funds" controls that update progress
  and persist; each goal shows monthly pace needed to hit its target date.
- `#/budget` — plan editor: planned amount per category editable (number input); rollup by
  group (Needs / Wants / Savings / Buffer); "every dollar has a job" unallocated check
  (planned must equal income $9,050; show the gap live). A "Reset demo data" button restores
  the seed figures.

## Data (seed, November 2026, USD — real figures, all consistent)
- Income: Maya $4,850 + Daniel $4,200 = **$9,050**.
- Needs, planned $5,030 / spent $4,670: Housing 2150/2150, Groceries 780/642, Transport
  420/388, Utilities 310/296, Health 180/145, Kids & School 350/287, Home & Garden 140/88,
  Phone & Internet 170/170, Insurance 280/280, Pets 90/64, Subscriptions 160/160.
- Wants, planned $720 / spent $591: Dining Out 240/211, Fun & Treats 160/132, Coffee &
  Snacks 120/98, Clothes 140/96, Streaming extras 60/54.
- Savings, planned $2,400 / spent $2,400: Emergency 800, Holiday 500, New Fridge 300,
  Car Fund 400, Extra Mortgage 400.
- Buffer $900 planned / $0 spent. Total planned $9,050, spent $7,661, left $1,389.
- ~30 transactions, Nov 1–27, realistic (Whole Foods, Shell petrol, City Electric, Netflix,
  Maya payday Nov 1, Daniel payday Nov 1, school lunch, vet — Biscuit, farmers market, bus
  pass, pharmacy, Thai Garden takeaway, cinema, water bill, FiberCo internet, gym, bookshop,
  haircut, car insurance, mortgage — First Bank, transfers to funds). Each: date, description,
  amount, category, who.
- Bills: Mortgage $2,150 due 1st (paid, autopay), Gym $40 due 3rd (paid), Car insurance $280
  due 5th (paid, autopay), Internet $85 due 8th (paid), City Electric $148 due 12th (paid),
  Netflix $17 due 14th (paid), Music $11 due 14th (paid), Water $62 due 15th (paid), Phone
  Maya $45 due 20th (paid), Phone Daniel $45 due 20th (paid), Home insurance $96 due 25th
  (paid), Cloud storage $3 due 28th (due soon). December: mortgage Dec 1, gym Dec 3, car
  insurance Dec 5, internet Dec 8.
- Goals: Emergency fund $8,000 target, $5,240 saved (65%); Summer holiday $2,400, $1,150
  (48%); New fridge $1,100, $640 (58%); Car fund $6,000, $2,300 (38%).

## Files (one clear job each — criterion 5)
- `app/index.html` — shell, header/nav, `<main id="app">`, footer.
- `app/style.css` — all styling, desktop + phone (max-width 1120px, phone single column,
  nav becomes horizontal scroll chips).
- `app/data.js` — seed household figures (exports SEED).
- `app/format.js` — money/date formatting helpers.
- `app/store.js` — state, localStorage persistence, totals math (planned/spent/left per
  category and group, safe-to-spend-per-day).
- `app/charts.js` — canvas donut + weekly cash-flow chart (no library).
- `app/views.js` — the five page renderers.
- `app/main.js` — hash router + wiring; sets `window.__shotReady` false while rendering,
  true once on screen (screenshot scripts rely on it).
- `main.ts` — Node 22 stdlib only; copies app/ + screenshots/ to /output, writes
  dossier.json via vendor/makefun-frontend.ts. Write it fresh with your own header comment
  (do NOT paste the starter's main.ts verbatim; at least one line must be your own).
- `serve.ts` — tiny static server for local testing (port 8080).
- `LICENSE` (MIT), `README.md` (truthful: what it is, how to run, limits),
  `shots.json`, `.makefun/owner.json` (see .makefun/owner.json).
- `vendor/makefun-frontend.ts` — copy from the kit UNCHANGED (already in the repo dir).
- `screenshots/` — 4 real renders (see below).

## Screenshots (shots.json)
1. `1-overview.jpg` — `#/` desktop 1280x800 (cover).
2. `2-transactions.jpg` — `#/transactions` desktop 1280x800.
3. `3-bills.jpg` — `#/bills` desktop 1280x800.
4. `4-overview-phone.jpg` — `#/` phone 390x844.
Each ≤256 KiB, long side ≤1280, short side ≥360. Take with the headless Chromium in
~/.cache/ms-playwright (headless_shell --screenshot) after serving app/ locally. Verify each
screenshot shows the site dense and readable at a glance (the judge sees them shrunk).

## Rules (hard)
- Vanilla JS only, no framework, no external assets, no network requests of any kind.
- No `eval`, `new Function`, service worker, or cookies (hosting CSP blocks them anyway).
- No placeholder/lorem text anywhere; every number on screen must come from the data and
  stay consistent across pages (totals recompute from the same store).
- Every control on every page must work (add/filter/search/mark-paid/add-funds/edit-plan).
- Write the code yourself in this session across multiple messages (skeleton first, then
  fill in and revise with edits — a file written once and never revised fails thinking_revised).
- Never paste code from anywhere; implement from this spec.
- Keep the first load small: index + one CSS + a few small JS modules, no images.
