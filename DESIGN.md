---
name: Finance Pal Editorial Wealth
description: Calm, high-trust personal finance editorial design system pairing Warm Alabaster and Obsidian Carbon with Esmeralda Editorial.
colors:
  alabaster-canvas: "#FAF8F5"
  espresso-ink: "#191918"
  crisp-paper: "#FFFFFF"
  oat-pill: "#F2EFE9"
  stone-muted: "#45423D"
  hairline-rule: "#E4E0D8"
  emerald-editorial: "#1F7A5A"
  obsidian-canvas: "#0C0C0B"
  soft-chalk: "#EDEDED"
  carbon-surface: "#141413"
  graphite-pill: "#1C1C1A"
  warm-sand-muted: "#B0ADA7"
  wire-separator: "#2A2A28"
  emerald-dark: "#34D399"
  terracotta-expense: "#C86446"
  cobalt-invest: "#2080E5"
  amber-warning: "#D9730D"
typography:
  display:
    fontFamily: "Fraunces, Plus Jakarta Sans, Georgia, serif"
    fontSize: "clamp(2rem, 1.35rem + 3.2vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Fraunces, Plus Jakarta Sans, Georgia, serif"
    fontSize: "clamp(1.35rem, 1.05rem + 1.5vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label-mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  pill: "9999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.emerald-editorial}"
    textColor: "{colors.alabaster-canvas}"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  button-ghost:
    backgroundColor: "{colors.oat-pill}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  input-field:
    backgroundColor: "{colors.oat-pill}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

# Design System: Finance Pal Editorial Wealth

## Overview
**Creative North Star: "The Editorial Ledger"**

Finance Pal pairs literary editorial calm with financial precision. Rather than cold neon fintech dashboards or noisy SaaS card grids, the interface sits on warm paper (`#FAF8F5`) during the day and deep obsidian carbon (`#0C0C0B`) at night, anchored by crisp `1px` hairline rules and tabular numerals.

Visual authority comes from asymmetric 12-column editorial splits, measured whitespace (`>= 60%` open canvas), and restrained tactile micro-physics that run strictly on GPU-composited properties (`transform`, `opacity`) to preserve sub-second mobile performance.

**Key Characteristics:**
- Equal Light (`Warm Alabaster`) and Dark (`Obsidian Carbon`) parity with WCAG AAA body/muted ink contrast.
- Single brand accent (`Esmeralda Editorial`) paired with universal semantic financial signals (income, expense, reserve/invest, warning).
- Editorial index coordinates (`01 / ...`) used deliberately for chapter rhythm, paired with `Fraunces` display headings and `JetBrains Mono` tabular data.
- Interactive live HTML UI previews styled natively for both Light and Dark surfaces.

## Colors
A warm-neutral monochrome base with one disciplined emerald brand voice and four semantic financial indicators.

### Primary
- **Esmeralda Editorial** (`#1F7A5A` light / `#34D399` dark): Primary actions, active highlights, positive savings progress, and brand identity.

### Neutral
- **Alabaster Canvas** (`#FAF8F5`): Primary daytime page background.
- **Crisp Paper** (`#FFFFFF`): Elevated daytime interactive stage and form surface.
- **Oat Pill** (`#F2EFE9`): Secondary daytime pills, tabs, and input wells.
- **Espresso Ink** (`#191918`) & **Stone Muted** (`#45423D`): High-contrast daytime typography (`8.5:1+`).
- **Obsidian Canvas** (`#0C0C0B`): Primary nighttime background.
- **Carbon Surface** (`#141413`) & **Graphite Pill** (`#1C1C1A`): Layered nighttime surfaces separated by luminance and `1px` top specular highlights.
- **Soft Chalk** (`#EDEDED`) & **Warm Sand Muted** (`#B0ADA7`): High-contrast nighttime typography (`7.8:1+`).
- **Hairline Rule** (`#E4E0D8` light / `#2A2A28` dark): Structural `1px` borders and list dividers.

### Semantic
- **Income Emerald** (`#1F7A5A` / `#10B981`): Inflows and healthy budget states.
- **Expense Terracotta** (`#C86446` / `#E07A5F` / `#F43F5E`): Outflows, exceeded limits, and validation alerts.
- **Reserve Cobalt** (`#2080E5` / `#60A5FA`): Savings allocations, transfers, and AI/MCP indicators.
- **Warning Amber** (`#D9730D` / `#F59E0B`): Preventive 80% budget warnings and release badges.

### Named Rules
**The One-Accent Brand Rule.** Brand controls and primary CTAs use Esmeralda Editorial exclusively; terracotta, cobalt, and amber appear only to communicate financial meaning or alerts.

