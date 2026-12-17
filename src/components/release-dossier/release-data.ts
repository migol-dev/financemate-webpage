import type React from "react";
import {
  SlidersHorizontal,
  FileSpreadsheet,
  ArrowLeftRight,
  Lock,
  Layers,
  Award,
  Smartphone,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  APP_VERSION,
  APK_SIZE_BYTES,
  APK_SIZE_LABEL,
  APK_SHA256_SHORT,
} from "@/lib/release";

export interface UserHighlight {
  id: string;
  tag: string;
  title: string;
  summary: string;
  benefit: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  accentClass: string;
}

export interface ReleaseFeature {
  id: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  shortTitle: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  previewType:
    | "budgets"
    | "export"
    | "transfers"
    | "security"
    | "architecture"
    | "quality"
    | "native-mcp";
}

const numberFormatter = new Intl.NumberFormat("es-MX");

export const USER_HIGHLIGHTS: ReadonlyArray<UserHighlight> = [
  {
    id: "user-screen-privacy",
    tag: "Nuevo en v2.5.1",
    title: "Más seguridad en tu pantalla y en tus sesiones",
    summary:
      "En Android la app bloquea capturas de pantalla y oculta tus saldos al cambiar de aplicación. Además, el cambio de sesión entre equipos y el modo sin internet son más seguros.",
    benefit: "Tus números protegidos contra miradas curiosas y accesos no autorizados.",
    icon: ShieldCheck,
    accentClass: "text-editorial-emerald",
  },
  {
    id: "user-accounts-fixed",
    tag: "Nuevo en v2.5",
    title: "Pantallas propias para Cuentas y Conceptos Fijos",
    summary:
      "Cuenta tu efectivo por billetes, copia tu CLABE y revisa traspasos entrantes o salientes en Cuentas. En Conceptos Fijos ves tu próximo vencimiento real, omitiendo pagos ya registrados.",
    benefit: "Todo a mano en secciones dedicadas, sin buscarlo dentro de Ajustes.",
    icon: Layers,
    accentClass: "text-editorial-cobalt",
  },
  {
    id: "user-instant-clarity",
    tag: "Más rápida",
    title: "Arranque al instante e interfaz más serena",
    summary:
      `Eliminamos la espera al abrir la app para entrar directo a tu resumen (${APK_SIZE_LABEL} en Android). En celular tienes Presupuestos a un toque y el resto ordenado en Más.`,
    benefit: "Gratis, sin anuncios y funciona incluso en modo avión.",
    icon: Zap,
    accentClass: "text-primary",
  },
  {
    id: "user-budgets-exports",
    tag: "Presupuestos y PDF",
    title: "Límites mensuales, traspasos exactos y reportes listos",
    summary:
      "Sigue contando con avisos al 80% y 100% en tus categorías, traspasos sin descuadres y exportación a PDF o Excel con opción de ocultar montos.",
    benefit: "Si usas respaldo en la nube, puedes borrar tu cuenta por completo desde Ajustes.",
    icon: FileSpreadsheet,
    accentClass: "text-editorial-amber",
  },
];

