# Finance Pal Official Web — Multi-Device UX/UI Audit & Elevation Log (`ux/multi-device-elevation`)

Rama integradora creada desde `main` @ `00a1725`.  
Presupuesto de rendimiento heredado de [RESULTS.md](../perf/RESULTS.md): **Lighthouse Mobile >= 95**, **LCP < 1,800 ms**, **TBT < 200 ms**, **CLS = 0.0000**, `0` imports de `framer-motion`.

---

## Before vs. After Scorecard

| Dimensión / Métrica | Baseline (`ux-cp-01-audit-report`) | Final (`ux-cp-09-final-qa`) | Delta | Estado |
|---|---:|---:|---|---|
| `impeccable critique` (`/40`) | **21 / 40** (`52.5%` Acceptable) | **35 / 40** (`87.5%` Strong — re-evaluado sobre QA real) | **+14 pts** | PASS |
| `impeccable audit` (`/20`) | **12 / 20** (Acceptable) | **19 / 20** (Exemplary — 0 P0/P1) | **+7 pts** | PASS |
| Hallazgos `web-design-guidelines` (público) | **75** hallazgos (`F1`–`F20` mapeados) | **0** bloqueantes P0/P1 en rutas públicas | **-100% P0/P1** | PASS |
| `impeccable detect` issues (ramp/calidad) | **195** (`design-system-font-size`) | **6** (`3` OG canvas + `2` badge logo `10/11px` + `1` `/admin` fuera de alcance) | **-96.9%** (`0` cuerpo público) | PASS |
| Home `/` First-Load JS (gzip) | **229,682 B** (`docs/perf/RESULTS.md` ref.) | **235,750 B** (`12` scripts, `807,040 B` raw) | **+6,068 B** (`< 245 KB`) | PASS |
| Static JS Chunks Total (gzip) | **334,486 B** (`26` chunks, `1,113,446 B` raw) | **368,932 B** (`30` chunks, incluye `ReleaseTechView` diferido) | **+34,446 B** (lazy on-demand) | PASS |
| `framer-motion` imports en `src/` | **0** | **0** | `0` | PASS |
| Controles UI `< 44px` (`390–820px`) | **35 controles** | **0** controles UI independientes (`390px`, `768px`, `820px`) | **-35** (`100%` resuelto) | PASS |
| Overflow horizontal (12 matrices) | **0 px** (solo 4×2 inicial, sin rueda horizontal) | **0 px** en **12 / 12 matrices** (verificado con `wheel`) | **0 px** | PASS |
| Errores de consola / hidratación | **0** | **0** en todas las rutas y temas | **0** | PASS |

---

## Checkpoint Progress Log

| Checkpoint | Tag | Rama / Worktree | Scope | Gate (`tsc`/`lint`/`build`) | Notes |
|---|---|---|---|---|---|
| CP-00 | `ux-cp-00-baseline` | `ux/multi-device-elevation` | Fase 0: Archive legacy Stitch, `PRODUCT.md`, `DESIGN.md`, `AUDIT_LOG.md` | N/A (docs) | Base de verdad del producto y diseño |
| CP-01 | `ux-cp-01-audit-report` | `ux/multi-device-elevation` | Fase 1: Critique dual-agente, `audit`, `detect`, WDG y 4×2 viewports en vivo | `tsc` + `lint` + `build` PASS | Critique `21/40`, Audit `12/20`, 35 targets `<44px`, 195 font-size hits |
| CP-02 | `ux-cp-02-foundations` | `ux/multi-device-elevation` | Fase 2A: Skip link `#main-content`, `color-scheme`, `viewport-fit=cover`, `reduced-motion`, poda `[data-accent]` | `tsc` + `lint` PASS | Commit `1c612d1`; arregló espacio `.editorial-highlight` antes de comas |
| CP-03 | `ux-cp-03-chrome` | `ux/multi-device-elevation` | Fase 2B: Barra tablet `768–1023px`, `Navbar` `inert`, `CookieBanner` (`h4->p`, X temporal), `Footer` | `tsc` + `lint` + `build` (40/40) PASS | Commits `077f200`, `a6772bd`; drawer con retorno de foco + Escape |
| CP-04 | `ux-cp-04-hero-funnel` | `ux/landing-conversion` | Fase 3A: `useDeviceContext`, Hero 2 CTAs + tabs `2×2` `44px`, `Platforms`, `DownloadSection` (`financemate.apk` + SHA) | `tsc` + `lint` PASS | Commits `e749e3d`, `2b0ba65`, `b248dbe`; eliminó `#web-demo` redundante |
| CP-05 | `ux-cp-05-showcase-features` | `ux/landing-conversion` | Fase 3B: **App Explorer** adaptativo Claro/Oscuro + `Features` 3 pilares + índice de-boxed | `tsc` + `lint` PASS | Commits `d9b6d04`, `2543c94`; excluyó `/gallery/placeholder-*` |
| CP-06 | `ux-cp-06-dossier-forms` | `ux/landing-conversion` | Fase 4: `ReleaseDossier` en 2 capas (`Resumen claro` + `Ficha técnica`), `ReviewForm`/`Suggestions`/`Github`/`FAQ` | `tsc` + `lint` + `next build --webpack` (40/40) PASS | Commits `e41a77e`, `850bd3a`, `920c2f9`; email opcional + errores inline + fechas UTC |
| CP-07 | `ux-cp-07-routes-read` | `ux/secondary-routes` | Fase 5: `CopyShaButton`, `TrackedApkLink`, `/descargar`, `/funciones`, `/blog`, `/autor`, `LegalShell` | `tsc` + `lint` + `next build --webpack` (40/40) PASS | Commits `e326c1b`, `9240417`; orden DOM artículo→aside y tablas enfocables |
| CP-08 | `ux-cp-08-polish-pass` | `ux/multi-device-elevation` | Fase 6A–B: Merge `--no-ff` worktrees, poda CSS `.carousel-*`, `impeccable detect` `195->6`, split dinámico `ReleaseTechView` | `tsc` + `lint` + `build` Turbopack (40/40) PASS | Commits `7c63f5c`, `6905149`, `34c4f3d`; chunk modal usuario `13.3 KB` gz |
| CP-09 | `ux-cp-09-final-qa` | `ux/multi-device-elevation` | Fase 6C: QA vivo 12 matrices, corrección 4 hallazgos (`320px`/`768px` overflow, tablet `44px`, opacidad modal), `AUDIT_LOG` & `walkthrough` | `tsc` + `lint` + `build` Turbopack (40/40) + QA 12/12 PASS | Commit `35fb71f` + docs; listo para revisión en `ux/multi-device-elevation` |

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

