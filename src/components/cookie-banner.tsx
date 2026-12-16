"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X, Check } from "lucide-react";

const CONSENT_KEY = "fp_cookie_consent_accepted";
const DISMISS_SESSION_KEY = "fp_cookie_banner_dismissed";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem(CONSENT_KEY);
      const dismissedInSession = sessionStorage.getItem(DISMISS_SESSION_KEY);
      if (!accepted && !dismissedInSession) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in restricted iframe/browser modes
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(CONSENT_KEY, "true");
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_SESSION_KEY, "true");
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Aviso de cookies y almacenamiento local"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-3 sm:bottom-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-5 duration-300 print:hidden"
    >
      <div className="p-4 sm:p-5 rounded-2xl glass-panel border editorial-surface text-foreground text-xs sm:text-sm shadow-xl">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-muted text-primary border border-border shrink-0 mt-0.5">
            <Cookie className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="flex-1 space-y-2 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display font-bold text-foreground text-sm truncate">
                Privacidad y Almacenamiento Local
              </p>
              <button
                type="button"
                onClick={handleDismiss}
                className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0 -my-2 -mr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Cerrar aviso temporalmente"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Usamos <code className="text-primary font-mono text-[11px]">localStorage</code> solo
              para guardar tus preferencias y conteo anónimo.{" "}
              <strong className="text-foreground">Cero rastreo publicitario.</strong>
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleAccept}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl font-semibold text-xs text-primary-foreground bg-primary hover:brightness-105 tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Entendido</span>
              </button>
              <Link
                href="/cookies"
                className="inline-flex items-center min-h-[44px] px-2 text-xs text-foreground hover:text-primary underline underline-offset-4 transition-colors font-medium break-words rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Política de cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
