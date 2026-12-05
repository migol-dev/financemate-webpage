"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Sparkles,
  X,
  Download,
  ExternalLink,
  ShieldCheck,
  Bot,
  Trash2,
  Filter,
  Command,
  Check,
  Lock,
  Plus,
  ChevronLeft,
  ChevronRight,
  Eye,
  KeyRound,
  Landmark,
  Wallet,
  Coins,
  CreditCard,
  Smartphone,
  RotateCcw,
  FolderKanban,
  Image as ImageIcon,
  Link2,
  AlertTriangle,
  Bug,
  Globe,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  APP_VERSION,
  APK_DOWNLOAD_URL,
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
  previewType: "mcp" | "goals" | "oauth" | "vulns" | "native" | "filter" | "security";
}

const RELEASE_FEATURES: ReleaseFeature[] = [
  {
    id: "mcp",
    icon: Bot,
    shortTitle: "MCP v2 · 31 Tools",
    badge: `MCP v2 · ${APP_VERSION}`,
    title: "MCP v2: 31 Herramientas, 5 Recursos y 12 Scopes",
    subtitle: "Servidor remoto Model Context Protocol con OAuth 2.1 + PKCE y lectura de hasta 365 días",
    description:
      "La edición v2.3.0 amplía el conector de 18 a 31 herramientas: 12 de lectura y 19 de escritura. Suma el recurso financepal://catalogs/reference, el alcance mcp:write:accounts y listado/restauración de papelera (list_trash, restore_trash_item), siempre bajo consentimiento explícito en /oauth/consent.",
    bullets: [
      "12 herramientas de lectura y 19 de escritura (31 en total), 5 recursos y 3 prompts en español sobre OAuth 2.1 + PKCE (S256).",
      "12 scopes OAuth 2.1, incluido mcp:write:accounts para crear y editar cuentas con datos bancarios de referencia; la eliminación de cuentas permanece bloqueada.",
      "Ventana de movimiento ampliada a 365 días (máx. 50 filas por llamada) y nuevos list_trash / restore_trash_item para la papelera.",
      "Fuera de alcance por diseño: comprobantes privados (receipt_url), correo/perfil, contraseñas, 2FA, sesiones, suscripciones push, purga definitiva y borrado de cuentas.",
    ],
    metricLabel: "Capacidades MCP v2",
    metricValue: "31 Tools · 5 Rec · 3 Prompts",
    previewType: "mcp",
  },
  {
    id: "goals",
    icon: FolderKanban,
    shortTitle: "Metas + URL Segura",
    badge: "Metas Enriquecidas",
    title: "Descripción Buscable, 20 Niveles e Imágenes HTTPS Seguras",
    subtitle: "description de hasta 2,000 caracteres, carpetas anidadas con anti-ciclos y url-safety.ts",
    description:
      "Las metas incorporan un campo description persistente y buscable de hasta 2,000 caracteres. Las carpetas admiten hasta 20 niveles de anidación con validación anti-ciclos, y las imágenes externas solo se aceptan por HTTPS tras validarse contra SSRF/XSS.",
    bullets: [
      "Campo description persistente de hasta 2,000 caracteres, integrado en la búsqueda global de metas.",
      "Carpetas anidadas hasta 20 niveles con validación anti-ciclos y reordenamiento Drag & Drop.",
      "Imágenes externas HTTPS verificadas por url-safety.ts, renderizadas con referrerPolicy=\"no-referrer\" y fallback vectorial.",
      "Los destinos privados, loopback, protocolos no HTTPS y payloads XSS se bloquean antes de renderizar.",
    ],
    metricLabel: "Endurecimiento de metas",
    metricValue: "2,000 car · 20 Niveles",
    previewType: "goals",
  },
  {
    id: "oauth",
    icon: KeyRound,
    shortTitle: "OAuth · Zod 4",
    badge: "Gobernanza OAuth",
    title: "12 Scopes, Zod 4 Strict y Papelera de 30 Días",
    subtitle: "Rotación de refresh tokens con gracia atómica de 120 s y TTL de 90 días",
    description:
      "La validación migra a Zod 4.6.7 con .strict() y límites explícitos en arrays OAuth (scopes, redirect_uris y recursos). La rotación de refresh tokens incorpora una ventana de gracia atómica de 120 s, TTL de 90 días y revocación completa ante reuso.",
    bullets: [
      "Zod 4.6.7 con .strict(): cualquier propiedad desconocida en el payload OAuth se rechaza de inmediato.",
      "Límites explícitos en arrays de scopes, redirect_uris y resources para evitar solicitudes sobredimensionadas.",
      "Refresh tokens con TTL de 90 días y gracia atómica de 120 s; el reuso detectado revoca toda la concesión.",
      "Ciclo de papelera prepare_soft_delete → confirm_soft_delete → restore_trash_item, ahora con carpetas de metas (goal_folders).",
    ],
    metricLabel: "Ciclo seguro",
    metricValue: "12 Scopes · Gracia 120 s",
    previewType: "oauth",
  },
  {
    id: "vulns",
    icon: ShieldCheck,
    shortTitle: "0 Vulnerabilidades",
    badge: "Auditoría Continua",
    title: "De 30 Alertas Dependabot a 0 Vulnerabilidades",
    subtitle: "npm audit limpio tras actualizar cross-spawn, undici, react-router, zod, vitest y tar",
    description:
      "La remediación por fases cerró las 30 alertas de Dependabot. El árbol de dependencias migró a React Router 7, Zod 4.6.7, Vitest 5 y tar 8, con parches de cross-spawn y undici, hasta alcanzar 0 vulnerabilidades en npm audit.",
    bullets: [
      "Cierre de las 30 alertas de Dependabot y de npm audit con 0 vulnerabilidades conocidas.",
      "Migración a Zod 4.6.7, React Router 7, Vitest 5 y tar 8, además de parches de cross-spawn y undici.",
      "Límites explícitos y .strict() en OAuth como defensa adicional tras la actualización de dependencias.",
      "Auditoría reproducible en CI y política pública SECURITY.md para reporte responsable.",
    ],
    metricLabel: "Auditoría de dependencias",
    metricValue: "0 Vulnerabilidades",
    previewType: "vulns",
  },
  {
    id: "native",
    icon: Smartphone,
    shortTitle: "Capacitor 9",
    badge: "Nativo Android",
    title: "Capacitor 9, Gradle 9.6.0 y Edge-to-Edge en SDK 37",
    subtitle: "Android 8.0 (API 26) a Android 16 con targetSdk 37",
    description:
      "La base nativa sube a Capacitor 9, Gradle 9.6.0 y AGP 9.5.3. Con compileSdk y targetSdk 37 y minSdk 26, Finance Pal opera desde Android 8.0 hasta Android 16 con Edge-to-Edge. El versionCode nativo corregido es 20300.",
    bullets: [
      "Capacitor 9, Gradle 9.6.0 y AGP 9.5.3 con compileSdk/targetSdk 37 y minSdk 26.",
      "Edge-to-Edge en Android 15/16 y compatibilidad completa desde Android 8.0 (API 26).",
      "versionCode nativo 20300 corregido para evitar avisos repetidos de actualización desde v2.2.0.",
      `APK oficial financemate.apk de ${APK_SIZE_LABEL} con SHA-256 ${APK_SHA256_SHORT}.`,
    ],
    metricLabel: "Binario oficial",
    metricValue: `${APK_SIZE_LABEL} · SDK 37`,
    previewType: "native",
  },
  {
    id: "filter",
    icon: Filter,
    shortTitle: "Filtro & Cmd+K",
    badge: "UX Movimientos",
    title: "Filtro Contextual de Cuentas y Command Palette Cmd+K",
    subtitle: "Selector por método de pago y atajos ESC, +, T y Alt+D",
    description:
      "El registro de movimientos filtra dinámicamente solo las cuentas compatibles con el método elegido y evita autoselecciones erróneas. La Command Palette mantiene cierre ESC y atajos de alto contraste sobre el catálogo de 99 iconos SVG.",
    bullets: [
      "Efectivo muestra solo cajas; Tarjeta y Transferencia muestran únicamente cuentas bancarias compatibles.",
      "Si hay varias cuentas válidas, el selector muestra «Selecciona una...» en lugar de autoseleccionar por error.",
      "Command Palette con cierre ESC y atajos + (nuevo movimiento), T (traspaso) y Alt+D (deudas).",
      "99 iconos SVG adaptativos vía currentColor, sin emojis en la interfaz V2.",
    ],
    metricLabel: "Precisión de captura",
    metricValue: "Cmd+K · 0 Cruces",
    previewType: "filter",
  },
  {
    id: "security",
    icon: Lock,
    shortTitle: "AES-256 & 472 Tests",
    badge: "Calidad Verificada",
    title: "WebCrypto AES-256 y 472 Pruebas en 67 Suites",
    subtitle: "Vitest 5.1.2 y ESLint 10 con cobertura E2E MCP, OAuth y storage",
    description:
      "La suite de calidad cierra con 67 suites y 472 pruebas automatizadas PASS en Vitest 5.1.2, además de ESLint 10 sin errores ni warnings. El cifrado local WebCrypto AES-GCM de 256 bits se mantiene con PBKDF2 y aislamiento anti-prompt-injection.",
    bullets: [
      "Cifrado local WebCrypto AES-GCM 256-bit con derivación PBKDF2 (100,000 iteraciones).",
      "67 suites y 472 pruebas automatizadas PASS en Vitest 5.1.2; ESLint 10 limpio.",
      "Aislamiento <untrusted_user_note>, sanitización anti-prompt-injection y validación Zod en cada herramienta.",
      "Política pública SECURITY.md y comprobantes privados validados por magic bytes (≤ 5 MB).",
    ],
    metricLabel: "Cobertura QA",
    metricValue: "67 Suites · 472 Tests",
    previewType: "security",
  },
];

