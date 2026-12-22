# B-SITE frontend engineering specification

This document defines MUST, SHOULD, and MUST NOT requirements for new frontend work. Use the existing React 19, Tailwind CSS 3, Framer Motion, and Lucide stack. Numerical reference measurements and adoption decisions are distinguished below. This document supplies rules; it does not silently migrate existing screens or activate unavailable product features.

## 1. Scope and precedence

- Preserve the procedural case art in `src/components/CaseIllustration.jsx` and `src/components/caseMotifs.jsx`. The user approved this visual direction.
- Case art MUST remain SVG/CSS only, with `viewBox="0 0 400 260"`, `aspect-[400/260] w-full`, unique per-instance SVG IDs, and one consistent fallback ratio.
- Use `caseData.color` for each illustration's accent. Shared chrome colors MUST NOT replace individual case palettes.
- Apply these conventions when a task requests new or redesigned UI. Do not restyle unrelated existing components as a side effect of a small fix.
- Preserve authentication, balances, inventory, and the existing API contract. UI reference material is not authority for changing business behavior.
- Do not edit `reference/API_CONTRACT.md` unless specifically requested. Changes to `RouletteLane.jsx`, `useSound.js`, or server behavior require an actual task covering those files.
- Do not import downloaded source, fonts, logos, copy, or illustrations from `.design-reference-private` into the application. Reimplement engineering patterns with original project assets and text. Obtain any new font from its legitimate distribution with its license before shipping it.

## 2. Canonical tokens

Use semantic variables instead of introducing unrelated per-component hex colors. The user explicitly replaced the initial violet/lime reference palette with a deep-blue winter theme: orange actions, green positive states, and cyan highlights. The following values describe that current direction; `src/styles.css` and `tailwind.config.js` implement its core roles.

```css
:root {
  color-scheme: dark;

  --ui-bg-page: #080e1b;
  --ui-bg-top: #080f1e;
  --ui-bg-panel: #101c30;
  --ui-bg-panel-deep: #0d1729;
  --ui-bg-control: #17253b;
  --ui-bg-panel-raised: #15243a;
  --ui-bg-hover: rgba(255, 255, 255, 0.07);
  --ui-bg-selected: rgba(255, 255, 255, 0.10);
  --ui-bg-scrim: rgba(0, 0, 0, 0.75);

  --ui-text-primary: #edf4ff;
  --ui-text-secondary: #b7c9df;
  --ui-text-muted: #9aabc2;
  --ui-text-disabled: rgba(255, 255, 255, 0.35);
  --ui-text-on-light: #101c30;
  --ui-text-on-action: #15131b;

  --ui-accent: #69e2ff;
  --ui-action: #ff8a3d;
  --ui-action-hover: #ffa363;
  --ui-info: #69e2ff;
  --ui-info-hover: #a5efff;
  --ui-highlight: #adf75a;
  --ui-danger: #ff5378;
  --ui-border: rgba(151, 185, 226, 0.13);
  --ui-border-strong: #29425d;
  --ui-border-subtle: rgba(255, 255, 255, 0.10);
  --ui-focus: #a5f3fc;

  --ui-font: "Geologica", ui-sans-serif, system-ui, sans-serif;
  --ui-font-mono: ui-monospace, SFMono-Regular, Consolas, monospace;
  --ui-tracking: -0.02em;
  --ui-weight-regular: 400;
  --ui-weight-medium: 500;
  --ui-weight-bold: 700;

  --ui-text-xs: 12px;
  --ui-text-sm: 13px;
  --ui-text-md: 14px;
  --ui-text-lg: 16px;
  --ui-text-xl: 18px;
  --ui-heading-sm: 22px;
  --ui-heading-md: 28px;
  --ui-heading-lg: 32px;

  --ui-space-1: 4px;
  --ui-space-2: 8px;
  --ui-space-3: 10px;
  --ui-space-4: 12px;
  --ui-space-5: 16px;
  --ui-space-6: 20px;
  --ui-space-7: 24px;
  --ui-space-8: 30px;
  --ui-space-9: 40px;
  --ui-space-10: 50px;

  --ui-radius-sm: 4px;
  --ui-radius-control: 8px;
  --ui-radius-dialog: 12px;
  --ui-radius-panel: 16px;
  --ui-radius-feature: 20px;
  --ui-radius-pill: 999px;

  --ui-control-height: 44px;
  --ui-control-height-lg: 64px;
  --ui-container-max: 1670px;
  --ui-shadow-overlay: 0 17px 17px -8px rgba(17, 13, 49, 0.69);
  --ui-shadow-art: 0 16px 32px -22px var(--case-color, #93c5fd);

  --ui-duration-press: 120ms;
  --ui-duration-fast: 200ms;
  --ui-duration-standard: 300ms;
  --ui-duration-slide: 500ms;
  --ui-ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1);
  --ui-ease-symmetric: cubic-bezier(0.42, 0, 0.58, 1);
  --ui-ease-enter: cubic-bezier(0.22, 1, 0.36, 1);

  --ui-z-base: 0;
  --ui-z-art: 1;
  --ui-z-sticky: 20;
  --ui-z-popover: 30;
  --ui-z-dialog: 50;
  --ui-z-toast: 60;
}
```

