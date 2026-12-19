import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CopyShaButton } from "@/components/copy-sha-button";
import { TrackedApkLink } from "@/components/tracked-apk-link";
import {
  BRAND,
  SITE_URL,
  REPO_URL,
  APK_DOWNLOAD_URL,
  APP_URL,
  APP_VERSION,
} from "@/lib/seo";
import { APK_SIZE_LABEL, APK_SHA256, APK_SHA256_SHORT, SECURITY_POLICY_URL } from "@/lib/release";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildSoftwareApplicationSchema,
} from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: `Descargar Finance Pal v${APP_VERSION} (APK Oficial Android y Web PWA)`,
  description:
    `Descarga gratis el APK oficial de Finance Pal v${APP_VERSION} (${APK_SIZE_LABEL}) para Android o usa la Web PWA sin conexión en iOS, Windows, macOS y Linux.`,
  keywords: [
    "descargar finance pal",
    "finance pal apk",
    "descargar finance pal gratis",
    "finance pal android",
    "finance pal web app",
    "app de finanzas personales apk",
  ],
  alternates: {
    canonical: "/descargar",
  },
  openGraph: {
    type: "website",
    siteName: BRAND,
    locale: "es_419",
    title: `Descargar Finance Pal v${APP_VERSION} Gratis | Android APK y Web PWA`,
    description:
      "Instalador directo verificado desde GitHub Releases y acceso inmediato a la Web App PWA 100% Local-First.",
    url: `${SITE_URL}/descargar`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Descargar Finance Pal v${APP_VERSION} Gratis | Android APK y Web PWA`,
    description:
      `Descarga gratis el APK oficial de Finance Pal v${APP_VERSION} (${APK_SIZE_LABEL}) para Android o usa la Web PWA sin conexión en iOS, Windows, macOS y Linux.`,
  },
};

const ANDROID_STEPS = [
  {
    step: "01",
    title: "Descarga el archivo APK oficial",
    detail:
      `Pulsa el botón «Descargar APK Oficial (v${APP_VERSION})» para obtener financemate.apk (${APK_SIZE_LABEL}) compilado directamente desde el repositorio oficial de GitHub Releases.`,
  },
  {
    step: "02",
    title: "Autoriza la instalación desde tu navegador",
    detail:
      "Al abrir el archivo en Android, si es la primera vez que instalas un APK directo, activa el permiso «Instalar aplicaciones desconocidas» para tu navegador.",
  },
  {
    step: "03",
    title: `Inicia sin cuenta y aprovecha v${APP_VERSION}`,
    detail:
      `Abre Finance Pal al instante y organiza tus tarjetas de crédito, compras a MSI, cuentas de inversión, conceptos fijos, presupuestos mensuales con alertas, metas y reportes en PDF o Excel sin internet. La v${APP_VERSION} incluye migración local automática, protección contra capturas en Android y avisos de nuevas versiones.`,
  },
];

const PWA_STEPS = [
  {
    step: "01",
    title: "Abre la aplicación web oficial",
    detail:
      "Accede a financepal-web.vercel.app desde Safari (iPhone/iPad) o Chrome/Edge/Brave (escritorio o Android).",
  },
  {
    step: "02",
    title: "Añádela a tu pantalla de inicio",
    detail:
      "En iOS pulsa «Compartir → Agregar a pantalla de inicio». En escritorio o Android pulsa el ícono «Instalar aplicación» en la barra de direcciones.",
  },
  {
    step: "03",
    title: "Sincroniza mediante respaldos cifrados AES-256",
    detail:
      "Puedes exportar una copia de seguridad cifrada desde tu teléfono y restaurarla en tu computadora en segundos.",
  },
];

export default function DescargarPage() {
  return (
    <>
      <JsonLd data={buildSoftwareApplicationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Descargar", path: "/descargar" },
        ])}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="scroll-mt-20 min-h-screen focus:outline-none">
        {/* Hero Asimétrico de Descarga (7/5 Split) */}
        <section className="py-12 sm:py-16 lg:py-24 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Ruta de navegación"
              className="mb-8 flex items-center gap-2 text-xs font-mono text-muted-foreground"
            >
              <Link
                href="/"
                className="min-h-[44px] inline-flex items-center px-1 hover:text-foreground transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-foreground font-semibold">Descargar</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs font-mono text-muted-foreground">
                  <span className="text-primary font-semibold">
                    DISTRIBUCIÓN OFICIAL · v{APP_VERSION}
                  </span>
                  <span>·</span>
                  <span>Licencia MIT</span>
                </div>

                <h1 className="font-display-v2 font-bold text-fluid-h1 text-foreground text-balance">
                  Descarga{" "}
                  <span className="italic font-semibold text-primary">
                    Finance Pal
                  </span>{" "}
                  gratis en tu dispositivo.
                </h1>

                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-[60ch]">
                  Elige entre el paquete nativo <strong className="text-foreground">APK para Android</strong>{" "}
                  distribuido desde GitHub Releases o la{" "}
                  <strong className="text-foreground">Web App Progresiva (PWA)</strong>{" "}
                  compatible con iOS, Windows, macOS y Linux. Sin publicidad, sin cuentas
                  obligatorias y 100% Local-First.
                </p>

                <div className="pt-2 space-y-3">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                    <TrackedApkLink
                      href={APK_DOWNLOAD_URL}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-primary-foreground bg-primary hover:brightness-105 tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <Download className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Descargar APK Oficial (v{APP_VERSION})</span>
                    </TrackedApkLink>
                    <a
                      href={APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-foreground bg-card border border-border hover:border-foreground/30 tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Globe className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>Abrir Web App (PWA)</span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[60ch]">
                    Nota sobre el archivo: el paquete oficial se descarga desde GitHub Releases con el nombre{" "}
                    <code className="font-mono text-foreground font-semibold">financemate.apk</code> ({APK_SIZE_LABEL}). Puedes comprobar su huella SHA-256 abajo.
                  </p>
                </div>
              </div>

              {/* Ficha Técnica de la Compilación (5 Columnas) */}
              <div id="verificacion" className="scroll-mt-24 lg:col-span-5 lg:border-l border-border lg:pl-10 space-y-5">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Ficha técnica de la versión
                </p>
                <div className="divide-y divide-border border-y border-border text-sm">
                  <div className="py-3.5 flex flex-col min-[400px]:flex-row min-[400px]:items-baseline justify-between gap-1 min-[400px]:gap-4">
                    <span className="text-muted-foreground">Versión estable</span>
                    <span className="font-mono-tabular font-bold text-foreground break-words">
                      v{APP_VERSION} · {APK_SIZE_LABEL} (SHA {APK_SHA256_SHORT})
                    </span>
                  </div>
                  <div className="py-3.5 flex flex-col min-[400px]:flex-row min-[400px]:items-baseline justify-between gap-1 min-[400px]:gap-4">
                    <span className="text-muted-foreground">Requisitos Android</span>
                    <span className="font-mono-tabular font-semibold text-foreground break-words">
                      Android 8.0 (API 26) – 16 · Capacitor 9.2
                    </span>
                  </div>
                  <div className="py-3.5 flex flex-col min-[400px]:flex-row min-[400px]:items-baseline justify-between gap-1 min-[400px]:gap-4">
                    <span className="text-muted-foreground">Cifrado y Seguridad</span>
                    <a
                      href={SECURITY_POLICY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] lg:min-h-[32px] inline-flex items-center font-mono-tabular font-semibold text-primary hover:underline break-words rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      AES-GCM 256 · SECURITY.md ↗
                    </a>
                  </div>
                  <div className="py-3.5 flex flex-col min-[400px]:flex-row min-[400px]:items-baseline justify-between gap-1 min-[400px]:gap-4">
                    <span className="text-muted-foreground">Licencia y Costo</span>
                    <span className="font-mono-tabular font-semibold text-foreground break-words">
                      MIT Open Source · $0 Gratis
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <CopyShaButton sha256={APK_SHA256} />
                  <a
                    href={`${REPO_URL}/releases`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary hover:underline underline-offset-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring px-1"
                  >
                    <span>Verificar en GitHub Releases</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guías de Instalación en 2 Columnas Editoriales (Tablet y Desktop) */}
        <section className="py-12 sm:py-16 lg:py-24 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 lg:gap-16">
              {/* Android APK (6 Columnas) */}
              <div className="md:col-span-6 space-y-6">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                    OPCIÓN A · ANDROID NATIVO
                  </span>
                </div>
                <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground">
                  Cómo instalar el APK en Android en 3 pasos
                </h2>
                <div className="divide-y divide-border border-y border-border">
                  {ANDROID_STEPS.map((item) => (
                    <div key={item.step} className="py-5 flex gap-4 items-start">
                      <span className="font-mono-tabular font-bold text-lg text-primary shrink-0">
                        {item.step}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-base text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-muted/60 border border-border text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">¿Actualizas desde una versión anterior?</strong>{" "}
                  Instala el APK v{APP_VERSION} encima de tu versión actual: tus cuentas,
                  movimientos, metas y deudas se migran automáticamente sin perder ningún dato.
                </div>
              </div>

              {/* Web App PWA (6 Columnas) */}
              <div className="md:col-span-6 space-y-6">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                    OPCIÓN B · WEB APP / PWA MULTIPLATAFORMA
                  </span>
                </div>
                <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground">
                  Cómo usar Finance Pal en iPhone, iPad, PC o Mac
                </h2>
                <div className="divide-y divide-border border-y border-border">
                  {PWA_STEPS.map((item) => (
                    <div key={item.step} className="py-5 flex gap-4 items-start">
                      <span className="font-mono-tabular font-bold text-lg text-primary shrink-0">
                        {item.step}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-base text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Verificación de Seguridad y Código Abierto */}
        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-primary uppercase">
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
                  <span>Garantía de Integridad y Privacidad</span>
                </div>
                <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground">
                  ¿Por qué distribuimos el APK directamente desde GitHub?
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[65ch]">
                  Distribuir el paquete oficial a través de GitHub Releases permite que
                  cualquier usuario verifique que el archivo proviene exactamente del
                  código fuente público, sin SDKs de rastreo comercial ni demoras de
                  intermediarios.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  href="/funciones/privacidad-y-cifrado"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-muted hover:bg-primary hover:text-primary-foreground border border-border text-xs sm:text-sm font-semibold text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Conocer el cifrado AES-GCM 256</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer repoUrl={REPO_URL} />
    </>
  );
}
