"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  MoreHorizontal,
  GripVertical,
} from "lucide-react";
import type { GalleryImage } from "@/lib/types";
import { EditorialHighlight, ScrollParallaxStage, ScrollReveal } from "@/components/editorial-motion";

// ──────────────────────────────────────────────
// 5 pantallas interactivas para el carrusel 3D
// ──────────────────────────────────────────────
const SLIDE_INFO = [
  {
    shortLabel: "01 · Inicio",
    badge: "Pantalla 1 de 5 · Resumen del Mes",
    title: "Tu dinero claro desde que abres la app",
    desc: "Consulta tu saldo disponible, cuánto entró y salió este mes, un vistazo rápido a tus presupuestos activos y tus movimientos más recientes.",
  },
  {
    shortLabel: "02 · Presupuestos",
    badge: "Pantalla 2 de 5 · Nuevo en v2.4",
    title: "Límites mensuales por categoría con alertas",
    desc: "Define cuánto quieres gastar al mes en comida, salidas o transporte. La app te avisa al llegar al 80% y antes de guardar un gasto si estás por pasarte.",
  },
  {
    shortLabel: "03 · Movimientos",
    badge: "Pantalla 3 de 5 · Gastos, Traspasos y PDF",
    title: "Anota gastos, haz traspasos y exporta reportes",
    desc: "Registra pagos con tarjeta o efectivo, mueve dinero entre tus cuentas sin alterar tu balance real, adjunta fotos de tickets y baja reportes en PDF o Excel.",
  },
  {
    shortLabel: "04 · Metas",
    badge: "Pantalla 4 de 5 · Ahorro Organizado",
    title: "Metas de ahorro en carpetas con notas",
    desc: "Ordena tus objetivos por prioridad, agrúpalos en carpetas, añade notas o una imagen motivacional y mira cuánto necesitas apartar cada semana.",
  },
  {
    shortLabel: "05 · Deudas",
    badge: "Pantalla 5 de 5 · Préstamos Claros",
    title: "Lleva al día lo que debes y lo que te deben",
    desc: "Controla préstamos personales por persona, registra abonos parciales en segundos y consulta el historial completo hasta saldar la cuenta.",
  },
];

