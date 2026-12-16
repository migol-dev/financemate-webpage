"use client";

import type { ReactNode } from "react";
import { APP_VERSION } from "@/lib/release";
import { useDownloadTracking } from "@/hooks/use-download-tracking";

interface TrackedApkLinkProps {
  href: string;
  className?: string;
  target?: string;
  rel?: string;
  children: ReactNode;
}

export function TrackedApkLink({
  href,
  className,
  target = "_blank",
  rel = "noopener noreferrer",
  children,
}: TrackedApkLinkProps) {
  const { logDownload } = useDownloadTracking();

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={() => void logDownload(APP_VERSION)}
      className={className}
    >
      {children}
    </a>
  );
}
