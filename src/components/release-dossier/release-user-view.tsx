import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import { USER_HIGHLIGHTS } from "@/components/release-dossier/release-data";
import { APP_VERSION } from "@/lib/release";

interface ReleaseUserViewProps {
  onSwitchToTech: () => void;
  onClose: () => void;
}

export function ReleaseUserView({ onSwitchToTech, onClose }: ReleaseUserViewProps) {
  return (
    <div className="space-y-6 py-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {USER_HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.id}
              className="p-5 rounded-2xl bg-muted/45 border border-border space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-card border border-border text-xs font-mono font-semibold text-primary">
                    {item.tag}
                  </span>
                  <Icon className={`w-4 h-4 ${item.accentClass}`} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <p className="pt-2 border-t border-border text-xs font-medium text-foreground">
                {item.benefit}
              </p>
            </article>
          );
        })}
      </div>

      {/* Puente progresivo hacia la capa técnica y guías */}
      <div className="p-4 rounded-xl bg-muted/35 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-foreground">
            ¿Quieres revisar la ficha técnica de ingeniería v{APP_VERSION}?
          </p>
          <p className="text-xs text-muted-foreground">
            Explora el detalle de motores MSI/inversiones, Schema v8, seguridad SQL anti-PAN/CVV, MCP v3 y 657 pruebas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSwitchToTech}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-card border border-border hover:border-primary/40 text-xs font-semibold text-foreground tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Code2 className="w-4 h-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <span>Ver ficha técnica</span>
          </button>
          <Link
            href="/descargar"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-semibold text-primary hover:underline underline-offset-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Guía de instalación</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
