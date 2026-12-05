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
  "Finance Pal es la app de finanzas personales gratuita, privada y de código abierto para controlar gastos, presupuestos, metas de ahorro y deudas. 100% Local-First en Android (APK) y Web PWA.";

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
  "gestor financiero personal",
  "app de finanzas sin conexion",
  "app de finanzas offline",
  "app de finanzas privada",
  "finanzas personales codigo abierto",
  "finanzas personales mcp",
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
    category: "Precio y Licencia",
    question: "¿Finance Pal es realmente gratis y sin anuncios?",
    answer:
      "Sí. Finance Pal es 100% gratuito, no incluye anuncios publicitarios, suscripciones ocultas ni muros de pago. Su código fuente está publicado bajo licencia abierta MIT en GitHub para que cualquier persona pueda auditarlo.",
  },
  {
    category: "Privacidad y Seguridad",
    question: "¿Dónde se guardan mis datos financieros y bancarios?",
    answer:
      "Todos tus ingresos, gastos, metas y deudas se almacenan exclusivamente en la memoria interna de tu propio dispositivo (arquitectura 100% Local-First). Finance Pal no envía tus registros financieros a servidores externos ni pide contraseñas bancarias.",
  },
  {
    category: "Conectores IA (MCP)",
    question: "¿Cómo funciona el Conector Universal MCP v2 para Claude, ChatGPT y Gemini?",
    answer:
      "El conector MCP v2 remoto es 100% opcional y requiere tu autorización explícita mediante OAuth 2.1 + PKCE (S256) y verificación 2FA cuando está activa. Ofrece 31 herramientas (12 de lectura y 19 de escritura), 5 recursos, 3 prompts y 12 alcances OAuth 2.1, incluyendo mcp:write:accounts para alta y edición de cuentas. Abre en modo Solo Lectura por defecto, permite consultar movimientos hasta 365 días (máximo 50 filas por llamada), aplica borrado suave en 2 pasos (120 s) con Papelera de 30 días e incluye un Kill Switch global. Por diseño quedan fuera de alcance los comprobantes privados, el perfil, las contraseñas, el 2FA, las sesiones y la eliminación de cuentas.",
  },
  {
    category: "Funcionamiento Offline",
    question: "¿Funciona sin conexión a internet?",
    answer:
      "Sí. Tanto la aplicación nativa para Android (APK) como la aplicación web progresiva (PWA) operan de forma íntegra sin conexión a internet. Puedes registrar movimientos, consultar gráficas y organizar metas en modo avión.",
  },
  {
    category: "Plataformas y Descarga",
    question: "¿En qué dispositivos puedo usar Finance Pal?",
    answer:
      "Puedes instalar el archivo oficial APK directamente en cualquier teléfono o tablet con Android 8.0 (API 26) o superior, incluyendo Android 16 con Edge-to-Edge gracias a Capacitor 9, y con detector automático de nuevas versiones en GitHub Releases dentro de la app. También puedes abrir la versión Web/PWA desde iOS (iPhone/iPad), Windows, macOS o Linux sin depender de tiendas intermediarias.",
  },
  {
    category: "Respaldo y Cifrado",
    question: "¿Cómo protejo o transfiero mis datos si cambio de teléfono?",
    answer:
      "Finance Pal integra un motor criptográfico WebCrypto AES-GCM de 256 bits con derivación PBKDF2 (100,000 iteraciones). Puedes exportar copias de seguridad cifradas y restaurarlas en segundos, o activar la sincronización opcional con almacenamiento endurecido para comprobantes JPEG, PNG y WebP.",
  },
  {
    category: "Alcance Regulatorio",
    question: "¿Finance Pal es un banco o se conecta a mis cuentas bancarias?",
    answer:
      "No. Finance Pal es un cuaderno patrimonial personal de registro manual, equivalente a una hoja de cálculo privada de alta precisión. No capta fondos, no realiza transferencias ni solicita credenciales de banca electrónica.",
  },
];
