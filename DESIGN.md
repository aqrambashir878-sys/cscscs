# B-SITE — winter interface

## Direction and scope

The user pinned a deep-blue winter interface, orange/green/cyan neon accents, glass panels, a compact sticky header, and a dense home page inspired by ForceDrop's information hierarchy. Keep the approved original SVG case illustrations. Do not copy the reference's implementation, brand, or artwork.

Mode: Operate with an illustrated collection showcase. Requested intensity: DESIGN_VARIANCE 8, MOTION_INTENSITY 7, VISUAL_DENSITY 7. Density is achieved through proportional cards and grouped controls, not full-screen marketing sections. The user delegated ordinary implementation decisions; no concept-choice or product interview is required for this pinned stage.

## Direction contract

**THESIS:** A compact winter collection hub: discover a case, inspect its contents, and reach existing account features without a long marketing introduction.

**OWN-WORLD:** Deep blue `#080e1b`, translucent slate-blue panels, orange `#ff8a3d` primary actions, green `#adf75a` positive/account accents, cyan `#69e2ff` winter emphasis. Geologica is self-hosted from Google Fonts with its OFL license. Crisp Lucide icons share the interface; the procedural SVG system owns the expressive imagery.

**STORY:** The season banner or a free suggestion leads to an existing case page. Visible demo events explain their limitations. Search, favorites, the live API feed, and profile links make the page useful beyond the banner.

**FIRST VIEWPORT:** A compact sticky desktop header (76 px minimum, plus its border), then a wide season panel beside a 300 px discovery panel. Two event cards follow. The catalog and activity use the same page edges. On phones, the measured header is 73 px, the discovery panel stacks, events become single-column, and the catalog keeps two readable columns.

**FORM:** seed: none (pinned). User wording: "глубокий тёмно-синий фон, неоновые акценты (оранжевый, зелёный, циан), стеклянные панели, мягкие свечения, плотная сетка". The supplied section list fixes the composition; general-purpose full-screen landing-page templates do not apply.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Shipped component grammar

- `Header`: sticky, compact; existing balances, deposits, account actions, and online API preserved. Mobile menu closes on Escape/outside click, returns focus on Escape, and includes hidden desktop account information.
- `PromoBanner`: three manually selected promotions, short tween crossfades, swipe selection, and explicit accessible pagination. No autoplay. The seasonal deadline is marked as a demo; the quiz timer uses the next local midnight.
- `RandomCasePanel`: picks a different catalog entry locally and navigates only after a separate action. It never requests case opening, spends funds, or chooses a skin outcome.
- `SeasonEvents`: synthetic participant counts and local participation state, visibly labeled demo. The dialog explains that no prizes or rewards are credited.
- Home catalog: original `CaseCard` with `compact` presentation, shared account favorites, independent query/category state, and an explicit empty/reset state. Other catalog screens keep the spacious variant.
- `LiveDrops`: one shared horizontal strip on every authenticated tab and public-profile view. It uses the existing public feed adapter and at most 30 deduplicated records. Incoming records shift the row; no repeated marquee simulates activity. Hover, focus, explicit pause, an expanded touch card, and a hidden document hold displayed updates. Each revealed card offers independent case and player actions. Failed reads retain real prior results or provide a retry state.
- `Footer`: compact on home to avoid repeating the advantage block. Existing footer content remains on other pages.

## Implementation limits

The application API contract, server logic, sound hook, and procedural motifs remain unchanged. The private reference archive is not imported. Local font assets are from the official Google Fonts distribution, not copied from the archived site. No new raster illustration was shipped.

## Parallel-opening and feed refinement

Mode: Operate. Current refinement parameters: DESIGN_VARIANCE 7, MOTION_INTENSITY 6, VISUAL_DENSITY 6. The established palette, typography, artwork, and home composition remain pinned.