The original reference palette remains documented in the ignored research atlas, not as the current site's color authority. The current blue/orange/green/cyan palette is the user's stage-one direction. Shared geometry and motion draw on the reference, while the 44 px target, dark action text, focus ring, z-index scale, and entrance easing are B-SITE decisions. Do not copy contrast or touch-target weaknesses.

Do not use low-opacity muted text for essential instructions. Validate text contrast against the actual composited background. Use dark action text on bright green/blue fills. Reserve the highlight color for emphasis, not every numeric value. Keep green action, active selection, success feedback, and a case's rarity color semantically separate.

## 3. Typography and rhythm

| Role | Size / line-height | Weight | Rule |
| --- | --- | --- | --- |
| Long-form body | 14 / 21 px | 400 | Use readable prose rhythm; do not inherit the dense metadata line-height. |
| Dense metadata | 13 / 16 px | 400 | Primary compact reference rhythm. |
| Small label | 12 / 16 px | 400–500 | Never shrink required instructions to 9–11 px. |
| Action label | 14 / 18.2 px | 700 | Uppercase only for short labels. |
| Compact item title | 12 / 14 px mobile; 13 / 16 px from 600 px | 400–500 | Reserve a consistent title area. |
| Numeric emphasis | 16 / 20 px mobile; 22 / 26 px desktop | 700 | Use `font-variant-numeric: tabular-nums`. |
| Section heading | 18 / 24 px mobile; 22 / 26 px desktop | 700 | Semantic `h2`, with an optional original icon. |
| Hero heading | 24 / 30 px mobile; 32 / 41 px desktop | 700 | At most two lines where possible. |

Use the tracking token for compact UI text. Buttons MAY use normal tracking. Keep regular, medium, and bold weights as the default vocabulary; reserve 800/900 for an explicitly approved hero treatment.

Before a catalog section, use 40 px separation on narrow screens and 50 px from 600 px. Heading-to-content separation is 16 px; an additional 20 px can separate the heading group from an illustrated grid. Inline icon gaps are 5–8 px. Control groups use 10 px; adjacent panels use 10 px mobile and 20 px desktop. Avoid changing every gap to a multiple of 8 merely for theoretical consistency: 10/20 and 40/50 are intentional parts of this rhythm.

Geologica is the reference's actual main face. Its declared range is 100–900, but only selected script subsets loaded on the captured home page. Exo 2, Inter, and Digital Numbers are declared in CSS; that is not proof they style the main UI. Do not use the reference's Fdcoin icon font. Use Lucide or original SVG icons.

## 4. Layout architecture

Build new composition from `PageShell`, `SectionHeader`, `FeatureCarousel`, `ActionPanel`, `FilterBar`, and a catalog grid. Reuse existing project components where they already implement the responsibility. Do not create parallel global headers or modal systems.