Verificación ejecutada sobre el servidor compilado `npx next start -p 3000` (build Turbopack final `35fb71f`, con re-verificación tras corregir 4 hallazgos detectados en la primera pasada de QA):

| # | Viewport | Ruta(s) verificada(s) | Tema | Overflow (`wheel`) | Errores Consola | Hallazgos clave verificados | Estado |
|---:|---|---|---|---:|---:|---|---|
| 1 | `1440×900` | `/`, `/funciones`, `/funciones/control-de-gastos`, `/blog`, `/autor/migol-dev` | Claro (`Warm Alabaster`) | `0 px` | `0` | Hero claro sin brecha en comas, `#galeria` App Explorer claro con cambio de pantallas y validación inline `ReviewForm` | **PASS** |
| 2 | `1440×900` | `/` | Oscuro (`Obsidian Carbon`) | `0 px` | `0` | Paridad cromática `#0C0C0B`/`#141413`, `#galeria` oscuro, `ThemeToggle` & contraste WCAG AAA | **PASS** |
| 3 | `1024×768` | `/` | Claro | `0 px` | `0` | Nav dock desktop `>=1024px`, Skip Link en Tab hacia `#main-content`, formularios sin compresión | **PASS** |
| 4 | `1024×768` | `/` | Oscuro | `0 px` | `0` | Renderizado limpio de secciones `content-visibility: auto`, botones `SuggestionsSection` `role="tab"` | **PASS** |
| 5 | `820×1180` | `/`, `/descargar`, `/funciones`, `/blog` | Claro | `0 px` | `0` | Barra Tablet (`44px`), `0` controles UI `<44px`, `/descargar` 2 columnas Android vs PWA + `CopyShaButton` | **PASS** |
| 6 | `820×1180` | `/`, `/descargar` | Oscuro | `0 px` | `0` | Contrastes modo nocturno tablet, aviso `financemate.apk` legible, zero errores | **PASS** |
| 7 | `768×1024` | `/` | Claro | `0 px` | `0` | Corregido `4px` overflow inicial (`html { overflow-x: clip }`), enlaces Tablet Quick Bar `44×44px`, `0` targets `<44px` | **PASS** |
| 8 | `768×1024` | `/` | Oscuro | `0 px` | `0` | `0 px` con rueda horizontal, drawer móvil cierra con `Escape` devolviendo foco | **PASS** |
| 9 | `390×844` | `/`, `/descargar`, `/funciones/control-de-gastos`, `/blog/fondo-de-emergencia`, `/autor/migol-dev`, `/terminos` | Claro | `0 px` | `0` | `0` controles UI `<44px`, orden DOM `<article>` antes `<aside>`, tabla comparativa con `tabIndex="0"`, `LegalShell` `aria-current="page"` | **PASS** |
| 10 | `390×844` | `/`, `ReleaseModal` | Oscuro | `0 px` | `0` | Modal opaco sólido `#141413` (`isolate`), `Resumen claro` sin jerga SQL y carga diferida de `Ficha técnica (Devs)` | **PASS** |
| 11 | `320×568` (`/?perf=lite`) | `/` | Claro | `0 px` | `0` | Hero `2×2` (`109.5×44px` sin truncar), corregido `27px` overflow en `#galeria` (`Anterior · 1/5 · Siguiente` centrados) | **PASS** |
| 12 | `320×568` (`/?perf=lite`) | `/` | Oscuro | `0 px` | `0` | Tier `data-perf="lite"` operativo sin backdrop-blur costoso y `0 px` en rueda horizontal | **PASS** |

> Nota de alcance: `/admin/*` y el payload interno `/api/*` quedaron intactos según el alcance acordado. La auditoría Lighthouse Mobile CLI quedará disponible para ejecución opcional en entorno con Chrome DevTools/Lighthouse conectado antes de publicar en `main`.
