# RHDH UI readiness for right-to-left (RTL) languages — assessment

**Purpose:** De-risk future support for RTL locales (e.g. Arabic, Hebrew) by documenting current behavior, gaps, and likely engineering scope. This is an internal product/engineering input document, not end-user documentation.

**Scope:** Product UI only (RHDH app shell, bundled/custom code patterns). Out of scope: production code changes, customer-facing docs, full translation of RTL languages.

**Date / context:** Based on repository review (Backstage-based app, MUI 5, dynamic plugins). Re-validate after major Backstage or theme upgrades.

---

## Executive summary

RHDH today is **optimized for left-to-right (LTR) locales**. Supported translations are mostly LTR (`de`, `fr`, `it`, `ja`, `es`); an **`ar` locale entry** exists mainly to exercise RTL layout (strings still fall back to English). A **development-only RTL spike** (`RtlSpikeThemeProvider`) turns on `dir`, `lang`, MUI `direction`, and `stylis-plugin-rtl` when the active locale is `ar`—but **custom shell CSS still uses physical left/right** in places, so the UI will not fully mirror. There was **no RTL wiring** before that spike.

**First RTL language effort** is likely **medium to large**: core shell + theme + document `lang`/`dir` + audit/fix RHDH-specific layout + upstream Backstage/community plugin spot-checks + dynamic plugin risk + visual/e2e regression strategy—not “turn a flag on” only.

---

## How RTL differs from “adding a new language”

| Concern | New LTR locale (e.g. `pt`) | RTL locale (e.g. `ar`) |
|--------|----------------------------|-------------------------|
| Translation strings | Required | Required |
| Text direction / bidi | Usually unchanged | **Must** set document and UI direction; bidi text shaping |
| Layout | Often OK with existing CSS | **Often broken** if layout uses physical `left`/`right`, `marginLeft`, etc. |
| Icons | Often OK | Chevrons, back arrows, “forward” affordances may need mirroring |
| MUI / Emotion | Default LTR | **Requires** `direction: 'rtl'` and typically RTL transform for CSS-in-JS |

i18n and RTL are **orthogonal**: you can ship translations without RTL, and you must not ship RTL without correct `dir` and layout.

---

## Current state in this repository

### Internationalization (i18n)

- App uses Backstage experimental translations (`__experimentalTranslations` in `DynamicRoot`) with configurable `locales` and `defaultLanguage` (`getDefaultLanguage` in `packages/app/src/utils/language/language.ts`).
- RHDH translation resources under `packages/app/src/translations/rhdh/` include **`ar`** (full `ar.ts` like other locales) plus `de`, `es`, `fr`, `it`, `ja`. Other plugins may still fall back to English for `ar` until their bundles add Arabic.
- `useLanguagePreference` syncs language to storage; **`document.documentElement.lang` / `dir` are updated when `RtlSpikeThemeProvider` is active** (locale `ar`). Otherwise the HTML shell still defaults to `lang="en"` in `index.html` until a full solution lands.
- E2E localization coverage (`e2e-tests/playwright/e2e/localization/`) exercises **en, fr, it, ja** — no RTL scenarios.

### HTML shell

- `packages/app/public/index.html` sets `<html lang="en">` **statically**. For accessibility and browser behavior, active locale should eventually drive `lang` (and `dir`).

### Theming / MUI

- Loader uses MUI `ThemeProvider` with `useLoaderTheme()`; main app themes come from `@red-hat-developer-hub/backstage-plugin-theme` and dynamic plugin themes. **`RtlSpikeThemeProvider`** (wired as `components.ThemeProvider` in `DynamicRoot`) wraps the RHDH theme with Emotion `CacheProvider` + `stylis-plugin-rtl` when locale is `ar`.

MUI’s documented approach for RTL is to set `theme.direction` to `'rtl'` and use an RTL **style preprocessor** for Emotion (e.g. `stylis-plugin-rtl` with `CacheProvider`). The spike does this for locale `ar`; remaining physical CSS in the shell still limits end-to-end correctness.

---

## Local RTL spike (how to try it)

1. Add `ar` to `i18n.locales` in app config (must still include `en`). `app-config.local.yaml` in this repo includes `ar` with a comment for this purpose.
2. Start the app, open **User Settings → Language**, choose **Arabic (`ar`)**.
3. Inspect **sidebar**, **main margin vs. docked drawer**, **menus**, and plugin surfaces. Compare with **English** to record what mirrors vs. what stays wrong.