`CaseDetail` exposes counts 1–10. One item retains the original large lane. Multiple server-provided items use 78 px lanes in two columns from 768 px and one column below. All lanes share one result readiness state and a 4.82 second tween, and only the first lane plays sound. Summary items and their total appear after every actual lane completes. Reduced motion completes without travel. Missing server results are never synthesized.

`RouletteLane` has an optional `compact` geometry (96 px tiles, 8 px gaps) and `SkinTile` has a decorative `reel` variant. Existing defaults and landing geometry remain intact. API calls, response normalization, and server profile refresh are preserved; `AccountSite` temporarily presents the pre-opening account snapshot until visual completion. Leaving the detail view releases that snapshot immediately, so presentation cannot hold an obsolete balance elsewhere.

The horizontal feed follows source-only observations of the reference's small rarity-tinted cards, featured record, arrival shifts, hover pause, case preview, and player name. The supplied 47-second recording confirms hover replacement and separate destinations. The B-SITE implementation is original React code; its top record means the highest known value in the current loaded feed, not a server-wide or daily ranking. Unknown case/player IDs disable only the unavailable destination. Touch reveals actions first; keyboard focus exposes the same controls and Escape moves focus to pause. Case-animation presentation also holds incoming feed updates until completion or navigation.

### Refinement verification

- Production build passed; the existing Vite main-chunk warning remains (about 527 kB uncompressed).
- 42 isolated browser checks plus 6 focused checks passed. Coverage includes shared feed lifetime across navigation, separate case/profile destinations, 320–1440 px layouts, touch disclosure, keyboard/Escape, pause/resume, stale/empty/error/retry states, simultaneous lane travel, exact prize centering, totals, reduced motion, partial server results, account presentation timing, and leaving during animation. Every opening request used synthetic API fixtures; no real server transaction was sent.
- SHA-256 checks confirm `utils/api.js`, `useSound.js`, and `reference/API_CONTRACT.md` are unchanged. The source diff for `App.jsx` preserves its API transaction methods.
- The Impeccable detector reports one warning: the centered roulette landing marker is interpreted as a decorative side accent. It is a functional existing center guide and is retained. The preview's Vite public-font URL also triggers a static resolver warning; browser font loading works.
- The taste gate remains `GATE: FAIL 64 (round 1 of 3)`. Findings include lazy images outside the horizontally scrollable viewport, deliberately full-width feed edges, existing decorative snow/rays, panel padding, and generic full-screen marketing-section rules. Lazy image loading was verified by scrolling to the end of the strip; no source or checker was altered to hide findings. Dense application structure remains pinned by the user's brief. The gate is not claimed to pass.

## Stage-one verification record

The current build is checked with isolated browser contexts and synthetic API fixtures for deterministic interaction tests; no account mutation is sent to the real server. Visual review uses real React components at desktop/mobile sizes. The production page retains its existing authentication boundary. Automatic marketing-page findings must be distinguished from actual defects: this brief explicitly calls for several compact sections per viewport and a manual carousel.

- Production build passed. Vite still reports the existing main-chunk size warning (over 500 kB).
- All 23 browser checks passed, including 320/390/768/1024/1440 px layouts, search, favorites, menu keyboard behavior, deposit-dialog entry, demo participation, random-case navigation, profile links, failed-feed recovery, and reduced motion. No POST requests or browser errors occurred in these checks.
- Hash checks confirm that `CaseDetail.jsx`, `RouletteLane.jsx`, `useSound.js`, `utils/api.js`, and `reference/API_CONTRACT.md` remain unchanged.
- Impeccable's changed-file detector returned no findings. Its static public-font resolution warning does not reproduce in the browser.
- The taste consistency gate remains FAIL (41 findings in round 2). Its generic full-viewport landing-page, uniform-section, card-grid, and decorative-text heuristics conflict with parts of this pinned dense application brief. It was not bypassed or modified; relevant touch-target and heading findings were corrected and visually reviewed.
