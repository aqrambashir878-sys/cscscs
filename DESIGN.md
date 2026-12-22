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
- `LiveDrops`: a panel variant on home, existing strip elsewhere. Both use the existing public feed adapter; no simulated live activity. Failed reads retain real prior results or provide a retry state.
- `Footer`: compact on home to avoid repeating the advantage block. Existing footer content remains on other pages.

## Implementation limits

No application API contract, server logic, opening mechanics, roulette component, case-detail component, sound hook, or procedural motif was edited. The private reference archive is not imported. Local font assets are from the official Google Fonts distribution, not copied from the archived site. No new raster illustration was shipped.

## Verification record

The current build is checked with isolated browser contexts and synthetic API fixtures for deterministic interaction tests; no account mutation is sent to the real server. Visual review uses real React components at desktop/mobile sizes. The production page retains its existing authentication boundary. Automatic marketing-page findings must be distinguished from actual defects: this brief explicitly calls for several compact sections per viewport and a manual carousel.

- Production build passed. Vite still reports the existing main-chunk size warning (over 500 kB).
- All 23 browser checks passed, including 320/390/768/1024/1440 px layouts, search, favorites, menu keyboard behavior, deposit-dialog entry, demo participation, random-case navigation, profile links, failed-feed recovery, and reduced motion. No POST requests or browser errors occurred in these checks.
- Hash checks confirm that `CaseDetail.jsx`, `RouletteLane.jsx`, `useSound.js`, `utils/api.js`, and `reference/API_CONTRACT.md` remain unchanged.
- Impeccable's changed-file detector returned no findings. Its static public-font resolution warning does not reproduce in the browser.
- The taste consistency gate remains FAIL (41 findings in round 2). Its generic full-viewport landing-page, uniform-section, card-grid, and decorative-text heuristics conflict with parts of this pinned dense application brief. It was not bypassed or modified; relevant touch-target and heading findings were corrected and visually reviewed.