const ACCOUNT_OPTIONS = [
  { id: "efectivo-caja", label: "Caja Efectivo ($1,520)", kind: "cash" as const },
  { id: "bbva", label: "Banco BBVA ($62,400)", kind: "bank" as const },
  { id: "nu", label: "Cuenta Digital Nu ($49,700)", kind: "bank" as const },
] as const;

const CMD_ITEMS = [
  { key: "+", label: "Nuevo movimiento", section: "Acción", icon: Plus },
  { key: "T", label: "Traspaso entre cuentas", section: "Acción", icon: Coins },
  { key: "Alt+D", label: "Ir a Deudas", section: "Navegar", icon: Wallet },
  { key: "MCP", label: "Ajustes > Conectores IA", section: "Ajustes", icon: Bot },
] as const;

const VULN_PHASES = [
  {
    label: "Diagnóstico",
    open: 30,
    title: "30 alertas de Dependabot",
    detail: "cross-spawn · undici · react-router · zod · vitest · tar",
  },
  {
    label: "Actualización",
    open: 12,
    title: "Upgrade del árbol de dependencias",
    detail: "react-router 7 · zod 4.6.7 · vitest 5 · tar 8 · undici y cross-spawn parcheados",
  },
  {
    label: "Migración",
    open: 4,
    title: "Breaking changes resueltos",
    detail: "Zod 4 .strict(), límites explícitos en arrays OAuth y APIs de React Router 7",
  },
  {
    label: "Verificación",
    open: 0,
    title: "npm audit limpio",
    detail: "0 vulnerabilidades · 67 suites / 472 pruebas PASS · ESLint 10",
  },
] as const;

