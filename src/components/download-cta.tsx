"use client";

import { Download, CheckCircle2, Tag, Globe, ArrowUpRight } from "lucide-react";
import { useDownloadTracking } from "@/hooks/use-download-tracking";
import { useDeviceContext } from "@/hooks/use-device-context";
import { APP_URL } from "@/lib/seo";

interface DownloadCtaProps {
  version: string;
  downloadUrl: string;
  releasesPageUrl: string;
}

export function DownloadCta({ version, downloadUrl, releasesPageUrl }: DownloadCtaProps) {
  const { hasDownloaded, logDownload } = useDownloadTracking();
  const { device } = useDeviceContext();
  const preferPwa = device === "ios" || device === "desktop";

  return (
    <div className="space-y-3 pt-1">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => logDownload(version)}
          className={
            preferPwa
              ? "btn-ghost sm:order-2 px-5 w-full sm:w-auto justify-center font-semibold"
              : "btn-primary sm:order-1 ps-6 pe-5 group w-full sm:w-auto justify-center"
          }
        >
          <span>Descargar APK directo (v{version})</span>
          <Download
            aria-hidden="true"
            className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-y-0.5"
            strokeWidth={2}
          />
        </a>

        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={
            preferPwa
              ? "btn-primary sm:order-1 ps-6 pe-5 group w-full sm:w-auto justify-center"
              : "btn-ghost sm:order-2 px-5 group w-full sm:w-auto justify-center font-semibold"
          }
        >
          <Globe className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Abrir Web App (PWA)</span>
          <ArrowUpRight
            aria-hidden="true"
            className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={releasesPageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[32px] text-xs font-mono font-medium text-muted-foreground hover:text-primary underline underline-offset-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Tag className="w-3.5 h-3.5 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Ver notas de versión y binarios en GitHub Releases</span>
        </a>
      </div>

      {hasDownloaded && (
        <div
          role="status"
          aria-live="polite"
          className="inline-flex items-center gap-2 text-xs text-primary bg-muted border border-border px-3.5 py-2.5 rounded-xl font-mono"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Descarga registrada en este navegador — gracias por confiar en Finance Pal.</span>
        </div>
      )}
    </div>
  );
}