**The Dual-Theme Parity Rule.** Every interactive product showcase and modal simulator must adapt to both Light and Dark tokens instead of locking onto hardcoded dark hex values.

## Typography
**Display / Body / Label-Mono Fonts:** `Fraunces` (editorial serif, weights `600`, `700`, normal & italic) for display authority; `Plus Jakarta Sans` (`400`–`700`) for body clarity; `JetBrains Mono` (`400`–`700`) with strict `tabular-nums` for currency, metrics, and structural metadata.

### Hierarchy
- **Hero Display** (`clamp(2rem, 1.35rem + 3.2vw, 4.25rem)`, `700`, `1.05` line-height, `-0.035em` tracking): Landing hero headline.
- **Section Display / H1** (`clamp(1.75rem, 1.25rem + 2.5vw, 3.25rem)` / `clamp(1.35rem, 1.05rem + 1.5vw, 2.25rem)`, `700`): Section and route headings with `text-wrap: balance`.
- **Body Copy** (`1rem`–`1.125rem`, `1.65` line-height, `60ch–65ch` max measure): Reading copy and explanations; inputs stay `16px` (`text-base`) on mobile to prevent iOS Safari auto-zoom.
- **Tabular / Label Mono** (`0.75rem`–`0.875rem`, `font-variant-numeric: tabular-nums`): Money amounts, percentages, release metadata, and section coordinates.

## Layout
Fluid `max-w-7xl` (`1280px`) container with `1rem`–`2rem` horizontal padding and asymmetric 12-column splits (`7/5` or `5/7` on desktop, purposeful `2-column` or hybrid master-detail on tablet `768px–1023px`, single-column thumb-friendly stacking on mobile `320px–767px`).

- **The 60% Open Canvas Rule:** At least 60% of each section rests directly on the canvas background, separated by `1px` `divide-y` rules and generous vertical spacing (`py-12 sm:py-16 lg:py-24`) rather than uniform boxed card grids.

## Elevation & Depth
Light mode uses subtle hairline shadow-as-border elevation (`--shadow-border`); Dark mode replaces heavy drop shadows with surface luminance steps (`#0C0C0B` -> `#141413` -> `#1C1C1A`) and crisp `1px` borders (`oklch(1 0 0 / 0.08)` resting, `0.15` hover). Ambient canvas depth uses radial gradients with zero `filter: blur()` repaints.

## Shapes
Precision soft-editorial corners (`16px` / `1rem` on primary stages, `12px` / `0.75rem` on buttons and inputs, `9999px` pills only for status chips and dock navigation), paired with crisp `1px` borders.

## Components
- **Primary & Ghost Buttons** (`12px` radius, `14px 24px` padding, `min-h-[44px]` touch target): Active tactile compression (`scale(0.96)` over `150ms`), explicit transition properties, visible `2px` focus ring.
- **Navigation Chrome:** Three-tier adaptive bar (compact drawer `<768px`, hybrid tablet bar `768px–1023px`, dock pill `>=1024px`) with smart sticky scroll hide/reveal and safe-area insets.
- **Interactive Product Stages (Hero Preview & App Explorer):** Single-layer containers (`bg-card border border-border`), keyboard-navigable `tablist` controls (`>=44px` height), and live Light/Dark token rendering.
- **Forms (`ReviewForm`, `SuggestionsSection`):** High-contrast wells (`fp-input`), clickable labels, inline validation errors, `aria-live="polite"` feedback, and `16px` mobile font sizing.

## Do's and Don'ts
### Do:
- **Do** keep minimum `44×44px` hit areas with `>= 8px` spacing for all interactive mobile and tablet controls.
- **Do** use `tabular-nums` on every monetary figure, percentage, and version badge.
- **Do** test and verify every surface at `1440px`, `1024px`, `820px`, `768px`, `390px`, and `320px` in both Light and Dark themes.
- **Do** keep animations GPU-composited (`transform`, `opacity`) and respect `prefers-reduced-motion` without erasing useful state feedback.

### Don't:
- **Don't** wrap every list item or feature in uniform shadowed cards ("card-itis"); prefer `divide-y` hairline lists and asymmetric focal stages.
- **Don't** introduce `framer-motion`, unbounded `backdrop-filter` blur, or `transition: all`.
- **Don't** hardcode `#0C0C0B` or `#141413` dark-only mockups inside Light Mode surfaces without semantic theme tokens.
- **Don't** expose internal SQL/architecture jargon in user-facing copy by default; keep technical specs inside optional progressive disclosure.
