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
    id: "user-budgets",
    tag: "Nuevo en v2.4",
    title: "Presupuestos mensuales con avisos tempranos",
    summary:
      "Fija un tope para comida, salidas o transporte. La app te avisa al llegar al 80% y antes de guardar un gasto si estás por pasarte.",
    benefit: "Alertas discretas en tu celular sin mostrar montos en la pantalla bloqueada.",
    icon: SlidersHorizontal,
    accentClass: "text-editorial-emerald",
  },
  {
    id: "user-exports",
    tag: "PDF y Excel",
    title: "Reportes listos para guardar o compartir",
    summary:
      "Descarga un resumen mensual claro en PDF o baja tus movimientos en archivo para Excel con la opción de ocultar montos si lo deseas.",
    benefit: "Un toque desde Movimientos, Resumen anual o Ajustes.",
    icon: FileSpreadsheet,
    accentClass: "text-editorial-cobalt",
  },
  {
    id: "user-transfers",
    tag: "Balance exacto",
    title: "Mueve dinero entre tus cuentas sin descuadres",
    summary:
      "Pasa dinero de tu tarjeta al efectivo o a tu ahorro en segundos sin que la app lo cuente como gasto ni infle tus ingresos.",
    benefit: "Tu dinero total real permanece intacto siempre.",
    icon: ArrowLeftRight,
    accentClass: "text-primary",
  },
  {
    id: "user-privacy-speed",
    tag: "Privacidad y rapidez",
    title: "Más ligera, segura y con control total de tu cuenta",
    summary:
      `Carga más rápido en celulares sencillos (${APK_SIZE_LABEL} en Android) y, si usas respaldo en la nube, ahora puedes borrar tu cuenta y datos por completo desde Ajustes.`,
    benefit: "Gratis, sin anuncios y funciona incluso sin internet.",
    icon: ShieldCheck,
    accentClass: "text-editorial-amber",
  },
];

