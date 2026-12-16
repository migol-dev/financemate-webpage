import Link from "next/link";
import { ShieldCheck, Smartphone } from "lucide-react";
import type { ReleaseInfo } from "@/lib/types";
import { APK_SHA256, APK_SHA256_SHORT, APK_SIZE_LABEL } from "@/lib/release";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";
import { DownloadCta } from "@/components/download-cta";
import { OpenDossierButton } from "@/components/open-dossier-button";
import { CopyShaButton } from "@/components/copy-sha-button";

interface DownloadSectionProps {
  release: ReleaseInfo;
  repoUrl?: string;
}

export function DownloadSection({ release, repoUrl }: DownloadSectionProps) {
  const releasesPageUrl = repoUrl
    ? `${repoUrl}/releases`
    : release.url.replace(/\/download.*/, "").replace(/\/latest$/, "");

  return (
    <section
      id="descarga"
      className="fp-cv-section scroll-mt-20 py-12 sm:py-16 lg:py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="rounded-2xl bg-card border border-border p-6 sm:p-10 lg:p-12 editorial-surface">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Info side (7 Columnas en Tablet/Desktop) */}
              <div className="md:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-primary border border-border text-xs font-mono font-semibold uppercase tracking-wider">
                  08 / DESCARGA Y WEB APP
                </div>
                <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
                  Empieza con{" "}
                  <EditorialHighlight className="italic font-semibold text-primary">
                    Finance Pal v{release.version}
                  </EditorialHighlight>{" "}
                  en tu equipo.
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base max-w-[60ch] leading-relaxed">
                  Instala la app oficial en Android ({APK_SIZE_LABEL}, funciona desde Android 8 y{" "}
                  100% sin internet) o ábrela al instante desde el navegador en computadora, iPhone o
                  iPad.
                </p>

                {/* Specs grid */}
                <div className="grid grid-cols-1 min-[440px]:grid-cols-3 gap-2.5 sm:gap-3 text-xs font-mono-tabular">
                  {[
                    { label: "Versión", value: `v${release.version} · ${APK_SIZE_LABEL}` },
                    { label: "Compatible", value: "Android 8+ y Web PWA" },
                    { label: "Precio", value: "Gratis para siempre" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="p-3 rounded-xl bg-muted/60 border border-border flex min-[440px]:block items-center justify-between min-[440px]:items-start"
                    >
                      <span className="text-muted-foreground block text-xs uppercase">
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

                {/* Aviso calmado sobre nombre real del APK y verificación SHA-256 (F1) */}
                <div className="p-3.5 rounded-xl bg-muted/45 border border-border text-xs text-muted-foreground space-y-2 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      El archivo oficial de Android se descarga desde GitHub Releases con el nombre{" "}
                      <code className="font-mono text-foreground font-semibold">financemate.apk</code>{" "}
                      (huella SHA-256 <code className="font-mono text-foreground">{APK_SHA256_SHORT}</code>).
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pl-6 font-mono text-xs">
                    <CopyShaButton sha256={APK_SHA256} className="min-h-[44px] lg:min-h-[34px] py-1.5" />
                    <Link
                      href="/descargar#verificacion"
                      className="inline-flex items-center min-h-[44px] lg:min-h-[32px] text-primary font-semibold hover:underline underline-offset-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Verificar SHA-256 y guía completa →
                    </Link>
                    <OpenDossierButton
                      variant="link"
                      label={`Ver novedades v${release.version}`}
                      className="min-h-[44px] lg:min-h-[32px]"
                    />
                  </div>
                </div>
              </div>

              {/* Steps side (5 Columnas en Tablet/Desktop) */}
              <div className="md:col-span-5 bg-muted/50 p-5 sm:p-7 rounded-xl border border-border space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <div className="w-11 h-11 rounded-xl bg-card border border-border flex items-center justify-center text-primary shrink-0">
                    <Smartphone className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block">
                      Guía rápida Android
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-lg text-foreground">
                      Instálala en 3 pasos
                    </h3>
                  </div>
                </div>

                <ol className="divide-y divide-border text-xs sm:text-sm text-muted-foreground">
                  {[
                    "Pulsa «Descargar APK directo» para bajar financemate.apk desde GitHub Releases.",
                    "Ábrelo en tu celular y, si Android lo solicita la primera vez, activa «Instalar aplicaciones desconocidas» para tu navegador.",
                    "Empieza sin crear cuenta: arma tus presupuestos mensuales, anota gastos y exporta reportes PDF o Excel sin internet.",
                  ].map((step, i) => (
                    <li key={i} className="py-3 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-md bg-card text-primary border border-border flex items-center justify-center font-mono-tabular font-bold text-xs shrink-0">
                        0{i + 1}
                      </span>
                      <span className="leading-relaxed text-foreground/90">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="p-3.5 rounded-xl bg-card border border-border text-xs leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">¿Ya usabas una versión anterior?</strong>{" "}
                  Instala v{release.version} encima de tu app actual: tus movimientos, cuentas,
                  metas y deudas se conservan intactos.
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