type UrlCheck =
  | { ok: true; title: string; detail: string }
  | { ok: false; title: string; detail: string };

function evaluateImageUrl(raw: string): UrlCheck {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, title: "Sin URL", detail: "Introduce una URL externa para validarla." };
  }
  if (/[<>"'`]|javascript:\s*/i.test(trimmed)) {
    return {
      ok: false,
      title: "Bloqueada · XSS",
      detail: "La URL contiene caracteres o esquemas no permitidos.",
    };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      ok: false,
      title: "Bloqueada · formato inválido",
      detail: "No es una URL absoluta válida.",
    };
  }
  if (parsed.protocol !== "https:") {
    return {
      ok: false,
      title: "Bloqueada · HTTPS requerido",
      detail: "url-safety.ts solo acepta el protocolo HTTPS.",
    };
  }
  const host = parsed.hostname.toLowerCase();
  const privateHost =
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host === "[::1]" ||
    /^127\./.test(host) ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^169\.254\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host);
  if (privateHost) {
    return {
      ok: false,
      title: "Bloqueada · SSRF",
      detail: "El destino apunta a loopback o a una red privada.",
    };
  }
  return {
    ok: true,
    title: "URL HTTPS válida",
    detail: 'Se renderiza con referrerPolicy="no-referrer" y fallback vectorial.',
  };
}

export interface ReleaseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReleaseModal({ open, onOpenChange }: ReleaseModalProps) {
  const [activeTab, setActiveTab] = useState<string>("mcp");

  // 1. MCP v2 consent state
  const [readOnlyMcp, setReadOnlyMcp] = useState(true);

  // 2. Enriched goals + URL safety state
  const [goalDescription, setGoalDescription] = useState(
    "Fondo para cubrir 6 meses de gastos fijos y emergencias médicas."
  );
  const [goalImageUrl, setGoalImageUrl] = useState(
    "https://cdn.financepal.app/goals/fondo-emergencia.webp"
  );

  // 3. OAuth, Zod 4 & trash state
  const [unknownOAuthField, setUnknownOAuthField] = useState(false);
  const [refreshStage, setRefreshStage] = useState<"rotated" | "grace" | "reused">("rotated");
  const [trashEntity, setTrashEntity] = useState<"transaction" | "goal_folder">("goal_folder");
  const [softDeleteStep, setSoftDeleteStep] = useState<"idle" | "prepared" | "trashed">("idle");

  // 4. Vulnerability remediation state
  const [vulnPhase, setVulnPhase] = useState(0);

  // 5. Native Android state
  const [platformMode, setPlatformMode] = useState<"android" | "web">("android");
  const [updateCheckStatus, setUpdateCheckStatus] = useState<"ready" | "dismissed">("ready");

  // 6. Smart account filter + Command Palette state
  const [payMethodFilter, setPayMethodFilter] = useState<"Efectivo" | "Tarjeta" | "Transferencia">(
    "Tarjeta"
  );
  const [selectedAccountId, setSelectedAccountId] = useState<string>("");
  const [cmdQuery, setCmdQuery] = useState("");
  const [cmdSelected, setCmdSelected] = useState<string>("+");

