import React from "react";
import Link from "next/link";
import {
  SlidersHorizontal,
  FileSpreadsheet,
  ArrowLeftRight,
  FolderKanban,
  HandCoins,
  PieChart,
  Bot,
  ShieldCheck,
  ArrowUpRight,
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
  href?: string;
}

const SPOTLIGHT_FEATURES: ReadonlyArray<FeatureItem> = [
  {
    coordinate: "01 / PRESUPUESTOS",
    icon: SlidersHorizontal,
    title: "Límites mensuales por categoría",
    desc: "Pon un tope mensual a comida, salidas o transporte. Tus compras a MSI se reparten mes a mes y recibes alertas al 80% y antes de guardar un gasto.",
    tag: "Límites y alertas",
    accentColor: "text-editorial-emerald",
    href: "/funciones/presupuesto-personal",
  },
  {
    coordinate: "02 / REPORTES",
    icon: FileSpreadsheet,
    title: "Exporta en PDF y Excel en un toque",
    desc: "Descarga un resumen mensual limpio en PDF listo para guardar o compartir, o baja tus movimientos en archivo para Excel con opción de ocultar montos.",
    tag: "PDF y Excel",
    accentColor: "text-editorial-cobalt",
    href: "/funciones/control-de-gastos",
  },
  {
    coordinate: "03 / PRIVACIDAD",
    icon: ShieldCheck,
    title: "Sin internet, discreta y siempre tuya",
    desc: "Funciona en modo avión, nunca guarda números de tarjeta ni CVV, bloquea capturas en Android, oculta saldos y alertas y te permite borrar tu cuenta cuando quieras.",
    tag: "Privada y gratis",
    accentColor: "text-editorial-emerald",
    href: "/funciones/privacidad-y-cifrado",
  },
];

const SECONDARY_FEATURES: ReadonlyArray<FeatureItem> = [
  {
    coordinate: "04 / DÍA A DÍA",
    icon: ArrowLeftRight,
    title: "Tarjetas, MSI, cuentas e inversiones",
    desc: "Lleva efectivo, banco, tarjetas de crédito con compras a MSI, cuentas de inversión con rendimientos y conceptos fijos en un solo lugar.",
    tag: "Nuevo en v3.0",
    accentColor: "text-primary",
    href: "/funciones/control-de-gastos",
  },
  {
    coordinate: "05 / AHORRO",
    icon: FolderKanban,
    title: "Metas claras organizadas en carpetas",
    desc: "Guarda tus metas con notas e imágenes, ordénalas por prioridad y mira cuánto apartar cada semana.",
    tag: "Ahorro a tu ritmo",
    accentColor: "text-editorial-amber",
    href: "/funciones/metas-de-ahorro",
  },
  {
    coordinate: "06 / DEUDAS",
    icon: HandCoins,
    title: "Control de préstamos y abonos",
    desc: "Separa lo que debes de lo que te deben, registra pagos parciales con facilidad y revisa tu historial completo.",
    tag: "Préstamos claros",
    accentColor: "text-editorial-terracotta",
    href: "/funciones/control-de-deudas",
  },
  {
    coordinate: "07 / CLARIDAD",
    icon: PieChart,
    title: "Gráficas visuales y resumen del año",
    desc: "Mira al instante cómo se reparte tu dinero entre banco y efectivo y cuáles fueron tus mejores meses.",
    tag: "Mes y año",
    accentColor: "text-editorial-amber",
  },
  {
    coordinate: "08 / ASISTENTE IA",
    icon: Bot,
    title: "Conecta tu IA favorita si quieres",
    desc: "Consulta tus gastos desde Claude, ChatGPT o Gemini cuando tú lo autorices. Empieza en solo lectura y se apaga al instante.",
    tag: "100% opcional",
    accentColor: "text-editorial-cobalt",
  },
];

export function Features() {
  return (
    <section
      id="caracteristicas"
      className="fp-cv-section scroll-mt-20 py-12 sm:py-16 lg:py-24 border-b border-border relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-14">
        {/* Cabecera Asimétrica de 12 Columnas */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-mono font-semibold text-primary uppercase tracking-widest">
              03 / TODO LO QUE PUEDES HACER
            </span>
            <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
              Herramientas prácticas para{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                cuidar tu dinero
              </EditorialHighlight>{" "}
              sin complicarte.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed text-pretty">
              Todo lo que necesitas en tu día a día —desde poner límites mensuales hasta bajar un
              reporte en PDF— reunido en la versión v{APP_VERSION} sin anuncios ni letras pequeñas.
            </p>
          </div>
        </ScrollReveal>

        {/* Bloque 1: 3 Pilares Destacados sobre Lienzo Abierto (De-Boxed) */}
        <ScrollReveal delay={0.06}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 border-y border-border md:divide-x divide-border">
            {SPOTLIGHT_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.coordinate}
                  className="py-6 md:px-7 md:first:pl-0 md:last:pr-0 flex flex-col justify-between gap-6 border-b md:border-b-0 border-border last:border-b-0"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs tracking-wider text-muted-foreground">
                        {item.coordinate}
                      </span>
                      <Icon className={`w-4 h-4 ${item.accentColor}`} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-foreground tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2">
                    <span className="inline-flex items-center text-xs font-mono-tabular font-semibold px-2.5 py-1 rounded-md border border-border bg-muted/70 text-foreground uppercase">
                      {item.tag}
                    </span>
                    {item.href && (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 min-h-[44px] px-2 text-xs font-semibold text-primary hover:underline underline-offset-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>Ver detalle</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Bloque 2: Índice Editorial Escaneable para el resto de capacidades */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-border border-b border-border">
            {SECONDARY_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.coordinate} className="py-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className={`w-4 h-4 ${item.accentColor}`} strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs text-muted-foreground">
                        {item.coordinate}
                      </span>
                      <span className="text-xs font-mono text-primary font-medium">{item.tag}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    {item.href && (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 min-h-[44px] lg:min-h-[32px] text-xs font-semibold text-primary hover:underline underline-offset-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span>Explorar módulo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    )}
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
