import { notFound } from "next/navigation";
import SupportDetailClient from "@/components/support/SupportDetailView/SupportDetailClient";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { loadSupportDetailPayload } from "@/lib/loadSupportDetailPayload";
import { getSupportProductSlugs } from "@/lib/getSupportProductSlugs";
import { getGlobal } from "@/lib/getGlobal";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

import "@/pages/_support-page.scss";

export const revalidate = 0;

export async function generateStaticParams() {
  return getSupportProductSlugs();
}

export const dynamicParams = true;

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [global, payload] = await Promise.all([
    getGlobal(),
    loadSupportDetailPayload(slug),
  ]);
  const g = global?.data;
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!payload) {
    return {};
  }

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/support/${slug}` : `/support/${slug}`;

  return buildMetadataFromStrapi({
    strapiSeo: payload.seo,
    fallback: { canonical },
    siteDefaults,
    options: { absoluteTitle: true },
  });
}

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export default async function SupportDetailPage({ params }) {
  const { slug } = await params;
  const payload = await requireCmsView(await loadSupportDetailPayload(slug));

  const hasContent =
    payload.listingBanner ||
    payload.ctaBanner ||
    payload.detail?.title?.trim() ||
    payload.detail?.detailDescription?.trim() ||
    payload.detail?.showcaseImage?.trim() ||
    payload.detail?.backgroundWord?.trim() ||
    (payload.detail?.downloads?.length ?? 0) > 0;

  if (!hasContent) {
    notFound();
  }

  return (
    <SupportDetailClient
      detail={payload.detail}
      listingBanner={payload.listingBanner}
      ctaBanner={payload.ctaBanner}
    />
  );
}