The page has three visual levels: subdued page background, functional panels, and expressive artwork. Shared chrome MUST stay quieter than the illustrated content. Avoid large shadows on every panel. Use borders and surface contrast for ordinary separation; reserve radial glow for art and focused feature panels.

Use these explicit breakpoints. Tailwind defaults do not include 600/900/1280/1328/1650/1800 exactly; use named screen extensions during a requested implementation or explicit media queries. Do not silently treat `xl` as 1328 px.

| Width | New layout behavior |
| --- | --- |
| 320–599 px | 8 px outer gutter, stacked feature panels, compact search disclosure, 2-column compact catalog. |
| 600–767 px | Preserve 2 catalog columns; switch compact titles to 13/16 px and section rhythm to 50 px. |
| 768–1023 px | 16 px gutter, 3 catalog columns, feature height 320 px, secondary panels in a row. |
| 1024–1279 px | 24 px gutter, 4 catalog columns; intermediate navigation can use two rows. |
| 1280–1327 px | 5 compact catalog columns. |
| 1328–1649 px | Full one-row navigation; optional 120 px decorative home gutters through 1800 px. |
| 1650–1800 px | Feature content and a 420 px secondary rail can sit side by side. |
| Above 1800 px | Return to 24 px gutters inside a 1670 px maximum wrapper. |

The 1200 px content width measured at a 1440 px viewport comes from 120 px side gutters. It is NOT evidence of a universal `max-width:1200px`: the source wrapper declares `max-width:1670px`.

This original recipe implements the approved reference wrapper behavior when that composition is requested:

```css
.ui-shell {
  width: 100%;
  max-width: var(--ui-container-max);
  margin-inline: auto;
  padding-inline: 8px;
}
@media (min-width: 768px) { .ui-shell { padding-inline: 16px; } }
@media (min-width: 1024px) { .ui-shell { padding-inline: 24px; } }
@media (min-width: 1328px) and (max-width: 1800px) {
  .ui-shell[data-home-decoration="true"] { padding-inline: 120px; }
}

.ui-compact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
@media (min-width: 768px) {
  .ui-compact-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .ui-compact-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (min-width: 1280px) {
  .ui-compact-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}
```

The existing spacious `CaseCard` retains its 1/2/3-column composition outside the home page. Stage one added an explicit `compact` variant for the home page: 2 columns below 768 px, 3 columns from 768 through 1327 px, and 4 columns from 1328 px. Do not squeeze its typography into five columns. Both variants MUST use the same existing procedural artwork component and ratio. The reference's 2/3/4/5 recipe above remains an optional composition for a future explicitly requested dense catalog, not the current home grid.

Use `min-width:0` on shrinking flex/grid children, wrap or clamp long text, and keep decorative overflow inside an isolated artwork wrapper. Do not hide page-level overflow to conceal broken layout. Reserve bottom padding for a fixed mobile navigation bar, including `env(safe-area-inset-bottom)`.

## 5. Component recipes

### Buttons, fields, filters

- Standard hit area: at least 44 px high; feature action: 64 px high. Radius: 8 px standard, 12 px large. Horizontal padding: 16 px standard, up to 40 px large.
- Use real `button`, `a`, `input`, `label`, and `select` elements. Do not reproduce clickable `div` controls.
- One dominant action per panel. Supporting actions use white/light surfaces or translucent neutral fills. Busy state retains dimensions and includes an explicit label.
- Filters compose as independent state fields. Price/category/text filters use AND semantics; clearing restores defaults predictably. Favorites and availability remain distinct filters.
- Use `onChange` for text input, not keyup-only updates. Search must work after paste, clear, IME input, and keyboard editing. Display a meaningful empty state with a clear/reset action.
- For server search, use a 200–300 ms debounce and abort stale requests. This debounce is a project recommendation, not a measured property of the reference.
- On mobile, show the search action, essential toggle, and favorite control first. Expand the search field on request; do not discard the user's query merely because presentation changes.

### Cards and hover

