import Link from "next/link";
import { ArrowLeft, BookOpen, Download, Layers } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { REPO_URL } from "@/lib/release";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="scroll-mt-20 min-h-[70vh] flex items-center py-16 sm:py-24 focus:outline-none"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-muted border border-border text-xs font-mono font-semibold uppercase tracking-wider text-primary">
              00 / ERROR 404
            </span>
            <h1 className="font-display-v2 font-bold text-fluid-h1 text-foreground text-balance">
              No encontramos esta página
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-[60ch] leading-relaxed">
              Es posible que el enlace haya cambiado o que la dirección tenga algún error al escribirse.
              Puedes volver al inicio o ir directo a descargar Finance Pal.
            </p>
          </div>

          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Link href="/" className="btn-primary justify-center">
              <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Volver al inicio</span>
            </Link>
            <Link href="/descargar" className="btn-ghost justify-center">
              <Download className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Descargar Finance Pal</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-border flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono">
            <Link
              href="/funciones"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Layers className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Explorar funciones</span>
            </Link>
            <Link
              href="/blog"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BookOpen className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Guías de finanzas</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer repoUrl={REPO_URL} />
    </>
  );
}
