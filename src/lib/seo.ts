import {
  APP_VERSION,
  APP_SHORT_VERSION,
  RELEASE_DATE,
  RELEASE_PUBLISHED_AT,
  APK_SIZE_BYTES,
  APK_SIZE_LABEL,
  APK_SHA256,
  APK_SHA256_SHORT,
  REPO_URL,
  APK_DOWNLOAD_URL,
  RELEASE_TAG_URL,
  SECURITY_POLICY_URL,
} from "@/lib/release";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL &&
  !process.env.NEXT_PUBLIC_SITE_URL.includes("financepal-web.vercel.app")
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL &&
        !process.env.VERCEL_PROJECT_PRODUCTION_URL.includes("financepal-web.vercel.app")
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://your-financepal.vercel.app";

export const GOOGLE_VERIFICATION_CODE =
  process.env.GOOGLE_SITE_VERIFICATION ||
  "bDHE0LjTmE_iFFeCSV5k1Zi_R7ciIJ25S4CW4ooZVWg";

export const SITE_URL = rawSiteUrl.replace(/\/$/, "");
export const APP_URL = "https://financepal-web.vercel.app";
export const BRAND = "Finance Pal";
export {
  APP_VERSION,
  APP_SHORT_VERSION,
  RELEASE_DATE,
  RELEASE_PUBLISHED_AT,
  APK_SIZE_BYTES,
  APK_SIZE_LABEL,
  APK_SHA256,
  APK_SHA256_SHORT,
  REPO_URL,
  APK_DOWNLOAD_URL,
  RELEASE_TAG_URL,
  SECURITY_POLICY_URL,
};

export const AUTHOR = {
  name: "Miguel (migol-dev)",
  alias: "migol-dev",
  slug: "migol-dev",
  role: "Desarrollador Independiente & Creador de Finance Pal",
  email: "business.migol.gg@gmail.com",
  github: "https://github.com/migol-dev",
  bio: "Desarrollador de software independiente especializado en aplicaciones Local-First, criptografía en el navegador (WebCrypto AES-GCM 256) y herramientas de gestión patrimonial privada de código abierto.",
};

export const DEFAULT_TITLE =
  "Finance Pal | App de Finanzas Personales Gratis, Privada y Sin Conexión";

export const DEFAULT_DESCRIPTION =
  "App de finanzas personales gratis, privada y sin conexión: gastos, tarjetas a MSI, presupuestos, inversiones, metas y deudas. Android (APK) y Web PWA.";

export const KEYWORDS = [
  "Finance Pal",
  "FinancePal",
  "finance pal app",
  "descargar finance pal apk",
  "app de finanzas personales",
  "app de finanzas personales gratis",
  "control de gastos personales",
  "app para controlar gastos",
  "presupuesto personal",
  "como hacer un presupuesto personal",
  "app para ahorrar dinero",
  "metas de ahorro",
  "control de deudas",
  "tarjetas de credito msi",
  "meses sin intereses app",
  "control de inversiones",
  "gestor financiero personal",
  "app de finanzas sin conexion",
  "app de finanzas offline",
  "app de finanzas privada",
  "finanzas personales codigo abierto",
  "finanzas personales mcp",
  "presupuesto mensual por categoria",
  "exportar gastos a pdf",
  "exportar gastos a excel",
  "conector claude chatgpt gemini finanzas",
  "regla 50 30 20",
  "fondo de emergencia",
];

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    category: "Precio",
    question: "¿Finance Pal es realmente gratis y sin anuncios?",
    answer:
      "Sí. Finance Pal es 100% gratuito, no tiene anuncios, suscripciones ni funciones bloqueadas. Además es un proyecto de código abierto, así que cualquiera puede comprobar cómo funciona.",
  },
  {
    category: "Privacidad",
    question: "¿Dónde se guarda mi información y tengo que conectar mi banco?",
    answer:
      "Todo se guarda directamente en la memoria de tu teléfono o computadora. Nunca te pedimos contraseñas bancarias, números de tarjeta ni CVV, ni enviamos tus gastos a servidores comerciales; además, en Android la app protege tu pantalla frente a capturas.",
  },
  {
    category: "Presupuestos",
    question: "¿Cómo funcionan los presupuestos mensuales con alertas?",
    answer:
      "Puedes fijar un límite mensual para cualquier categoría (como comida, salidas o transporte). La app suma tus gastos reales del mes (prorrateando automáticamente tus compras a meses sin intereses en cuotas mensuales), te avisa al llegar al 80% y te advierte antes de guardar un gasto si estás por pasarte.",
  },
  {
    category: "Reportes",
    question: "¿Puedo exportar mis gastos a PDF o Excel?",
    answer:
      "Sí. Con un toque puedes descargar un reporte mensual limpio en PDF o un archivo compatible con Excel y Google Sheets. Si quieres compartirlo sin mostrar cantidades, puedes activar el modo privado para ocultar los montos.",
  },
  {
    category: "Sin internet",
    question: "¿Funciona sin conexión a internet y en qué equipos está disponible?",
    answer:
      "Sí. Funciona al 100% sin internet incluso en modo avión. Puedes instalar la app en teléfonos y tablets Android (8 o superior), o abrirla al instante desde el navegador en iPhone, iPad, Windows, Mac o Linux.",
  },
  {
    category: "Asistente IA",
    question: "¿Es obligatorio conectar Claude, ChatGPT o Gemini?",
    answer:
      "Para nada, es 100% opcional. Si algún día quieres preguntarle a tu asistente de IA favorito cómo van tus gastos o cuánto ahorraste, puedes vincularlo con permiso de solo lectura y apagarlo cuando quieras con un solo botón.",
  },
  {
    category: "Respaldo y control",
    question: "¿Qué pasa si cambio de teléfono o quiero borrar mi cuenta?",
    answer:
      "Puedes exportar una copia de respaldo protegida con contraseña para pasar tus datos a otro equipo en segundos. Y si activaste el respaldo opcional en la nube y quieres irte, puedes borrar tu cuenta, registros y fotos de tickets para siempre desde Ajustes.",
  },
];
