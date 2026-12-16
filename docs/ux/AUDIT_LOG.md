# Finance Pal Official Web — Multi-Device UX/UI Audit & Elevation Log (`ux/multi-device-elevation`)

Rama integradora creada desde `main` @ `00a1725`.  
Presupuesto de rendimiento heredado de [RESULTS.md](../perf/RESULTS.md): **Lighthouse Mobile >= 95**, **LCP < 1,800 ms**, **TBT < 200 ms**, **CLS = 0.0000**, `0` imports de `framer-motion`.

---

## Before vs. After Scorecard

| Dimensión / Métrica | Baseline (`ux-cp-01-audit-report`) | Final (`ux-cp-09-final-qa`) | Delta | Estado |
|---|---:|---:|---|---|
| `impeccable critique` (`/40`) | **21 / 40** (`52.5%` Acceptable) | _Pendiente Fase 6_ | — | — |
| `impeccable audit` (`/20`) | **12 / 20** (Acceptable) | _Pendiente Fase 6_ | — | — |
| Hallazgos `web-design-guidelines` (público) | **75** hallazgos (`F1`–`F20` mapeados) | _Pendiente Fase 6_ | — | — |
| `impeccable detect` issues | **195** (`design-system-font-size`) | _Pendiente Fase 6_ | — | — |
| Static JS Chunks Total (gzip) | **334,486 B** (`26` chunks, `1,113,446 B` raw) | _Pendiente Fase 6_ | — | — |
| Controles táctiles `< 44px` (`390–820px`) | **35 controles** | _Pendiente Fase 6_ | — | — |
| Overflow horizontal (matrices probadas) | **0 px** (`scrollWidth <= innerWidth`) | _Pendiente Fase 6_ | — | — |

---

## Checkpoint Progress Log

| Checkpoint | Tag | Rama / Worktree | Scope | Gate (`tsc`/`lint`/`build`) | Notes |
|---|---|---|---|---|---|
| CP-00 | `ux-cp-00-baseline` | `ux/multi-device-elevation` | Fase 0: Archive legacy Stitch, `PRODUCT.md`, `DESIGN.md`, `AUDIT_LOG.md` | N/A (docs) | Base de verdad del producto y diseño |
| CP-01 | `ux-cp-01-audit-report` | `ux/multi-device-elevation` | Fase 1: Critique dual-agente, `audit`, `detect`, WDG y 4×2 viewports en vivo | `tsc` + `lint` + `build` PASS | Critique `21/40`, Audit `12/20`, 35 targets `<44px`, 195 font-size hits |
| CP-02 | `ux-cp-02-foundations` | `ux/multi-device-elevation` | Fase 2A: Skip link, `color-scheme`, safe-area, reduced-motion, poda CSS | Pendiente | Pendiente |
| CP-03 | `ux-cp-03-chrome` | `ux/multi-device-elevation` | Fase 2B: Navbar tablet/móvil, banner, cookie banner, footer | Pendiente | Pendiente |
| CP-04 | `ux-cp-04-hero-funnel` | `ux/landing-conversion` | Fase 3A: Hero adaptativo, device context, Platforms & Download | Pendiente | Pendiente |
| CP-05 | `ux-cp-05-showcase-features` | `ux/landing-conversion` | Fase 3B: App Explorer Claro/Oscuro + Features de-boxed | Pendiente | Pendiente |
| CP-06 | `ux-cp-06-dossier-forms` | `ux/landing-conversion` | Fase 4: ReleaseModal 2 capas, Forms a11y, GitHub/FAQ | Pendiente | Pendiente |
| CP-07 | `ux-cp-07-routes-read` | `ux/secondary-routes` | Fase 5: `/descargar`, `/funciones`, `/blog`, `/autor`, `LegalShell` | Pendiente | Pendiente |
| CP-08 | `ux-cp-08-polish-pass` | `ux/multi-device-elevation` | Fase 6A–B: Merge worktrees, poda carrusel CSS, `polish` & `optimize` | Pendiente | Pendiente |
| CP-09 | `ux-cp-09-final-qa` | `ux/multi-device-elevation` | Fase 6C: Re-auditoría, 12 matrices QA, Lighthouse y `walkthrough.md` | Pendiente | Pendiente |

---

## Phase 1 Baseline Findings

**Método:** Dual-agent (`research` Assessment A + `browser` Assessment B sobre `http://localhost:3000` en Claro y Oscuro) + `impeccable detect` + `web-design-guidelines` + `ui-ux-pro-max`.

### 1. Audit Health Score Baseline (`12 / 20` — Acceptable)