- Keep card image, title, and metadata on a consistent vertical rhythm. Illustrations occupy a reserved 400:260 area before they render.
- Reproduce the principle of border emphasis plus a soft halo. The observed ordinary card switches its bottom border from `#3e395f` to `#7ed321`, while the decorative halo changes opacity from 0 to 0.8.
- Map that principle to `caseData.color` for B-SITE art. Do not force every illustration to green.
- Animate opacity and transform only for the halo/art where practical. Do not animate layout size. Use 200 ms for glow and 300 ms for borders/surface color.
- Apply hover transforms only under `(hover:hover) and (pointer:fine)`. Provide equivalent `focus-visible` emphasis. Do not nest another card lift when its artwork already floats.
- Do not change item outcomes, stock, or balance optimistically for a decorative transition.

### Feature carousel

Use a React-owned `activeIndex`, a transition lock, and explicit previous/next actions. Reuse Framer Motion rather than adding a slider dependency for a small hero.

- Slide duration: 500 ms, standard ease. Native reference easing `ease` is `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- Autoplay interval, if requested: 10 seconds. Pause on hover, focus-within, hidden document, and reduced-motion preference; expose a pause control when it runs continuously.
- Swipe threshold: approximately 50 px. Ignore primarily vertical gestures. Keep pointer capture/cancellation correct.
- Dots indicate the active slide. They must be buttons with accessible labels and sufficient hit areas even if the visual dots are 10 px wide.
- Hide or simplify decorative navigation below 768 px, but keep an accessible way to change slides. A slide MUST NOT be a single clickable panel containing nested interactive actions.
- Keep a 20 px clipping radius. The reference hero is 160 px high below 768 px and 320 px above; allow content to grow if text would be clipped. Artwork must not obscure required text at narrow widths.
- Clean up timers, event listeners, and observers on unmount. Never manually reorder React-owned DOM with `style.order` as the source implementation does.

### Dialogs, tabs, popovers

Reuse `Modal.jsx`. One React state value owns each dialog's visibility; do not create independent DOM visibility flags. Use a 75% black scrim, 12–16 px panel radius, 10–16 px outer clearance on mobile, and up to 30 px desktop.

Dialogs MUST trap focus, restore the opener's focus, lock background scroll, accept Escape, and close on intentional backdrop interaction only. A drag that starts inside the panel and ends on the backdrop must not dismiss it. Use `max-height:calc(100dvh - 2 * var(--ui-space-5))` with internal scrolling. Keep the close action reachable.

Tabs use `tablist`, `tab`, `tabpanel`, `aria-selected`, roving tab index, and Arrow/Home/End keys. Local tabs use React state; shareable page sections use the existing navigation convention until a routing task changes it. Do not add Iron Router or Meteor Session.

Popovers must fit inside the viewport. Support focus and Escape; show essential information without requiring hover. Use the existing z-index layers rather than huge arbitrary values.

### Live strips, notifications, persistence

- Preserve the existing API adapter for live data. Dedupe by stable ID and cap the visible list. Never fabricate activity when the API fails.
- Pause moving content on hover/focus and provide an explicit pause control. Reference evidence confirms a paused live strip and translated item transitions; it does not require its transport implementation.
- Use `role=status` for nonurgent feedback and `role=alert` for actionable failures. Reuse one notification mechanism rather than adding Toastr.
- Clipboard feedback appears only after `navigator.clipboard.writeText` resolves. Handle rejection. Restore the action label after a short local timeout and cancel it on unmount.
- Persist preferences only when useful, with namespaced keys and account separation where necessary. Reference scroll restoration expires after 300 seconds; use route-scoped restoration with a TTL if requested, not a global forced scroll.

## 6. Motion implementation

Use tween transitions. Do not introduce GSAP, Lenis, Three.js, or a spring just to match this specification. Those libraries were not detected in the captured home-page assets.

```jsx
const enterEase = [0.22, 1, 0.36, 1];
const reduced = useReducedMotion();

