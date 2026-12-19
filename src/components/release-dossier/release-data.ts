import type React from "react";
import {
  SlidersHorizontal,
  FileSpreadsheet,
  ArrowLeftRight,
  CreditCard,
  TrendingUp,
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
    id: "user-credit-msi",
    tag: "Nuevo en v3.0",
    title: "Tarjetas de crédito y compras a MSI",
    summary:
      "Lleva límite, corte, fecha de pago, planes de 2 a 60 meses sin intereses, avisos discretos antes del pago y liquidación anticipada sin distorsionar tu gasto mensual ni guardar datos bancarios.",
    benefit: "Tu pago mensual real reflejado en presupuestos, Inicio y reportes.",
    icon: CreditCard,
    accentClass: "text-editorial-emerald",
  },
  {
    id: "user-investments",
    tag: "Inversiones",
    title: "Cuentas de inversión y proyección de rendimientos",
    summary:
      "Registra cuentas a la vista o a plazo fijo con su tasa anual, consulta la proyección de intereses y usa el abono sugerido editable junto a tus bancos y efectivo en Cuentas.",
    benefit: "Incluye la nueva categoría base Rendimientos para seguir tus ganancias.",
    icon: TrendingUp,
    accentClass: "text-editorial-cobalt",
  },
  {
    id: "user-clarity",
    tag: "Inicio más claro",
    title: "Liquidez real disponible, sin mezclar cifras",
    summary:
      "«Disponible para usar» ahora se separa de inversiones, metas y deuda de tarjetas. Una compra a MSI no vuelve negativo tu disponible y tus presupuestos, resumen anual y PDF/Excel cuadran al centavo.",
    benefit: "Indicadores que aparecen solo cuando los usas, sin ruido visual.",
    icon: Zap,
    accentClass: "text-primary",
  },
  {
    id: "user-privacy-speed",
    tag: "Privacidad v3.0",
    title: "Sin datos bancarios sensibles, offline y ligera",
    summary:
      `Nunca guarda número de tarjeta ni CVV (solo últimos 4 dígitos opcionales), bloquea capturas en Android (${APK_SIZE_LABEL}) y migra tus datos locales automáticamente al actualizar.`,
    benefit: "Gratis, sin anuncios y 100% funcional incluso sin internet.",
    icon: ShieldCheck,
    accentClass: "text-editorial-amber",
  },
];