export const TECH_PILLARS: ReadonlyArray<ReleaseFeature> = [
  {
    id: "security",
    icon: Lock,
    shortTitle: "Hardening P2 · SW",
    badge: `v${APP_VERSION} · Seguridad P2`,
    title: "Service Worker Seguro, Relevo AAL2 y Scoping user_id",
    subtitle: "Cierre NEW-08, SEC-010, SEC-005, tipado estricto y borrado de cuenta P1",
    description:
      "Blinda el Service Worker offline (fp-v2.5.1) contra redirecciones y mensajes externos no confiables, exige verificación real en servidor con MFA AAL2 para el relevo de sesiones multi-dispositivo y completa el filtrado explícito por user_id en sesiones y fusión de cuentas.",
    bullets: [
      "NEW-08 (public/sw.js): resolveSafeSameOriginUrl bloquea open redirects y rutas /api/ o /oauth/; valida event.origin en message y registra SW solo en PROD.",
      "SEC-010 (useSessionManager.ts): requestTakeover valida sesión activa, AAL2 e inserta su fila en user_sessions; el receptor confirma UUID real antes de ceder sesión.",
      "SEC-005: filtro explícito .eq(\"user_id\", userId) en user_sessions y mergeAccounts (account_id, transfer_to_account_id y accounts), con 0 tipos any.",
      "Continuidad P1: Edge Function delete-account (JWT + AAL2 + limpieza receipts/), alertas privadas sin montos y WebCrypto AES-GCM 256.",
    ],
    metricLabel: "Hardening P2 & Cifrado",
    metricValue: "NEW-08 · AAL2 · AES-256",
    previewType: "security",
  },
  {
    id: "native-mcp",
    icon: Smartphone,
    shortTitle: "Android 20501 & MCP",
    badge: `Android · v${APP_VERSION}`,
    title: `APK v${APP_VERSION} (20501), FLAG_SECURE, Gradle 9.9.4 y MCP v2`,
    subtitle: "Protección anti-capturas (F8-F), Capacitor 9.2.0, AndroidX actualizado y 31 tools MCP",
    description:
      `Compilación Android alineada a ${APP_VERSION} (versionCode 20501, ${APK_SIZE_LABEL}, minSdk 26 / targetSdk 37) con Gradle Wrapper 9.9.4 verificado por SHA-256, Capacitor 9.2.0, protección nativa contra capturas y tapjacking, y despliegue web en Vercel con CSP/HSTS.`,
    bullets: [
      "F8-F (MainActivity.java): FLAG_SECURE y setFilterTouchesWhenObscured(true) antes de EdgeToEdge.enable para bloquear capturas, ocultar saldos en recientes y mitigar tapjacking.",
      "Gradle 9.9.4 (distributionSha256Sum oficial), Capacitor 9.2.0 (7 plugins 9.0.x) y AndroidX (core 1.20.0, webkit 1.18.0, fragment 1.9.2, coordinatorlayout 1.4.0).",
      `APK oficial financemate.apk (${APK_SIZE_LABEL} · ${numberFormatter.format(APK_SIZE_BYTES)} bytes · versionCode 20501), SHA-256 ${APK_SHA256_SHORT}.`,
      "MCP v2 activo: 31 herramientas (12 read / 19 write), OAuth 2.1 + PKCE, Solo Lectura por defecto y Kill Switch.",
    ],
    metricLabel: "Binario y Stack",
    metricValue: "20501 · Gradle 9.9.4",
    previewType: "native-mcp",
  },
  {
    id: "architecture",
    icon: Layers,
    shortTitle: "V2.5 UI · /cuentas",
    badge: "v2.5.0–2.5.1 · UX & Core",
    title: "Vistas Master-Detail /cuentas y /fijos, Arranque Instantáneo y -24.04% Gzip",
    subtitle: "Fix de vencimiento real en /fijos, PageHeader, sin Splash 1500 ms y 0 > 800 LOC",
    description:
      "Introduce vistas Master-Detail dedicadas para Cuentas (/cuentas con arqueo en vivo y copia CLABE) y Conceptos Fijos (/fijos), elimina el bloqueo artificial de 1500 ms al iniciar, unifica cabeceras con PageHeader y retira adaptadores heredados.",
    bullets: [
      "/cuentas y /fijos con redirección desde ?seccion=cuentas y ?seccion=fijos; findNextUpcoming en /fijos evalúa 6 ocurrencias y omite las ya registradas (!occ.alreadyRecorded).",
      "Arranque instantáneo sin SplashScreen de 1500 ms, dock móvil [Inicio, Movimientos, (+), Presupuestos, Más], LoginV2 sobrio y AjustesV2 en 3 bloques.",
      "319 archivos de producción: 94.04% <= 400 líneas efectivas y 0 archivos > 800 líneas (máximo: 775 LOC); eliminados Header.tsx y HeaderMoreButton.tsx.",
      "Bundle entry gzip reducido un -24.04% (index.js 43.05 kB; index.css 20.54 kB) y JS total gzip en -1.92% (581.01 kB) frente a la línea base.",
    ],
    metricLabel: "Entry gzip & Modularidad",
    metricValue: "-24.04% · 0 >800 LOC",
    previewType: "architecture",
  },
  {
    id: "quality",
    icon: Award,
    shortTitle: "Audit 100 · 560 Tests",
    badge: `v${APP_VERSION} · QA & CI/CD`,
    title: "Audit Gate 100/100, 560 Pruebas y CI/CD Endurecido (F9-A/B/C)",
    subtitle: "11 bloqueantes B1–B11 PASS, cobertura +9.30%, Dependabot acotado y job Android JDK 21",
    description:
      "Certamen automatizado release-2.5.1 aprobado con 100/100 pts y --strict-max-lines. La suite alcanza 94 archivos / 560 pruebas PASS en Vitest 5.1.2, sumando pruebas de seguridad SW/sesiones y validación Android en GitHub Actions.",
    bullets: [
      "audit:gate aprobado con 100/100 pts y B1–B11 PASS; 94 archivos y 560 pruebas (incluyendo sw-security, session-manager-security, cuentas-page y fijos-page).",
      "Cobertura: 64.67% statements (+9.30%), 56.13% branches (+7.96%), 62.96% functions (+11.45%) y 67.48% lines (+8.97%).",
      "F9-A/B/C CI/CD: dependabot-auto-merge.yml restringido a pull_request con contents: read y persist-credentials: false; nuevo job android con JDK 21 y lintDebug.",
      "typecheck y lint (--max-warnings 0) en 0 errores; npm audit --audit-level=high con 0 vulnerabilidades y sin migraciones SQL nuevas.",
    ],
    metricLabel: "Suite y Certamen",
    metricValue: "100/100 · 560 Tests",
    previewType: "quality",
  },
  {
    id: "budgets",
    icon: SlidersHorizontal,
    shortTitle: "Presupuestos · v7",
    badge: "Schema v7 · Activo",
    title: "Presupuestos Mensuales por Categoría (/presupuestos)",
    subtitle: "Motor en céntimos enteros, RLS + MFA AAL2 y alertas privadas deduplicadas",
    description:
      "Módulo completo Local-First + Cloud Sync en src/lib/budgets/* con aritmética exacta en céntimos enteros (toCents/fromCents), MonthSwitcher integrado en v2.5 y exclusión estricta de ingresos y traspasos internos.",
    bullets: [
      "Tabla aditiva public.budgets en Supabase con CHECK (amount > 0), RLS por user_id, política AS RESTRICTIVE is_mfa_compliant() y trigger con search_path = ''.",
      "Estado en Zustand (budget-slice), React Query, cola offline, Realtime, Schema v7 e inclusión en respaldos.",
      "Widget BudgetsDashboardWidget en Inicio, acceso directo en el dock móvil y aviso contextual BudgetImpactBadge.",
      "Notificaciones al 80% y 100% con payloads estrictamente libres de montos monetarios.",
    ],
    metricLabel: "Dominio presupuestal",
    metricValue: "Céntimos · RLS + AAL2",
    previewType: "budgets",
  },
  {
    id: "export",
    icon: FileSpreadsheet,
    shortTitle: "CSV & PDF 1.4",
    badge: "Exportación · OWASP",
    title: "Exportación RFC 4180 CSV y Reporte PDF 1.4 en TS Puro",
    subtitle: "Neutralización OWASP, codificación WinAnsi y carga diferida en chunk de ~8.3 KB",
    description:
      "Diálogo unificado ExportDialog (tokenizado en v2.5) accesible desde Movimientos, Anual y Ajustes > Datos. Incorpora motor CSV RFC 4180 con BOM UTF-8 y defensa OWASP contra inyección de fórmulas, junto a escritor PDF 1.4 A4 sin dependencias externas.",
    bullets: [
      "CSV RFC 4180: BOM UTF-8 (\\uFEFF), CRLF, fechas ISO y neutralizeFormulaString para =, +, -, @, \\t y \\r.",
      "PDF 1.4 puro: WinAnsi en español, resumen del mes, desglose por categoría, presupuestos vs real y exclusión de traspasos.",
      "Carga diferida real mediante import() dinámico en chunk aislado (~8.3 KB).",
      "Cierre F8-B en Android: FileProvider restringido a cache/exports/.",
    ],
    metricLabel: "Chunk dinámico PDF",
    metricValue: "~8.3 KB · 0 Deps",
    previewType: "export",
  },
  {
    id: "transfers",
    icon: ArrowLeftRight,
    shortTitle: "Traspasos & /cuentas",
    badge: "Invariantes · v2.5",
    title: "Traspasos entre Cuentas Blindados Contablemente",
    subtitle: "Patrimonio neto inalterado, visibilidad +⇄/−⇄ en /cuentas y mergeAccounts acotado",
    description:
      "Blinda las invariantes contables de traspasos internos en src/lib/finance/transactions.ts y src/lib/payment-method-rules.ts. En v2.5 las cuentas destino reflejan abonos entrantes (+⇄) y cargos (−⇄) en el inspector de /cuentas, y mergeAccounts acota mutaciones por user_id.",
    bullets: [
      "Invariante verificada: Δ Patrimonio Neto = $0.00 ante creación, edición o eliminación de traspasos entre cuentas propias.",
      "Visibilidad bidireccional en /cuentas: el inspector refleja transferencias entrantes (+⇄) y salientes (−⇄) por account.id.",
      "Captura directa en QuickTransactionSheet cuando existen 2 o más cuentas con resolución automática cash vs transfer.",
      "Fusión de cuentas (mergeAccounts) endurecida en v2.5.1 con filtro explícito .eq(\"user_id\", userId).",
    ],
    metricLabel: "Invariante contable",
    metricValue: "Δ Neto = $0.00",
    previewType: "transfers",
  },
];

export const AUDIT_GATES = [
  { id: "B1–B3", label: "Typecheck, Lint (0 warn) y 560 Tests (94 suites)", status: "PASS" },
  { id: "B4–B6", label: "Cobertura (+9.30% stmts) y 0/319 > 800 LOC", status: "PASS" },
  { id: "B7–B9", label: "Delta Gzip (-24.04%), SQL RLS y Secrets Scan", status: "PASS" },
  { id: "B10–B11", label: "npm audit (0 high/crit), CI Android y Commits", status: "PASS" },
] as const;

export const HARDENING_STEPS = [
  { step: "NEW-08 · Service Worker", detail: "App shell fp-v2.5.1, resolveSafeSameOriginUrl y origen validado en message" },
  { step: "SEC-010 · Relevo AAL2", detail: "Valida sesión activa, MFA AAL2 y existencia real de UUID en user_sessions" },
  { step: "SEC-005 · Scoping user_id", detail: "Filtro explícito .eq(\"user_id\", userId) en user_sessions y mergeAccounts" },
  { step: "P1 · delete-account", detail: "JWT + frase exacta + AAL2, limpieza receipts/ y borrado definitivo en Auth" },
] as const;

export { Zap };
