# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Android everyday saver (primary mobile):** Wants a free, ad-free personal finance app that works offline without linking bank accounts. Often cautious about installing a direct `.apk` from GitHub Releases and needs clear step-by-step trust cues (file size `2.4 MB`, Android 8+, SHA-256 checksum, open-source proof).
- **Desktop, iPhone & iPad user (PWA & tablet):** Wants to track expenses, budgets, goals, and debts immediately in the browser (`financepal-web.vercel.app`) or install it as a PWA without Android hardware, plus understand encrypted AES-GCM 256 backup portability.
- **Organic financial reader (`/blog`, `/funciones`):** Arrives from search looking for practical guides (personal budget, 50/30/20 rule, emergency fund, snowball vs. avalanche debt payoff) and wants distraction-free reading on phone, tablet, or desktop before trying the app.
- **Technical & privacy verifier:** Inspects open-source repository (`migol-dev/finance-pal`), SHA-256 release verification, security architecture (`SECURITY.md`, WebCrypto AES-GCM 256, anti-PAN/CVV checks, `delete-account`), and optional read-only AI connector (MCP v3 for Claude, ChatGPT, Gemini).

## Product Purpose

Finance Pal Official Web exists to make visitors understand Finance Pal in under 3 seconds, trust its local-first privacy guarantees, explore how its core modules work before installing, and convert smoothly to the right distribution channel for their device (Android APK or cross-platform Web App PWA). Success means zero confusion between Android APK and Web PWA, low-friction comprehension across mobile/tablet/desktop, and preserved sub-second mobile performance.

## Positioning

- **100% Free & Ad-Free Forever:** No paywalls, subscriptions, or commercial trackers.
- **100% Local-First & Offline:** Works even in airplane mode; users never connect bank credentials.
- **Open-Source & Verifiable (MIT):** Public repository, verifiable APK builds (`v3.0.0`, `2.4 MB`), optional AES-GCM 256 encrypted backups, and optional read-only-first AI MCP connector.

## Operating Context

- **Persuade surfaces:** `/` (main landing & conversion funnel) and `/descargar` (dedicated Android APK + Web PWA installation guide).
- **Read surfaces:** `/funciones`, `/funciones/[slug]`, `/blog`, `/blog/[slug]`, `/autor/[slug]`, and legal pages (`/terminos`, `/privacidad`, `/cookies`, `/aviso-legal`).
- **Out of scope:** `/admin/*` internal moderation dashboard and `/api/*` backend database/auth contracts.
- **Real usage environments:** Accessed both in bright daytime environments and dim nighttime contexts (equal Light and Dark mode priority), on low-end Android phones (`320px–390px`, `data-perf="lite"`), tablets (`768px–1024px`), and desktop screens (`1024px–1440px+`).

## Capabilities and Constraints

- **Current release truth (`src/lib/release.ts`):** `v3.0.0` (`2.4 MB`, `2,522,007` bytes, `SHA-256` verified, Android 8.0+ / API 26–37, `FLAG_SECURE`, Gradle 9.9.4, Capacitor 9.2.0, Schema v8, MCP v3), Web App PWA at `https://financepal-web.vercel.app`, GitHub repo `https://github.com/migol-dev/finance-pal`.
- **Core app capabilities:** Native credit cards and MSI installment plans (2–60 months, exact cents proration), investment accounts with yield projections (`Rendimientos` category), clear `"Disponible para usar"` liquidity hero, standalone Master-Detail views for Accounts (`/cuentas`) and Fixed Items (`/fijos`), instant boot without splash delay, monthly category budgets with 80%/100% private alerts and credit card due reminders (`[5, 2, 0]`), exact account-to-account transfers (`Δ Net Worth = $0.00`), RFC 4180 CSV (with `Plan MSI` column) & pure PDF 1.4 exports, savings goals in priority folders, debt/loan tracking, discreet mode & Android `FLAG_SECURE`, anti-PAN/CVV SQL checks & `security_invoker` views, hardened offline Service Worker (`fp-v3.0.0`), 30-day trash recovery, and optional MCP v3 AI assistant.
- **Performance budget (`docs/perf/RESULTS.md`):** Lighthouse Mobile `>= 95` (current `98–99`), LCP `< 1,800 ms`, TBT `< 200 ms`, CLS `0.0000`, zero `framer-motion` runtime dependencies, self-hosted fonts, and `data-perf="lite | full"` hardware tiering.
- **No fabricated assets or claims:** No real-photo app gallery exists by default (Supabase gallery falls back to SVG placeholders); interactive HTML UI previews must accurately reflect real app features and must not invent testimonials, metrics, or external endorsements.
- **Backend & API stability:** Form submissions (`/api/reviews`, `/api/reports`, `/api/download`) must preserve existing Zod validation and API schemas.

## Brand Commitments

- **Name:** `Finance Pal` (do not translate brand name).
- **Language & Voice:** Clear, calm, jargon-free Spanish (`es-419` / `es-MX` / `es-ES`) aimed at everyday people; technical engineering specifications belong behind progressive disclosure rather than blocking non-technical visitors.
- **Non-financial entity disclaimer:** Always preserve transparency that Finance Pal is open-source personal organization software, not a bank or regulated financial advisor.

## Evidence on Hand

- `src/lib/release.ts` and `src/lib/seo.ts`: canonical release version, APK checksum/size, FAQs, author profile (`migol-dev`).
- `src/lib/features.ts` and `content/blog/*.mdx`: 5 deep module specifications and 6 personal finance guides.
- `docs/perf/RESULTS.md`: verified mobile performance checkpoints and bundle baselines.
- Live Supabase-backed public reviews (`reviews` table, approved only) and optional gallery images (`gallery_images` table).

## Product Principles

1. **Clarity in 3 seconds, zero banking jargon:** Speak in plain human outcomes first; keep engineering internals optional and progressive.
2. **Device-native guidance without friction:** Help Android users install the APK confidently and help iOS/Desktop users launch the PWA seamlessly, never treating tablets like stretched phones.
3. **Calm privacy & dual-theme parity:** Equal visual craft and WCAG AA/AAA legibility in both daytime and nighttime themes.
4. **Speed is respect for the user:** Every UX upgrade must protect low-end mobile responsiveness and zero layout shift.

## Accessibility & Inclusion

- Target **WCAG 2.1 AA** across all public routes (AAA contrast targets for body/muted ink where established).
- Minimum `44×44px` touch targets with `>= 8px` spacing on mobile and tablet interactive controls.
- Full keyboard navigation (Skip Link, visible `:focus-visible` rings unobscured by sticky headers, native `<button>`/`<a>` semantics, arrow-key tab/radiogroup navigation).
- Respect `prefers-reduced-motion` thoughtfully by removing spatial/ambient motion while preserving clear state transitions.