**Try it from a fork (optional):** A branch that collects the spike and related experiments lives at **[invincibleJai/rhdh, branch `rtl-spike`](https://github.com/invincibleJai/rhdh/tree/rtl-spike)**. Clone or fetch that branch if you want a single checkout to run locally without piecing changes together. It may diverge from upstream `redhat-developer/rhdh`; use it for exploration, not as the product source of truth.

**Code touchpoints:** `packages/app/src/components/DynamicRoot/RtlSpikeThemeProvider.tsx` (`RTL_SPIKE_LOCALE`), `DynamicRoot.tsx` (`ThemeProvider` override), `packages/app/src/translations/rhdh/ar.ts`.

**Note:** This is for **assessment**, not a supported product locale. Productizing RTL should replace the spike with a config-driven or locale-derived policy, fix shell layout to logical properties, and extend tests.

### RHDH-specific UI hotspots (examples)

These are **illustrative**, not exhaustive; they show **physical** left/right usage that typically **fails or looks wrong in RTL** unless migrated to logical properties (`margin-inline-start`, etc.) or tied to theme direction.

1. **`packages/app/src/components/Root/Root.tsx` (SidebarLayout)**  
   - `marginLeft: '27px'` on the main SidebarPage wrapper.  
   - Docked drawer: `marginRight` and `transition: 'margin-right 0.3s ease'` on `main`.  
   - Menu styling: `paddingLeft` on items / button labels.  

2. **`packages/app/src/components/ErrorPages/ErrorPage.tsx`**  
   - `marginRight` for quickstart drawer offset; `position: 'absolute', right: 8` for a control.  

3. **`packages/app/src/components/Root/ResizableDrawer.tsx`**  
   - Resize handle `left: 0`; comment and width math assume a **right-anchored** drawer (`innerWidth - e.clientX`). In RTL, anchor and drag direction expectations may invert.  

4. **Icons**  
   - e.g. `ChevronRightIcon` for expansion in `Root.tsx` — often should be mirrored or swapped in RTL for UX consistency.  

**Note:** Comments in `Root.tsx` indicate a **duplicate** in `rhdh-plugins/global-header` — any RTL layout work must **keep both in sync** or consolidate.

### Upstream and dynamic plugins

- **Backstage core-components** (Sidebar, Page, tables, etc.) and **community/dynamic plugins** are not audited here. They may use MUI correctly for some components but still assume LTR in custom CSS or SVG.  
- **Dynamic plugins** loaded at runtime increase **uncertainty**: RTL fixes in the shell do not guarantee third-party UI.  
- **Diagrams / topology / graphs** often have inherent LTR layout (edges, labels); may need product decisions (mirror vs. keep technical LTR for graphs).

---

## Expected gaps when forcing RTL (predicted behavior)

If a future spike sets `dir="rtl"` and MUI RTL without further changes:

- **Sidebar vs. main content** spacing and docked-drawer offsets are likely **wrong** (margins on the wrong side).  
- **Drawer resize** behavior may feel inverted or attach to the wrong visual edge.  
- **Mixed LTR content** (URLs, code, entity refs) inside RTL paragraphs needs **Unicode bidi** handling in copy (less about CSS, more about string construction).  
- **E2E tests** that assume positions or visual order may **flake** until updated for RTL or neutral assertions.

---

## Non-functional considerations

- **Usability / accessibility:** Correct `lang` and `dir` are required for screen readers and browser bidi algorithms (WCAG-related).  
- **Maintainability:** Prefer **logical CSS properties** (`inline-start`/`inline-end`) in new and touched code; document RTL checklist for contributions.  
- **Performance:** RTL CSS transforms for Emotion are typically low overhead.  
- **Security / reliability / scalability:** No direct impact identified; RTL is primarily a frontend presentation concern.  
- **Testing:** Add RTL to CI (even smoke: home, catalog, settings, one plugin surface) to prevent regressions.

---

## Suggested phases for a follow-up feature (for PM scoping)

1. **Spike (time-boxed)**  
   - Enable MUI RTL + document `dir`/`lang` driven by language API for a **pilot locale** (e.g. `ar` with partial strings).  
   - Smoke-test shell + catalog + user settings.  

2. **RHDH shell hardening**  
   - Replace physical left/right layout hacks in `Root`, `ErrorPage`, `ResizableDrawer`, and mirrored **global-header** copy with direction-aware or logical styles.  
   - Audit icons (chevrons, arrows) for `theme.direction` or MUI `sx` mirroring.  

3. **Broader audit**  
   - Prioritize high-traffic plugins (search, scaffolder, techdocs, RBAC, topology, etc.).  
   - Define policy for **charts/diagrams** (mirror vs. keep LTR).  

4. **i18n + QE**  
   - Add pilot locale to `i18n.locales`, translation pipeline, and **Playwright** project(s) for RTL.  
   - Optional: visual regression tooling for key pages.  

---

## Out of scope (this assessment)

- Implementing RTL in production.  
- Writing customer-facing documentation.  
- Full translation procurement for Arabic/Hebrew/etc.  

---

## References in this repo

| Area | Location |
|------|-----------|
| Translation resource (incl. `ar` spike) | `packages/app/src/translations/rhdh/index.ts`, `ar.ts` |
| RTL spike ThemeProvider | `packages/app/src/components/DynamicRoot/RtlSpikeThemeProvider.tsx` |
| App i18n bootstrap | `packages/app/src/components/DynamicRoot/DynamicRoot.tsx` |
| Default language resolution | `packages/app/src/utils/language/language.ts` |
| Language persistence | `packages/app/src/hooks/useLanguagePreference.ts` |
| HTML template | `packages/app/public/index.html` |
| Layout / physical margins | `packages/app/src/components/Root/Root.tsx` |
| i18n customization (operators) | `docs/customization.md` |
| E2E i18n | `docs/e2e-tests/e2e-i18n-guide.md`, `e2e-tests/playwright/e2e/localization/` |
| RTL spike branch (fork, optional) | [github.com/invincibleJai/rhdh @ `rtl-spike`](https://github.com/invincibleJai/rhdh/tree/rtl-spike) |


*This document is intended to be updated after a formal spike or when the first RTL locale is chosen.*
