"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { REPO_URL } from "@/lib/release";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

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
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-muted border border-border text-xs font-mono font-semibold uppercase tracking-wider text-editorial-terracotta">
              ERROR DE APLICACIÓN
            </span>
            <h1 className="font-display-v2 font-bold text-fluid-h1 text-foreground text-balance">
              Ocurrió un problema inesperado
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-[60ch] leading-relaxed">
              No pudimos completar esta pantalla en este momento. Puedes intentar cargarla de nuevo
              o regresar a la página principal.
            </p>
          </div>

          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button type="button" onClick={() => reset()} className="btn-primary justify-center">
              <RotateCcw className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Intentar de nuevo</span>
            </button>
            <Link href="/" className="btn-ghost justify-center">
              <ArrowLeft className="w-4 h-4 text-primary shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Volver al inicio</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer repoUrl={REPO_URL} />
    </>
  );
}
