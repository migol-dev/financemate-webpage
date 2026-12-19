"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Sparkles, X, Download, ExternalLink, Code2, Users } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  APP_VERSION,
  APK_DOWNLOAD_URL,
  APK_SIZE_LABEL,
  RELEASE_TAG_URL,
  SECURITY_POLICY_URL,
} from "@/lib/release";
import { APP_URL } from "@/lib/seo";
import { TrackedApkLink } from "@/components/tracked-apk-link";
import { ReleaseUserView } from "@/components/release-dossier/release-user-view";

const ReleaseTechView = dynamic(
  () => import("@/components/release-dossier/release-tech-view").then((m) => m.ReleaseTechView),
  {
    ssr: false,
    loading: () => (
      <div className="py-10 text-center text-xs font-mono text-muted-foreground">
        Cargando ficha técnica…
      </div>
    ),
  }
);

export interface ReleaseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReleaseModal({ open, onOpenChange }: ReleaseModalProps) {
  const [audienceMode, setAudienceMode] = useState<"user" | "tech">("user");
  const userTabRef = useRef<HTMLButtonElement>(null);
  const techTabRef = useRef<HTMLButtonElement>(null);

  function handleModeKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = audienceMode === "user" ? "tech" : "user";
      setAudienceMode(next);
      (next === "user" ? userTabRef : techTabRef).current?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setAudienceMode("user");
      userTabRef.current?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setAudienceMode("tech");
      techTabRef.current?.focus();
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fp-dialog-overlay fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 isolate w-[calc(100vw-1.25rem)] sm:w-[95vw] max-w-4xl max-h-[88dvh] overflow-y-auto rounded-2xl bg-card dark:bg-[#141413] border border-border text-foreground shadow-2xl p-4 sm:p-6 md:p-8 pb-[max(1.25rem,env(safe-area-inset-bottom))] overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-border">
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-primary border border-border text-xs font-mono font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-editorial-amber shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Novedades · v{APP_VERSION}</span>
              </div>
              <Dialog.Title className="font-display-v2 font-bold text-2xl sm:text-3xl text-foreground">
                Qué trae <span className="italic font-semibold text-primary" translate="no">Finance Pal</span> v{APP_VERSION}
              </Dialog.Title>
              <Dialog.Description className="text-muted-foreground text-xs sm:text-sm max-w-xl font-sans">
                {audienceMode === "user"
                  ? "Resumen claro de las mejoras prácticas para tu día a día, sin tecnicismos."
                  : "Ficha técnica de ingeniería: motores TDC/MSI e inversiones en céntimos, Schema v8, SQL PG17, MCP v3 y 657 pruebas."}
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Cerrar ventana de novedades"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted tactile-press cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Selector de 2 capas: Para usuarios (por defecto) vs Ficha técnica */}
          <div className="pt-4 pb-2">
            <div
              role="tablist"
              aria-label="Nivel de detalle de novedades"
              className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-muted border border-border max-w-md"
            >
              <button
                ref={userTabRef}
                id="release-mode-user"
                type="button"
                role="tab"
                aria-selected={audienceMode === "user"}
                aria-controls="release-panel-user"
                tabIndex={audienceMode === "user" ? 0 : -1}
                onClick={() => setAudienceMode("user")}
                onKeyDown={handleModeKeyDown}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] lg:min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  audienceMode === "user"
                    ? "bg-card text-foreground border border-border shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Users className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Resumen claro</span>
              </button>
              <button
                ref={techTabRef}
                id="release-mode-tech"
                type="button"
                role="tab"
                aria-selected={audienceMode === "tech"}
                aria-controls="release-panel-tech"
                tabIndex={audienceMode === "tech" ? 0 : -1}
                onClick={() => setAudienceMode("tech")}
                onKeyDown={handleModeKeyDown}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] lg:min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  audienceMode === "tech"
                    ? "bg-card text-foreground border border-border shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Code2 className="w-4 h-4 text-editorial-cobalt shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Ficha técnica (Devs)</span>
              </button>
            </div>
          </div>

          {audienceMode === "user" ? (
            <div id="release-panel-user" role="tabpanel" aria-labelledby="release-mode-user">
              <ReleaseUserView
                onSwitchToTech={() => setAudienceMode("tech")}
                onClose={() => onOpenChange(false)}
              />
            </div>
          ) : (
            <div id="release-panel-tech" role="tabpanel" aria-labelledby="release-mode-tech">
              <ReleaseTechView open={open} />
            </div>
          )}

          {/* Footer CTAs */}
          <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground font-mono flex items-center gap-2 flex-wrap">
              <span>
                Versión:{" "}
                <a
                  href={RELEASE_TAG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground font-bold hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  v{APP_VERSION}
                </a>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{APK_SIZE_LABEL}</span>
              <span aria-hidden="true">·</span>
              <a
                href={SECURITY_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                SECURITY.md
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-4 py-2.5 text-xs sm:text-sm"
              >
                <ExternalLink className="w-4 h-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <span>Abrir Web App</span>
              </a>
              <TrackedApkLink
                href={APK_DOWNLOAD_URL}
                className="btn-primary px-5 py-2.5 text-xs sm:text-sm"
              >
                <Download className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                <span>Descargar APK v{APP_VERSION}</span>
              </TrackedApkLink>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
