import React from "react";
import { GripVertical, MoreHorizontal, Plus } from "lucide-react";

function ScreenShell({
  title,
  subtitle,
  actionLabel,
  activeTab,
  children,
}: {
  title: string;
  subtitle: string;
  actionLabel: string;
  activeTab: number;
  children: React.ReactNode;
}) {
  const navItems = ["Inicio", "Movs", "Límites", "Más"];

  return (
    <div className="min-h-[540px] sm:min-h-[560px] rounded-2xl bg-card border border-border editorial-surface overflow-hidden flex flex-col justify-between text-left select-none">
      {/* Cabecera de pantalla viva adaptada a Claro y Oscuro */}
      <div className="px-4 sm:px-5 py-3 bg-muted/65 border-b border-border flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-xs shrink-0">
            FP
          </div>
          <div className="min-w-0">
            <h4 className="font-display font-bold text-sm sm:text-base text-foreground truncate">
              {title}
            </h4>
            <p className="text-xs font-mono text-muted-foreground truncate">{subtitle}</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-primary text-primary-foreground font-semibold text-xs shrink-0">
          {actionLabel}
        </span>
      </div>

      {/* Cuerpo */}
      <div className="p-4 sm:p-5 space-y-3.5 flex-1">{children}</div>

      {/* Barra inferior de referencia (no interactiva, solo contextual) */}
      <div
        aria-hidden="true"
        className="px-4 py-2.5 bg-muted/50 border-t border-border grid grid-cols-4 items-center text-center text-xs font-mono text-muted-foreground"
      >
        {navItems.map((item, idx) => (
          <span
            key={item}
            className={idx === activeTab ? "text-primary font-bold" : ""}
          >
            {idx === activeTab ? `● ${item}` : item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ExplorerScreenInicio() {
  return (
    <ScreenShell
      title="Tu resumen"
      subtitle="Finance Pal · Local-First"
      actionLabel="Buscar"
      activeTab={0}
    >
      <div className="p-4 rounded-xl bg-muted/55 border border-border space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Disponible para usar
          </span>
          <MoreHorizontal className="w-4 h-4 text-muted-foreground" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="font-display font-bold text-2xl sm:text-3xl text-foreground font-mono-tabular tracking-tight">
          $9,520.00
        </div>
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border text-xs font-mono-tabular">
          <div>
            <span className="text-muted-foreground block">Entradas</span>
            <span className="font-bold text-editorial-emerald">$12,000</span>
          </div>
          <div>
            <span className="text-muted-foreground block">Gastos</span>
            <span className="font-bold text-editorial-terracotta">$2,480</span>
          </div>
          <div>
            <span className="text-muted-foreground block">Ahorro</span>
            <span className="font-bold text-editorial-cobalt">$500</span>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-muted/35 border border-border space-y-2.5">
        <div className="flex justify-between items-center gap-2 text-xs font-mono">
          <span className="text-muted-foreground font-semibold">PRESUPUESTOS DEL MES</span>
          <span className="text-primary font-semibold">2 activos</span>
        </div>
        <div className="space-y-2 text-xs font-mono-tabular">
          <div className="flex justify-between">
            <span className="text-foreground font-sans font-medium">Alimentación</span>
            <span className="text-editorial-emerald font-semibold">77%</span>
          </div>
          <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
            <div className="bg-editorial-emerald h-full w-[77%] rounded-full" />
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-foreground font-sans font-medium">Salidas y ocio</span>
            <span className="text-editorial-amber font-semibold">84% · Aviso</span>
          </div>
          <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
            <div className="bg-editorial-amber h-full w-[84%] rounded-full" />
          </div>
        </div>
      </div>

      <div className="divide-y divide-border border-t border-border text-xs sm:text-sm">
        <div className="py-2.5 flex items-center justify-between gap-2">
          <div>
            <div className="font-semibold text-foreground">Café de la mañana</div>
            <div className="text-xs text-muted-foreground">Alimentación · Efectivo</div>
          </div>
          <span className="text-editorial-terracotta font-bold font-mono-tabular">-$45.00</span>
        </div>
        <div className="py-2.5 flex items-center justify-between gap-2">
          <div>
            <div className="font-semibold text-foreground">Pago de quincena</div>
            <div className="text-xs text-muted-foreground">Ingreso · Banco</div>
          </div>
          <span className="text-editorial-emerald font-bold font-mono-tabular">+$6,000.00</span>
        </div>
      </div>
    </ScreenShell>
  );
}

export function ExplorerScreenPresupuestos() {
  return (
    <ScreenShell
      title="Presupuestos del mes"
      subtitle="Límites por categoría"
      actionLabel="+ Nuevo límite"
      activeTab={2}
    >
      <div className="p-4 rounded-xl bg-muted/55 border border-border space-y-2 font-mono-tabular">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>TOTAL PRESUPUESTADO</span>
          <span className="text-editorial-amber font-bold">85% usado</span>
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-display text-2xl font-bold text-foreground">$5,180</span>
          <span className="text-xs text-muted-foreground">de $6,100</span>
        </div>
        <div className="w-full bg-card h-2 rounded-full overflow-hidden border border-border">
          <div className="bg-editorial-amber h-full w-[85%] rounded-full" />
        </div>
      </div>

      <div className="divide-y divide-border border-y border-border text-xs">
        {[
          { name: "Alimentación", spent: "$2,450", limit: "$3,200", pct: 77, badge: "En orden", badgeColor: "text-editorial-emerald", barColor: "bg-editorial-emerald" },
          { name: "Salidas y ocio", spent: "$1,260", limit: "$1,500", pct: 84, badge: "Aviso 80%", badgeColor: "text-editorial-amber", barColor: "bg-editorial-amber" },
          { name: "Transporte", spent: "$1,470", limit: "$1,400", pct: 100, badge: "Superado", badgeColor: "text-editorial-terracotta", barColor: "bg-editorial-terracotta" },
        ].map((b) => (
          <div key={b.name} className="py-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-sm text-foreground">{b.name}</span>
              <span className={`text-xs font-mono font-bold ${b.badgeColor}`}>{b.badge}</span>
            </div>
            <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
              <div className={`${b.barColor} h-full rounded-full`} style={{ width: `${b.pct}%` }} />
            </div>
            <div className="flex justify-between text-xs font-mono-tabular text-muted-foreground">
              <span>Gastado: {b.spent}</span>
              <span>Límite: {b.limit}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs font-mono text-muted-foreground text-center pt-1">
        Alertas discretas en tu celular sin mostrar montos en pantalla bloqueada
      </p>
    </ScreenShell>
  );
}

export function ExplorerScreenMovimientos() {
  return (
    <ScreenShell
      title="Movimientos"
      subtitle="Gastos, ingresos y traspasos"
      actionLabel="PDF / Excel"
      activeTab={1}
    >
      <div className="px-3.5 py-2.5 rounded-xl bg-muted/55 border border-border text-xs text-muted-foreground flex items-center justify-between gap-2">
        <span className="truncate">Buscar gasto, categoría o cuenta…</span>
        <span className="text-xs font-mono text-primary font-semibold shrink-0">Filtros</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="px-3 py-1 rounded-lg bg-primary text-primary-foreground font-semibold">Todos</span>
        <span className="px-3 py-1 rounded-lg bg-muted text-muted-foreground">Gastos</span>
        <span className="px-3 py-1 rounded-lg bg-muted text-muted-foreground">Traspasos</span>
      </div>

      <div className="divide-y divide-border border-t border-border text-xs sm:text-sm">
        {[
          { name: "Despensa mensual", sub: "Alimentación · Tarjeta", amount: "-$850.00", extra: "Ticket adjunto", tone: "expense" },
          { name: "Traspaso a ahorro", sub: "Banco → Reserva Digital", amount: "$2,000.00", extra: "Sin alterar balance", tone: "transfer" },
          { name: "Compra a 6 MSI", sub: "Compras · Tarjeta de crédito", amount: "-$416.67", extra: "Cuota 1/6 MSI", tone: "expense" },
          { name: "Rendimiento mensual", sub: "Ahorro · Banco", amount: "+$1,120.00", extra: "", tone: "income" },
        ].map((item) => (
          <div key={item.name} className="py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-semibold text-foreground truncate">{item.name}</div>
              <div className="text-xs text-muted-foreground truncate">{item.sub}</div>
            </div>
            <div className="text-right shrink-0 space-y-1">
              <div
                className={`font-bold font-mono-tabular ${
                  item.tone === "income"
                    ? "text-editorial-emerald"
                    : item.tone === "transfer"
                    ? "text-editorial-cobalt"
                    : "text-editorial-terracotta"
                }`}
              >
                {item.amount}
              </div>
              {item.extra && (
                <span className="inline-block text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded border border-border">
                  {item.extra}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </ScreenShell>
  );
}

export function ExplorerScreenMetas() {
  return (
    <ScreenShell
      title="Metas de ahorro"
      subtitle="Organizadas en carpetas"
      actionLabel="+ Carpeta"
      activeTab={3}
    >
      <div className="p-3 rounded-xl bg-muted/55 border border-border text-foreground flex items-center justify-between gap-2 text-xs font-semibold">
        <span className="truncate">Carpeta: Vacaciones y Reservas</span>
        <span className="inline-flex items-center gap-1 text-xs bg-card px-2.5 py-1 rounded-md border border-border font-mono text-primary shrink-0">
          <GripVertical className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Ordenar</span>
        </span>
      </div>

      <div className="p-4 rounded-xl bg-muted/35 border border-border space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h5 className="text-sm font-bold text-foreground">Fondo de emergencia</h5>
            <span className="text-xs text-muted-foreground block">
              Reserva para cubrir 6 meses de gastos con tranquilidad
            </span>
          </div>
          <span className="text-xs font-mono text-editorial-emerald bg-card px-2.5 py-0.5 rounded-full border border-border shrink-0 font-semibold">
            En ritmo
          </span>
        </div>

        <div className="flex justify-between items-baseline pt-1 font-mono-tabular">
          <div>
            <span className="text-xs text-muted-foreground block">Ahorrado</span>
            <span className="text-xl font-display font-bold text-foreground">$2,500</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-muted-foreground block">Objetivo</span>
            <span className="text-sm font-bold text-primary">$10,000</span>
          </div>
        </div>
        <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
          <div className="bg-editorial-emerald h-full w-[25%] rounded-full" />
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-xs font-mono-tabular text-muted-foreground">
          <span>Faltan: $7,500</span>
          <span>Cuota sugerida: $250/sem</span>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-muted/45 border border-border flex items-center justify-between text-xs sm:text-sm">
        <div>
          <div className="font-semibold text-foreground">Viaje de verano</div>
          <div className="text-xs text-muted-foreground font-mono-tabular">Meta: $50,000</div>
        </div>
        <span className="text-sm font-mono-tabular font-bold text-editorial-cobalt">64%</span>
      </div>
    </ScreenShell>
  );
}

export function ExplorerScreenDeudas() {
  return (
    <ScreenShell
      title="Deudas y préstamos"
      subtitle="Lo que debes y lo que te deben"
      actionLabel="+ Registrar"
      activeTab={3}
    >
      <div className="grid grid-cols-3 gap-2 text-center font-mono-tabular">
        <div className="p-2.5 rounded-xl bg-muted/55 border border-border">
          <span className="text-xs text-muted-foreground block">PRESTADO</span>
          <span className="text-sm font-bold text-foreground">$1,500</span>
        </div>
        <div className="p-2.5 rounded-xl bg-muted/55 border border-border">
          <span className="text-xs text-editorial-emerald block">COBRADO</span>
          <span className="text-sm font-bold text-editorial-emerald">$500</span>
        </div>
        <div className="p-2.5 rounded-xl bg-muted/55 border border-border">
          <span className="text-xs text-editorial-amber block">PENDIENTE</span>
          <span className="text-sm font-bold text-editorial-amber">$1,000</span>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/35 border border-border space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-sm font-bold text-foreground block">Carlos López</span>
            <span className="text-xs text-muted-foreground">Préstamo personal</span>
          </div>
          <span className="text-xs font-mono text-primary bg-card px-2.5 py-0.5 rounded-full border border-border font-semibold">
            En curso
          </span>
        </div>
        <div className="flex justify-between items-baseline text-xs sm:text-sm">
          <span className="text-muted-foreground">Saldo restante:</span>
          <span className="text-base font-bold text-foreground font-mono-tabular">$1,000.00</span>
        </div>
        <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
          <div className="bg-editorial-emerald h-full w-[33%] rounded-full" />
        </div>
        <div className="flex justify-between text-xs font-mono-tabular text-muted-foreground">
          <span>Abonado: $500</span>
          <span>Total: $1,500</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
          <span className="py-2 text-center rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center gap-1">
            <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Registrar abono</span>
          </span>
          <span className="py-2 text-center rounded-lg bg-card text-foreground border border-border font-medium">
            Ver historial
          </span>
        </div>
      </div>
    </ScreenShell>
  );
}
