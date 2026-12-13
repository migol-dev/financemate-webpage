"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Sparkles,
  X,
  Download,
  ExternalLink,
  ShieldCheck,
  Bot,
  Check,
  Lock,
  ChevronLeft,
  ChevronRight,
  Eye,
  KeyRound,
  Smartphone,
  SlidersHorizontal,
  FileSpreadsheet,
  ArrowLeftRight,
  Layers,
  Award,
  Globe,
  RotateCcw,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  APP_VERSION,
  APK_DOWNLOAD_URL,
  APK_SIZE_BYTES,
  APK_SIZE_LABEL,
  APK_SHA256_SHORT,
  RELEASE_TAG_URL,
  SECURITY_POLICY_URL,
} from "@/lib/release";

interface ReleaseFeature {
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

const RELEASE_FEATURES: ReleaseFeature[] = [
  {
    id: "budgets",
    icon: SlidersHorizontal,
    shortTitle: "Presupuestos · v7",
    badge: "Fase 3 · Schema v7",
    title: "Presupuestos Mensuales por Categoría (/presupuestos)",
    subtitle: "Motor en céntimos enteros, RLS + MFA AAL2 y alertas privadas deduplicadas",
    description:
      "Módulo completo Local-First + Cloud Sync en src/lib/budgets/* con aritmética exacta en céntimos enteros (toCents/fromCents). Excluye estrictamente ingresos y traspasos internos hacia cuentas propias (transferToAccountId) para evitar doble conteo.",
    bullets: [
      "Tabla aditiva public.budgets en Supabase con CHECK (amount > 0), CHECK (period = 'monthly'), RLS por user_id, política AS RESTRICTIVE is_mfa_compliant() y trigger trg_budgets_updated_at con search_path = ''.",
      "Estado en Zustand (budget-slice), React Query, cola offline (sync-engine), Realtime, Schema v7 e inclusión en respaldos (ExportScopes.budgets).",
      "Widget memoizado BudgetsDashboardWidget en Inicio, aviso contextual BudgetImpactBadge en tiempo real antes de confirmar gastos y alertas locales deduplicadas (budget:<id>:<YYYY-MM>:<threshold>).",
      "Notificaciones configurables al 80% y 100% con payloads estrictamente libres de montos monetarios.",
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
      "Diálogo unificado ExportDialog accesible desde Movimientos, Anual y Ajustes > Datos. Incorpora motor CSV RFC 4180 con BOM UTF-8 y defensa OWASP contra inyección de fórmulas, junto a un escritor PDF 1.4 A4 en TypeScript puro sin dependencias externas.",
    bullets: [
      "CSV RFC 4180 (src/lib/export/csv.ts): BOM UTF-8 (\\uFEFF), CRLF, fechas ISO y neutralizeFormulaString para =, +, -, @, \\t y \\r.",
      "PDF 1.4 puro (src/lib/export/pdf/*): WinAnsi en español, resumen del mes, desglose por categoría, presupuestos vs real, top movimientos y exclusión de traspasos.",
      "Carga diferida real mediante import() dinámico en chunk aislado (dist/assets/pdf-*.js, ~8.3 KB), manteniendo %PDF-1.4 fuera de index-*.js.",
      "Cierre F8-B en Android: FileProvider (file_paths.xml) restringido a <cache-path name=\"exports\" path=\"exports/\" /> + entrega por Directory.Cache/exports/.",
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
      "Blinda las invariantes contables de traspasos internos en src/lib/finance/transactions.ts y src/lib/payment-method-rules.ts. Evita llaves fantasma, garantiza reversibilidad exacta al editar o borrar y añade modo Traspaso directo en QuickTransactionSheet.",
    bullets: [
      "Invariante verificada: Δ Patrimonio Neto = $0.00 ante creación, edición o eliminación de traspasos entre cuentas propias.",
      "validateTransferAccounts exige cuentas existentes y origen ≠ destino; resolveTransferPaymentMethod resuelve cash vs transfer automáticamente.",
      "Captura directa en QuickTransactionSheet (QuickTransferFields.tsx) cuando existen 2 o más cuentas.",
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
      "Implementa eliminación definitiva y auditable de cuenta en servidor (supabase/functions/delete-account), privacidad predeterminada en notificaciones y exportaciones, importación endurecida y sincronización atómica upsert-then-prune.",
    bullets: [
      "delete-account (verify_jwt: true): exige frase explícita, MFA AAL2, reautenticación, limpieza recursiva del bucket privado receipts/, borrado FK en tablas dominio/MCP y deleteUser en Supabase Auth.",
      "Privacidad por defecto: hideAmountsInNotifications: true tanto en alertas locales como en la Edge Function send-reminders (v5), más src/lib/export/privacy.ts.",
      "Importación endurecida (src/lib/import/*): validación Zod estricta, tope de 10 MB y defensa contra prototype pollution en src/lib/sanitizers.ts.",
      "Recuperación PKCE (/auth/callback?type=recovery), upsert-then-prune en cloudSync.service.ts, sanitizador PII (log-sanitizer.ts) y WebCrypto AES-GCM 256 (PBKDF2 100k).",
    ],
    metricLabel: "Cifrado & Hardening",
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
      "Retiro definitivo de vistas legacy Classic y toggles uiVersion con migración automática de esquema (v5→v6→v7). Descomposición de vistas V2, dominio financiero, notificaciones y helpers OAuth para cumplir límites estrictos de modularidad.",
    bullets: [
      "304 archivos de producción: 92.43% ≤ 400 líneas efectivas y 0 archivos > 800 líneas (máximo global: 775 en api/_lib/mcp/tools-write.ts frente a 1,822 en v2.3.0).",
      "Bundle entry gzip reducido un -23.56% y JS total gzip en -3.11% respecto a v2.3.0, con generador PDF aislado en chunk dinámico.",
      "Refactorización de MovimientosV2, DeudasV2, MetasV2, AnualV2, DashboardV2, src/lib/finance/*, src/lib/notifications/*, api/oauth.ts y NotificacionesSection.tsx.",
      "Cierre SEC-021 / F9-E: rollup-plugin-visualizer restringido a ANALYZE=true y movido fuera de dist/ (.agent/audit/2.4.0/bundle-stats.html).",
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
      "Certamen automatizado npm run audit:gate en dos capas (11 reglas bloqueantes + puntuación sobre 100 pts) aprobado con 100/100. La suite crece de 67 archivos / 472 pruebas a 90 archivos / 537 pruebas PASS en Vitest 5.1.2.",
    bullets: [
      "audit:gate (release/2.4.0 vs main): APROBADO con 100/100 pts y B1–B11 PASS (ratchet de cobertura, delta bundle gzip, contratos RLS y escáner de secretos).",
      "90 archivos y 537 pruebas unitarias, integración, a11y y seguridad al 100% en Vitest 5.1.2 + React Testing Library.",
      "Cobertura: 61.99% statements (+6.62%), 54.56% branches (+6.39%), 58.21% functions (+6.70%) y 64.77% lines (+6.26%).",
      "typecheck y lint (--max-warnings 0, max-lines 400 / complexity 15 en módulos nuevos) en 0 errores; npm audit con 0 vulnerabilidades high/critical.",
    ],
    metricLabel: "Suite y Certamen",
    metricValue: "100/100 · 537 Tests",
    previewType: "quality",
  },
  {
    id: "native-mcp",
    icon: Smartphone,
    shortTitle: "Android 20400 & MCP",
    badge: "Despliegue · v2.4.0",
    title: "APK v2.4.0 (versionCode 20400) y Continuidad MCP v2",
    subtitle: "Capacitor 9 (7 plugins), FileProvider cache/exports/, Vercel CSP/HSTS y 31 tools MCP",
    description:
      "Compilación Android alineada a 2.4.0 (versionCode 20400, 2.3 MB, Android 8.0–16 con minSdk 26 y targetSdk 37) y despliegue web verificado en Vercel (HTTP/2 200 con cabeceras CSP/HSTS/XFO). Mantiene íntegro el Conector Universal MCP v2.",
    bullets: [
      `APK oficial financemate.apk (${APK_SIZE_LABEL} · ${APK_SIZE_BYTES.toLocaleString("en-US")} bytes), versionCode 20400 y SHA-256 ${APK_SHA256_SHORT}.`,
      "npx cap sync android verificado con los 7 plugins nativos y FileProvider restringido a cache/exports/ (F8-B).",
      "Producción Supabase (migración budgets, Edge Functions delete-account v1 y send-reminders v5) y Vercel (/stats.html no expuesto) verificadas.",
      "MCP v2 activo: 31 herramientas (12 read / 19 write), 5 recursos, 3 prompts, 12 scopes OAuth 2.1 + PKCE, Solo Lectura por defecto, Papelera 30d y Kill Switch.",
    ],
    metricLabel: "Binario & MCP v2",
    metricValue: "20400 · 31 Tools MCP",
    previewType: "native-mcp",
  },
];

function escapeCsvCell(raw: string): string {
  const formulaPrefix = /^[\s\u0000-\u001F]*[=+\-@\t\r]/;
  const neutralized = formulaPrefix.test(raw) ? `'${raw}` : raw;
  const escaped = neutralized.replace(/"/g, '""');
  return `"${escaped}"`;
}

const AUDIT_GATES = [
  { id: "B1–B3", label: "Typecheck, Lint (0 warn) y 537 Tests", status: "PASS" },
  { id: "B4–B6", label: "Ratchet cobertura (+6.62% stmts) y 0 >800 LOC", status: "PASS" },
  { id: "B7–B9", label: "Delta Gzip (-23.56%), SQL RLS y Secrets Scan", status: "PASS" },
  { id: "B10–B11", label: "npm audit (0 high/crit) y Commits Convencionales", status: "PASS" },
] as const;

const DELETE_STEPS = [
  { step: "1. Verificación", detail: "JWT válido + frase exacta + MFA AAL2 + reautenticación reciente" },
  { step: "2. Storage privado", detail: "Limpieza recursiva de objetos en bucket receipts/<userId>/" },
  { step: "3. Tablas FK & MCP", detail: "Borrado ordenado en budgets, transactions, goals, debts y mcp_grants" },
  { step: "4. Supabase Auth", detail: "Eliminación definitiva del usuario y purga de bóveda local" },
] as const;

export interface ReleaseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReleaseModal({ open, onOpenChange }: ReleaseModalProps) {
  const [activeTab, setActiveTab] = useState<string>("budgets");

  // 1. Budgets integer-cents simulator
  const [budgetSpendCents, setBudgetSpendCents] = useState(245000);
  const [ignoredTransferCents, setIgnoredTransferCents] = useState(0);
  const budgetLimitCents = 320000;
  const budgetPct = Math.round((budgetSpendCents / budgetLimitCents) * 100);
  const budgetState = budgetPct >= 100 ? "exceeded" : budgetPct >= 80 ? "warning" : "ok";

  // 2. CSV OWASP + PDF 1.4 simulator
  const [exportSubTab, setExportSubTab] = useState<"csv" | "pdf">("csv");
  const [csvRawInput, setCsvRawInput] = useState("=CMD|' /C calc'!A0");
  const [pdfPrivateMode, setPdfPrivateMode] = useState(true);
  const [pdfIncludeBudgets, setPdfIncludeBudgets] = useState(true);

  // 3. Transfers invariant simulator
  const [originAcc, setOriginAcc] = useState<"bbva" | "nu" | "cash">("bbva");
  const [destAcc, setDestAcc] = useState<"bbva" | "nu" | "cash">("cash");
  const [transferAmount, setTransferAmount] = useState(1500);

  // 4. Hardening P1 (delete-account + live WebCrypto)
  const [secSubTab, setSecSubTab] = useState<"delete" | "crypto">("delete");
  const [deleteStepIdx, setDeleteStepIdx] = useState(0);
  const [cryptoPlaintext, setCryptoPlaintext] = useState(`FinancePal v${APP_VERSION} Hardening P1`);
  const [cryptoOutput, setCryptoOutput] = useState<string | null>(null);
  const [isEncrypting, setIsEncrypting] = useState(false);

  // 5. Architecture comparison
  const [archMetric, setArchMetric] = useState<"bundle" | "loc" | "classic">("bundle");

  // 6. Audit Gate
  const [qaView, setQaView] = useState<"gates" | "coverage">("gates");

  // 7. Native 20400 & MCP
  const [platformMode, setPlatformMode] = useState<"android" | "mcp">("android");
  const [readOnlyMcp, setReadOnlyMcp] = useState(true);

  // Horizontal tabs scroll controls
  const tabsRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkTabsScroll = useCallback(() => {
    const el = tabsRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 6);
  }, []);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el || !open) return;

    checkTabsScroll();
    const timeout = setTimeout(checkTabsScroll, 100);

    const handleScroll = () => checkTabsScroll();
    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      clearTimeout(timeout);
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [checkTabsScroll, open]);

  const handleScrollTabs = (direction: "left" | "right") => {
    const el = tabsRef.current;
    if (!el) return;
    const offset = direction === "left" ? -220 : 220;
    el.scrollBy({ left: offset, behavior: "smooth" });
    setTimeout(checkTabsScroll, 250);
  };

  const handleRunEncryption = useCallback(async () => {
    if (typeof window === "undefined" || !window.crypto?.subtle) {
      setCryptoOutput("Cifrado AES-GCM 256 simulado exitosamente");
      return;
    }
    setIsEncrypting(true);
    try {
      const enc = new TextEncoder();
      const rawKey = enc.encode("financepal_v2_4_local_key_pbkdf2_derivation");
      const keyHash = await window.crypto.subtle.digest("SHA-256", rawKey);
      const key = await window.crypto.subtle.importKey(
        "raw",
        keyHash,
        { name: "AES-GCM" },
        false,
        ["encrypt"]
      );
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const encrypted = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        enc.encode(cryptoPlaintext || `FinancePal v${APP_VERSION}`)
      );
      const ivHex = Array.from(iv).map((b) => b.toString(16).padStart(2, "0")).join("");
      const cipherHex = Array.from(new Uint8Array(encrypted).slice(0, 10))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      setCryptoOutput(`IV: ${ivHex.slice(0, 8)}... | AES-GCM: ${cipherHex}...`);
    } catch {
      setCryptoOutput("AES-GCM 256 bits completado");
    } finally {
      setIsEncrypting(false);
    }
  }, [cryptoPlaintext]);

  const selectedFeature =
    RELEASE_FEATURES.find((f) => f.id === activeTab) || RELEASE_FEATURES[0];

  const isSameTransferAccount = originAcc === destAcc;
  const resolvedTransferMethod =
    originAcc === "cash" || destAcc === "cash" ? "cash" : "transfer";
  const baseBalances = { bbva: 62400, nu: 49700, cash: 12490 };
  const netWorthTotal = baseBalances.bbva + baseBalances.nu + baseBalances.cash;
  const simulatedBalances = isSameTransferAccount
    ? baseBalances
    : {
        ...baseBalances,
        [originAcc]: baseBalances[originAcc] - transferAmount,
        [destAcc]: baseBalances[destAcc] + transferAmount,
      };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fp-dialog-overlay fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[calc(100vw-1.25rem)] sm:w-[95vw] max-w-4xl max-h-[88dvh] overflow-y-auto rounded-2xl bg-card border border-border text-foreground shadow-2xl p-4 sm:p-6 md:p-8 outline-none overscroll-contain data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-primary border border-border text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-editorial-amber" strokeWidth={1.75} />
                <span>Dossier Técnico de Lanzamiento v{APP_VERSION}</span>
              </div>
              <Dialog.Title className="font-display-v2 font-bold text-2xl sm:text-3xl text-foreground">
                Ingeniería{" "}
                <span className="italic font-semibold text-primary">Finance Pal</span> v{APP_VERSION}
              </Dialog.Title>
              <Dialog.Description className="text-muted-foreground text-xs sm:text-sm mt-1 max-w-xl font-sans">
                Presupuestos mensuales en céntimos enteros, exportación RFC 4180 CSV y PDF 1.4 puro,
                traspasos blindados, hardening P1 con delete-account, modularización (-23.56% gzip) y
                audit:gate 100/100.
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Cerrar dossier de novedades"
                className="p-2 sm:p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </Dialog.Close>
          </div>

          {/* Tabs de los 7 Pilares Técnicos */}
          <div className="py-3 sm:py-4">
            <div className="relative flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => handleScrollTabs("left")}
                disabled={!canScrollLeft}
                aria-label="Ver secciones anteriores"
                title="Anterior"
                className={`p-1.5 sm:p-2 rounded-xl border border-border bg-card text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0 transition-all ${
                  canScrollLeft
                    ? "opacity-100 hover:border-foreground/30 shadow-xs"
                    : "opacity-25 pointer-events-none cursor-not-allowed"
                }`}
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              </button>

              <div
                ref={tabsRef}
                className="flex-1 flex items-center gap-2 overflow-x-auto py-1 scroll-smooth snap-x snap-mandatory no-scrollbar"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {RELEASE_FEATURES.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 snap-start tactile-press cursor-pointer transition-all ${
                        isActive
                          ? "bg-primary text-primary-foreground font-bold shadow-sm"
                          : "bg-muted/80 text-muted-foreground hover:text-foreground hover:bg-muted border border-border"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={isActive ? 2 : 1.5} />
                      <span>{item.shortTitle}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleScrollTabs("right")}
                disabled={!canScrollRight}
                aria-label="Ver secciones siguientes"
                title="Siguiente"
                className={`p-1.5 sm:p-2 rounded-xl border border-border bg-card text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0 transition-all ${
                  canScrollRight
                    ? "opacity-100 hover:border-foreground/30 shadow-xs"
                    : "opacity-25 pointer-events-none cursor-not-allowed"
                }`}
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Contenido del Pilar Activo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch py-2">
            {/* Narrativa técnica */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-border bg-muted text-primary uppercase tracking-wider font-semibold">
                    {selectedFeature.badge}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    Release v{APP_VERSION}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground tracking-tight">
                  {selectedFeature.title}
                </h3>
                <p className="text-xs sm:text-sm text-primary font-medium font-sans">
                  {selectedFeature.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans">
                  {selectedFeature.description}
                </p>

                <ul className="space-y-2 pt-2 text-xs text-foreground/90 font-sans">
                  {selectedFeature.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-muted border border-border text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block">
                    {selectedFeature.metricLabel}
                  </span>
                  <span className="font-mono text-lg font-extrabold text-primary tabular-nums">
                    {selectedFeature.metricValue}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground flex items-center gap-1 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} />
                  <span>Verificado v{APP_VERSION}</span>
                </span>
              </div>
            </div>

            {/* Escenario Técnico Interactivo (Obsidian Carbon) */}
            <div className="lg:col-span-5 rounded-2xl bg-[#141413] text-[#EDEDED] border border-white/10 border-t-white/15 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#B0ADA7] block">
                    Vista Técnica Interactiva
                  </span>
                  <span className="text-[10px] font-mono text-[#34D399] bg-[#1C1C1A] px-2 py-0.5 rounded border border-white/10">
                    Live
                  </span>
                </div>

                {/* 1. Presupuestos en céntimos + exclusión de traspasos */}
                {selectedFeature.previewType === "budgets" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#EDEDED] font-semibold">
                          src/lib/budgets/calc.ts
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded border text-[9px] font-bold ${
                            budgetState === "exceeded"
                              ? "bg-[#E07A5F]/15 border-[#E07A5F]/40 text-[#E07A5F]"
                              : budgetState === "warning"
                              ? "bg-[#F59E0B]/15 border-[#F59E0B]/40 text-[#F59E0B]"
                              : "bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399]"
                          }`}
                        >
                          {budgetState.toUpperCase()} ({budgetPct}%)
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#1C1C1A] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            budgetState === "exceeded"
                              ? "bg-[#E07A5F]"
                              : budgetState === "warning"
                              ? "bg-[#F59E0B]"
                              : "bg-[#34D399]"
                          }`}
                          style={{ width: `${Math.min(budgetPct, 100)}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[9px] text-[#B0ADA7] tabular-nums">
                        <div>
                          spentCents: <strong className="text-[#EDEDED]">{budgetSpendCents}</strong>
                        </div>
                        <div className="text-right">
                          limitCents: <strong className="text-[#EDEDED]">{budgetLimitCents}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setBudgetSpendCents((c) => Math.min(c + 35000, 385000))}
                        className="py-1.5 px-2 rounded-lg bg-[#1C1C1A] border border-white/10 text-[9px] text-[#34D399] hover:border-[#34D399]/40 cursor-pointer"
                      >
                        + Gasto $350
                      </button>
                      <button
                        type="button"
                        onClick={() => setIgnoredTransferCents((c) => c + 50000)}
                        className="py-1.5 px-2 rounded-lg bg-[#1C1C1A] border border-white/10 text-[9px] text-[#60A5FA] hover:border-[#60A5FA]/40 cursor-pointer"
                      >
                        + Traspaso $500
                      </button>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1 text-[9px] text-[#B0ADA7]">
                      <div className="flex justify-between">
                        <span>transferToAccountId ignorado:</span>
                        <span className="text-[#60A5FA] tabular-nums">
                          +{ignoredTransferCents} cents (0 impacto)
                        </span>
                      </div>
                      <div className="pt-1 border-t border-white/10 text-[#EDEDED]">
                        Dedupe key:{" "}
                        <code className="text-[#34D399]">
                          budget:food:2026-12:{budgetState === "exceeded" ? "100" : "80"}
                        </code>
                      </div>
                      <div>hideAmountsInNotifications: true (sin cifras)</div>
                    </div>

                    {(budgetSpendCents !== 245000 || ignoredTransferCents !== 0) && (
                      <button
                        type="button"
                        onClick={() => {
                          setBudgetSpendCents(245000);
                          setIgnoredTransferCents(0);
                        }}
                        className="w-full py-1 rounded-lg bg-[#1C1C1A] border border-white/10 text-[9px] text-[#B0ADA7] hover:text-[#EDEDED] inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" strokeWidth={1.75} />
                        Reiniciar estado
                      </button>
                    )}
                  </div>
                )}

                {/* 2. Exportación CSV OWASP & PDF 1.4 */}
                {selectedFeature.previewType === "export" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0C0C0B] border border-white/10 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setExportSubTab("csv")}
                        className={`py-1.5 rounded-lg cursor-pointer ${
                          exportSubTab === "csv"
                            ? "bg-[#1C1C1A] text-[#34D399] font-bold border border-white/10"
                            : "text-[#B0ADA7]"
                        }`}
                      >
                        CSV RFC 4180
                      </button>
                      <button
                        type="button"
                        onClick={() => setExportSubTab("pdf")}
                        className={`py-1.5 rounded-lg cursor-pointer ${
                          exportSubTab === "pdf"
                            ? "bg-[#1C1C1A] text-[#60A5FA] font-bold border border-white/10"
                            : "text-[#B0ADA7]"
                        }`}
                      >
                        PDF 1.4 Chunk
                      </button>
                    </div>

                    {exportSubTab === "csv" ? (
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5">
                          <span className="text-[9px] text-[#B0ADA7] block">
                            NEUTRALIZACIÓN OWASP DE FÓRMULAS:
                          </span>
                          <input
                            type="text"
                            value={csvRawInput}
                            onChange={(e) => setCsvRawInput(e.target.value)}
                            aria-label="Entrada CSV a neutralizar"
                            className="w-full px-2 py-1 rounded bg-[#141413] border border-white/15 text-[10px] text-[#EDEDED] focus:outline-none focus:border-[#34D399]"
                          />
                          <div className="grid grid-cols-3 gap-1">
                            {[
                              { label: "=CMD", val: "=CMD|' /C calc'!A0" },
                              { label: "+SUM", val: "+SUM(A1:A5)" },
                              { label: "Normal", val: "Despensa mensual" },
                            ].map((p) => (
                              <button
                                key={p.label}
                                type="button"
                                onClick={() => setCsvRawInput(p.val)}
                                className="py-1 rounded bg-[#1C1C1A] border border-white/10 text-[9px] text-[#EDEDED] hover:border-[#34D399]/40 cursor-pointer"
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1 text-[9px]">
                          <span className="text-[#B0ADA7] block">SALIDA RFC 4180 + BOM (\uFEFF):</span>
                          <code className="text-[#34D399] break-all block">
                            {escapeCsvCell(csvRawInput)}
                          </code>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2 text-[10px]">
                        <div className="flex items-center justify-between">
                          <span className="text-[#EDEDED] font-semibold">dist/assets/pdf-*.js</span>
                          <span className="text-[#34D399] tabular-nums">~8.3 KB lazy</span>
                        </div>
                        <div className="flex gap-1.5 text-[9px]">
                          <button
                            type="button"
                            onClick={() => setPdfPrivateMode((v) => !v)}
                            className={`flex-1 py-1 rounded border cursor-pointer ${
                              pdfPrivateMode
                                ? "bg-[#F59E0B]/15 border-[#F59E0B]/40 text-[#F59E0B]"
                                : "bg-[#1C1C1A] border-white/10 text-[#B0ADA7]"
                            }`}
                          >
                            hideAmounts: {String(pdfPrivateMode)}
                          </button>
                          <button
                            type="button"
                            onClick={() => setPdfIncludeBudgets((v) => !v)}
                            className={`flex-1 py-1 rounded border cursor-pointer ${
                              pdfIncludeBudgets
                                ? "bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399]"
                                : "bg-[#1C1C1A] border-white/10 text-[#B0ADA7]"
                            }`}
                          >
                            budgets: {String(pdfIncludeBudgets)}
                          </button>
                        </div>
                        <div className="p-2 rounded bg-[#141413] border border-white/10 text-[9px] text-[#B0ADA7] space-y-0.5 tabular-nums">
                          <div>%PDF-1.4 · A4 · WinAnsi · 0 deps</div>
                          <div>
                            Total egresos:{" "}
                            <span className="text-[#EDEDED]">
                              {pdfPrivateMode ? "••••••" : "$16,410.00 (sin traspasos)"}
                            </span>
                          </div>
                          <div>
                            Presupuestos:{" "}
                            <span className="text-[#60A5FA]">
                              {pdfIncludeBudgets ? "Incluido (vs real)" : "Omitido"}
                            </span>
                          </div>
                        </div>
                        <div className="text-[9px] text-[#B0ADA7]">
                          F8-B: Android FileProvider → cache/exports/
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Traspasos blindados */}
                {selectedFeature.previewType === "transfers" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2 text-[10px]">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[9px] text-[#B0ADA7] block mb-1">ORIGEN</span>
                          <select
                            aria-label="Cuenta origen"
                            value={originAcc}
                            onChange={(e) => setOriginAcc(e.target.value as "bbva" | "nu" | "cash")}
                            className="w-full px-2 py-1 rounded bg-[#141413] border border-white/15 text-[#EDEDED] text-[10px]"
                          >
                            <option value="bbva">Banco BBVA</option>
                            <option value="nu">Cuenta Nu</option>
                            <option value="cash">Caja Efectivo</option>
                          </select>
                        </div>
                        <div>
                          <span className="text-[9px] text-[#B0ADA7] block mb-1">DESTINO</span>
                          <select
                            aria-label="Cuenta destino"
                            value={destAcc}
                            onChange={(e) => setDestAcc(e.target.value as "bbva" | "nu" | "cash")}
                            className="w-full px-2 py-1 rounded bg-[#141413] border border-white/15 text-[#EDEDED] text-[10px]"
                          >
                            <option value="bbva">Banco BBVA</option>
                            <option value="nu">Cuenta Nu</option>
                            <option value="cash">Caja Efectivo</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-white/10">
                        <span className="text-[#B0ADA7]">Monto traspaso:</span>
                        <div className="flex gap-1">
                          {[500, 1500, 3000].map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => setTransferAmount(amt)}
                              className={`px-1.5 py-0.5 rounded border text-[9px] cursor-pointer ${
                                transferAmount === amt
                                  ? "bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399]"
                                  : "bg-[#1C1C1A] border-white/10 text-[#B0ADA7]"
                              }`}
                            >
                              ${amt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {isSameTransferAccount ? (
                      <div className="p-2.5 rounded-xl bg-[#E07A5F]/10 border border-[#E07A5F]/40 text-[10px] text-[#E07A5F] flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                        <span>validateTransferAccounts: origen !== destino requerido</span>
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1 text-[9px] tabular-nums">
                        <div className="flex justify-between text-[#B0ADA7]">
                          <span>resolveTransferPaymentMethod:</span>
                          <span className="text-[#60A5FA] font-bold">{resolvedTransferMethod}</span>
                        </div>
                        <div className="flex justify-between text-[#B0ADA7]">
                          <span>BBVA / Nu / Efectivo:</span>
                          <span className="text-[#EDEDED]">
                            ${simulatedBalances.bbva.toLocaleString("en-US")} · $
                            {simulatedBalances.nu.toLocaleString("en-US")} · $
                            {simulatedBalances.cash.toLocaleString("en-US")}
                          </span>
                        </div>
                        <div className="pt-1 border-t border-white/10 flex justify-between text-[#34D399] font-bold">
                          <span>Patrimonio Neto (${netWorthTotal.toLocaleString("en-US")}):</span>
                          <span>Δ = $0.00 PASS</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. Hardening P1: delete-account & WebCrypto */}
                {selectedFeature.previewType === "security" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0C0C0B] border border-white/10 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setSecSubTab("delete")}
                        className={`py-1.5 rounded-lg cursor-pointer inline-flex items-center justify-center gap-1 ${
                          secSubTab === "delete"
                            ? "bg-[#1C1C1A] text-[#E07A5F] font-bold border border-white/10"
                            : "text-[#B0ADA7]"
                        }`}
                      >
                        <Trash2 className="w-3 h-3" strokeWidth={1.75} />
                        <span>delete-account</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSecSubTab("crypto")}
                        className={`py-1.5 rounded-lg cursor-pointer inline-flex items-center justify-center gap-1 ${
                          secSubTab === "crypto"
                            ? "bg-[#1C1C1A] text-[#34D399] font-bold border border-white/10"
                            : "text-[#B0ADA7]"
                        }`}
                      >
                        <Lock className="w-3 h-3" strokeWidth={1.75} />
                        <span>AES-GCM 256</span>
                      </button>
                    </div>

                    {secSubTab === "delete" ? (
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5">
                          <div className="flex items-center justify-between text-[9px] text-[#B0ADA7]">
                            <span>supabase/functions/delete-account (v1)</span>
                            <span className="text-[#34D399]">verify_jwt: true</span>
                          </div>
                          {DELETE_STEPS.map((item, idx) => (
                            <button
                              key={item.step}
                              type="button"
                              onClick={() => setDeleteStepIdx(idx)}
                              className={`w-full text-left p-1.5 rounded-lg border text-[9px] cursor-pointer ${
                                deleteStepIdx === idx
                                  ? "bg-[#1C1C1A] border-[#34D399]/50 text-[#EDEDED]"
                                  : "bg-[#141413] border-white/5 text-[#B0ADA7]"
                              }`}
                            >
                              <span className="font-bold text-[#34D399] block">{item.step}</span>
                              <span>{item.detail}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={cryptoPlaintext}
                            onChange={(e) => setCryptoPlaintext(e.target.value)}
                            placeholder="Dato a cifrar"
                            className="flex-1 min-w-0 px-2.5 py-1 text-[11px] rounded-lg bg-[#0C0C0B] border border-white/15 text-[#EDEDED] placeholder-[#B0ADA7]/60 focus:outline-none focus:border-[#34D399]"
                          />
                          <button
                            type="button"
                            onClick={handleRunEncryption}
                            disabled={isEncrypting}
                            className="px-2.5 py-1 rounded-lg bg-[#34D399] hover:brightness-105 text-[#0C0C0B] font-bold text-[11px] flex items-center gap-1 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 shrink-0"
                          >
                            <Lock className="w-3 h-3" strokeWidth={2} />
                            <span>Cifrar</span>
                          </button>
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 text-[10px] space-y-1">
                          <span className="text-[#B0ADA7] block text-[9px]">PAYLOAD CIFRADO LOCAL:</span>
                          <div className="text-[#34D399] break-all tabular-nums font-mono">
                            {cryptoOutput || "Haz clic en 'Cifrar' para generar AES-GCM 256 bits en vivo."}
                          </div>
                        </div>

                        <div className="p-2 rounded-lg bg-[#0C0C0B] border border-white/10 text-[9px] text-[#B0ADA7] space-y-0.5">
                          <div>Importación Zod ≤ 10 MB + anti prototype pollution</div>
                          <div>cloudSync: upsert-then-prune · log-sanitizer PII</div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Modularización V2 & -23.56% Gzip */}
                {selectedFeature.previewType === "architecture" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0C0C0B] border border-white/10 text-[9px]">
                      {[
                        { id: "bundle", label: "Bundle Gzip" },
                        { id: "loc", label: "Líneas LOC" },
                        { id: "classic", label: "Retiro Classic" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setArchMetric(m.id as "bundle" | "loc" | "classic")}
                          className={`py-1.5 rounded-lg cursor-pointer ${
                            archMetric === m.id
                              ? "bg-[#1C1C1A] text-[#34D399] font-bold border border-white/10"
                              : "text-[#B0ADA7]"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2 text-[10px] tabular-nums">
                      {archMetric === "bundle" && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-[#B0ADA7]">Entry bundle gzip:</span>
                            <span className="text-[#34D399] font-bold">-23.56%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#B0ADA7]">JS total gzip:</span>
                            <span className="text-[#34D399] font-bold">-3.11%</span>
                          </div>
                          <div className="pt-1.5 border-t border-white/10 text-[9px] text-[#B0ADA7]">
                            SEC-021 / F9-E: visualizer fuera de dist/ (solo ANALYZE=true). PDF 1.4 en
                            chunk dinámico aislado.
                          </div>
                        </>
                      )}
                      {archMetric === "loc" && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-[#B0ADA7]">Máximo global (v2.3 → v2.4):</span>
                            <span className="text-[#34D399] font-bold">1,822 → 775 LOC</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#B0ADA7]">Archivos &gt; 800 LOC:</span>
                            <span className="text-[#34D399] font-bold">0 / 304</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#B0ADA7]">Archivos ≤ 400 LOC:</span>
                            <span className="text-[#60A5FA] font-bold">92.43%</span>
                          </div>
                        </>
                      )}
                      {archMetric === "classic" && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-[#B0ADA7]">Vistas Classic:</span>
                            <span className="text-[#E07A5F] font-bold">Retiradas (V2 único)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#B0ADA7]">Migración automática:</span>
                            <span className="text-[#34D399] font-bold">Schema v5 → v6 → v7</span>
                          </div>
                          <div className="pt-1.5 border-t border-white/10 text-[9px] text-[#B0ADA7]">
                            Consolidación completa sobre arquitectura Warm Editorial Wealth.
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* 6. Audit Gate 100/100 & Cobertura */}
                {selectedFeature.previewType === "quality" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0C0C0B] border border-white/10 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setQaView("gates")}
                        className={`py-1.5 rounded-lg cursor-pointer ${
                          qaView === "gates"
                            ? "bg-[#1C1C1A] text-[#34D399] font-bold border border-white/10"
                            : "text-[#B0ADA7]"
                        }`}
                      >
                        audit:gate 100/100
                      </button>
                      <button
                        type="button"
                        onClick={() => setQaView("coverage")}
                        className={`py-1.5 rounded-lg cursor-pointer ${
                          qaView === "coverage"
                            ? "bg-[#1C1C1A] text-[#60A5FA] font-bold border border-white/10"
                            : "text-[#B0ADA7]"
                        }`}
                      >
                        Cobertura (+6.6%)
                      </button>
                    </div>

                    {qaView === "gates" ? (
                      <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5 text-[9px]">
                        <div className="flex justify-between items-center pb-1 border-b border-white/10">
                          <span className="text-[#EDEDED] font-semibold">npm run audit:gate</span>
                          <span className="text-[#34D399] font-bold">100 / 100 PTS</span>
                        </div>
                        {AUDIT_GATES.map((g) => (
                          <div key={g.id} className="flex items-center justify-between gap-2">
                            <span className="text-[#B0ADA7] truncate">
                              <strong className="text-[#EDEDED]">{g.id}:</strong> {g.label}
                            </span>
                            <span className="text-[#34D399] font-bold shrink-0">{g.status}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2 text-[9px] tabular-nums">
                        {[
                          { label: "Statements", val: "61.99%", delta: "+6.62%", w: "62%" },
                          { label: "Branches", val: "54.56%", delta: "+6.39%", w: "55%" },
                          { label: "Functions", val: "58.21%", delta: "+6.70%", w: "58%" },
                          { label: "Lines", val: "64.77%", delta: "+6.26%", w: "65%" },
                        ].map((row) => (
                          <div key={row.label} className="space-y-0.5">
                            <div className="flex justify-between">
                              <span className="text-[#B0ADA7]">{row.label}</span>
                              <span>
                                <strong className="text-[#EDEDED]">{row.val}</strong>{" "}
                                <span className="text-[#34D399]">({row.delta})</span>
                              </span>
                            </div>
                            <div className="h-1 bg-[#1C1C1A] rounded-full overflow-hidden">
                              <div className="h-full bg-[#60A5FA] rounded-full" style={{ width: row.w }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 7. Android 20400 & MCP v2 */}
                {selectedFeature.previewType === "native-mcp" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0C0C0B] border border-white/10 text-[10px]">
                      <button
                        type="button"
                        onClick={() => setPlatformMode("android")}
                        className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg cursor-pointer ${
                          platformMode === "android"
                            ? "bg-[#1C1C1A] text-[#34D399] font-semibold border border-white/10"
                            : "text-[#B0ADA7] hover:text-[#EDEDED]"
                        }`}
                      >
                        <Smartphone className="w-3 h-3" strokeWidth={1.75} />
                        <span>Android 20400</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlatformMode("mcp")}
                        className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg cursor-pointer ${
                          platformMode === "mcp"
                            ? "bg-[#1C1C1A] text-[#60A5FA] font-semibold border border-white/10"
                            : "text-[#B0ADA7] hover:text-[#EDEDED]"
                        }`}
                      >
                        <Bot className="w-3 h-3" strokeWidth={1.75} />
                        <span>MCP v2</span>
                      </button>
                    </div>

                    {platformMode === "android" ? (
                      <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#34D399] font-semibold">
                            financemate.apk v{APP_VERSION}
                          </span>
                          <span className="text-[#B0ADA7] tabular-nums">{APK_SIZE_LABEL}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 text-[9px]">
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            versionCode <strong className="text-[#EDEDED]">20400</strong>
                          </span>
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            targetSdk <strong className="text-[#EDEDED]">37</strong>
                          </span>
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            Capacitor <strong className="text-[#EDEDED]">9 (7 plugins)</strong>
                          </span>
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            minSdk <strong className="text-[#EDEDED]">26 (8.0+)</strong>
                          </span>
                        </div>
                        <p className="text-[9px] text-[#B0ADA7] leading-relaxed">
                          SHA-256: <span className="tabular-nums text-[#EDEDED]">{APK_SHA256_SHORT}</span>
                          <br />
                          FileProvider F8-B restringido a cache/exports/.
                        </p>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#EDEDED]">
                            {readOnlyMcp ? (
                              <Eye className="w-3.5 h-3.5 text-[#34D399]" strokeWidth={1.75} />
                            ) : (
                              <KeyRound className="w-3.5 h-3.5 text-[#E07A5F]" strokeWidth={1.75} />
                            )}
                            <span>OAuth 2.1 + PKCE</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setReadOnlyMcp((prev) => !prev)}
                            className={`px-2 py-0.5 rounded border text-[9px] font-bold cursor-pointer ${
                              readOnlyMcp
                                ? "bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399]"
                                : "bg-[#E07A5F]/15 border-[#E07A5F]/40 text-[#E07A5F]"
                            }`}
                          >
                            {readOnlyMcp ? "12 LECTURA" : "31 TOOLS"}
                          </button>
                        </div>
                        <div className="text-[9px] text-[#B0ADA7] space-y-1">
                          <div>Scopes: {readOnlyMcp ? "6/12 mcp:read:*" : "12 (incl. mcp:write:accounts)"}</div>
                          <div>5 recursos · 3 prompts · 2FA AAL2 · Kill Switch</div>
                          <div className="text-[#E07A5F]">
                            Excluido: receipts, perfil, 2FA, sesiones y delete-account.
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-4 text-center">
                <a
                  href="https://financepal-web.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#34D399] hover:underline underline-offset-4 transition-colors font-sans"
                >
                  <Globe className="w-3 h-3" strokeWidth={1.75} />
                  <span>Probar esta edición en vivo en la Web App</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground font-mono flex items-center gap-2 flex-wrap">
              <span>
                Lanzamiento público:{" "}
                <a
                  href={RELEASE_TAG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground font-bold hover:underline"
                >
                  v{APP_VERSION}
                </a>
              </span>
              <span>·</span>
              <span className="tabular-nums">{APK_SIZE_LABEL}</span>
              <span>·</span>
              <a
                href={SECURITY_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                SECURITY.md
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <a
                href="https://financepal-web.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-4 py-2.5 text-xs sm:text-sm"
              >
                <ExternalLink className="w-4 h-4 text-primary" strokeWidth={1.75} />
                <span>Abrir Web App</span>
              </a>
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-primary px-5 py-2.5 text-xs sm:text-sm"
              >
                <Download className="w-4 h-4" strokeWidth={2} />
                <span>Descargar APK v{APP_VERSION}</span>
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