export const TECH_PILLARS: ReadonlyArray<ReleaseFeature> = [
  {
    id: "budgets",
    icon: SlidersHorizontal,
    shortTitle: "Presupuestos · v7",
    badge: "Fase 3 · Schema v7",
    title: "Presupuestos Mensuales por Categoría (/presupuestos)",
    subtitle: "Motor en céntimos enteros, RLS + MFA AAL2 y alertas privadas deduplicadas",
    description:
      "Módulo completo Local-First + Cloud Sync en src/lib/budgets/* con aritmética exacta en céntimos enteros (toCents/fromCents). Excluye estrictamente ingresos y traspasos internos hacia cuentas propias.",
    bullets: [
      "Tabla aditiva public.budgets en Supabase con CHECK (amount > 0), RLS por user_id, política AS RESTRICTIVE is_mfa_compliant() y trigger con search_path = ''.",
      "Estado en Zustand (budget-slice), React Query, cola offline, Realtime, Schema v7 e inclusión en respaldos.",
      "Widget BudgetsDashboardWidget en Inicio, aviso contextual BudgetImpactBadge y alertas locales deduplicadas.",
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
    badge: "Fase 4 · Exportación",
    title: "Exportación RFC 4180 CSV y Reporte PDF 1.4 en TS Puro",
    subtitle: "Neutralización OWASP, codificación WinAnsi y carga diferida en chunk de ~8.3 KB",
    description:
      "Diálogo unificado ExportDialog accesible desde Movimientos, Anual y Ajustes > Datos. Incorpora motor CSV RFC 4180 con BOM UTF-8 y defensa OWASP contra inyección de fórmulas, junto a escritor PDF 1.4 A4 sin dependencias externas.",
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
    shortTitle: "Traspasos",
    badge: "Fase 4 · Invariantes",
    title: "Traspasos entre Cuentas Blindados Contablemente",
    subtitle: "Patrimonio neto inalterado, reversibilidad y resolución cash vs transfer",
    description:
      "Blinda las invariantes contables de traspasos internos en src/lib/finance/transactions.ts y src/lib/payment-method-rules.ts. Garantiza reversibilidad exacta al editar o borrar y añade modo Traspaso directo en QuickTransactionSheet.",
    bullets: [
      "Invariante verificada: Δ Patrimonio Neto = $0.00 ante creación, edición o eliminación de traspasos entre cuentas propias.",
      "validateTransferAccounts exige cuentas existentes y origen distinto de destino; resolveTransferPaymentMethod resuelve cash vs transfer.",
      "Captura directa en QuickTransactionSheet cuando existen 2 o más cuentas.",
      "Filtro por cuenta en Movimientos cubriendo tanto accountId como transferToAccountId.",
    ],
    metricLabel: "Invariante contable",
    metricValue: "Δ Neto = $0.00",
    previewType: "transfers",
  },
  {
    id: "security",
    icon: Lock,
    shortTitle: "Hardening P1",
    badge: "Fase 2 · Seguridad",
    title: "Endurecimiento P1 y Eliminación Real de Cuenta",
    subtitle: "Edge Function delete-account (JWT + AAL2), privacidad por defecto y Zod import",
    description:
      "Implementa eliminación definitiva y auditable de cuenta en servidor (delete-account), privacidad predeterminada en notificaciones y exportaciones, importación endurecida y sincronización atómica upsert-then-prune.",
    bullets: [
      "delete-account (verify_jwt: true): exige frase explícita, MFA AAL2, reautenticación, limpieza del bucket privado receipts/ y deleteUser.",
      "Privacidad por defecto: hideAmountsInNotifications: true en alertas locales y Edge Function send-reminders (v5).",
      "Importación endurecida: validación Zod estricta, tope de 10 MB y defensa contra prototype pollution.",
      "Recuperación PKCE, upsert-then-prune en cloudSync, sanitizador PII y WebCrypto AES-GCM 256.",
    ],
    metricLabel: "Cifrado y Hardening",
    metricValue: "AES-256 · AAL2 · PKCE",
    previewType: "security",
  },
  {
    id: "architecture",
    icon: Layers,
    shortTitle: "V2 & -23.56% Gzip",
    badge: "Fases 1 & 5 · Modular",
    title: "Modularización V2, Retiro Classic y Reducción de Bundle",
    subtitle: "0 archivos > 800 líneas efectivas, -23.56% en bundle entry gzip y cierre SEC-021",
    description:
      "Retiro definitivo de vistas legacy Classic y toggles uiVersion con migración automática de esquema (v5→v6→v7). Descomposición modular de vistas V2, dominio financiero y notificaciones.",
    bullets: [
      "304 archivos de producción: 92.43% <= 400 líneas efectivas y 0 archivos > 800 líneas.",
      "Bundle entry gzip reducido un -23.56% y JS total gzip en -3.11% respecto a v2.3.0.",
      "Refactorización de MovimientosV2, DeudasV2, MetasV2, AnualV2 y DashboardV2.",
      "Cierre SEC-021 / F9-E: bundle analyzer restringido a ANALYZE=true y fuera de dist/.",
    ],
    metricLabel: "Reducción entry gzip",
    metricValue: "-23.56% · 0 >800 LOC",
    previewType: "architecture",
  },
  {
    id: "quality",
    icon: Award,
    shortTitle: "Audit Gate 100/100",
    badge: "Fase 0 & 5 · QA",
    title: "Audit Gate 100/100, 537 Pruebas y Cobertura +6.6%",
    subtitle: "11 bloqueantes B1–B11 PASS, ESLint estricto y 0 vulnerabilidades npm audit",
    description:
      "Certamen automatizado npm run audit:gate aprobado con 100/100. La suite crece de 67 archivos / 472 pruebas a 90 archivos / 537 pruebas PASS en Vitest 5.1.2.",
    bullets: [
      "audit:gate aprobado con 100/100 pts y B1–B11 PASS (cobertura, delta gzip, RLS y secretos).",
      "90 archivos y 537 pruebas unitarias, integración, a11y y seguridad en Vitest 5.1.2.",
      "Cobertura: 61.99% statements (+6.62%), 54.56% branches (+6.39%), 64.77% lines (+6.26%).",
      "typecheck y lint (--max-warnings 0) en 0 errores; npm audit con 0 vulnerabilidades high/critical.",
    ],
    metricLabel: "Suite y Certamen",
    metricValue: "100/100 · 537 Tests",
    previewType: "quality",
  },
  {
    id: "native-mcp",
    icon: Smartphone,
    shortTitle: "Android 20400 & MCP",
    badge: `Despliegue · v${APP_VERSION}`,
    title: `APK v${APP_VERSION} (versionCode 20400) y Continuidad MCP v2`,
    subtitle: "Capacitor 9 (7 plugins), FileProvider cache/exports/, Vercel CSP/HSTS y 31 tools MCP",
    description:
      `Compilación Android alineada a ${APP_VERSION} (versionCode 20400, ${APK_SIZE_LABEL}, Android 8.0–16 con minSdk 26 y targetSdk 37) y despliegue web en Vercel con cabeceras CSP/HSTS/XFO.`,
    bullets: [
      `APK oficial financemate.apk (${APK_SIZE_LABEL} · ${numberFormatter.format(APK_SIZE_BYTES)} bytes), SHA-256 ${APK_SHA256_SHORT}.`,
      "npx cap sync android verificado con 7 plugins nativos y FileProvider restringido a cache/exports/.",
      "Producción Supabase (migración budgets, delete-account v1 y send-reminders v5) verificada.",
      "MCP v2 activo: 31 herramientas (12 read / 19 write), OAuth 2.1 + PKCE, Solo Lectura por defecto.",
    ],
    metricLabel: "Binario y MCP v2",
    metricValue: "20400 · 31 Tools MCP",
    previewType: "native-mcp",
  },
];

export const AUDIT_GATES = [
  { id: "B1–B3", label: "Typecheck, Lint (0 warn) y 537 Tests", status: "PASS" },
  { id: "B4–B6", label: "Ratchet cobertura (+6.62% stmts) y 0 >800 LOC", status: "PASS" },
  { id: "B7–B9", label: "Delta Gzip (-23.56%), SQL RLS y Secrets Scan", status: "PASS" },
  { id: "B10–B11", label: "npm audit (0 high/crit) y Commits Convencionales", status: "PASS" },
] as const;

export const DELETE_STEPS = [
  { step: "1. Verificación", detail: "JWT válido + frase exacta + MFA AAL2 + reautenticación reciente" },
  { step: "2. Storage privado", detail: "Limpieza recursiva de objetos en bucket receipts/<userId>/" },
  { step: "3. Tablas FK y MCP", detail: "Borrado ordenado en budgets, transactions, goals, debts y mcp_grants" },
  { step: "4. Supabase Auth", detail: "Eliminación definitiva del usuario y purga de bóveda local" },
] as const;

export { Zap };