| # | Dimensión | Score | Hallazgo clave |
|---|---|---:|---|
| 1 | Accessibility | **2 / 4** | Sin Skip Link, `focus-visible:outline-none` sin reemplazo en `/funciones:119`, `tablist`/`radiogroup` sin navegación por teclado, `<div onClick>`, falta `aria-live` |
| 2 | Performance | **4 / 4** | Build limpio, 0 `framer-motion`, 0 errores de consola/hidratación, `data-perf="lite"` operativo |
| 3 | Theming | **2 / 4** | `Gallery` y `ReleaseModal` bloqueados en hex oscuros (`#0C0C0B`/`#141413`) dentro de Modo Claro; falta `color-scheme: dark`; 4 bloques `[data-accent]` muertos |
| 4 | Responsive Design | **2 / 4** | `0 px` overflow de página, pero **35 controles `< 44px`** en `390px`/`820px`, tabs del Hero truncados (`Res...`, `Límit...`) a `320px`, tablets (`768–820px`) en 1 columna estirada, sin `viewport-fit=cover` |
| 5 | Implementation Integrity | **2 / 4** | Identidad editorial sólida, pero `financemate.apk` vs. marca Finance Pal, jerga SQL en `ReleaseModal`, 195 `design-system-font-size` (`9px–11px`), clases Tailwind v3 inválidas (`h-18`, `py-22`, `shadow-xs`), 8-card grid en `Features` |

### 2. Nielsen Heuristics Baseline (`21 / 40` — Acceptable)
- `H1 Visibility`: **2/4** · `H2 Real World`: **2/4** · `H3 Control & Freedom`: **2/4** · `H4 Consistency`: **2/4** · `H5 Error Prevention`: **2/4**
- `H6 Recognition`: **2/4** · `H7 Flexibility`: **2/4** · `H8 Minimalist`: **2/4** · `H9 Error Recovery`: **2/4** · `H10 Help & Docs`: **3/4**

### 3. Evidencia en Navegador Real (Assessment B — `http://localhost:3000`)
- **Viewports verificados (Claro & Oscuro):** `1440×900` (`/`, `/descargar`, `/funciones`, `/blog/fondo-de-emergencia`), `820×1180` (`/`, `/descargar`), `390×844` (`/`, `/descargar`, `/blog/fondo-de-emergencia`, `/terminos`), `320×568` (`/?perf=lite`).
- **Errores de consola / hidratación:** `0`.
- **Overflow de página:** `0 px` en todas las rutas probadas (`scrollWidth <= innerWidth`), con tabla interna de `480px` dentro de contenedor scrollable en `/blog/fondo-de-emergencia`.
- **Hallazgos críticos observados en renderizado real:**
  - `35` controles interactivos `< 44×44px` en `820×1180` y `390×844` (dots de galería `8px` de alto, botones del banner `28px`, `ThemeToggle` `36×36px`, tabs del Hero `29–34px`, enlaces de footer `15–32px`).
  - A `320×568`, las 4 pestañas del Hero se truncan a `"Res..."`, `"Límit..."`, `"Cue..."`, `"PDF..."` y los botones `"Anterior"`/`"Siguiente"` de la galería miden `34px` de alto.
  - En Modo Claro, el panel técnico de `ReleaseModal` (`#141413`) y las pantallas de `Gallery` (`#0C0C0B`) permanecen oscuras; además se detectó espaciado visual antes de puntuación alrededor de `EditorialHighlight` (`"calma , siempre"`, `"alertas ,"`).

### 4. Top Backlog Priorizado (`F1`–`F20` mapeados a Fases 2–6)
- **P0:**
  - `F1`: Discrepancia de nombre `financemate.apk` vs. Finance Pal / SHA-256 truncado sin copia ni guía / tracking faltante en `/descargar`. *(Nota: no renombrar el binario externo de GitHub Releases porque rompería el enlace vivo, pero sí explicar con claridad el alias `financemate.apk` junto a la descarga y verificación SHA-256).*
  - `F4`: Falta de Skip Link, `focus-visible:outline-none` sin reemplazo en `/funciones:119`, `Navbar` oculto sin `inert`, foco en drawer móvil.
- **P1:**
  - `F2`: `ReleaseModal` muestra jerga SQL/LOC a usuarios comunes → refactorizar en 2 capas (`Vista Usuario` + `Ficha Técnica`).
  - `F3`: `Gallery` y `ReleaseModal` hardcoded dark en Modo Claro → adaptar a tokens Claro/Oscuro.
  - `F5`: 35 targets `< 44px` en móvil/tablet + truncamiento `Res...` a `320px`.
  - `F6`: Patrones WAI-ARIA incompletos en `tablist` / `radiogroup`, `<div onClick>`, `<circle onClick>`, anillos `:focus-visible`.
  - `F7` / `F9`: Card-itis de 8 cajas en `Features`, sobrecarga cognitiva en Hero/Navbar, y 3 miniaturas SVG placeholder visibles por defecto en `Gallery`.
  - `F8` / `F13`: `CookieBanner` (`h4`, botón `X` que acepta consentimiento) y formularios (`ReportForm` sin campo email visible, `ReviewForm` sin validación inline / `aria-live` / label único).
- **P2–P3:** `F10`–`F20` (layouts tablet `768–820px`, clases Tailwind v3 inválidas `h-18`/`py-22`/`shadow-xs`, `color-scheme: dark`, `scroll-mt`, orden DOM vs. visual en `/blog/[slug]`, `overflow-x: clip`, `transition-all` → propiedades explícitas, `.editorial-highlight` padding antes de comas).

---

## Phase 6 Final Multi-Device & Dual-Theme QA Matrix (6 Viewports × 2 Themes)
*(Se completará en Fase 6 tras la verificación real en navegador compilado.)*
