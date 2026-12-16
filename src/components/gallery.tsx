"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/lib/types";
import { EditorialHighlight, ScrollReveal } from "@/components/editorial-motion";
import { EXPLORER_SLIDES } from "@/components/app-explorer/app-explorer-data";
import {
  ExplorerScreenInicio,
  ExplorerScreenPresupuestos,
  ExplorerScreenMovimientos,
  ExplorerScreenMetas,
  ExplorerScreenDeudas,
} from "@/components/app-explorer/app-explorer-screens";

const SCREEN_COMPONENTS = [
  ExplorerScreenInicio,
  ExplorerScreenPresupuestos,
  ExplorerScreenMovimientos,
  ExplorerScreenMetas,
  ExplorerScreenDeudas,
] as const;

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [current, setCurrent] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const total = EXPLORER_SLIDES.length;

  function prev() {
    setCurrent((c) => (c - 1 + total) % total);
  }
  function next() {
    setCurrent((c) => (c + 1) % total);
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (deltaX < -40) next();
    else if (deltaX > 40) prev();
    setTouchStartX(null);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
    refs: React.MutableRefObject<Array<HTMLButtonElement | null>> = tabRefs
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % total;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + total) % total;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = total - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setCurrent(nextIdx);
      refs.current[nextIdx]?.focus();
    }
  };

  const activeSlide = EXPLORER_SLIDES[current];
  const ActiveScreen = SCREEN_COMPONENTS[current];

  // Mostrar únicamente capturas reales subidas en Supabase (excluye placeholders SVG)
  const realScreenshots = images.filter(
    (img) => img.image_url && !img.image_url.startsWith("/gallery/placeholder-")
  );

  return (
    <section
      id="galeria"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 border-b border-border relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabecera Editorial de 12 Columnas */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 pb-8 border-b border-border">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              02 / CONOCE LA APP POR DENTRO
            </span>
            <h2 className="font-display-v2 font-bold text-fluid-h2 text-foreground text-balance">
              Clara, ordenada y{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                fácil de usar
              </EditorialHighlight>{" "}
              desde el primer día.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-pretty">
              Recorre las 5 pantallas principales de Finance Pal en modo claro o nocturno. Todo está
              pensado para que veas tu saldo, presupuestos y metas sin menús confusos.
            </p>
          </div>
        </ScrollReveal>

        {/* Móvil (< 768px): Selector horizontal de píldoras >= 44px */}
        <div
          role="tablist"
          aria-label="Pantallas de la aplicación"
          className="flex md:hidden items-center gap-1.5 p-1.5 w-full max-w-full min-w-0 rounded-2xl bg-muted border border-border overflow-x-auto no-scrollbar snap-x snap-mandatory mb-6"
        >
          {EXPLORER_SLIDES.map((slide, idx) => {
            const active = idx === current;
            return (
              <button
                key={slide.id}
                ref={(el) => {
                  mobileTabRefs.current[idx] = el;
                }}
                id={`explorer-tab-mobile-${slide.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`explorer-panel-${slide.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setCurrent(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx, mobileTabRefs)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono tactile-press cursor-pointer shrink-0 snap-start whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-card text-foreground font-semibold border border-border shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {slide.step} · {slide.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Master-Detail: Tablet (md:) y Desktop (lg:) en 12 columnas; Móvil apilado limpio */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start min-w-0">
          {/* Lista de pantallas Tablet/Desktop (5 Columnas) */}
          <div className="hidden md:flex md:col-span-5 flex-col gap-2">
            <div
              role="tablist"
              aria-label="Pantallas de la aplicación"
              aria-orientation="vertical"
              className="divide-y divide-border border-y border-border"
            >
              {EXPLORER_SLIDES.map((slide, idx) => {
                const active = idx === current;
                return (
                  <button
                    key={slide.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`explorer-tab-${slide.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`explorer-panel-${slide.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setCurrent(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`w-full min-h-[56px] py-4 px-3.5 text-left transition-colors cursor-pointer rounded-xl my-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      active
                        ? "bg-card border border-border shadow-sm"
                        : "hover:bg-muted/50 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-xs font-mono font-semibold uppercase tracking-wider ${
                          active ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {slide.step} / {slide.shortLabel}
                      </span>
                      {active && (
                        <span className="text-xs font-mono text-primary font-semibold">
                          Activa
                        </span>
                      )}
                    </div>
                    <div className="font-display font-bold text-base lg:text-lg text-foreground">
                      {slide.title}
                    </div>
                    {active && (
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">
                        {slide.desc}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {activeSlide.featureHref && (
              <div className="pt-2">
                <Link
                  href={activeSlide.featureHref}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Explorar módulo completo de {activeSlide.shortLabel.toLowerCase()}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* Escenario de pantalla viva (7 Columnas en Tablet/Desktop) */}
          <div
            className="md:col-span-7 min-w-0 w-full space-y-4 touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Controles fijos en la parte superior para evitar saltos verticales entre pantallas */}
            <div className="flex items-center justify-between gap-2 pb-1">
              <button
                type="button"
                aria-label="Pantalla anterior"
                onClick={prev}
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[44px] px-3 min-[380px]:px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-card hover:bg-muted text-foreground border border-border tactile-press cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="w-4 h-4 text-primary shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <span
                aria-live="polite"
                className="text-xs font-mono-tabular text-muted-foreground font-medium text-center whitespace-nowrap"
              >
                <span className="hidden min-[380px]:inline">Pantalla </span>
                {current + 1}
                <span className="hidden min-[380px]:inline"> de </span>
                <span className="min-[380px]:hidden">/</span>
                {total}
              </span>

              <button
                type="button"
                aria-label="Siguiente pantalla"
                onClick={next}
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[44px] px-3 min-[380px]:px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-card hover:bg-muted text-foreground border border-border tactile-press cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4 text-primary shrink-0" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Resumen móvil de la pantalla activa */}
            <div className="md:hidden space-y-1.5 pb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold block">
                {activeSlide.badge}
              </span>
              <h3 className="font-display font-bold text-xl text-foreground">
                {activeSlide.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{activeSlide.desc}</p>
            </div>

            <div
              id={`explorer-panel-${activeSlide.id}`}
              role="tabpanel"
              aria-labelledby={`explorer-tab-${activeSlide.id} explorer-tab-mobile-${activeSlide.id}`}
              className="max-w-lg mx-auto md:max-w-none"
            >
              <ActiveScreen />
            </div>
          </div>
        </div>

        {/* Capturas reales solo si existen imágenes subidas en Supabase */}
        {realScreenshots.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
              Capturas reales de la aplicación
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {realScreenshots.map((img) => (
                <a
                  key={img.id}
                  href={img.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver captura: ${img.title}`}
                  className="relative h-24 w-24 overflow-hidden rounded-xl border border-border opacity-90 hover:opacity-100 tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Image src={img.image_url} alt={img.title} fill sizes="96px" className="object-cover" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