// ──────────────────────────────────────────────
// Phone frames
// ──────────────────────────────────────────────
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[40px] sm:rounded-[44px] p-2 sm:p-2.5 bg-[#1C1C1A] border border-[#2E2E2B] shadow-2xl">
      <div
        className="rounded-[30px] sm:rounded-[34px] overflow-hidden bg-[#0C0C0B] border border-white/10 h-[560px] sm:h-[620px] flex flex-col justify-between text-left select-none text-[#EDEDED]"
        style={{ WebkitFontSmoothing: "antialiased" }}
      >
        {/* Barra de estado */}
        <div className="h-7 px-4 sm:px-5 pt-2 flex items-center justify-between text-[11px] font-mono-tabular text-[#B0ADA7] shrink-0 bg-[#0C0C0B]">
          <span className="font-semibold text-[#EDEDED]">09:41</span>
          <div className="w-10 sm:w-12 h-3 sm:h-3.5 bg-black rounded-full border border-white/5" />
          <span className="text-[#10B981] font-bold">100%</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function BottomBar({ active }: { active: number }) {
  const items = ["Inicio", "Movs", "__PLUS__", "Metas", "Deudas"];
  return (
    <div className="h-12 px-3 bg-[#141413] border-t border-white/10 grid grid-cols-5 items-center text-center text-[#B0ADA7] shrink-0 text-[10px] font-mono">
      {items.map((t, i) => {
        if (t === "__PLUS__") {
          return (
            <span
              key="quick-plus"
              className="mx-auto w-7 h-7 rounded-full bg-[#1F7A5A] border border-[#34D399]/40 text-[#FAF8F5] flex items-center justify-center"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          );
        }
        return (
          <span
            key={t}
            className={i === active ? "text-[#34D399] font-bold truncate" : "truncate"}
          >
            {i === active ? `● ${t}` : t}
          </span>
        );
      })}
    </div>
  );
}

// Pantalla 0 — Inicio (con resumen y widget de presupuestos)
function Screen0() {
  return (
    <PhoneFrame>
      <div className="flex-1 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3 overflow-hidden">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#1F7A5A] border border-emerald-400/30 flex items-center justify-center text-[#FAF8F5] font-serif font-bold text-xs">
              FP
            </div>
            <div>
              <div className="text-[9px] sm:text-[10px] font-mono text-[#B0ADA7]">FINANCE PAL</div>
              <div className="text-[12px] sm:text-[13px] font-serif font-bold text-[#EDEDED] flex items-center gap-1.5">
                Tu resumen <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-[#1C1C1A] border border-white/10 text-[9px] font-mono text-[#34D399]">
              Buscar
            </span>
            <span className="p-1 rounded bg-[#1C1C1A] border border-white/10 text-[#B0ADA7]">
              <MoreHorizontal className="w-3 h-3" strokeWidth={1.75} />
            </span>
          </div>
        </div>

        <div className="p-3 sm:p-3.5 rounded-2xl bg-[#141413] border border-white/10">
          <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#B0ADA7]">
            Balance Disponible
          </span>
          <div className="font-serif text-2xl sm:text-3xl font-bold tracking-tight mt-0.5 font-mono-tabular text-[#EDEDED]">
            $9,520.00
          </div>
          <div className="grid grid-cols-3 gap-1 sm:gap-1.5 mt-2 sm:mt-3 pt-2 border-t border-white/10 text-[9px] sm:text-[10px] font-mono-tabular">
            <div>
              <span className="text-[#B0ADA7] block">↗ Entradas</span>
              <span className="font-bold text-[#10B981]">$12,000</span>
            </div>
            <div>
              <span className="text-[#B0ADA7] block">↘ Gastos</span>
              <span className="font-bold text-[#E07A5F]">$2,480</span>
            </div>
            <div>
              <span className="text-[#B0ADA7] block">◈ Ahorro</span>
              <span className="font-bold text-[#60A5FA]">$500</span>
            </div>
          </div>
        </div>

        {/* Widget de presupuestos en Inicio */}
        <div className="p-2.5 sm:p-3 rounded-xl bg-[#141413] border border-white/10 space-y-2">
          <div className="flex justify-between items-center text-[10px] font-mono">
            <span className="text-[#B0ADA7]">PRESUPUESTOS DEL MES</span>
            <span className="text-[#34D399] font-semibold">Ver todos →</span>
          </div>
          <div className="space-y-1.5 text-[10px] font-mono-tabular">
            <div className="flex justify-between">
              <span className="text-[#EDEDED] font-sans">Alimentación</span>
              <span className="text-[#10B981]">77%</span>
            </div>
            <div className="w-full bg-[#1C1C1A] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#10B981] h-full w-[77%] rounded-full" />
            </div>
            <div className="flex justify-between pt-0.5">
              <span className="text-[#EDEDED] font-sans">Salidas y ocio</span>
              <span className="text-[#F59E0B]">84% · Aviso</span>
            </div>
            <div className="w-full bg-[#1C1C1A] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#F59E0B] h-full w-[84%] rounded-full" />
            </div>
          </div>
        </div>

        {/* Últimos movimientos */}
        <div className="divide-y divide-white/10 border-t border-white/10">
          <div className="py-1.5 flex justify-between items-center text-[9px] sm:text-[10px] font-mono text-[#B0ADA7]">
            <span>ÚLTIMOS MOVIMIENTOS</span>
            <span className="text-[#34D399]">VER TODO →</span>
          </div>
          <div className="py-2 flex items-center justify-between text-[11px] sm:text-[12px]">
            <div>
              <div className="font-semibold text-[#EDEDED]">Café de la mañana</div>
              <div className="text-[9px] sm:text-[10px] text-[#B0ADA7]">Alimentación · Efectivo</div>
            </div>
            <span className="text-[#E07A5F] font-bold font-mono-tabular">-$45.00</span>
          </div>
          <div className="py-2 flex items-center justify-between text-[11px] sm:text-[12px]">
            <div>
              <div className="font-semibold text-[#EDEDED]">Pago de quincena</div>
              <div className="text-[9px] sm:text-[10px] text-[#B0ADA7]">Ingreso · Banco</div>
            </div>
            <span className="text-[#10B981] font-bold font-mono-tabular">+$6,000.00</span>
          </div>
        </div>
      </div>
      <BottomBar active={0} />
    </PhoneFrame>
  );
}

// Pantalla 1 — Presupuestos Mensuales (Nuevo en v2.4)
function Screen1() {
  return (
    <PhoneFrame>
      <div className="flex-1 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3 overflow-hidden">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#EDEDED]">Presupuestos del Mes</h4>
            <span className="text-[10px] font-mono text-[#B0ADA7]">Límites por categoría</span>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#1F7A5A] text-[#FAF8F5] font-semibold text-[10px]">
            + Nuevo límite
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-[#141413] border border-white/10 space-y-1.5 font-mono-tabular">
          <div className="flex items-center justify-between text-[10px] text-[#B0ADA7]">
            <span>TOTAL PRESUPUESTADO</span>
            <span className="text-[#F59E0B] font-bold">85% usado</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="font-serif text-xl sm:text-2xl font-bold text-[#EDEDED]">$5,180</span>
            <span className="text-[11px] text-[#B0ADA7]">de $6,100</span>
          </div>
          <div className="w-full bg-[#1C1C1A] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#F59E0B] h-full w-[85%] rounded-full" />
          </div>
        </div>

        <div className="space-y-2 text-[11px]">
          {[
            {
              name: "Alimentación",
              spent: "$2,450",
              limit: "$3,200",
              pct: 77,
              badge: "En orden",
              badgeColor: "text-[#10B981]",
              barColor: "bg-[#10B981]",
            },
            {
              name: "Salidas y ocio",
              spent: "$1,260",
              limit: "$1,500",
              pct: 84,
              badge: "Aviso 80%",
              badgeColor: "text-[#F59E0B]",
              barColor: "bg-[#F59E0B]",
            },
            {
              name: "Transporte",
              spent: "$1,470",
              limit: "$1,400",
              pct: 100,
              badge: "Superado",
              badgeColor: "text-[#E07A5F]",
              barColor: "bg-[#E07A5F]",
            },
          ].map((b) => (
            <div
              key={b.name}
              className="p-2.5 sm:p-3 rounded-xl bg-[#141413] border border-white/10 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#EDEDED]">{b.name}</span>
                <span className={`text-[9px] font-mono font-bold ${b.badgeColor}`}>{b.badge}</span>
              </div>
              <div className="w-full bg-[#1C1C1A] h-1.5 rounded-full overflow-hidden">
                <div className={`${b.barColor} h-full rounded-full`} style={{ width: `${b.pct}%` }} />
              </div>
              <div className="flex justify-between text-[9px] font-mono-tabular text-[#B0ADA7]">
                <span>Gastado: {b.spent}</span>
                <span>Límite: {b.limit}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="px-3 py-2 rounded-xl bg-[#1C1C1A] border border-white/10 text-[9px] font-mono text-[#B0ADA7] text-center">
          Alertas discretas en tu celular sin mostrar montos
        </div>
      </div>
      <BottomBar active={-1} />
    </PhoneFrame>
  );
}

// Pantalla 2 — Movimientos, Traspasos y Exportación PDF/Excel
function Screen2() {
  return (
    <PhoneFrame>
      <div className="flex-1 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3.5 overflow-hidden">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#EDEDED]">Movimientos</h4>
            <span className="text-[10px] font-mono text-[#B0ADA7]">Gastos, ingresos y traspasos</span>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#1F7A5A] text-[#FAF8F5] font-semibold text-[10px]">
            PDF / Excel
          </span>
        </div>
        <div className="px-3 py-1.5 sm:py-2 rounded-xl bg-[#141413] border border-white/10 text-[10px] sm:text-[11px] text-[#B0ADA7] flex items-center justify-between gap-2">
          <span className="truncate">Buscar gasto, categoría o cuenta...</span>
          <span className="text-[9px] font-mono text-[#34D399] shrink-0">Filtros</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-[#34D399] text-[#0C0C0B] font-bold">Todos</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#1C1C1A] text-[#B0ADA7]">Gastos</span>
          <span className="px-2.5 py-1 rounded-lg bg-[#1C1C1A] text-[#B0ADA7]">Traspasos</span>
        </div>
        <div className="divide-y divide-white/10 pt-1 text-[11px] sm:text-[12px]">
          {[
            { name: "Despensa mensual", sub: "Alimentación · Tarjeta", amount: "-$850.00", extra: "Ticket adjunto", tone: "expense" },
            { name: "Traspaso a ahorro", sub: "Banco → Reserva Digital", amount: "$2,000.00", extra: "Sin alterar balance", tone: "transfer" },
            { name: "Recibo de luz", sub: "Servicios · Transferencia", amount: "-$350.00", extra: "", tone: "expense" },
            { name: "Rendimiento mensual", sub: "Ahorro · Banco", amount: "+$1,120.00", extra: "", tone: "income" },
          ].map((item) => (
            <div key={item.name} className="py-2.5 sm:py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-semibold text-[#EDEDED] truncate">{item.name}</div>
                <div className="text-[9px] sm:text-[10px] text-[#B0ADA7] truncate">{item.sub}</div>
              </div>
              <div className="text-right shrink-0">
                <div
                  className={`font-bold font-mono-tabular ${
                    item.tone === "income"
                      ? "text-[#10B981]"
                      : item.tone === "transfer"
                      ? "text-[#60A5FA]"
                      : "text-[#E07A5F]"
                  }`}
                >
                  {item.amount}
                </div>
                {item.extra && (
                  <span className="text-[9px] font-mono text-[#B0ADA7] bg-[#1C1C1A] px-1.5 py-0.5 rounded border border-white/10">
                    {item.extra}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomBar active={1} />
    </PhoneFrame>
  );
}

// Pantalla 3 — Metas de Ahorro
function Screen3() {
  return (
    <PhoneFrame>
      <div className="flex-1 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3.5 overflow-hidden">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#EDEDED]">Metas de Ahorro</h4>
            <span className="text-[10px] font-mono text-[#B0ADA7]">Organizadas en carpetas</span>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#1F7A5A] text-[#FAF8F5] font-semibold text-[10px]">
            + Carpeta
          </span>
        </div>
        <div className="p-2 sm:p-2.5 rounded-xl bg-[#1C1C1A] border border-white/10 text-[#EDEDED] flex items-center justify-between text-[10px] sm:text-[11px] font-semibold">
          <span className="truncate">Carpeta: Vacaciones y Reservas</span>
          <span className="inline-flex items-center gap-1 text-[9px] bg-[#0C0C0B] px-2 py-0.5 rounded font-mono text-[#34D399] shrink-0">
            <GripVertical className="w-2.5 h-2.5" strokeWidth={1.75} />
            <span>Ordenar</span>
          </span>
        </div>
        <div className="p-3 sm:p-3.5 rounded-2xl bg-[#141413] border border-white/10 space-y-2 sm:space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h5 className="text-[11px] sm:text-[12px] font-bold text-[#EDEDED]">Fondo de emergencia</h5>
              <span className="text-[9px] text-[#B0ADA7] block truncate">
                Reserva para cubrir 6 meses de gastos con tranquilidad
              </span>
            </div>
            <span className="text-[9px] font-mono text-[#10B981] bg-[#1C1C1A] px-2 py-0.5 rounded border border-white/10 shrink-0">
              En ritmo
            </span>
          </div>

          <div className="flex justify-between items-baseline pt-1 font-mono-tabular">
            <div>
              <span className="text-[9px] text-[#B0ADA7] block">Ahorrado</span>
              <span className="text-base sm:text-lg font-serif font-bold text-[#EDEDED]">$2,500</span>
            </div>
            <div className="text-right">
              <span className="text-[9px] text-[#B0ADA7] block">Objetivo</span>
              <span className="text-[11px] sm:text-[12px] font-bold text-[#34D399]">$10,000</span>
            </div>
          </div>
          <div className="w-full bg-[#1C1C1A] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#10B981] h-full w-[25%] rounded-full" />
          </div>
          <div className="flex justify-between text-[9px] font-mono-tabular text-[#B0ADA7]">
            <span>Faltan: $7,500</span>
            <span>Cuota sugerida: $250/sem</span>
          </div>
        </div>
        <div className="p-2.5 sm:p-3 rounded-xl bg-[#141413] border border-white/10 flex items-center justify-between text-[11px] sm:text-[12px]">
          <div>
            <div className="font-semibold text-[#EDEDED] text-[10px] sm:text-[11px]">Viaje de verano</div>
            <div className="text-[9px] text-[#B0ADA7] font-mono-tabular">Meta: $50,000</div>
          </div>
          <span className="text-[10px] font-mono-tabular font-bold text-[#60A5FA]">64%</span>
        </div>
      </div>
      <BottomBar active={3} />
    </PhoneFrame>
  );
}

// Pantalla 4 — Deudas y Préstamos
function Screen4() {
  return (
    <PhoneFrame>
      <div className="flex-1 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3.5 overflow-hidden">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#EDEDED]">Deudas y Préstamos</h4>
            <span className="text-[10px] font-mono text-[#B0ADA7]">Lo que debes y lo que te deben</span>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#1F7A5A] text-[#FAF8F5] font-semibold text-[10px]">
            + Registrar
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1 sm:gap-1.5 text-center font-mono-tabular">
          <div className="p-1.5 sm:p-2 rounded-xl bg-[#141413] border border-white/10">
            <span className="text-[8px] sm:text-[9px] text-[#B0ADA7] block">PRESTADO</span>
            <span className="text-[11px] sm:text-[12px] font-bold text-[#EDEDED]">$1,500</span>
          </div>
          <div className="p-1.5 sm:p-2 rounded-xl bg-[#141413] border border-white/10">
            <span className="text-[8px] sm:text-[9px] text-[#10B981] block">COBRADO</span>
            <span className="text-[11px] sm:text-[12px] font-bold text-[#10B981]">$500</span>
          </div>
          <div className="p-1.5 sm:p-2 rounded-xl bg-[#141413] border border-white/10">
            <span className="text-[8px] sm:text-[9px] text-[#F59E0B] block">PENDIENTE</span>
            <span className="text-[11px] sm:text-[12px] font-bold text-[#F59E0B]">$1,000</span>
          </div>
        </div>
        <div className="p-3 sm:p-3.5 rounded-2xl bg-[#141413] border border-white/10 space-y-2 sm:space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] sm:text-[12px] font-bold text-[#EDEDED] block">Carlos López</span>
              <span className="text-[9px] text-[#B0ADA7]">Préstamo personal</span>
            </div>
            <span className="text-[9px] font-mono text-[#34D399] bg-[#1C1C1A] px-2 py-0.5 rounded border border-white/10">
              En curso
            </span>
          </div>
          <div className="flex justify-between items-baseline text-xs">
            <span className="text-[#B0ADA7] text-[9px] sm:text-[10px]">Saldo restante:</span>
            <span className="text-sm sm:text-base font-bold text-[#EDEDED] font-mono-tabular">$1,000.00</span>
          </div>
          <div className="w-full bg-[#1C1C1A] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#10B981] h-full w-[33%] rounded-full" />
          </div>
          <div className="flex justify-between text-[9px] font-mono-tabular text-[#B0ADA7]">
            <span>Abonado: $500</span>
            <span>Total: $1,500</span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <span className="py-1.5 text-center rounded-lg bg-[#34D399] text-[#0C0C0B] font-bold text-[10px]">
              Registrar abono
            </span>
            <span className="py-1.5 text-center rounded-lg bg-[#1C1C1A] text-[#EDEDED] text-[10px] border border-white/10">
              Ver historial
            </span>
          </div>
        </div>
      </div>
      <BottomBar active={4} />
    </PhoneFrame>
  );
}

const SCREENS = [Screen0, Screen1, Screen2, Screen3, Screen4];

// ──────────────────────────────────────────────
// Gallery component
// ──────────────────────────────────────────────
export function Gallery({ images }: { images: GalleryImage[] }) {
  const [current, setCurrent] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = 5;

  function prev() { setCurrent((c) => (c - 1 + total) % total); }
  function next() { setCurrent((c) => (c + 1) % total); }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchEndX - touchStartX;
    const SWIPE_THRESHOLD = 40;
    if (deltaX < -SWIPE_THRESHOLD) {
      next();
    } else if (deltaX > SWIPE_THRESHOLD) {
      prev();
    }
    setTouchStartX(null);
  };

  const prevIdx = (current - 1 + total) % total;
  const nextIdx = (current + 1) % total;

  function getClass(idx: number) {
    if (idx === current) return "carousel-phone active w-[min(85vw,310px)] sm:w-[340px]";
    if (idx === prevIdx) return "carousel-phone prev w-[min(85vw,310px)] sm:w-[340px]";
    if (idx === nextIdx) return "carousel-phone next w-[min(85vw,310px)] sm:w-[340px]";
    return "carousel-phone hidden-phone w-[min(85vw,310px)] sm:w-[340px]";
  }

  const info = SLIDE_INFO[current];

  return (
    <section
      id="galeria"
      className="py-12 sm:py-16 lg:py-24 border-b border-border relative overflow-hidden"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabecera Editorial de 12 Columnas */}
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 pb-8 border-b border-border">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              02 / CONOCE LA APP POR DENTRO
            </span>
            <h2 className="font-display-v2 font-bold text-3xl sm:text-5xl text-foreground text-balance">
              Clara, ordenada y{" "}
              <EditorialHighlight className="italic font-semibold text-primary">
                fácil de usar
              </EditorialHighlight>{" "}
              desde el primer día.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-muted-foreground editorial-text-hover leading-relaxed text-pretty">
              Recorre las 5 pantallas principales de Finance Pal. Todo está pensado para que veas tu{" "}
              <EditorialHighlight>saldo, tus presupuestos y tus metas</EditorialHighlight> en un par
              de toques, sin menús confusos ni anuncios.
            </p>
          </div>
        </ScrollReveal>

        {/* Selector de pantallas */}
        <div className="max-w-3xl mx-auto mb-8 space-y-4">
          <div
            role="tablist"
            aria-label="Pantallas de la galería"
            className="flex sm:flex-wrap items-center sm:justify-center gap-1.5 p-1.5 rounded-2xl bg-muted border border-border overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory"
          >
            {SLIDE_INFO.map((slide, idx) => {
              const active = idx === current;
              return (
                <button
                  key={slide.shortLabel}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCurrent(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono tactile-press cursor-pointer shrink-0 snap-start whitespace-nowrap ${
                    active
                      ? "bg-card text-foreground font-semibold border border-border shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {slide.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="text-center p-5 rounded-2xl bg-card border border-border editorial-surface">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-primary border border-border text-xs font-mono mb-2">
              {info.badge}
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground">
              {info.title}
            </h3>
            <p className="text-muted-foreground editorial-text-hover text-xs sm:text-sm mt-1.5 max-w-[60ch] mx-auto leading-relaxed">
              {info.desc}
            </p>
          </div>
        </div>

        {/* Carousel con swipe móvil */}
        <div
          className="relative w-full touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <ScrollParallaxStage
            intensity={14}
            className="relative w-full max-w-5xl mx-auto h-[600px] sm:h-[720px] carousel-stage flex items-center justify-center"
          >
            <button
              type="button"
              aria-label="Pantalla anterior"
              className="hidden md:flex absolute left-2 sm:left-6 z-40 h-12 w-12 items-center justify-center rounded-2xl bg-card hover:bg-muted text-foreground border border-border editorial-surface tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={prev}
            >
              <ChevronLeft className="w-5 h-5 text-primary" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="Siguiente pantalla"
              className="hidden md:flex absolute right-2 sm:right-6 z-40 h-12 w-12 items-center justify-center rounded-2xl bg-card hover:bg-muted text-foreground border border-border editorial-surface tactile-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={next}
            >
              <ChevronRight className="w-5 h-5 text-primary" strokeWidth={2} />
            </button>

            {SCREENS.map((Screen, idx) => (
              <div
                key={idx}
                className={getClass(idx)}
                onClick={() => setCurrent(idx)}
              >
                {idx === current || idx === prevIdx || idx === nextIdx ? (
                  <Screen />
                ) : null}
              </div>
            ))}
          </ScrollParallaxStage>
        </div>

        {/* Controles e indicadores */}
        <div className="flex items-center justify-between md:justify-center gap-3 sm:gap-4 mt-6 max-w-sm sm:max-w-md mx-auto px-2">
          <button
            type="button"
            aria-label="Pantalla anterior"
            onClick={prev}
            className="md:hidden inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-mono font-medium bg-card hover:bg-muted text-foreground border border-border editorial-surface tactile-press cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5 text-primary" strokeWidth={2} />
            <span>Anterior</span>
          </button>

          <div className="flex items-center justify-center gap-2 sm:gap-2.5">
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ir a pantalla ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={`transition-[width,background-color] duration-300 rounded-full cursor-pointer ${
                  i === current ? "w-6 sm:w-8 h-2 bg-primary" : "w-2 sm:w-2.5 h-2 bg-border hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Siguiente pantalla"
            onClick={next}
            className="md:hidden inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-mono font-medium bg-card hover:bg-muted text-foreground border border-border editorial-surface tactile-press cursor-pointer shrink-0"
          >
            <span>Siguiente</span>
            <ChevronRight className="w-3.5 h-3.5 text-primary" strokeWidth={2} />
          </button>
        </div>

        {/* Capturas reales (si hay en Supabase) */}
        {images.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
              Capturas de la aplicación
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {images.map((img) => (
                <a
                  key={img.id}
                  href={img.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver captura: ${img.title}`}
                  className="relative h-20 w-20 overflow-hidden rounded-xl outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 opacity-80 hover:opacity-100 tactile-press"
                >
                  <Image src={img.image_url} alt={img.title} fill sizes="80px" className="object-cover" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
