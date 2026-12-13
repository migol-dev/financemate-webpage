import React from "react";
import {
  SlidersHorizontal,
  FileSpreadsheet,
  ArrowLeftRight,
  FolderKanban,
  HandCoins,
  PieChart,
  Bot,
  ShieldCheck,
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
    coordinate: "01 / PRESUPUESTOS",
    icon: SlidersHorizontal,
    title: "Límites mensuales por categoría",
    desc: "Pon un tope mensual a comida, salidas o transporte. Recibe alertas al llegar al 80% y un aviso antes de guardar un gasto si estás por pasarte.",
    tag: "Nuevo en v2.4",
    accentColor: "text-editorial-emerald",
  },
  {
    coordinate: "02 / REPORTES",
    icon: FileSpreadsheet,
    title: "Exporta en PDF y Excel en un toque",
    desc: "Descarga un resumen mensual limpio en PDF listo para guardar o compartir, o baja tus movimientos en archivo para Excel con opción de ocultar montos.",
    tag: "PDF y Excel",
    accentColor: "text-editorial-cobalt",
  },
  {
    coordinate: "03 / DÍA A DÍA",
    icon: ArrowLeftRight,
    title: "Gastos, ingresos y traspasos exactos",
    desc: "Anota pagos en segundos, mueve dinero entre tus cuentas sin alterar tu balance real, filtra por fecha o cuenta y guarda fotos de tus tickets.",
    tag: "Traspasos exactos",
    accentColor: "text-primary",
  },
  {
    coordinate: "04 / AHORRO",
    icon: FolderKanban,
    title: "Metas claras organizadas en carpetas",
    desc: "Guarda tus metas con notas e imágenes, ordénalas por prioridad y descubre exactamente cuánto apartar cada semana o mes para cumplirlas.",
    tag: "Ahorro a tu ritmo",
    accentColor: "text-editorial-amber",
  },
  {
    coordinate: "05 / DEUDAS",
    icon: HandCoins,
    title: "Control de préstamos y abonos",
    desc: "Separa lo que debes de lo que te deben, registra pagos parciales con facilidad y revisa el historial completo hasta dejar la cuenta en ceros.",
    tag: "Préstamos claros",
    accentColor: "text-editorial-terracotta",
  },
  {
    coordinate: "06 / CLARIDAD",
    icon: PieChart,
    title: "Gráficas visuales y resumen del año",
    desc: "Mira al instante cuánto tienes repartido entre banco y efectivo, en qué categorías gastas más y cuáles fueron tus mejores meses del año.",
    tag: "Mes y año",
    accentColor: "text-editorial-amber",
  },
  {
    coordinate: "07 / ASISTENTE IA",
    icon: Bot,
    title: "Conecta tu IA favorita si quieres",
    desc: "Si usas Claude, ChatGPT o Gemini, puedes consultar tus gastos por chat cuando lo autorices. Empieza en solo lectura y se apaga con un toque.",
    tag: "100% opcional",
    accentColor: "text-editorial-cobalt",
  },
  {
    coordinate: "08 / PRIVACIDAD",
    icon: ShieldCheck,
    title: "Sin internet, discreta y siempre tuya",
    desc: "Funciona en modo avión, oculta saldos en público, protege tus alertas sin mostrar cifras y te permite borrar tu cuenta por completo cuando quieras.",
    tag: "Privada y gratis",
    accentColor: "text-editorial-emerald",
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
            <p className="text-muted-foreground editorial-text-hover text-sm sm:text-base leading-relaxed text-pretty">
              Todo lo que necesitas en tu día a día — desde poner límites mensuales hasta bajar un
              reporte en PDF — reunido en la{" "}
              <EditorialHighlight>versión v{APP_VERSION}</EditorialHighlight> sin anuncios ni letras
              pequeñas.
            </p>
          </div>
        </ScrollReveal>

        {/* Grid arquitectónica limpia */}
        <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border rounded-2xl overflow-hidden bg-card/95">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.coordinate}
                  className="border-r border-b border-border p-6 sm:p-7 flex flex-col justify-between hover:bg-muted/50 transition-colors duration-200 group relative"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[1.5px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"
                  />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono-tabular text-[11px] tracking-wider text-muted-foreground group-hover:text-primary transition-colors">
                        {item.coordinate}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${item.accentColor} transition-transform duration-200 ease-out group-hover:scale-110`}
                        strokeWidth={1.75}
                      />
                    </div>

                    <h3 className="font-display font-bold text-lg text-foreground mb-2.5 tracking-tight group-hover:text-primary transition-colors">
                      <span className="editorial-highlight">{item.title}</span>
                    </h3>

                    <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>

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
