import { ArrowDownRight, ArrowUpRight, Smartphone, Monitor, Check } from "lucide-react";
import { APP_VERSION, APK_SIZE_LABEL } from "@/lib/release";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";

export function PlatformsSection() {
  return (
    <section
      id="plataformas"
      className="py-12 sm:py-16 lg:py-24 border-b border-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Composición Asimétrica de 12 Columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna de Contexto (5 Columnas) */}
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              01 / DONDE QUIERAS USARLA
            </span>
            <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
              Llévala en tu celular o{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                úsala desde tu computadora
              </EditorialHighlight>
              .
            </h2>
            <p className="text-muted-foreground editorial-text-hover text-sm sm:text-base leading-relaxed max-w-[58ch] text-pretty">
              No necesitas crear una cuenta para empezar ni quedarte atado a un solo equipo. Tu
              información se guarda de forma segura en tu propio dispositivo y funciona igual de
              rápido en Android, iPhone o computadora.
            </p>

            {/* Resumen claro en 3 filas */}
            <div className="pt-4 border-t border-border divide-y divide-border text-xs font-mono-tabular">
              <div className="py-3 flex items-center justify-between gap-3">
                <span className="text-muted-foreground">En tu celular Android</span>
                <span className="text-foreground font-semibold text-right">
                  App ligera ({APK_SIZE_LABEL}) · Sin internet
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-3">
                <span className="text-muted-foreground">En PC, Mac o iPhone</span>
                <span className="text-foreground font-semibold text-right">
                  Abre al instante en tu navegador
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Reportes y respaldos</span>
                <span className="text-foreground font-semibold text-right">
                  PDF mensual, Excel y copia segura
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Columna de Opciones (7 Columnas) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Android */}
            <ScrollReveal delay={0.06}>
              <article className="p-6 sm:p-8 rounded-2xl bg-card border border-border editorial-surface flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-primary">
                        <Smartphone className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold block">
                          Para llevar en el bolsillo
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground tracking-tight">
                          App para Android
                        </h3>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex px-2.5 py-1 rounded-lg bg-muted border border-border text-[11px] font-mono-tabular text-muted-foreground">
                      Android 8 o superior
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground editorial-text-hover leading-relaxed max-w-[65ch]">
                    Descarga la app oficial en segundos (pesa solo{" "}
                    <EditorialHighlight>{APK_SIZE_LABEL}</EditorialHighlight>). Anota gastos en la
                    calle aunque no tengas datos móviles, adjunta fotos de tus tickets y recibe un
                    aviso dentro de la app cuando salga una nueva versión.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs text-foreground">
                    {[
                      `Muy ligera (${APK_SIZE_LABEL})`,
                      "Funciona sin internet",
                      "Avisos de actualización",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/60 border border-border"
                      >
                        <Check className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={2.2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-mono-tabular text-muted-foreground">
                    Instalador oficial · {APK_SIZE_LABEL} · Gratis
                  </span>
                  <a
                    href="#descarga"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 tactile-press group"
                  >
                    <span>Descargar para Android v{APP_VERSION}</span>
                    <ArrowDownRight
                      className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      strokeWidth={2}
                    />
                  </a>
                </div>
              </article>
            </ScrollReveal>

            {/* Web / Escritorio / iPhone */}
            <ScrollReveal delay={0.14}>
              <article className="p-6 sm:p-8 rounded-2xl bg-card border border-border editorial-surface flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-editorial-cobalt">
                        <Monitor className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-editorial-cobalt font-semibold block">
                          Sin instalar nada
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground tracking-tight">
                          Computadora, iPhone y iPad
                        </h3>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex px-2.5 py-1 rounded-lg bg-muted border border-border text-[11px] font-mono-tabular text-muted-foreground">
                      Versión Web
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground editorial-text-hover leading-relaxed max-w-[65ch]">
                    Ábrela directamente desde Chrome, Safari, Edge o Firefox para revisar tus{" "}
                    <EditorialHighlight>presupuestos del mes</EditorialHighlight>, explorar tu
                    resumen anual en pantalla grande, encontrar cualquier movimiento al instante o
                    bajar tus{" "}
                    <EditorialHighlight>reportes en PDF y Excel</EditorialHighlight>.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs text-foreground">
                    {[
                      "Buscador rápido integrado",
                      "Reportes en PDF y Excel",
                      "Respaldo opcional en la nube",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/60 border border-border"
                      >
                        <Check className="w-3.5 h-3.5 text-editorial-cobalt shrink-0" strokeWidth={2.2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-mono-tabular text-muted-foreground">
                    Compatible con Windows, Mac, Linux y iOS
                  </span>
                  <a
                    href="https://financepal-web.vercel.app"
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary transition-colors tactile-press group"
                  >
                    <span>Abrir versión web ahora</span>
                    <ArrowUpRight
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
