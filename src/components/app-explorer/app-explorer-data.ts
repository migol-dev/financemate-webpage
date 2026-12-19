export interface ExplorerSlide {
  id: "inicio" | "presupuestos" | "movimientos" | "metas" | "deudas";
  step: string;
  shortLabel: string;
  badge: string;
  title: string;
  desc: string;
  featureHref?: string;
}

export const EXPLORER_SLIDES: ReadonlyArray<ExplorerSlide> = [
  {
    id: "inicio",
    step: "01",
    shortLabel: "Inicio",
    badge: "Pantalla 1 de 5 · Resumen del mes",
    title: "Tu dinero claro desde que abres la app",
    desc: "Entra al instante para ver tu «Disponible para usar» separado de inversiones, metas y deuda de tarjetas, junto con tus presupuestos activos y movimientos recientes.",
    featureHref: "/funciones/control-de-gastos",
  },
  {
    id: "presupuestos",
    step: "02",
    shortLabel: "Presupuestos",
    badge: "Pantalla 2 de 5 · Límites mensuales",
    title: "Límites mensuales por categoría con alertas",
    desc: "Define cuánto quieres gastar al mes en comida, salidas o transporte. Las compras a MSI se reparten en cuotas mensuales y la app te avisa al 80% y antes de pasarte.",
    featureHref: "/funciones/presupuesto-personal",
  },
  {
    id: "movimientos",
    step: "03",
    shortLabel: "Movimientos",
    badge: "Pantalla 3 de 5 · Gastos, Traspasos y PDF",
    title: "Anota gastos, haz traspasos y exporta reportes",
    desc: "Registra pagos con tarjeta o efectivo, compras a meses sin intereses (MSI) y traspasos sin alterar tu balance real; adjunta tickets y baja reportes en PDF o Excel.",
    featureHref: "/funciones/control-de-gastos",
  },
  {
    id: "metas",
    step: "04",
    shortLabel: "Metas",
    badge: "Pantalla 4 de 5 · Ahorro organizado",
    title: "Metas de ahorro en carpetas con notas",
    desc: "Ordena tus objetivos por prioridad, agrúpalos en carpetas, añade notas y mira cuánto necesitas apartar cada semana para cumplirlos.",
    featureHref: "/funciones/metas-de-ahorro",
  },
  {
    id: "deudas",
    step: "05",
    shortLabel: "Deudas",
    badge: "Pantalla 5 de 5 · Préstamos claros",
    title: "Lleva al día lo que debes y lo que te deben",
    desc: "Controla préstamos personales por persona, registra abonos parciales en segundos y consulta el historial completo hasta saldar la cuenta.",
    featureHref: "/funciones/control-de-deudas",
  },
];
