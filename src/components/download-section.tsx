import { ArrowUpRight, Smartphone } from "lucide-react";
import type { ReleaseInfo } from "@/lib/types";
import { APK_SIZE_LABEL } from "@/lib/release";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";
import { DownloadCta } from "@/components/download-cta";
import { OpenDossierButton } from "@/components/open-dossier-button";

interface DownloadSectionProps {
  release: ReleaseInfo;
  repoUrl?: string;
}

export function DownloadSection({ release, repoUrl }: DownloadSectionProps) {
  const releasesPageUrl = repoUrl
    ? `${repoUrl}/releases`
    : release.url.replace(/\/download.*/, "").replace(/\/latest$/, "");

  return (
    <>
      {/* Web App banner */}
      <section className="fp-cv-section py-10 sm:py-12 lg:py-14 border-b border-border bg-muted/30" id="web-demo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border editorial-surface flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                  Sin instalar nada
                </span>
                <h3 className="font-display font-bold text-2xl text-foreground">
                  ¿Prefieres usarla directo en tu navegador?
                </h3>
                <p className="text-muted-foreground editorial-text-hover text-sm max-w-[60ch]">
                  Abre Finance Pal al instante desde computadora o iPhone. Tus datos{" "}
                  <EditorialHighlight>se guardan en tu propio equipo</EditorialHighlight> y puedes
                  activar respaldo en la nube cuando quieras.
                </p>
              </div>
              <div className="shrink-0 w-full md:w-auto">
                <a
                  href="https://financepal-web.vercel.app"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="btn-ghost ps-5 pe-4 group w-full md:w-auto justify-center"
                >
                  <span className="font-mono text-xs sm:text-sm">financepal-web.vercel.app</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-primary transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Download APK section */}
      <section id="descarga" className="fp-cv-section py-12 sm:py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="rounded-2xl bg-card border border-border p-6 sm:p-12 editorial-surface">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Info side (7 Columnas) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-primary border border-border text-xs font-mono font-semibold uppercase tracking-wider">
                    08 / DESCARGA GRATUITA
                  </div>
                  <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
                    Instala Finance Pal{" "}
                    <EditorialHighlight className="italic font-semibold text-primary">
                      v{release.version}
                    </EditorialHighlight>{" "}
                    en tu celular.
                  </h2>
                  <p className="text-muted-foreground editorial-text-hover text-sm sm:text-base max-w-[60ch] leading-relaxed">
                    El instalador oficial para Android pesa solo{" "}
                    <EditorialHighlight>{APK_SIZE_LABEL}</EditorialHighlight>, funciona desde Android
                    8 en adelante y opera{" "}
                    <EditorialHighlight>100% sin internet</EditorialHighlight> para que anotes tus
                    gastos donde estés.
                  </p>

                  {/* Specs grid */}
                  <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-3 text-xs font-mono-tabular">
                    {[
                      { label: "Versión", value: `v${release.version} · ${APK_SIZE_LABEL}` },
                      { label: "Compatible", value: "Android 8 o superior" },
                      { label: "Precio", value: "Gratis para siempre" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="p-3 rounded-xl bg-muted/60 border border-border flex min-[420px]:block items-center justify-between min-[420px]:items-start"
                      >
                        <span className="text-muted-foreground block text-[10px] uppercase">
                          {item.label}
                        </span>
                        <span className="text-foreground font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Buttons + Tracking Island */}
                  <DownloadCta
                    version={release.version}
                    downloadUrl={release.url}
                    releasesPageUrl={releasesPageUrl}
                  />

                  <div className="text-[11px] text-muted-foreground pt-2 border-t border-border font-mono-tabular flex flex-wrap items-center gap-2">
                    <span>✓ Descarga directa y oficial desde GitHub ·</span>
                    <OpenDossierButton
                      variant="link"
                      label="Ver ficha técnica y verificación en el dossier"
                    />
                  </div>
                </div>

                {/* Steps side (5 Columnas) */}
                <div className="lg:col-span-5 bg-muted/50 p-6 sm:p-7 rounded-xl border border-border space-y-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-border">
                    <div className="w-11 h-11 rounded-xl bg-card border border-border flex items-center justify-center text-primary shrink-0">
                      <Smartphone className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block">
                        Guía Rápida
                      </span>
                      <h3 className="font-display font-bold text-base text-foreground">
                        Instálala en 3 pasos
                      </h3>
                    </div>
                  </div>

                  <ol className="divide-y divide-border text-xs text-muted-foreground">
                    {[
                      "Pulsa «Descargar APK directo» para bajar la app en tu teléfono Android.",
                      "Abre el archivo descargado y confirma la instalación si tu navegador te pide permiso.",
                      "Empieza al instante sin registrarte: crea tus presupuestos mensuales, anota gastos y exporta reportes PDF o Excel cuando quieras.",
                    ].map((step, i) => (
                      <li key={i} className="py-3 flex items-start gap-3">
                        <span className="w-5 h-5 rounded-md bg-card text-primary border border-border flex items-center justify-center font-mono-tabular font-bold text-[11px] shrink-0">
                          0{i + 1}
                        </span>
                        <span className="leading-relaxed text-foreground/90">{step}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="p-3.5 rounded-xl bg-card border border-border text-[11px] leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">¿Ya usabas una versión anterior?</strong>{" "}
                    Instala el nuevo archivo v{release.version} encima de tu app actual: conservarás
                    todos tus movimientos, cuentas, metas y deudas intactos.
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