export const TECH_PILLARS: ReadonlyArray<ReleaseFeature> = [
  {
    id: "budgets",
    icon: SlidersHorizontal,
    shortTitle: "TDC, MSI & Presup.",
    badge: `v${APP_VERSION} · Motores Céntimos`,
    title: "Motores TDC/MSI, Inversiones y Presupuestos Prorrateados",
    subtitle: "Aritmética en céntimos enteros, corte calendario y alertas locales [5, 2, 0]",
    description:
      "Incorpora motores financieros puros en src/lib/credit/* y src/lib/investments/* con reparto exacto en céntimos (splitInstallmentCents, resolveCreditBillingWindow, getEffectiveExpenseCentsForMonth) e imputación mensual 1/N en /presupuestos.",
    bullets: [
      "MSI de 2 a 60 meses (InstallmentFields.tsx): residuales en primeras cuotas, alreadyPaidCount, liquidación anticipada (settledEarlyAt) y exclusión de traspasos internos.",
      "Ventana de corte resolveCreditBillingWindow con meses de 28/29/30/31 días y cruce diciembre → enero cuando dueDay <= cutDay.",
      "Inversiones: computeInvestmentProjection (daily, monthly, at_maturity) para tasas 0–100%, liquidez a la vista o plazo fijo y nueva categoría Rendimientos (trend_up).",
      "Alertas locales credit-alerts.ts con dedupeKey determinista por tarjeta, ciclo y umbral [5, 2, 0], respetando horario silencioso y hideAmountsInNotifications.",
    ],
    metricLabel: "Motores en céntimos",
    metricValue: "MSI 2–60m · 1/N",
    previewType: "budgets",
  },
  {
    id: "transfers",
    icon: ArrowLeftRight,
    shortTitle: "Centro /cuentas v3",
    badge: `v${APP_VERSION} · Master-Detail`,
    title: "Centro Patrimonial /cuentas con 5 Tipos de Cuenta",
    subtitle: "Inspectores especializados, pago de tarjeta como traspaso y Δ Neto = $0.00",
    description:
      "Evoluciona /cuentas a un hub patrimonial Master-Detail para bank | cash | credit_card | investment | other con inspectores dedicados (CreditCardInspectorSection, InvestmentInspectorSection, CashAccountInspector) aislados por key={account.id}.",
    bullets: [
      "Tarjetas de crédito: límite disponible, deuda usada, statementDueCents preservado en pagos parciales, planes MSI activos con liquidación anticipada y abono anticipado.",
      "Reglas cuenta ↔ método de pago actualizadas: bloquea traspasos desde tarjeta de crédito; el pago de tarjeta se registra como traspaso interno desde débito o efectivo.",
      "Inversiones y efectivo: proyección de rendimiento con abono sugerido editable y arqueo físico por denominaciones.",
      "Invariante contable preservada: Δ Patrimonio Neto = $0.00 en traspasos y objetivos táctiles >= 48 px en móvil.",
    ],
    metricLabel: "Centro patrimonial",
    metricValue: "5 Tipos · Δ = $0.00",
    previewType: "transfers",
  },
  {
    id: "security",
    icon: Lock,
    shortTitle: "Schema v8 & SQL",
    badge: `v${APP_VERSION} · Seguridad SQL`,
    title: "Persistencia Local v8 y Migración SQL PostgreSQL 17",
    subtitle: "CHECK anti-PAN/CVV, vistas security_invoker y continuidad P1/P2",
    description:
      "Migración local automática no destructiva (CURRENT_SCHEMA_VERSION = 8, 7 → 8) y migración SQL idempotente 20261219000000_credit_msi_investments.sql en PostgreSQL 17 con restricciones estrictas anti-PAN/CVV y vistas seguras.",
    bullets: [
      "Validación .strict() en Zod y CHECK SQL (chk_accounts_credit_card_meta, chk_transactions_installments): bloquea cardNumber/pan/cvv, exige alreadyPaidCount < months y last4 /^\\d{4}$/.",
      "Vistas accounts_safe y transactions_safe recreadas con security_invoker = true, security_barrier = true y REVOKE ALL explícito a PUBLIC y anon.",
      "Servicio cloudSync bidireccional para credit_card_meta, investment_meta, installments e is_yield.",
      "Continuidad P1/P2: FLAG_SECURE, SW fp-v3.0.0, relevo AAL2, scoping user_id, delete-account y WebCrypto AES-GCM 256.",
    ],
    metricLabel: "Persistencia & SQL",
    metricValue: "v8 · Anti-PAN/CVV",
    previewType: "security",
  },
  {
    id: "export",
    icon: FileSpreadsheet,
    shortTitle: "CSV MSI & PDF 1.4",
    badge: `v${APP_VERSION} · Reportes`,
    title: "Paridad al Centavo en Anual, CSV MSI y PDF 1.4",
    subtitle: "Columna Plan MSI en RFC 4180, enmascarado privado y exclusión de last4",
    description:
      "useAnualData.ts y src/lib/export/pdf/report-data.ts prorratean gastos con getEffectiveExpenseCentsForMonth (excluyendo traspasos internos) para coincidir al centavo con Inicio y /presupuestos.",
    bullets: [
      "buildTransactionsCsv añade la columna «Plan MSI» (N MSI (X.XX/mes), enmascarada con •••• bajo privacy.hideAmounts y vacía en pagos únicos).",
      "Protección RFC 4180 con BOM UTF-8, neutralización OWASP escapeCsvCell y exclusión de last4 cuando excludeBankDetails está activo.",
      "Reporte mensual PDF 1.4 puro en TypeScript con codificación WinAnsi y carga diferida (~8.3 KB).",
      "Cierre F8-B en Android: FileProvider restringido a cache/exports/.",
    ],
    metricLabel: "Exportación v3",
    metricValue: "CSV MSI · PDF 1.4",
    previewType: "export",
  },
  {
    id: "native-mcp",
    icon: Smartphone,
    shortTitle: "Android 30000 & MCP",
    badge: `v${APP_VERSION} · Binario & MCP`,
    title: `APK v${APP_VERSION} (30000), SW fp-v3.0.0 y RPCs MCP v3`,
    subtitle: "FLAG_SECURE, Gradle 9.9.4, Capacitor 9.2.0 y contratos MCP v3 endurecidos",
    description:
      `Compilación Android alineada a ${APP_VERSION} (versionCode 30000, ${APK_SIZE_LABEL}, minSdk 26 / targetSdk 37) con Gradle 9.9.4, Capacitor 9.2.0, FLAG_SECURE, Service Worker fp-v3.0.0 y contratos MCP v3 sobre PostgreSQL 17.`,
    bullets: [
      `APK oficial financemate.apk (${APK_SIZE_LABEL} · ${numberFormatter.format(APK_SIZE_BYTES)} bytes · versionCode 30000), SHA-256 ${APK_SHA256_SHORT}.`,
      "MCP v3: esquemas estrictos de 5 tipos, soporte nullable() de limpieza, mcp_list_accounts con metadatos y mcp_get_financial_overview con available_liquid, investments_total y credit_cards_used.",
      "RPCs SECURITY DEFINER restringidas a service_role con SET search_path = '', statement_timeout = '3000ms' y rechazo explícito de MSI fuera de tarjeta o traspaso saliente desde TDC.",
      "OAuth 2.1 + PKCE con 31 herramientas base, 12 alcances, Solo Lectura por defecto y Kill Switch.",
    ],
    metricLabel: "Binario y MCP v3",
    metricValue: "30000 · MCP v3",
    previewType: "native-mcp",
  },
  {
    id: "architecture",
    icon: Layers,
    shortTitle: "Inicio Claro & Bundle",
    badge: `v${APP_VERSION} · UX & Core`,
    title: "Inicio Claro por Liquidez Real y Modularidad < 800 LOC",
    subtitle: "Disponible puro, grilla adaptable 1/2/3 cols, 334 archivos y -17.69% entry gzip",
    description:
      "BalanceHeroCard separa estrictamente «Disponible para usar» (cash + bank + other) de inversiones, metas, cuentas por cobrar y deuda de tarjetas. Una compra a MSI no reduce ni vuelve negativo el disponible.",
    bullets: [
      "Indicadores condicionales (En inversiones, En metas, estado de crédito) con grilla responsiva automática de 1, 2 o 3 columnas según elementos activos.",
      "useDashboardMetrics.ts acumula gastos en enteros (expenseCents) antes de convertir con fromCents; netWorth integra inversiones, por cobrar y pasivos.",
      "334 archivos de producción: 93.71% <= 400 líneas efectivas y 0 archivos > 800 líneas (máximo global: 787 eff / 826 brutas en tools-write.ts).",
      "Bundle entry gzip reducido -17.69% (index.js 46.65 kB; index.css 20.62 kB) y JS total gzip en +0.87% (597.57 kB, 53 chunks) dentro del umbral de +5%.",
    ],
    metricLabel: "Entry gzip & LOC",
    metricValue: "-17.69% · 0 >800 LOC",
    previewType: "architecture",
  },
  {
    id: "quality",
    icon: Award,
    shortTitle: "Audit 98 · 657 Tests",
    badge: `v${APP_VERSION} · QA & Gate`,
    title: "Audit Gate 98/100, 657 Pruebas y Cobertura +11.41%",
    subtitle: "0/11 bloqueantes (B1–B11 PASS con --strict-max-lines), +8 suites v3.0 y 0 vuln.",
    description:
      "Certamen automatizado release-3.0.0 aprobado con 98/100 pts y 0 bloqueantes fallidos. La suite alcanza 102 archivos / 657 pruebas PASS en Vitest 5.1.2 (higiene de commits 3/5; resto en puntaje máximo).",
    bullets: [
      "8 nuevas suites v3.0: credit-billing-and-msi, investments-yields, schema-v8-migration, cuentas-patrimonio-v3, budgets-msi-proration, dashboard-hero-clarity, credit-alerts y mcp-v3-contracts.",
      "Cobertura: 66.78% statements (+11.41%), 59.06% branches (+10.89%), 65.61% functions (+14.10%) y 69.58% lines (+11.07%) frente a v2.3.0.",
      "ESLint estricto (max-lines: 400, complexity: 15) extendido a src/lib/credit/** y src/lib/investments/**; typecheck y lint con 0 errores y 0 warnings.",
      "npm audit --audit-level=high con 0 vulnerabilidades; grafo graphify actualizado (4,136 nodos, 12,769 aristas, 183 comunidades).",
    ],
    metricLabel: "Suite y Certamen",
    metricValue: "98/100 · 657 Tests",
    previewType: "quality",
  },
];

export const AUDIT_GATES = [
  { id: "B1–B3", label: "Typecheck, Lint (0 warn) y 657 Tests (102 suites)", status: "PASS" },
  { id: "B4–B6", label: "Cobertura (+11.41% stmts) y 0/334 > 800 LOC", status: "PASS" },
  { id: "B7–B9", label: "Delta Gzip (-17.69%), SQL RLS y Anti-PAN/CVV", status: "PASS" },
  { id: "B10–B11", label: "npm audit (0 high/crit), 0 bloqueantes · 98/100", status: "PASS" },
] as const;

export const HARDENING_STEPS = [
  { step: "Schema v8 (7 → 8)", detail: "Migración local automática, normalización TDC/inversión y alertas [5, 2, 0]" },
  { step: "SQL Anti-PAN/CVV", detail: "CHECK en PG17 bloquea cardNumber/pan/cvv; last4 /^\\d{4}$/ excluible" },
  { step: "Vistas seguras", detail: "accounts_safe y transactions_safe con security_invoker + REVOKE ALL" },
  { step: "MCP v3 & SW v3", detail: "RPCs SECURITY DEFINER (service_role, 3000ms), SW fp-v3.0.0 y FLAG_SECURE" },
] as const;

export { Zap };
