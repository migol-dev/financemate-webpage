"use client";

import React, { useRef, useState } from "react";
import {
  Download,
  ArrowUpRight,
  Sparkles,
  Eye,
  EyeOff,
  Check,
  PieChart,
  Landmark,
  Wallet,
  Coins,
  Bot,
  Power,
  FileSpreadsheet,
  FileText,
  SlidersHorizontal,
  AlertTriangle,
  Plus,
  RotateCcw,
} from "lucide-react";
import { EditorialHighlight, ScrollParallaxStage } from "@/components/editorial-motion";
import { openReleaseModal, prefetchReleaseModal } from "@/components/release-announcement";
import { useDeviceContext } from "@/hooks/use-device-context";

type LedgerMode = "resumen" | "presupuestos" | "cuentas" | "reportes";

const LEDGER_TABS: ReadonlyArray<{
  id: LedgerMode;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  { id: "resumen", label: "Resumen", icon: Sparkles },
  { id: "presupuestos", label: "Límites", icon: SlidersHorizontal },
  { id: "cuentas", label: "Cuentas", icon: PieChart },
  { id: "reportes", label: "PDF e IA", icon: FileText },
];

const ACCOUNT_SLICES = [
  {
    id: "banco",
    label: "Banco Principal",
    rule: "Tarjeta y transferencias",
    amount: "$62,400.00",
    pct: 50.1,
    colorVar: "hsl(var(--semantic-income))",
    dotClass: "bg-editorial-emerald",
    textClass: "text-editorial-emerald",
    icon: Landmark,
  },
  {
    id: "reserva",
    label: "Ahorro Digital",
    rule: "Reserva separada",
    amount: "$49,700.00",
    pct: 39.9,
    colorVar: "hsl(var(--semantic-invest))",
    dotClass: "bg-editorial-cobalt",
    textClass: "text-editorial-cobalt",
    icon: Wallet,
  },
  {
    id: "efectivo",
    label: "Efectivo en Mano",
    rule: "Billetes y monedas",
    amount: "$12,490.00",
    pct: 10.0,
    colorVar: "hsl(var(--semantic-warning))",
    dotClass: "bg-editorial-amber",
    textClass: "text-editorial-amber",
    icon: Coins,
  },
] as const;

const currencyFormatter = new Intl.NumberFormat("es-MX", {
  maximumFractionDigits: 0,
});

