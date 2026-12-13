"use client";

import { Sparkles } from "lucide-react";
import { openReleaseModal, prefetchReleaseModal } from "@/components/release-announcement";
import { cn } from "@/lib/utils";

interface OpenDossierButtonProps {
  label?: string;
  variant?: "button" | "link";
  className?: string;
}

export function OpenDossierButton({
  label = "Ver ficha técnica v2.4.0",
  variant = "button",
  className,
}: OpenDossierButtonProps) {
  const baseClass =
    variant === "link"
      ? "inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 font-semibold cursor-pointer"
      : "btn-ghost px-4 py-2.5 text-xs justify-center cursor-pointer";

  return (
    <button
      type="button"
      onClick={() => openReleaseModal()}
      onMouseEnter={() => prefetchReleaseModal()}
      onFocus={() => prefetchReleaseModal()}
      onTouchStart={() => prefetchReleaseModal()}
      className={cn(baseClass, className)}
    >
      <Sparkles className="w-3.5 h-3.5 text-editorial-amber shrink-0" strokeWidth={1.75} />
      <span>{label}</span>
    </button>
  );
}
