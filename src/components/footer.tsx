import Link from "next/link";
import { Shield, FileText, Cookie, AlertTriangle, ExternalLink, Mail, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { APP_VERSION } from "@/lib/release";
import { APP_URL } from "@/lib/seo";

export function Footer({ repoUrl }: { repoUrl: string }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fp-cv-section border-t border-border bg-card/85 text-muted-foreground text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 pb-10 sm:pb-12 border-b border-border">
          {/* Identity & Mission */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="sm" versionText={`v${APP_VERSION}`} />

            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-sm">
              Tu app de finanzas personales, gratuita, privada y sin anuncios. Tus datos viven en tu
              propio dispositivo y funcionan sin internet.
            </p>

            <div className="pt-1 flex flex-col gap-1 text-xs text-muted-foreground font-mono">
              <p className="flex items-center gap-1.5 flex-wrap">
                <span>Desarrollado de forma independiente por</span>
                <Link
                  href="/autor/migol-dev"
                  className="inline-flex items-center min-h-[44px] lg:min-h-[32px] text-foreground font-semibold hover:text-primary underline underline-offset-4 transition-colors break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  migol-dev
                </Link>
              </p>
              <a
                href="mailto:business.migol.gg@gmail.com"
                className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-[32px] text-primary font-semibold hover:underline underline-offset-4 transition-colors break-all rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="break-all">business.migol.gg@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
              Ecosistema y Recursos
            </h2>
            <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-1 gap-1.5 sm:gap-2">
              <li>
                <Link
                  href="/descargar"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-1.5 text-foreground/85 hover:text-primary transition-colors break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Descargar APK y PWA
                </Link>
              </li>
              <li>
                <Link
                  href="/funciones"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-1.5 text-foreground/85 hover:text-primary transition-colors break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Funciones y Módulos
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-1.5 text-foreground/85 hover:text-primary transition-colors break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Guías de Finanzas
                </Link>
              </li>
              <li>
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-1.5 text-foreground/85 hover:text-primary transition-colors break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="break-words">Web App PWA</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-1.5 text-foreground/85 hover:text-primary transition-colors break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="break-words">GitHub</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  href="/autor/migol-dev"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-1.5 text-foreground/85 hover:text-primary transition-colors break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Sobre migol-dev
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>Marco Legal</span>
            </h2>
            <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-1 gap-1.5 sm:gap-2">
              <li>
                <Link
                  href="/terminos"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors group break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <FileText className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" aria-hidden="true" />
                  <span className="break-words">Términos y Condiciones</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidad"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors group break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Shield className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" aria-hidden="true" />
                  <span className="break-words">Política de Privacidad</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors group break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Cookie className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" aria-hidden="true" />
                  <span className="break-words">Cookies y Almacenamiento</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors group break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" aria-hidden="true" />
                  <span className="break-words">Aviso Legal y Deslinde</span>
                </Link>
              </li>
              <li>
                <a
                  href={`${repoUrl}/blob/main/SECURITY.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] lg:min-h-[32px] inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors group break-words rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" aria-hidden="true" />
                  <span className="break-words">Política de Seguridad (SECURITY.md)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Financial & Banking Disclaimer Notice */}
        <div className="my-8 p-4 sm:p-5 rounded-2xl bg-muted/65 border border-border text-xs leading-relaxed text-muted-foreground break-words">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-editorial-amber shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-semibold text-foreground">
                Aviso Regulatorio y Deslinde de Responsabilidad Financiera
              </p>
              <p className="break-words">
                Finance Pal es una herramienta informática de autoorganización personal desarrollada por un
                desarrollador independiente (<strong className="text-foreground">migol-dev</strong>) bajo la{" "}
                <strong className="text-foreground">Licencia de Software MIT</strong>. Finance Pal{" "}
                <strong className="text-foreground">NO</strong> es una entidad financiera, banco, fondo de inversión ni
                institución de fondos de pago electrónico (Fintech) regulada. No capta depósitos ni custodia fondos reales
                del público, y no provee asesoría financiera, contable ni fiscal. Cualquier decisión patrimonial es
                responsabilidad exclusiva del usuario. Para más detalles, consulta nuestro{" "}
                <Link
                  href="/aviso-legal"
                  className="text-foreground font-semibold underline underline-offset-4 hover:text-primary transition-colors break-words rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Aviso Legal y Deslinde Financiero
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs text-muted-foreground font-mono-tabular">
          <div className="flex items-center gap-1.5 flex-wrap text-center sm:text-left break-words">
            <span>© {currentYear} Finance Pal Project.</span>
            <span>Desarrollado por migol-dev bajo Licencia MIT.</span>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>100% Local-First y Código Abierto</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
