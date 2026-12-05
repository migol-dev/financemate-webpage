import { Navbar } from "@/components/navbar";
import { ReleaseAnnouncement } from "@/components/release-announcement";
import { Hero } from "@/components/hero";
import { PlatformsSection } from "@/components/platforms-section";
import { Gallery } from "@/components/gallery";
import { Features } from "@/components/features";
import { DownloadSection } from "@/components/download-section";
import { ReviewsSection } from "@/components/reviews-section";
import { SuggestionsSection } from "@/components/suggestions-section";
import { GithubSection } from "@/components/github-section";
import { FaqSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import { createPublicClient } from "@/lib/supabase/public";
import {
  REPO_URL,
  APP_VERSION,
  RELEASE_PUBLISHED_AT,
  APK_DOWNLOAD_URL,
  HOME_FAQS,
} from "@/lib/seo";
import {
  JsonLd,
  buildSoftwareApplicationSchema,
  buildFaqSchema,
} from "@/components/seo/json-ld";
import type { GalleryImage, Review, ReleaseInfo } from "@/lib/types";

export const revalidate = 3600;

const FALLBACK_GALLERY: GalleryImage[] = [
  {
    id: "fallback-1",
    title: "Panel de control patrimonial, Command Palette Cmd+K y gráficos SVG DonutChart",
    description: "Balance neto del mes, distribución por cuentas, accesos rápidos de teclado y tasa de ahorro de un vistazo.",
    image_url: "/gallery/placeholder-dashboard.svg",
    sort_order: 0,
    created_at: "",
  },
  {
    id: "fallback-2",
    title: "Filtrado inteligente de cuentas, registro rápido y comprobantes privados",
    description: "Selector contextual que filtra cuentas por método de pago, 99 iconos SVG sin emojis y recibos comprimidos.",
    image_url: "/gallery/placeholder-movements.svg",
    sort_order: 1,
    created_at: "",
  },
  {
    id: "fallback-3",
    title: "MCP v2 con 31 herramientas, Metas enriquecidas y Papelera de 30 días",
    description: "Conector universal para Claude, ChatGPT y Gemini en Solo Lectura con 12 scopes, descripción buscable e imágenes HTTPS no-referrer en metas.",
    image_url: "/gallery/placeholder-goals.svg",
    sort_order: 2,
    created_at: "",
  },
];

async function getGalleryImages(): Promise<GalleryImage[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return FALLBACK_GALLERY;
    const { data, error } = await supabase
      .from("gallery_images")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_GALLERY;
    return data as GalleryImage[];
  } catch {
    return FALLBACK_GALLERY;
  }
}

async function getReviews(): Promise<Review[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];
    const { data } = await supabase
      .from("reviews")
      .select("id,name,rating,comment,has_downloaded,created_at,approved")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(50);
    return (data as Review[]) ?? [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const [gallery, reviews] = await Promise.all([getGalleryImages(), getReviews()]);

  const release: ReleaseInfo = {
    version: APP_VERSION,
    url: APK_DOWNLOAD_URL,
    publishedAt: RELEASE_PUBLISHED_AT,
  };

  const reviewCount = reviews.length;
  const ratingValue =
    reviewCount > 0
      ? reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / reviewCount
      : undefined;

  return (
    <>
      <JsonLd
        data={buildSoftwareApplicationSchema({
          ratingValue,
          reviewCount,
        })}
      />
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />
      <ReleaseAnnouncement />
      <Navbar />
      <main id="top">
        <Hero version={release.version} githubUrl={REPO_URL} />
        <PlatformsSection />
        <Gallery images={gallery} />
        <Features />
        <ReviewsSection initialReviews={reviews} />
        <SuggestionsSection />
        <GithubSection repoUrl={REPO_URL} />
        <FaqSection />
        <DownloadSection release={release} repoUrl={REPO_URL} />
      </main>
      <Footer repoUrl={REPO_URL} />
    </>
  );
}
