"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Sparkles, Download, ArrowUpRight } from "lucide-react";
import { openReleaseModal, prefetchReleaseModal } from "@/components/release-announcement";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { APP_SHORT_VERSION, APP_VERSION, REPO_URL } from "@/lib/release";
import { APP_URL } from "@/lib/seo";

const LINKS = [
  { href: "/#plataformas", label: "Plataformas" },
  { href: "/funciones", label: "Funciones" },
  { href: "/blog", label: "Blog" },
  { href: "/#galeria", label: "Galería" },
  { href: "/#resenas", label: "Comunidad" },
];

const TABLET_QUICK_LINKS = [
  { href: "/funciones", label: "Funciones" },
  { href: "/blog", label: "Blog" },
];

const GITHUB_URL = REPO_URL;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const hiddenRef = useRef(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const closeDrawer = useCallback(() => {
    setOpen(false);
  }, []);

  // Smart Sticky Navbar: throttle con requestAnimationFrame y cambio de estado único
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;
    let rafId = 0;

    const updateHidden = (next: boolean) => {
      if (next !== hiddenRef.current) {
        hiddenRef.current = next;
        setHidden(next);
      }
    };

    const update = () => {
      ticking = false;
      const currentScrollY = window.scrollY;

      if (open) {
        updateHidden(false);
        return;
      }

      if (currentScrollY <= 80) {
        updateHidden(false);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY + 8) {
        updateHidden(true);
      } else if (currentScrollY < lastScrollY - 8) {
        updateHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [open]);

  // Bloqueo de scroll y gestión de foco del drawer móvil/tablet
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const raf = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
      return () => {
        window.cancelAnimationFrame(raf);
        document.body.style.overflow = originalOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [open]);

  // Cerrar drawer con la tecla Escape
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const isNavActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        inert={hidden && !open ? true : undefined}
        className={`sticky top-0 z-50 glass-panel border-b border-border pt-[env(safe-area-inset-top)] transition-transform duration-300 fp-ease-glide ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[4rem] lg:min-h-[4.5rem] py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Monogram */}
          <Link
            href="/"
            className="shrink-0 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0"
          >
            <BrandLogo versionText={APP_SHORT_VERSION} />
          </Link>

          {/* Tablet Quick Bar (768px–1023px): Navegación híbrida nativa para iPad/Tablet */}
          <nav
            aria-label="Accesos rápidos de tablet"
            className="hidden md:flex lg:hidden items-center gap-1.5 p-1 rounded-full border border-border/80 bg-muted/55"
          >
            {TABLET_QUICK_LINKS.map((l) => {
              const active = isNavActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-[color,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? "bg-card text-foreground font-semibold shadow-sm border border-border"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/80"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/descargar"
              aria-current={isNavActive("/descargar") ? "page" : undefined}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-primary text-primary-foreground hover:brightness-105 whitespace-nowrap tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Descargar</span>
              <Download className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </Link>
          </nav>

          {/* Desktop Nav (>=1024px): Dock Pill de una sola línea */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-0.5 p-1 rounded-full border border-border/80 bg-muted/55"
          >
            {LINKS.map((l) => {
              const active = isNavActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-[color,background-color] duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? "bg-card text-foreground font-semibold shadow-sm border border-border"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/90"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs (>=1024px) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => openReleaseModal()}
              onMouseEnter={() => prefetchReleaseModal()}
              onFocus={() => prefetchReleaseModal()}
              onTouchStart={() => prefetchReleaseModal()}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl text-xs font-semibold text-foreground bg-muted/70 border border-border hover:border-editorial-amber/50 hover:bg-muted tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group"
              title={`Explorar novedades de la versión ${APP_VERSION}`}
            >
              <Sparkles
                aria-hidden="true"
                className="w-3.5 h-3.5 text-editorial-amber transition-transform duration-200 ease-out group-hover:rotate-12"
                strokeWidth={2}
              />
              <span>Novedades</span>
            </button>

            <Link
              className="inline-flex items-center gap-2 ps-4 pe-3.5 h-9 rounded-xl text-xs font-semibold text-primary-foreground bg-primary hover:brightness-105 tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group"
              style={{ boxShadow: "var(--shadow-border)" }}
              href="/descargar"
              aria-current={isNavActive("/descargar") ? "page" : undefined}
            >
              <span>Descargar APK</span>
              <Download
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-y-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>

          {/* Mobile & Tablet (<1024px) Header Action Bar: ThemeToggle + 44x44px Menu Button */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              aria-controls="mobile-nav-drawer"
              aria-expanded={open}
              aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-11 min-h-[44px] min-w-[44px] px-2.5 md:px-3.5 items-center justify-center gap-2 rounded-xl border border-border bg-card text-foreground tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="relative inline-flex w-5 h-5 items-center justify-center" aria-hidden="true">
                <Menu
                  className={`w-5 h-5 absolute transition-[transform,opacity] duration-200 fp-ease-spring ${
                    open ? "opacity-0 scale-50 rotate-45" : "opacity-100 scale-100 rotate-0"
                  }`}
                  strokeWidth={2}
                />
                <X
                  className={`w-5 h-5 absolute transition-[transform,opacity] duration-200 fp-ease-spring ${
                    open ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-45"
                  }`}
                  strokeWidth={2}
                />
              </span>
              <span className="hidden md:inline text-xs font-semibold">Menú</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {open && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="lg:hidden border-t border-border glass-panel px-4 sm:px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-3.5 max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-border/60">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Navegación · Finance Pal
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Cerrar menú de navegación"
                className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Release announcement button */}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openReleaseModal();
              }}
              onFocus={() => prefetchReleaseModal()}
              onTouchStart={() => prefetchReleaseModal()}
              className="w-full min-h-[44px] flex items-center justify-between text-left py-2.5 px-3.5 rounded-xl bg-muted border border-border text-foreground font-semibold text-sm tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-editorial-amber shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Explorar Novedades v{APP_VERSION}</span>
              </span>
              <span className="text-xs font-mono uppercase bg-background px-2 py-0.5 rounded border border-border text-muted-foreground shrink-0">
                Novedades
              </span>
            </button>

            {/* Navigation Links with touch target >= 44px */}
            <nav aria-label="Navegación móvil" className="divide-y divide-border/60">
              {LINKS.map((l) => {
                const active = isNavActive(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeDrawer}
                    className={`flex items-center justify-between min-h-[44px] py-2.5 px-3 text-sm font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap ${
                      active
                        ? "text-primary font-semibold bg-muted/60"
                        : "text-foreground hover:text-primary hover:bg-muted/50"
                    }`}
                  >
                    <span>{l.label}</span>
                    {active && (
                      <span className="text-xs font-mono text-primary" aria-hidden="true">
                        Actual
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action buttons with touch target >= 44px */}
            <div className="pt-2 border-t border-border/60 grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <Link
                href="/descargar"
                aria-current={isNavActive("/descargar") ? "page" : undefined}
                onClick={closeDrawer}
                className="btn-primary w-full min-h-[44px] justify-center text-sm font-semibold"
              >
                <span>Descargar APK v{APP_VERSION}</span>
                <Download className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </Link>
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full min-h-[44px] justify-center text-sm font-medium"
              >
                <span>Abrir Web App en vivo</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost md:col-span-2 w-full min-h-[44px] justify-center text-sm font-medium text-muted-foreground"
              >
                <span>Código fuente en GitHub</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop para cerrar drawer al tocar fuera */}
      {open && (
        <div
          aria-hidden="true"
          onClick={closeDrawer}
          className="fixed inset-0 z-40 bg-black/45 lg:hidden"
        />
      )}
    </>
  );
}