const entrance = {
  initial: reduced ? false : { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: {
    type: 'tween',
    duration: reduced ? 0 : 0.2,
    ease: enterEase,
  },
};

const artFloat = {
  animate: { y: reduced ? 0 : [-4, 4, -4] },
  transition: {
    type: 'tween',
    duration: reduced ? 0 : 5.2,
    repeat: reduced ? 0 : Infinity,
    ease: 'easeInOut',
  },
};
```

The float and entrance recipes are B-SITE choices preserving the approved artwork, not extracted site animations. Preserve the current `useReducedMotion` behavior. Stop continuous motion under reduced motion rather than merely slowing it.

The reference's snowfall uses CSS keyframes, a 2-second ease-in-out horizontal oscillation, and linear vertical paths roughly 14.8–33.3 seconds. For B-SITE, reuse `SnowBackdrop`; keep decorative particles noninteractive and `aria-hidden`, bounded in count, and disabled for reduced motion. Do not add a second snowfall layer.

There is no verified homepage parallax/GSAP scroll-trigger system. Use native smooth anchor scrolling only when requested, with a sticky-header offset and instant movement for reduced motion. A scroll-persistence listener is not evidence of parallax. If future content reveal is needed, use one shared IntersectionObserver with cleanup, reveal once, and keep content accessible when JS fails. This is a project recipe, not an observed reference library.

Use `will-change` only while an element actually animates. Do not put expensive blur or filtered shadows on hundreds of independently animated elements. Avoid `transition:all` in new code.

## 7. State and integration boundaries

Keep presentation state local: search, selected tab, expanded mobile controls, dialog visibility, and carousel index. Derive filtered arrays rather than maintaining duplicate result state. Keep account/server state at the existing application boundary and use `utils/api.js`.

For asynchronous controls, model idle, pending, success, empty, and error explicitly. Disable duplicate mutations, keep the previous successful read visible during refresh, and show timeout/unknown-outcome states accurately. Animation completion never confirms an API mutation.

Do not treat bundled translations or client methods as proof that a hidden feature works. Do not implement server endpoints from a third-party reference. No live integration with the reference site belongs in this project.

## 8. Acceptance criteria for new UI

1. Verify the relevant screen at 320, 390, 768, 1024, 1280, and 1440 px; include 1650 px when using the feature rail. Verify breakpoint boundaries for changed media queries.
2. No horizontal page overflow, clipped required controls, or content hidden behind mobile navigation. Long names, missing images/data, empty results, and API errors remain usable.
3. All procedural case illustrations share the same ratio, including unknown-case and rendering-error fallbacks. SVG gradient IDs do not collide across cards.
4. Keyboard navigation, focus return, Escape, and tab semantics work. Hover-only information has a keyboard/touch equivalent.
5. Reduced motion disables float, snowfall, autoplay, and large translations. Layout does not shift during loading.
6. Run `npm run build`. Add targeted interaction checks only for changed behavior; avoid tests that merely duplicate static styling.
7. Verify that no reference archive or third-party assets are tracked/imported. Keep public documentation independent of the private archive so a clean checkout remains understandable.

## 9. Evidence and confidence

The source was inspected on 2026-12-22 at `https://forcedrop.vip/` in isolated headless Microsoft Edge through Playwright. Public home-page UI only was exercised. No sign-in, account changes, transactional actions, or server implementation were inspected.

Local evidence is optional and intentionally untracked:

- `.design-reference-private/ANALYSIS.md`: detailed observations, exact source values, limitations, and file/line evidence.
- `.design-reference-private/manifest.json`: original resource URLs, hashes, cleanup decisions, and download failures.
- `.design-reference-private/evidence/css-index.json`: parsed CSS selectors, media contexts, and declarations.
- `.design-reference-private/evidence/technology-index.json`: library signatures in source.
- `.design-reference-private/evidence/ui-interactions.json`: measured sizes and harmless interface checks.
- `.design-reference-private/evidence/capture-state.json`: readiness, scroll completion, image loading, and page errors.

HTTP 200 and full-page scrolling succeeded. A 20-second `networkidle` wait timed out; font readiness, rendered content, and bottom-of-page stability were checked independently. Therefore this is a public frontend capture, not a complete offline mirror of every route or backend. No claim is made about source maps, original unminified sources, or unrequested route chunks.
