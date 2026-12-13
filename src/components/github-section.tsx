import { Lock, Database, ShieldCheck, ArrowUpRight, Tag, Star } from "lucide-react";
import { APP_VERSION, SECURITY_POLICY_URL } from "@/lib/release";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";
import { OpenDossierButton } from "@/components/open-dossier-button";

const SECURITY_LAYERS = [
  {
    code: "01 · PRIVACIDAD REAL",
    icon: Database,
    accentClass: "text-editorial-emerald",
    title: "Tus datos se quedan en tu dispositivo",
    desc: "Todo lo que anotas vive en la memoria de tu propio teléfono o computadora. No conectamos tus cuentas bancarias, no mostramos anuncios y no vendemos tu información.",
    spec: "Sin anuncios · Sin rastreadores · Funciona sin internet",
  },
  {
    code: "02 · DISCRECIÓN POR DEFECTO",
    icon: Lock,
    accentClass: "text-editorial-cobalt",
    title: "Protegida frente a miradas y accidentes",
    desc: "Oculta tus saldos en público con un toque, recibe alertas de presupuestos o pagos sin mostrar montos en la pantalla bloqueada y recupera lo que borres durante 30 días.",
    spec: "Alertas sin cifras · Modo discreto · Papelera de 30 días",
  },
  {
    code: "03 · LIBERTAD TOTAL",
    icon: ShieldCheck,
    accentClass: "text-editorial-amber",
    title: "Exporta tus datos o borra tu cuenta cuando quieras",
    desc: "Baja tu historial completo en PDF, Excel o copia de respaldo. Y si activaste el respaldo en la nube, puedes eliminar tu cuenta, datos y fotos de tickets para siempre desde Ajustes.",
    spec: "Reportes PDF y Excel · Eliminación definitiva desde Ajustes",
  },
];

export function GithubSection({ repoUrl }: { repoUrl: string }) {
  return (
    <section id="seguridad" className="fp-cv-section py-12 sm:py-16 lg:py-24 border-b border-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna Izquierda: Transparencia y Código Abierto (5 Columnas) */}
          <ScrollReveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                06 / PRIVACIDAD Y TRANSPARENCIA
              </span>
              <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
                Tu privacidad protegida{" "}
                <EditorialHighlight className="italic font-semibold text-primary">
                  de verdad
                </EditorialHighlight>
                , no solo con promesas.
              </h2>
              <p className="text-muted-foreground editorial-text-hover text-sm sm:text-base leading-relaxed max-w-[58ch] text-pretty">
                Finance Pal no vive de vender datos ni de suscripciones sorpresa. Todo el proyecto
                es{" "}
                <EditorialHighlight>abierto y verificable en GitHub</EditorialHighlight>, y si
                quieres revisar los detalles técnicos de la versión {APP_VERSION}, los tienes a un
                clic en el dossier.
              </p>
            </div>

            {/* Ficha de Transparencia */}
            <div className="rounded-2xl bg-card border border-border p-6 editorial-surface space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                    Proyecto Abierto
                  </span>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    Código abierto y verificable
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-muted border border-border text-xs font-mono text-primary font-semibold">
                  Gratis
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Cualquier persona puede revisar cómo funciona la app, consultar el historial de
                cambios o explorar la ficha técnica completa de la actualización v{APP_VERSION}.
              </p>

              <div className="flex flex-col min-[420px]:flex-row flex-wrap gap-2.5">
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary ps-5 pe-4 py-2.5 text-xs justify-center group"
                >
                  <span>Ver en GitHub</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
                <OpenDossierButton label={`Ver ficha técnica v${APP_VERSION}`} />
                <a
                  href={`${repoUrl}/releases`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost px-4 py-2.5 text-xs justify-center"
                >
                  <Tag className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} />
                  <span>Versiones</span>
                </a>
                <a
                  href={SECURITY_POLICY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost px-4 py-2.5 text-xs justify-center"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-editorial-emerald" strokeWidth={1.75} />
                  <span>Seguridad</span>
                </a>
              </div>

              <div className="pt-3 border-t border-border flex items-center gap-2 text-xs text-muted-foreground font-mono">
                <Star className="w-3.5 h-3.5 text-editorial-amber fill-current" />
                <span>¿Te ayuda la app? Apoya el proyecto con una estrella en GitHub</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Columna Derecha: 3 garantías claras para cualquier usuario (7 Columnas) */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {SECURITY_LAYERS.map((layer) => {
                const Icon = layer.icon;
                return (
                  <article
                    key={layer.code}
                    className="py-7 sm:py-8 flex flex-col sm:flex-row items-start gap-5 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:scale-105">
                      <Icon className={`w-5 h-5 ${layer.accentClass}`} strokeWidth={1.75} />
                    </div>
                    <div className="space-y-2 flex-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                        {layer.code}
                      </span>
                      <h3 className="font-display font-bold text-xl text-foreground tracking-tight">
                        <EditorialHighlight>{layer.title}</EditorialHighlight>
                      </h3>
                      <p className="text-sm text-muted-foreground editorial-text-hover leading-relaxed max-w-[62ch]">
                        {layer.desc}
                      </p>
                      <div className="pt-2 text-xs font-mono-tabular text-primary font-medium">
                        ✓ {layer.spec}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
