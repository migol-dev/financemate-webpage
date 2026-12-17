import React from "react";
import {
  SITE_URL,
  APP_URL,
  BRAND,
  APP_VERSION,
  REPO_URL,
  APK_DOWNLOAD_URL,
  AUTHOR,
  DEFAULT_DESCRIPTION,
  type FaqItem,
} from "@/lib/seo";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export function buildGlobalGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND,
        alternateName: "FinancePal",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.svg`,
          width: 512,
          height: 512,
        },
        founder: {
          "@id": `${SITE_URL}/autor/${AUTHOR.slug}#person`,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: AUTHOR.email,
          contactType: "technical support",
          availableLanguage: ["es"],
        },
        sameAs: [REPO_URL, AUTHOR.github, APP_URL],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/autor/${AUTHOR.slug}#person`,
        name: AUTHOR.name,
        alternateName: AUTHOR.alias,
        jobTitle: AUTHOR.role,
        description: AUTHOR.bio,
        url: `${SITE_URL}/autor/${AUTHOR.slug}`,
        sameAs: [AUTHOR.github, REPO_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${BRAND} — Sitio Oficial`,
        description: DEFAULT_DESCRIPTION,
        inLanguage: "es",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function buildSoftwareApplicationSchema(options?: {
  ratingValue?: number;
  reviewCount?: number;
}) {
  const hasValidReviews =
    options?.reviewCount &&
    options.reviewCount >= 3 &&
    options.ratingValue &&
    options.ratingValue > 0;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: BRAND,
    alternateName: "FinancePal",
    operatingSystem: "Android 8.0–16 (API 26–37), Web PWA (iOS, Windows, macOS, Linux)",
    applicationCategory: "FinanceApplication",
    applicationSubCategory: "PersonalFinanceApplication",
    softwareVersion: APP_VERSION,
    downloadUrl: APK_DOWNLOAD_URL,
    installUrl: APP_URL,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "es",
    isAccessibleForFree: true,
    license: "https://opensource.org/licenses/MIT",
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "Vistas Master-Detail independientes para Cuentas (/cuentas con arqueo de efectivo y copia de CLABE) y Conceptos Fijos (/fijos con próximo vencimiento real pendiente)",
      "Arranque instantáneo sin pantalla de espera artificial y protección nativa contra capturas y tapjacking en Android (FLAG_SECURE)",
      "Service Worker endurecido (fp-v2.5.1) para app shell offline seguro y relevo de sesiones multi-dispositivo verificado con MFA AAL2",
      "Presupuestos mensuales por categoría (/presupuestos) con motor en céntimos, alertas al 80% y 100% y avisos antes de guardar un gasto",
      "Exportación unificada de reportes mensuales en PDF 1.4 y archivos CSV para Excel con modo privado para ocultar montos",
      "Traspasos entre cuentas contablemente blindados que preservan el patrimonio neto sin alterar tu balance real",
      "Eliminación definitiva y autogestionada de cuenta, comprobantes y registros desde Ajustes > Seguridad",
      "Privacidad por defecto en notificaciones locales y recordatorios sin mostrar montos monetarios",
      "MCP v2 opcional con 31 herramientas (12 de lectura + 19 de escritura), 5 recursos, 3 prompts y 12 permisos OAuth 2.1 + PKCE para Claude, ChatGPT y Gemini",
      "Papelera de recuperación de 30 días, borrado suave en 2 pasos y Kill Switch global de conectores IA",
      "Metas de ahorro con descripción buscable de hasta 2,000 caracteres, carpetas anidadas e imágenes externas HTTPS seguras",
      "Control de ingresos y gastos con registro rápido, buscador Cmd+K y 99 iconos SVG sin emojis",
      "Almacenamiento 100% Local-First sin servidores obligatorios",
      "Control de deudas con historial de abonos parciales",
      "Gráficos SVG DonutChart interactivos de distribución por cuentas",
      "Comprobantes privados optimizados (máx. 5 MB) y cifrado criptográfico WebCrypto AES-GCM de 256 bits",
      "Actualización automática in-app en Android nativo desde GitHub Releases (Android 8.0–16, Capacitor 9.2, Gradle 9.9.4)",
      "Auditoría de dependencias con 0 vulnerabilidades, audit:gate 100/100 y 560 pruebas automatizadas en 94 suites",
      "Modo discreto anti-espías y funcionamiento 100% offline en Android APK y Web PWA",
    ],
    ...(hasValidReviews
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(options!.ratingValue!.toFixed(1)),
            bestRating: 5,
            worstRating: 1,
            ratingCount: options!.reviewCount,
          },
        }
      : {}),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildBlogPostingSchema(post: {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  keywords: string[];
  wordCount: number;
}) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: "es",
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount: post.wordCount,
    isAccessibleForFree: true,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/autor/${AUTHOR.slug}#person`,
      name: AUTHOR.name,
      url: `${SITE_URL}/autor/${AUTHOR.slug}`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    image: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
  };
}