export function Hero({ version }: { version: string }) {
  const { device } = useDeviceContext();
  const [ledgerMode, setLedgerMode] = useState<LedgerMode>("resumen");
  const [privacyMask, setPrivacyMask] = useState(false);
  const [activeSliceId, setActiveSliceId] = useState<string>("banco");
  const [extraFoodSpend, setExtraFoodSpend] = useState(0);
  const [reportTab, setReportTab] = useState<"export" | "ai">("export");
  const [hideExportAmounts, setHideExportAmounts] = useState(false);
  const [aiReadOnly, setAiReadOnly] = useState(true);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [activeAiClient, setActiveAiClient] = useState<"Claude" | "ChatGPT" | "Gemini">("Claude");

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeSlice =
    ACCOUNT_SLICES.find((slice) => slice.id === activeSliceId) ?? ACCOUNT_SLICES[0];

  const foodLimit = 3200;
  const foodSpent = 2450 + extraFoodSpend;
  const foodPct = Math.round((foodSpent / foodLimit) * 100);
  const foodStatus =
    foodPct >= 100 ? "exceeded" : foodPct >= 80 ? "warning" : "ok";

  const formatMoney = (val: number) => `$${currencyFormatter.format(val)}`;

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % LEDGER_TABS.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + LEDGER_TABS.length) % LEDGER_TABS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = LEDGER_TABS.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setLedgerMode(LEDGER_TABS[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const preferPwa = device === "ios" || device === "desktop";

  return (
    <section id="top" className="scroll-mt-20 relative pt-8 pb-14 lg:pt-14 lg:pb-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
          {/* Columna Principal (7 Columnas en Desktop) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="fp-hero-enter inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs font-mono text-muted-foreground">
              <span className="text-primary font-semibold">Gratis y sin anuncios</span>
              <span aria-hidden="true">·</span>
              <span>Funciona sin internet</span>
            </div>

            <h1 className="font-display-v2 font-bold text-fluid-hero text-foreground tracking-[-0.035em] leading-[1.04] text-balance">
              <span className="block text-xs sm:text-sm font-mono font-semibold uppercase tracking-[0.14em] text-primary mb-3">
                <span translate="no">Finance Pal</span> · Finanzas personales gratis y privadas
              </span>
              Ordena tu dinero con{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                claridad y calma
              </EditorialHighlight>
              , siempre en tu dispositivo.
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg max-w-[60ch] leading-relaxed text-pretty font-sans">
              Anota gastos en segundos, pon límites mensuales con alertas, ahorra para tus metas,
              lleva el control de tus deudas y descarga reportes listos en PDF o Excel. Sin conectar
              tus bancos, sin publicidad y gratis para siempre.
            </p>

            {/* Máximo 2 acciones principales adaptadas al dispositivo + enlace discreto a novedades */}
            <div className="fp-hero-enter-delay-1 space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#descarga"
                  className={
                    preferPwa
                      ? "btn-ghost sm:order-2 justify-center text-sm sm:text-base font-semibold"
                      : "btn-primary sm:order-1 justify-center text-sm sm:text-base font-semibold group"
                  }
                >
                  <span>Descargar para Android v{version}</span>
                  <Download
                    aria-hidden="true"
                    className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>

                <a
                  href="https://financepal-web.vercel.app"
                  rel="noopener noreferrer"
                  target="_blank"
                  className={
                    preferPwa
                      ? "btn-primary sm:order-1 justify-center text-sm sm:text-base font-semibold group"
                      : "btn-ghost sm:order-2 justify-center text-sm sm:text-base font-semibold group"
                  }
                >
                  <span>Usar en el navegador (Web)</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="font-mono">
                  {device === "android"
                    ? "Recomendado para tu Android: app ligera de 2.3 MB sin internet."
                    : device === "ios"
                    ? "En iPhone o iPad abre al instante como Web App sin instalar APK."
                    : "En computadora abre directo en tu navegador o baja el APK para Android."}
                </span>
                <button
                  type="button"
                  onClick={() => openReleaseModal()}
                  onMouseEnter={() => prefetchReleaseModal()}
                  onFocus={() => prefetchReleaseModal()}
                  onTouchStart={() => prefetchReleaseModal()}
                  className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[32px] px-1 text-xs font-semibold text-primary hover:underline underline-offset-4 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Sparkles className="w-3.5 h-3.5 text-editorial-amber shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Qué hay de nuevo en v{version}</span>
                </button>
              </div>
            </div>

            {/* 4 indicadores escaneables: 2 cols móvil, 4 cols desde tablet md: */}
            <div className="fp-hero-enter-delay-2 pt-6 mt-2 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: "Costo", value: "$0", sub: "Gratis y sin anuncios" },
                { label: "Sin internet", value: "100% Offline", sub: "Incluso en modo avión" },
                { label: "Reportes", value: "PDF y Excel", sub: "Listos en un toque" },
                { label: "Privacidad", value: "Solo tuyo", sub: "Sin conectar bancos" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1 min-w-0">
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block truncate">
                    {stat.label}
                  </span>
                  <div className="font-mono-tabular font-bold text-lg sm:text-xl lg:text-2xl text-foreground">
                    {stat.value}
                  </div>
                  <span className="text-xs text-muted-foreground block">{stat.sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Columna de Vista Previa Interactiva (5 Columnas Desktop, estructurada en Tablet y Móvil) */}
          <ScrollParallaxStage intensity={16} className="lg:col-span-5">
            <div className="rounded-2xl bg-card border border-border p-4 sm:p-6 editorial-surface space-y-4 sm:space-y-5">
              {/* Cabecera */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold block">
                    Vista previa interactiva
                  </span>
                  <h2 className="font-display font-bold text-base sm:text-lg text-foreground tracking-tight">
                    Tu mes en <span translate="no">Finance Pal</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyMask((p) => !p)}
                  aria-pressed={privacyMask}
                  aria-label={privacyMask ? "Mostrar importes" : "Ocultar importes (Modo discreto)"}
                  className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[36px] px-3 py-1.5 rounded-xl bg-muted border border-border text-xs font-mono text-foreground hover:border-primary/40 tactile-press cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {privacyMask ? (
                    <EyeOff className="w-3.5 h-3.5 text-editorial-amber shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Eye className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{privacyMask ? "Oculto" : "Modo discreto"}</span>
                </button>
              </div>

              {/* Selector de 4 vistas: 2x2 en móvil estrecho (<640px) para evitar truncamiento, 4 cols desde sm: */}
              <div
                role="tablist"
                aria-label="Vistas de ejemplo de Finance Pal"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-xl bg-muted border border-border text-xs font-medium"
              >
                {LEDGER_TABS.map((tab, idx) => {
                  const Icon = tab.icon;
                  const active = ledgerMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`hero-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`hero-panel-${tab.id}`}
                      tabIndex={active ? 0 : -1}
                      onClick={() => setLedgerMode(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] lg:min-h-[36px] py-2 px-2.5 rounded-lg tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        active
                          ? "bg-card text-foreground font-semibold shadow-sm border border-border"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={active ? 2 : 1.5} aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* 1. Resumen */}
              {ledgerMode === "resumen" && (
                <div
                  id="hero-panel-resumen"
                  role="tabpanel"
                  aria-labelledby="hero-tab-resumen"
                  className="space-y-4"
                >
                  <div className="pb-4 border-b border-border flex flex-wrap items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block">
                        Dinero disponible total
                      </span>
                      <div className="font-display font-bold text-2xl sm:text-4xl text-foreground font-mono-tabular tracking-tight mt-1">
                        {privacyMask ? "••••••••" : "$124,590.00"}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted text-editorial-emerald text-xs font-mono-tabular font-semibold border border-border shrink-0">
                      ↑ +14.2%
                    </span>
                  </div>

                  <div className="divide-y divide-border text-xs sm:text-sm">
                    <div className="py-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-editorial-emerald shrink-0" aria-hidden="true" />
                        <span className="font-medium text-foreground truncate">Ingresos del mes</span>
                      </div>
                      <span className="font-mono-tabular font-semibold text-editorial-emerald shrink-0 text-right">
                        {privacyMask ? "••••••" : "+$48,200.00"}
                      </span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-editorial-terracotta shrink-0" aria-hidden="true" />
                        <span className="font-medium text-foreground truncate">Gastos del mes</span>
                      </div>
                      <span className="font-mono-tabular font-semibold text-editorial-terracotta shrink-0 text-right">
                        {privacyMask ? "••••••" : "-$16,410.00"}
                      </span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-editorial-cobalt shrink-0" aria-hidden="true" />
                        <span className="font-medium text-foreground truncate">Ahorro y reservas</span>
                      </div>
                      <span className="font-mono-tabular font-semibold text-editorial-cobalt shrink-0 text-right">
                        {privacyMask ? "••••••" : "$92,800.00"}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-muted-foreground">
                      <span>Porcentaje ahorrado este mes</span>
                      <span className="text-foreground font-semibold tabular-nums">65.9%</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden p-0.5 border border-border">
                      <div className="h-full rounded-full bg-primary spring-bar w-[66%]" />
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Presupuestos Mensuales */}
              {ledgerMode === "presupuestos" && (
                <div
                  id="hero-panel-presupuestos"
                  role="tabpanel"
                  aria-labelledby="hero-tab-presupuestos"
                  className="space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border text-xs font-mono text-muted-foreground">
                    <span>PRESUPUESTOS · v{version}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      {extraFoodSpend > 0 && (
                        <button
                          type="button"
                          onClick={() => setExtraFoodSpend(0)}
                          aria-label="Reiniciar simulación de gasto"
                          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] lg:min-h-[32px] lg:min-w-[32px] px-2.5 rounded-lg bg-muted border border-border text-xs text-muted-foreground hover:text-foreground cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setExtraFoodSpend((v) => Math.min(v + 150, 900))}
                        className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[32px] px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                        <span>Probar gasto $150</span>
                      </button>
                    </div>
                  </div>

                  {/* Categoría interactiva: Alimentación */}
                  <div className="p-3.5 rounded-xl bg-muted/60 border border-border space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-foreground">Alimentación</span>
                      <span
                        className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border border-border bg-card ${
                          foodStatus === "exceeded"
                            ? "text-editorial-terracotta"
                            : foodStatus === "warning"
                            ? "text-editorial-amber"
                            : "text-editorial-emerald"
                        }`}
                      >
                        {foodStatus === "exceeded"
                          ? `${foodPct}% · Límite superado`
                          : foodStatus === "warning"
                          ? `${foodPct}% · Aviso al 80%`
                          : `${foodPct}% · En orden`}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-card overflow-hidden border border-border">
                      <div
                        className={`h-full rounded-full spring-bar ${
                          foodStatus === "exceeded"
                            ? "bg-editorial-terracotta"
                            : foodStatus === "warning"
                            ? "bg-editorial-amber"
                            : "bg-editorial-emerald"
                        }`}
                        style={{ width: `${Math.min(foodPct, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs font-mono-tabular text-muted-foreground">
                      <span>Gastado: {privacyMask ? "••••" : formatMoney(foodSpent)}</span>
                      <span>Límite: {privacyMask ? "••••" : formatMoney(foodLimit)}</span>
                    </div>

                    {foodStatus !== "ok" && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`mt-1 px-3 py-2 rounded-lg border text-xs flex items-center gap-2 ${
                          foodStatus === "exceeded"
                            ? "bg-card border-editorial-terracotta/40 text-editorial-terracotta"
                            : "bg-card border-editorial-amber/40 text-editorial-amber"
                        }`}
                      >
                        <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>
                          {foodStatus === "exceeded"
                            ? "La app te avisa antes de guardar que ya pasaste tu límite."
                            : "Alerta preventiva: superaste el 80% de tu límite mensual."}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Otras 2 categorías fijas de referencia */}
                  <div className="divide-y divide-border">
                    {[
                      { name: "Salidas y ocio", spent: "$1,260", limit: "$1,500", pct: 84, bar: "bg-editorial-amber", text: "text-editorial-amber", label: "84% · Cerca del límite" },
                      { name: "Transporte", spent: "$780", limit: "$1,400", pct: 56, bar: "bg-editorial-emerald", text: "text-editorial-emerald", label: "56% · En orden" },
                    ].map((row) => (
                      <div key={row.name} className="py-2.5 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-foreground">{row.name}</span>
                          <span className={`font-mono-tabular text-xs font-semibold ${row.text}`}>
                            {privacyMask ? "••••" : `${row.spent} / ${row.limit}`} · {row.label}
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                          <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Cuentas */}
              {ledgerMode === "cuentas" && (
                <div
                  id="hero-panel-cuentas"
                  role="tabpanel"
                  aria-labelledby="hero-tab-cuentas"
                  className="space-y-3 text-xs"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-muted-foreground pb-2 border-b border-border">
                    <span className="truncate">REPARTO DE TU DINERO</span>
                    <span className="text-primary font-semibold tabular-nums shrink-0">100% total</span>
                  </div>

                  <div className="flex items-center gap-4 p-3.5 rounded-xl bg-muted/60 border border-border">
                    <div className="relative w-24 h-24 shrink-0" aria-hidden="true">
                      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                        <circle
                          cx="50"
                          cy="50"
                          r="36"
                          fill="none"
                          stroke="hsl(var(--border))"
                          strokeWidth="10"
                        />
                        {ACCOUNT_SLICES.reduce<{ elements: React.ReactNode[]; offset: number }>(
                          (acc, slice) => {
                            const isActive = slice.id === activeSlice.id;
                            const dashLen = Math.max(slice.pct - 1.5, 1);
                            acc.elements.push(
                              <circle
                                key={slice.id}
                                cx="50"
                                cy="50"
                                r="36"
                                fill="none"
                                pathLength={100}
                                stroke={slice.colorVar}
                                strokeWidth={isActive ? 13 : 10}
                                strokeLinecap="butt"
                                strokeDasharray={`${dashLen} ${100 - dashLen}`}
                                strokeDashoffset={-acc.offset}
                                className="transition-[stroke-width,opacity] duration-200"
                                opacity={isActive ? 1 : 0.65}
                              />
                            );
                            return { elements: acc.elements, offset: acc.offset + slice.pct };
                          },
                          { elements: [], offset: 0 }
                        ).elements}
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                        <span className="font-mono-tabular font-bold text-sm text-foreground">
                          {activeSlice.pct.toFixed(1)}%
                        </span>
                        <span className="text-[11px] font-mono text-muted-foreground uppercase">
                          Total
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block">
                        Cuenta elegida
                      </span>
                      <div className={`font-semibold text-sm truncate ${activeSlice.textClass}`}>
                        {activeSlice.label}
                      </div>
                      <div className="font-mono-tabular font-bold text-base text-foreground">
                        {privacyMask ? "••••••" : activeSlice.amount}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {activeSlice.rule}
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-border" role="group" aria-label="Seleccionar cuenta para ver detalle">
                    {ACCOUNT_SLICES.map((slice) => {
                      const SliceIcon = slice.icon;
                      const isActive = slice.id === activeSlice.id;
                      return (
                        <button
                          key={slice.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveSliceId(slice.id)}
                          className={`w-full min-h-[44px] py-2 px-2.5 flex items-center justify-between gap-2 text-left rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isActive ? "bg-muted/80" : "hover:bg-muted/40"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${slice.dotClass}`} aria-hidden="true" />
                            <SliceIcon className="w-4 h-4 text-muted-foreground shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <span className="font-medium text-foreground truncate">{slice.label}</span>
                          </div>
                          <div className="flex items-center gap-2.5 font-mono-tabular shrink-0">
                            <span className="text-muted-foreground text-xs">{slice.pct.toFixed(1)}%</span>
                            <span className="font-semibold text-foreground">
                              {privacyMask ? "••••••" : slice.amount}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs text-muted-foreground pt-1">
                    Si mueves dinero entre tus propias cuentas, tu total real se mantiene intacto.
                  </p>
                </div>
              )}

              {/* 4. Reportes PDF/Excel y Asistente IA opcional */}
              {ledgerMode === "reportes" && (
                <div
                  id="hero-panel-reportes"
                  role="tabpanel"
                  aria-labelledby="hero-tab-reportes"
                  className="space-y-3 text-xs"
                >
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-muted border border-border text-xs font-medium" role="group" aria-label="Modo de reporte o asistente">
                    <button
                      type="button"
                      aria-pressed={reportTab === "export"}
                      onClick={() => setReportTab("export")}
                      className={`min-h-[44px] lg:min-h-[36px] py-1.5 px-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        reportTab === "export"
                          ? "bg-card text-foreground font-semibold border border-border shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <FileSpreadsheet className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>PDF y Excel</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={reportTab === "ai"}
                      onClick={() => setReportTab("ai")}
                      className={`min-h-[44px] lg:min-h-[36px] py-1.5 px-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        reportTab === "ai"
                          ? "bg-card text-foreground font-semibold border border-border shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Bot className="w-4 h-4 text-editorial-cobalt shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>Asistente IA</span>
                    </button>
                  </div>

                  {reportTab === "export" ? (
                    <div className="p-3.5 rounded-xl bg-muted/60 border border-border space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-semibold text-sm text-foreground block">
                            Reporte mensual listo para compartir
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Descarga en PDF limpio o tabla para Excel
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-pressed={hideExportAmounts}
                          onClick={() => setHideExportAmounts((v) => !v)}
                          className={`min-h-[44px] lg:min-h-[32px] px-3 py-1 rounded-lg border text-xs font-mono cursor-pointer tactile-press shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            hideExportAmounts
                              ? "bg-card border-editorial-amber/50 text-editorial-amber font-semibold"
                              : "bg-card border-border text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {hideExportAmounts ? "Montos ocultos" : "Ocultar montos"}
                        </button>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-border text-xs">
                        {[
                          { label: "Resumen de ingresos y gastos", val: hideExportAmounts ? "••••" : "+$31,790" },
                          { label: "Presupuestos vs. gasto real", val: hideExportAmounts ? "••••" : "85% usado" },
                          { label: "Gastos por categoría", val: "15 categorías" },
                          { label: "Principales movimientos", val: "Sin traspasos" },
                        ].map((row) => (
                          <div key={row.label} className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-foreground min-w-0">
                              <Check className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={2} aria-hidden="true" />
                              <span className="truncate">{row.label}</span>
                            </span>
                            <span className="font-mono-tabular text-muted-foreground shrink-0">{row.val}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-1 text-xs font-mono">
                        <span className="px-2.5 py-1 rounded-md bg-card border border-border text-primary font-semibold">
                          PDF Mensual
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-card border border-border text-foreground font-semibold">
                          Excel (CSV)
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-muted/60 border border-border space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-foreground">Conexión opcional con tu IA</span>
                        <button
                          type="button"
                          aria-pressed={aiEnabled}
                          onClick={() => setAiEnabled((prev) => !prev)}
                          className={`inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[32px] px-3 py-1 rounded-lg border text-xs font-semibold cursor-pointer tactile-press shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            aiEnabled
                              ? "bg-card border-border text-editorial-emerald"
                              : "bg-card border-border text-editorial-terracotta"
                          }`}
                        >
                          <Power className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>{aiEnabled ? "Activado" : "Apagado"}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-2 font-mono text-xs" role="group" aria-label="Elegir asistente de IA">
                        {(["Claude", "ChatGPT", "Gemini"] as const).map((client) => (
                          <button
                            key={client}
                            type="button"
                            aria-pressed={activeAiClient === client}
                            onClick={() => setActiveAiClient(client)}
                            className={`min-h-[44px] lg:min-h-[34px] py-1.5 px-2 rounded-lg border text-center cursor-pointer tactile-press truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                              activeAiClient === client
                                ? "bg-card text-foreground border-primary font-semibold"
                                : "bg-card/60 text-muted-foreground border-border hover:text-foreground"
                            }`}
                          >
                            {client}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
                        <div className="min-w-0 flex-1">
                          <span className="font-medium text-foreground block">
                            Permiso para {activeAiClient}
                          </span>
                          <span className="text-xs text-muted-foreground block">
                            {aiEnabled
                              ? aiReadOnly
                                ? "Solo puede responder preguntas sobre tus gastos."
                                : "Puede ayudarte a anotar movimientos si tú lo autorizas."
                              : "Desconectado con un toque."}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-pressed={!aiReadOnly}
                          onClick={() => setAiReadOnly((prev) => !prev)}
                          className="min-h-[44px] lg:min-h-[34px] px-3 py-1.5 rounded-lg bg-card border border-border text-xs font-semibold text-primary cursor-pointer tactile-press shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {aiReadOnly ? "Solo lectura" : "Puede anotar"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Pie de la vista previa */}
              <div className="pt-3 border-t border-border flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-primary" strokeWidth={2} aria-hidden="true" />
                  <span>Gratis · Sin anuncios · Sin internet</span>
                </span>
                <span className="tabular-nums">v{version}</span>
              </div>
            </div>
          </ScrollParallaxStage>
        </div>
      </div>
    </section>
  );
}