  // 7. Security live WebCrypto AES-GCM state
  const [cryptoPlaintext, setCryptoPlaintext] = useState(`FinancePal v${APP_VERSION} MCP v2`);
  const [cryptoOutput, setCryptoOutput] = useState<string | null>(null);
  const [isEncrypting, setIsEncrypting] = useState(false);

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

  const handlePaymentMethodChange = (method: "Efectivo" | "Tarjeta" | "Transferencia") => {
    setPayMethodFilter(method);
    if (method === "Efectivo") {
      setSelectedAccountId("efectivo-caja");
    } else {
      setSelectedAccountId("");
    }
  };

  const handleRunEncryption = useCallback(async () => {
    if (typeof window === "undefined" || !window.crypto?.subtle) {
      setCryptoOutput("Cifrado AES-GCM 256 simulado exitosamente");
      return;
    }
    setIsEncrypting(true);
    try {
      const enc = new TextEncoder();
      const rawKey = enc.encode("financepal_v2_3_local_key_pbkdf2_derivation");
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

  const compatibleAccounts = ACCOUNT_OPTIONS.filter((acc) =>
    payMethodFilter === "Efectivo" ? acc.kind === "cash" : acc.kind === "bank"
  );

  const filteredCmds = CMD_ITEMS.filter((item) =>
    `${item.label} ${item.section}`.toLowerCase().includes(cmdQuery.toLowerCase())
  );

  const urlCheck = evaluateImageUrl(goalImageUrl);
  const zodValid = !unknownOAuthField;
  const currentVulnPhase = VULN_PHASES[vulnPhase] ?? VULN_PHASES[0];
  const closedPct = Math.round(((30 - currentVulnPhase.open) / 30) * 100);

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
                <span>Dossier de Lanzamiento v{APP_VERSION}</span>
              </div>
              <Dialog.Title className="font-display-v2 font-bold text-2xl sm:text-3xl text-foreground">
                Arquitectura{" "}
                <span className="italic font-semibold text-primary">Finance Pal</span> v{APP_VERSION}
              </Dialog.Title>
              <Dialog.Description className="text-muted-foreground text-xs sm:text-sm mt-1 max-w-xl font-sans">
                MCP v2 con 31 herramientas y 5 recursos, metas enriquecidas con imagen HTTPS segura,
                Zod 4 strict, 0 vulnerabilidades y Capacitor 9 (Android 8.0–16).
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Cerrar modal de novedades"
                className="p-2 sm:p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </Dialog.Close>
          </div>

          {/* Navigation Tabs (7 Pillars) con flechas de desplazamiento suave */}
          <div className="py-3 sm:py-4">
            <div className="relative flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => handleScrollTabs("left")}
                disabled={!canScrollLeft}
                aria-label="Ver características anteriores"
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
                aria-label="Ver características siguientes"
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

          {/* Active Feature Detail View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch py-2">
            {/* Left narrative engine */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-border bg-muted text-primary uppercase tracking-wider font-semibold">
                    {selectedFeature.badge}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    Pilar v{APP_VERSION}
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

            {/* Right interactive visual stage — Obsidian Carbon (#141413 / #0C0C0B) */}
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

                {/* 1. MCP v2 Consent Live Stage */}
                {selectedFeature.previewType === "mcp" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#EDEDED]">
                          {readOnlyMcp ? (
                            <Eye className="w-3.5 h-3.5 text-[#34D399]" strokeWidth={1.75} />
                          ) : (
                            <Lock className="w-3.5 h-3.5 text-[#E07A5F]" strokeWidth={1.75} />
                          )}
                          <span>MCP v2 Consent</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setReadOnlyMcp((prev) => !prev)}
                          className={`px-2 py-0.5 rounded-md border text-[10px] font-bold cursor-pointer ${
                            readOnlyMcp
                              ? "bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399]"
                              : "bg-[#E07A5F]/15 border-[#E07A5F]/40 text-[#E07A5F]"
                          }`}
                        >
                          {readOnlyMcp ? "12 TOOLS LECTURA" : "31 TOOLS TOTAL"}
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#B0ADA7] pt-1 border-t border-white/10">
                        <span className="inline-flex items-center gap-1">
                          <KeyRound className="w-3 h-3 text-[#F59E0B]" strokeWidth={1.75} />
                          Step-up 2FA (aal2)
                        </span>
                        <span className="text-[#34D399]">TOTP Verificado</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5 text-[10px]">
                      <div className="flex justify-between gap-2 text-[#B0ADA7]">
                        <span>Herramientas:</span>
                        <span className="text-[#EDEDED] tabular-nums">
                          {readOnlyMcp ? "12 read" : "31 total (12 read + 19 write)"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 text-[#B0ADA7]">
                        <span>Scopes:</span>
                        <span className="text-[#EDEDED] tabular-nums">
                          {readOnlyMcp ? "6 de 12 · mcp:read:*" : "12 (incl. mcp:write:accounts)"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2 text-[#B0ADA7]">
                        <span>Recursos:</span>
                        <span className="text-[#34D399]">5 · catalogs/reference</span>
                      </div>
                      <div className="pt-1.5 border-t border-white/10 text-[9px] text-[#B0ADA7] leading-relaxed">
                        {readOnlyMcp
                          ? "restore_trash_item habilitable al salir de Solo Lectura."
                          : "Incluye list_trash y restore_trash_item; el borrado de cuentas sigue bloqueado."}
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-[#0C0C0B] border border-white/10 text-[9px] text-[#B0ADA7] leading-relaxed">
                      <span className="text-[#E07A5F]">Fuera de alcance:</span> recibos, perfil, 2FA,
                      sesiones y borrado de cuentas.
                    </div>
                  </div>
                )}

                {/* 2. Enriched Goals + URL Safety Stage */}
                {selectedFeature.previewType === "goals" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="inline-flex items-center gap-1.5 text-[#EDEDED] font-semibold">
                          <FolderKanban className="w-3.5 h-3.5 text-[#34D399]" strokeWidth={1.75} />
                          Meta enriquecida
                        </span>
                        <span className="text-[#B0ADA7] tabular-nums">
                          {goalDescription.length} / 2,000
                        </span>
                      </div>
                      <textarea
                        value={goalDescription}
                        onChange={(e) => setGoalDescription(e.target.value)}
                        maxLength={2000}
                        rows={2}
                        aria-label="Descripción de la meta"
                        className="w-full resize-none px-2.5 py-1.5 rounded-lg bg-[#141413] border border-white/15 text-[#EDEDED] text-[11px] font-sans leading-relaxed focus:outline-none focus:border-[#34D399]"
                      />
                      <div className="flex items-center gap-1 text-[9px]">
                        <span className="px-1.5 py-0.5 rounded bg-[#1C1C1A] border border-white/10 text-[#34D399]">
                          Carpetas · 20 niveles
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-[#1C1C1A] border border-white/10 text-[#60A5FA]">
                          Anti-ciclos OK
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                      <div className="flex items-center gap-1.5 text-[10px] text-[#EDEDED] font-semibold">
                        <ImageIcon className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.75} />
                        url-safety.ts · Imagen externa
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Link2 className="w-3 h-3 text-[#B0ADA7] shrink-0" strokeWidth={1.75} />
                        <input
                          type="text"
                          value={goalImageUrl}
                          onChange={(e) => setGoalImageUrl(e.target.value)}
                          aria-label="URL de imagen externa"
                          className="flex-1 min-w-0 px-2 py-1 rounded-lg bg-[#141413] border border-white/15 text-[#EDEDED] text-[10px] focus:outline-none focus:border-[#34D399]"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setGoalImageUrl("https://cdn.financepal.app/goals/fondo-emergencia.webp")
                          }
                          className="px-1 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[9px] text-[#34D399] hover:border-[#34D399]/40 cursor-pointer"
                        >
                          HTTPS válida
                        </button>
                        <button
                          type="button"
                          onClick={() => setGoalImageUrl("https://127.0.0.1:8787/internal.png")}
                          className="px-1 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[9px] text-[#F59E0B] hover:border-[#F59E0B]/40 cursor-pointer"
                        >
                          SSRF local
                        </button>
                        <button
                          type="button"
                          onClick={() => setGoalImageUrl("javascript:alert(1)")}
                          className="px-1 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[9px] text-[#E07A5F] hover:border-[#E07A5F]/40 cursor-pointer"
                        >
                          XSS
                        </button>
                      </div>
                      <div
                        className={`p-2 rounded-lg border text-[9px] leading-relaxed ${
                          urlCheck.ok
                            ? "bg-[#34D399]/10 border-[#34D399]/40 text-[#34D399]"
                            : "bg-[#E07A5F]/10 border-[#E07A5F]/40 text-[#E07A5F]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1 font-bold">
                          {urlCheck.ok ? (
                            <ShieldCheck className="w-3 h-3" strokeWidth={2} />
                          ) : (
                            <AlertTriangle className="w-3 h-3" strokeWidth={2} />
                          )}
                          {urlCheck.title}
                        </span>
                        <span className="block text-[#B0ADA7] mt-0.5">{urlCheck.detail}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. OAuth, Zod 4 & Trash Stage */}
                {selectedFeature.previewType === "oauth" && (
                  <div className="space-y-2 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="text-[#EDEDED] font-semibold">Zod 4.6.7 · .strict()</span>
                        <button
                          type="button"
                          onClick={() => setUnknownOAuthField((prev) => !prev)}
                          className={`px-1.5 py-0.5 rounded border text-[9px] cursor-pointer ${
                            unknownOAuthField
                              ? "bg-[#E07A5F]/15 border-[#E07A5F]/40 text-[#E07A5F]"
                              : "bg-[#1C1C1A] border-white/10 text-[#B0ADA7]"
                          }`}
                        >
                          {unknownOAuthField ? "Campo desconocido" : "Payload limpio"}
                        </button>
                      </div>
                      <pre className="text-[9px] leading-relaxed text-[#B0ADA7] bg-[#141413] p-2 rounded-lg border border-white/10 overflow-x-auto">
{`{
  "scopes": ["mcp:read:overview", "mcp:write:accounts"],
  "redirect_uris": ["https://claude.ai/cb"]${unknownOAuthField ? ',\n  "client_secret_legacy": "..."' : ""}
}`}
                      </pre>
                      <div
                        className={`text-[9px] font-bold ${
                          zodValid ? "text-[#34D399]" : "text-[#E07A5F]"
                        }`}
                      >
                        {zodValid
                          ? "PASS · 12 scopes dentro de límite"
                          : "FAIL · Unrecognized key: client_secret_legacy"}
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#EDEDED] font-semibold">Refresh token</span>
                        <span className="text-[#F59E0B]">TTL 90d · gracia 120s</span>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setRefreshStage("rotated")}
                          className="flex-1 py-1 rounded-lg bg-[#1C1C1A] border border-white/10 text-[9px] text-[#34D399] hover:border-[#34D399]/40 cursor-pointer"
                        >
                          Rotar
                        </button>
                        <button
                          type="button"
                          onClick={() => setRefreshStage("reused")}
                          className="flex-1 py-1 rounded-lg bg-[#1C1C1A] border border-white/10 text-[#E07A5F] text-[9px] hover:border-[#E07A5F]/40 cursor-pointer"
                        >
                          Simular reuso
                        </button>
                      </div>
                      <p className="text-[9px] text-[#B0ADA7] leading-relaxed">
                        {refreshStage === "reused"
                          ? "Reuso detectado: revocación completa de la concesión."
                          : "Token rotado: ventana atómica de gracia de 120 s activa."}
                      </p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between gap-1 text-[10px]">
                        <span className="inline-flex items-center gap-1 text-[#EDEDED] font-semibold">
                          <Trash2 className="w-3 h-3 text-[#F59E0B]" strokeWidth={1.75} />
                          Papelera 30d
                        </span>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => setTrashEntity("transaction")}
                            className={`px-1.5 py-0.5 rounded border text-[8px] cursor-pointer ${
                              trashEntity === "transaction"
                                ? "bg-[#1C1C1A] border-[#34D399]/40 text-[#34D399]"
                                : "bg-[#141413] border-white/10 text-[#B0ADA7]"
                            }`}
                          >
                            Movimiento
                          </button>
                          <button
                            type="button"
                            onClick={() => setTrashEntity("goal_folder")}
                            className={`px-1.5 py-0.5 rounded border text-[8px] cursor-pointer ${
                              trashEntity === "goal_folder"
                                ? "bg-[#1C1C1A] border-[#60A5FA]/40 text-[#60A5FA]"
                                : "bg-[#141413] border-white/10 text-[#B0ADA7]"
                            }`}
                          >
                            goal_folders
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between text-[9px]">
                        <span className="text-[#EDEDED]">
                          {trashEntity === "goal_folder" ? "Carpeta Reserva & Liquidez" : "Café (-$45)"}
                        </span>
                        <span className="text-[#F59E0B]">
                          {softDeleteStep === "idle"
                            ? "Activo"
                            : softDeleteStep === "prepared"
                            ? "TTL 120s"
                            : "En papelera (30d)"}
                        </span>
                      </div>
                      {softDeleteStep === "idle" && (
                        <button
                          type="button"
                          onClick={() => setSoftDeleteStep("prepared")}
                          className="w-full py-1 rounded-lg bg-[#1C1C1A] border border-white/10 text-[9px] text-[#EDEDED] hover:border-[#F59E0B]/50 cursor-pointer"
                        >
                          1. prepare_soft_delete
                        </button>
                      )}
                      {softDeleteStep === "prepared" && (
                        <button
                          type="button"
                          onClick={() => setSoftDeleteStep("trashed")}
                          className="w-full py-1 rounded-lg bg-[#E07A5F] text-[#0C0C0B] font-bold text-[9px] cursor-pointer"
                        >
                          2. confirm_soft_delete
                        </button>
                      )}
                      {softDeleteStep === "trashed" && (
                        <button
                          type="button"
                          onClick={() => setSoftDeleteStep("idle")}
                          className="w-full py-1 rounded-lg bg-[#34D399] text-[#0C0C0B] font-bold text-[9px] inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" strokeWidth={2} />
                          restore_trash_item
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* 4. Zero Vulnerabilities Stage */}
                {selectedFeature.previewType === "vulns" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="grid grid-cols-4 gap-1">
                      {VULN_PHASES.map((phase, idx) => (
                        <button
                          key={phase.label}
                          type="button"
                          onClick={() => setVulnPhase(idx)}
                          className={`py-1 rounded-lg border text-[8px] cursor-pointer ${
                            vulnPhase === idx
                              ? "bg-[#1C1C1A] border-[#34D399]/50 text-[#34D399] font-bold"
                              : "bg-[#0C0C0B] border-white/10 text-[#B0ADA7]"
                          }`}
                        >
                          {phase.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <span className="text-[9px] text-[#B0ADA7] block uppercase">Alertas abiertas</span>
                          <span
                            className={`text-2xl font-bold tabular-nums ${
                              currentVulnPhase.open === 0 ? "text-[#34D399]" : "text-[#F59E0B]"
                            }`}
                          >
                            {currentVulnPhase.open}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] text-[#34D399]">
                          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
                          npm audit
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#1C1C1A] overflow-hidden">
                        <div
                          className="h-full bg-[#34D399] rounded-full transition-all duration-300"
                          style={{ width: `${closedPct}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-[#EDEDED] font-semibold">
                        {currentVulnPhase.title}
                      </div>
                      <p className="text-[9px] text-[#B0ADA7] leading-relaxed">
                        {currentVulnPhase.detail}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[9px] px-1">
                      <span className="inline-flex items-center gap-1 text-[#B0ADA7]">
                        <Bug className="w-3 h-3 text-[#E07A5F]" strokeWidth={1.75} />
                        30 alertas Dependabot
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setVulnPhase((prev) => (prev + 1) % VULN_PHASES.length)
                        }
                        className="text-[#34D399] hover:underline cursor-pointer"
                      >
                        {vulnPhase === VULN_PHASES.length - 1 ? "Reiniciar ↗" : "Avanzar fase →"}
                      </button>
                    </div>
                  </div>
                )}

                {/* 5. Capacitor 9 / SDK 37 Stage */}
                {selectedFeature.previewType === "native" && (
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0C0C0B] border border-white/10 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setPlatformMode("android")}
                        className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
                          platformMode === "android"
                            ? "bg-[#1C1C1A] text-[#34D399] font-semibold border border-white/10"
                            : "text-[#B0ADA7] hover:text-[#EDEDED]"
                        }`}
                      >
                        <Smartphone className="w-3 h-3" strokeWidth={1.75} />
                        <span>Android APK</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlatformMode("web")}
                        className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-colors cursor-pointer ${
                          platformMode === "web"
                            ? "bg-[#1C1C1A] text-[#EDEDED] font-semibold border border-white/10"
                            : "text-[#B0ADA7] hover:text-[#EDEDED]"
                        }`}
                      >
                        <Globe className="w-3 h-3" strokeWidth={1.75} />
                        <span>Web / PWA</span>
                      </button>
                    </div>

                    {platformMode === "android" ? (
                      <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#34D399] font-semibold">
                            Nueva versión v{APP_VERSION}
                          </span>
                          <span className="text-[#B0ADA7] tabular-nums">{APK_SIZE_LABEL}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 text-[9px]">
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            versionCode{" "}
                            <strong className="text-[#EDEDED]">20300</strong>
                          </span>
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            targetSdk{" "}
                            <strong className="text-[#EDEDED]">37</strong>
                          </span>
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            Gradle <strong className="text-[#EDEDED]">9.6.0</strong>
                          </span>
                          <span className="px-1.5 py-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
                            AGP <strong className="text-[#EDEDED]">9.5.3</strong>
                          </span>
                        </div>
                        <p className="text-[10px] font-sans text-[#B0ADA7] leading-relaxed">
                          Edge-to-Edge Android 15/16 · minSdk 26. Host verificado{" "}
                          <code className="text-[#EDEDED]">github.com</code>. SHA-256:{" "}
                          <span className="tabular-nums text-[#EDEDED]">{APK_SHA256_SHORT}</span>
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setUpdateCheckStatus("dismissed")}
                            className="px-2.5 py-1 rounded-lg bg-[#1C1C1A] border border-white/10 text-[10px] text-[#B0ADA7] hover:text-[#EDEDED] cursor-pointer"
                          >
                            {updateCheckStatus === "dismissed" ? "Pospuesto (Caché 6h)" : "Luego"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setUpdateCheckStatus("ready")}
                            className="px-2.5 py-1 rounded-lg bg-[#34D399] text-[#0C0C0B] font-bold text-[10px] cursor-pointer"
                          >
                            Descargar APK
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-[#B0ADA7]">Versión Web instalada:</span>
                          <span className="text-[#34D399] font-bold">v{APP_VERSION}</span>
                        </div>
                        <p className="text-[10px] font-sans text-[#B0ADA7]">
                          Sin avisos falsos de descarga APK: la PWA aplica actualizaciones web de
                          forma transparente.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 6. Smart Account Filter + Cmd+K Stage */}
                {selectedFeature.previewType === "filter" && (
                  <div className="space-y-2 text-xs font-mono">
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0C0C0B] border border-white/10 text-[10px]">
                      {(
                        [
                          { id: "Efectivo", icon: Coins },
                          { id: "Tarjeta", icon: CreditCard },
                          { id: "Transferencia", icon: Landmark },
                        ] as const
                      ).map((m) => {
                        const Icon = m.icon;
                        const active = payMethodFilter === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => handlePaymentMethodChange(m.id)}
                            className={`flex items-center justify-center gap-1 py-1.5 px-1 rounded-lg cursor-pointer ${
                              active
                                ? "bg-[#1C1C1A] text-[#34D399] border border-white/10 font-bold"
                                : "text-[#B0ADA7] hover:text-[#EDEDED]"
                            }`}
                          >
                            <Icon className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                            <span className="truncate">{m.id}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1">
                      <span className="text-[9px] text-[#B0ADA7] block">
                        CUENTAS COMPATIBLES ({compatibleAccounts.length}):
                      </span>
                      <div className="text-[9px] text-[#F59E0B]">
                        {selectedAccountId
                          ? `Seleccionada: ${compatibleAccounts.find((a) => a.id === selectedAccountId)?.label}`
                          : 'Placeholder: "Selecciona una..."'}
                      </div>
                      {compatibleAccounts.map((acc) => (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => setSelectedAccountId(acc.id)}
                          className={`w-full text-left px-2 py-1 rounded-lg border text-[9px] cursor-pointer ${
                            selectedAccountId === acc.id
                              ? "bg-[#34D399]/15 border-[#34D399]/40 text-[#34D399] font-semibold"
                              : "bg-[#1C1C1A] border-white/10 text-[#EDEDED]"
                          }`}
                        >
                          {acc.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/10">
                        <span className="inline-flex items-center gap-1 text-[9px] text-[#34D399]">
                          <Command className="w-3 h-3" strokeWidth={1.75} />
                          Cmd+K
                        </span>
                        <input
                          type="text"
                          value={cmdQuery}
                          onChange={(e) => setCmdQuery(e.target.value)}
                          placeholder="Buscar acción..."
                          className="flex-1 min-w-0 bg-transparent text-[10px] text-[#EDEDED] placeholder-[#B0ADA7]/60 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setCmdQuery("")}
                          className="px-1.5 py-0.5 rounded bg-[#1C1C1A] border border-white/15 text-[8px] text-[#EDEDED] cursor-pointer shrink-0"
                        >
                          ESC
                        </button>
                      </div>
                      <div className="space-y-0.5">
                        {filteredCmds.map((item) => {
                          const Icon = item.icon;
                          const active = cmdSelected === item.key;
                          return (
                            <button
                              key={item.key}
                              type="button"
                              onClick={() => setCmdSelected(item.key)}
                              className={`w-full flex items-center justify-between px-1.5 py-1 rounded-lg text-[9px] cursor-pointer ${
                                active
                                  ? "bg-[#1C1C1A] text-[#34D399]"
                                  : "text-[#B0ADA7] hover:text-[#EDEDED]"
                              }`}
                            >
                              <span className="inline-flex items-center gap-1.5 truncate">
                                <Icon className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                                <span className="truncate">{item.label}</span>
                              </span>
                              <kbd className="px-1 py-0.5 rounded bg-[#141413] border border-white/15 text-[8px] text-[#EDEDED] shrink-0">
                                {item.key}
                              </kbd>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. Security Live Stage (WebCrypto AES-GCM + 67 suites / 472 tests) */}
                {selectedFeature.previewType === "security" && (
                  <div className="space-y-2 text-xs font-mono">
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

                    <div className="p-2 rounded-lg bg-[#0C0C0B] border border-white/10 text-[10px] text-[#B0ADA7] flex justify-between">
                      <span>Notas MCP aisladas:</span>
                      <code className="text-[#F59E0B]">&lt;untrusted_user_note&gt;</code>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0C0C0B] border border-white/10 space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-[#EDEDED] font-semibold">67 suites · 472 pruebas</span>
                        <span className="text-[#34D399] font-bold">PASS</span>
                      </div>
                      <p className="text-[9px] text-[#B0ADA7]">
                        Vitest 5.1.2 · ESLint 10 · E2E MCP, OAuth 2.1, storage de recibos y no-emoji
                        guard.
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] pt-1 text-[#B0ADA7]">
                      <span>AES-GCM 256 · PBKDF2 100k</span>
                      <a
                        href={SECURITY_POLICY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#34D399] hover:underline"
                      >
                        SECURITY.md ↗
                      </a>
                    </div>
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
