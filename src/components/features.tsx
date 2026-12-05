import React from "react";
import {
  Bot,
  ShieldAlert,
  Filter,
  PieChart,
  FolderKanban,
  ShieldCheck,
  RefreshCw,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";
import { APP_VERSION } from "@/lib/release";

interface FeatureItem {
  coordinate: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tag: string;
  accentColor: string;
}

const FEATURES: FeatureItem[] = [
  {
    coordinate: "01 / MCP V2 COMPLETO",
    icon: Bot,
    title: "MCP v2: 31 Herramientas y 5 Recursos",
    desc: "Servidor remoto MCP v2 con 12 herramientas de lectura y 19 de escritura, 5 recursos (incluido financepal://catalogs/reference), 3 prompts en español y lectura de movimientos de hasta 365 días.",
    tag: "OAuth 2.1 · 31 Tools",
    accentColor: "text-editorial-emerald",
  },
  {
    coordinate: "02 / GOBERNANZA OAUTH",
    icon: ShieldAlert,
    title: "12 Scopes, Zod 4 Strict y Papelera 30d",
    desc: "OAuth 2.1 + PKCE con 12 alcances (incluye mcp:write:accounts), validación Zod 4.6.7 .strict() en arrays OAuth, rotación de refresh tokens con gracia atómica de 120 s y TTL de 90 días.",
    tag: "12 Scopes · Gracia 120s",
    accentColor: "text-editorial-amber",
  },
  {
    coordinate: "03 / METAS ENRIQUECIDAS",
    icon: FolderKanban,
    title: "Descripción, 20 Niveles e Imagen HTTPS",
    desc: "Metas con campo description buscable de hasta 2,000 caracteres, carpetas anidadas hasta 20 niveles con validación anti-ciclos e imágenes externas HTTPS filtradas contra SSRF/XSS con referrerPolicy no-referrer.",
    tag: "Anti-SSRF · no-referrer",
    accentColor: "text-editorial-cobalt",
  },
  {
    coordinate: "04 / FLUJO & CMD+K",
    icon: Filter,
    title: "Filtro Contextual y Command Palette",
    desc: "Selector que muestra solo cuentas compatibles con el método de pago, QuickTransactionSheet CLABE y Command Palette Cmd+K con cierre ESC y atajos +, T y Alt+D sobre 99 iconos SVG.",
    tag: "Cmd+K · 99 SVG",
    accentColor: "text-primary",
  },
  {
    coordinate: "05 / INTELIGENCIA",
    icon: PieChart,
    title: "DonutChart SVG y Resumen Anual",
    desc: "Gráficos circulares interactivos con porcentajes exactos al 100.0%, arqueo de efectivo por denominación y balance macroeconómico en 4 columnas.",
    tag: "DonutChart 100.0%",
    accentColor: "text-editorial-amber",
  },
  {
    coordinate: "06 / NATIVO ANDROID",
    icon: Smartphone,
    title: "Capacitor 9 y Edge-to-Edge (SDK 37)",
    desc: "Compilación nativa con Capacitor 9, Gradle 9.6.0 y AGP 9.5.3; compileSdk y targetSdk 37, minSdk 26 y Edge-to-Edge de Android 8.0 a Android 16.",
    tag: "Android 8.0–16 · API 37",
    accentColor: "text-editorial-emerald",
  },
  {
    coordinate: "07 / CERO VULNERABILIDADES",
    icon: ShieldCheck,
    title: "WebCrypto AES-256 & 0 Alertas",
    desc: "Cifrado local AES-GCM 256-bit con PBKDF2 (100,000 rondas), comprobantes validados por magic bytes (≤ 5 MB) y npm audit con 0 vulnerabilidades tras cerrar 30 alertas de Dependabot.",
    tag: "0 Vulns · Recibos 5 MB",
    accentColor: "text-editorial-cobalt",
  },
  {
    coordinate: "08 / CALIDAD VERIFICADA",
    icon: RefreshCw,
    title: "67 Suites y 472 Pruebas (Vitest 5)",
    desc: "67 suites y 472 pruebas automatizadas PASS en Vitest 5, con ESLint 10 limpio, verificación in-app contra GitHub Releases y contraste WCAG AAA.",
    tag: "67 Suites · 472 Tests",
    accentColor: "text-editorial-terracotta",
  },
];

export function Features() {
  return (
    <section id="caracteristicas" className="fp-cv-section py-12 sm:py-16 lg:py-24 border-b border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabecera Asimétrica de 12 Columnas */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-mono font-semibold text-primary uppercase tracking-widest">
              03 / ARQUITECTURA DE OCHO PILARES
            </span>
            <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
              Diseñado para cada{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                dimensión patrimonial
              </EditorialHighlight>{" "}
              de tu vida.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted-foreground editorial-text-hover text-sm sm:text-base leading-relaxed text-pretty">
              Cero acumulación de tarjetas pesadas (De-Boxing). Los 8 módulos nucleares de la{" "}
              <EditorialHighlight>edición v{APP_VERSION}</EditorialHighlight> se articulan mediante filetes
              de 1px y jerarquía tipográfica limpia.
            </p>
          </div>
        </ScrollReveal>

        {/* Architectural 1px Hairline Grid (Anti-Carditis) */}
        <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border rounded-2xl overflow-hidden bg-card/95">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.coordinate}
                  className="border-r border-b border-border p-6 sm:p-7 flex flex-col justify-between hover:bg-muted/50 transition-colors duration-200 group relative"
                >
                  {/* Hairline subtle top highlight */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[1.5px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"
                  />

                  <div>
                    {/* Monospace coordinate & icon */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono-tabular text-[11px] tracking-wider text-muted-foreground group-hover:text-primary transition-colors">
                        {item.coordinate}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${item.accentColor} transition-transform duration-200 ease-out group-hover:scale-110`}
                        strokeWidth={1.75}
                      />
                    </div>

                    {/* Title with interactive highlight on hover */}
                    <h3 className="font-display font-bold text-lg text-foreground mb-2.5 tracking-tight group-hover:text-primary transition-colors">
                      <span className="editorial-highlight">{item.title}</span>
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>

                  {/* Footer Tag */}
                  <div className="pt-6">
                    <span className="inline-flex items-center text-[10px] font-mono-tabular font-semibold px-2.5 py-1 rounded-md border border-border bg-muted/70 text-foreground tracking-wider uppercase">
                      {item.tag}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
