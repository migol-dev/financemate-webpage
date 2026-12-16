"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Check, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { APP_VERSION } from "@/lib/release";
import { TECH_PILLARS } from "@/components/release-dossier/release-data";
import { ReleaseTechPreview } from "@/components/release-dossier/release-previews";

export function ReleaseTechView({ open }: { open: boolean }) {
  const [activeTab, setActiveTab] = useState<string>(TECH_PILLARS[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkTabsScroll = useCallback(() => {
    const el = tabsRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 6);
  }, []);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el || !open) return;
    checkTabsScroll();
    const timeout = setTimeout(checkTabsScroll, 100);
    const handleScroll = () => checkTabsScroll();
    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      clearTimeout(timeout);
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [checkTabsScroll, open]);

  const handleScrollTabs = (direction: "left" | "right") => {
    const el = tabsRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "left" ? -220 : 220, behavior: "smooth" });
    setTimeout(checkTabsScroll, 250);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TECH_PILLARS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + TECH_PILLARS.length) % TECH_PILLARS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TECH_PILLARS.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(TECH_PILLARS[nextIdx].id);
      tabButtonRefs.current[nextIdx]?.focus();
    }
  };

  const selectedFeature = TECH_PILLARS.find((f) => f.id === activeTab) || TECH_PILLARS[0];

  return (
    <div className="space-y-4">
      {/* Tabs de los 7 Pilares Técnicos */}
      <div className="py-2 flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => handleScrollTabs("left")}
          disabled={!canScrollLeft}
          aria-label="Desplazar pilares a la izquierda"
          className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-border bg-card text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            canScrollLeft ? "opacity-100 shadow-sm" : "opacity-30 pointer-events-none cursor-not-allowed"
          }`}
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Pilares técnicos de la versión"
          className="flex-1 flex items-center gap-2 overflow-x-auto py-1 scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          {TECH_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabButtonRefs.current[idx] = el;
                }}
                id={`tech-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`tech-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 snap-start tactile-press cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "bg-primary text-primary-foreground font-bold shadow-sm"
                    : "bg-muted/80 text-muted-foreground hover:text-foreground hover:bg-muted border border-border"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={isActive ? 2 : 1.5} aria-hidden="true" />
                <span>{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleScrollTabs("right")}
          disabled={!canScrollRight}
          aria-label="Desplazar pilares a la derecha"
          className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-border bg-card text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            canScrollRight ? "opacity-100 shadow-sm" : "opacity-30 pointer-events-none cursor-not-allowed"
          }`}
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Contenido del Pilar Activo */}
      <div
        id={`tech-panel-${selectedFeature.id}`}
        role="tabpanel"
        aria-labelledby={`tech-tab-${selectedFeature.id}`}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch py-1"
      >
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-border bg-muted text-primary uppercase tracking-wider font-semibold">
                {selectedFeature.badge}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                Release v{APP_VERSION}
              </span>
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground tracking-tight">
              {selectedFeature.title}
            </h3>
            <p className="text-xs sm:text-sm text-primary font-medium font-sans">
              {selectedFeature.subtitle}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans">
              {selectedFeature.description}
            </p>

            <ul className="space-y-2 pt-2 text-xs text-foreground/90 font-sans">
              {selectedFeature.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-muted border border-border text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block">
                {selectedFeature.metricLabel}
              </span>
              <span className="font-mono text-base sm:text-lg font-extrabold text-primary tabular-nums">
                {selectedFeature.metricValue}
              </span>
            </div>
            <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-mono">
              <ShieldCheck className="w-4 h-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <span>Verificado v{APP_VERSION}</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ReleaseTechPreview previewType={selectedFeature.previewType} />
        </div>
      </div>
    </div>
  );
}
