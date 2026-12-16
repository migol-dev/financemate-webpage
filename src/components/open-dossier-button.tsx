"use client";

import { Sparkles } from "lucide-react";
import { openReleaseModal, prefetchReleaseModal } from "@/components/release-announcement";
import { APP_VERSION } from "@/lib/release";
import { cn } from "@/lib/utils";

interface OpenDossierButtonProps {
  label?: string;
  variant?: "button" | "link";
  className?: string;
}

export function OpenDossierButton({
  label = `Ver novedades v${APP_VERSION}`,
  variant = "button",
  className,
}: OpenDossierButtonProps) {
  const baseClass =
    variant === "link"
      ? "inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[32px] text-primary hover:underline underline-offset-4 font-semibold cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
      <Sparkles className="w-3.5 h-3.5 text-editorial-amber shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
