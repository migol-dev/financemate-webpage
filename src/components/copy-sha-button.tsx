"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyShaButtonProps {
  sha256: string;
  className?: string;
}

export function CopyShaButton({ sha256, className = "" }: CopyShaButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(sha256);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2400);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copiar huella criptográfica SHA-256 completa"
        className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border border-border bg-card text-foreground hover:bg-muted transition-colors tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
      >
        {status === "copied" ? (
          <Check className="w-3.5 h-3.5 text-editorial-emerald shrink-0" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>
          {status === "copied"
            ? "SHA-256 copiado"
            : status === "error"
              ? "Copia manual disponible"
              : "Copiar SHA-256"}
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied"
          ? "Huella SHA-256 copiada al portapapeles."
          : status === "error"
            ? "No se pudo copiar automáticamente; selecciona el código SHA-256."
            : ""}
      </span>
    </div>
  );
}
