import { ArrowDownRight, ArrowUpRight, Smartphone, Monitor, Check } from "lucide-react";
import { APP_VERSION, APK_SIZE_LABEL } from "@/lib/release";
import { APP_URL } from "@/lib/seo";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";

export function PlatformsSection() {
  return (
    <section
      id="plataformas"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 border-b border-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Composición Asimétrica de 12 Columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna de Contexto (5 Columnas) */}
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              01 / DÓNDE USARLA
            </span>
            <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
              Llévala en tu celular o{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                úsala desde tu computadora
              </EditorialHighlight>
              .
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-[58ch] text-pretty">
              No necesitas crear una cuenta para empezar ni quedarte atado a un solo equipo. Tu
              información se guarda de forma segura en tu propio dispositivo y funciona igual de
              rápido en Android, iPhone, iPad o computadora.
            </p>

            {/* Resumen claro en 3 filas sobre el lienzo */}
            <div className="pt-4 border-t border-border divide-y divide-border text-xs font-mono-tabular">
              <div className="py-3 flex items-center justify-between gap-3">
                <span className="text-muted-foreground">En tu celular Android</span>
                <span className="text-foreground font-semibold text-right">
                  App ligera ({APK_SIZE_LABEL}) · Sin internet
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-3">
                <span className="text-muted-foreground">En PC, Mac, iPhone o iPad</span>
                <span className="text-foreground font-semibold text-right">
                  Abre al instante en tu navegador
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Reportes y respaldos</span>
                <span className="text-foreground font-semibold text-right">
                  PDF mensual, Excel y copia cifrada
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Columna de Opciones (7 Columnas; lado a lado en Tablet md:grid-cols-2) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            {/* Android */}
            <ScrollReveal delay={0.06} className="h-full">
              <article className="h-full p-6 sm:p-8 rounded-2xl bg-card border border-border editorial-surface flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-primary shrink-0">
                        <Smartphone className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold block">
                          Para llevar en el bolsillo
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground tracking-tight">
                          App para Android
                        </h3>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex px-2.5 py-1 rounded-lg bg-muted border border-border text-xs font-mono-tabular text-muted-foreground shrink-0">
                      Android 8+
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
                    Descarga el instalador oficial en segundos ({APK_SIZE_LABEL}). Anota gastos en la
                    calle aunque no tengas datos móviles, adjunta fotos de tus tickets y recibe un
                    aviso dentro de la app cuando salga una nueva versión.
                  </p>

                  <ul className="divide-y divide-border border-y border-border text-xs sm:text-sm text-foreground">
                    {[
                      `Muy ligera (${APK_SIZE_LABEL}) sin rastreadores`,
                      "Funciona 100% sin internet ni cuenta",
                      "Protección anticapturas y avisos de actualización",
                    ].map((item) => (
                      <li key={item} className="py-2.5 flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.2} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-mono-tabular text-muted-foreground">
                    Instalador oficial · {APK_SIZE_LABEL} · Gratis
                  </span>
                  <a
                    href="#descarga"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4 tactile-press group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>Descargar para Android v{APP_VERSION}</span>
                    <ArrowDownRight
                      aria-hidden="true"
                      className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      strokeWidth={2}
                    />
                  </a>
                </div>
              </article>
            </ScrollReveal>

            {/* Web / Escritorio / iPhone / iPad */}
            <ScrollReveal delay={0.12} className="h-full">
              <article className="h-full p-6 sm:p-8 rounded-2xl bg-card border border-border editorial-surface flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-editorial-cobalt shrink-0">
                        <Monitor className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-editorial-cobalt font-semibold block">
                          Sin instalar nada
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground tracking-tight">
                          Computadora, iPhone y iPad
                        </h3>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex px-2.5 py-1 rounded-lg bg-muted border border-border text-xs font-mono-tabular text-muted-foreground shrink-0">
                      Web App PWA
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
                    Ábrela directo desde Chrome, Safari, Edge o Firefox para revisar tus
                    presupuestos del mes, ver tu resumen anual en pantalla grande, buscar
                    movimientos al instante y bajar tus reportes en PDF y Excel.
                  </p>

                  <ul className="divide-y divide-border border-y border-border text-xs sm:text-sm text-foreground">
                    {[
                      "Instalable en pantalla de inicio (iOS, Mac y PC)",
                      "Reportes listos en PDF y Excel sin conexión",
                      "Respaldo opcional cifrado para cambiar de equipo",
                    ].map((item) => (
                      <li key={item} className="py-2.5 flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-editorial-cobalt shrink-0" strokeWidth={2.2} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-mono-tabular text-muted-foreground">
                    Windows, Mac, Linux, iPhone y iPad
                  </span>
                  <a
                    href={APP_URL}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-foreground hover:text-primary transition-colors tactile-press group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>Abrir versión web ahora</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-4 h-4 text-primary transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
