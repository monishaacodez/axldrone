import { notFound } from "next/navigation";
import { loadSoftwarePagePayload } from "@/lib/loadSoftwarePagePayload";
import StrapiSoftwareBlockRenderer from "@/components/software/StrapiSoftwareBlockRenderer";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { getGlobal } from "@/lib/getGlobal";
import { getSoftwareForMetadata } from "@/lib/getSoftwareForMetadata";
import { logSoftwareCmsPageFatal } from "@/lib/softwarePageApiLog";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { extractPageHeadFields, resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";
import { softwarePagePath } from "@/lib/softwarePageSlug";

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export async function generateSoftwareSlugMetadata({ params }) {
  const { slug } = await params;
  const [global, software] = await Promise.all([
    getGlobal(),
    getSoftwareForMetadata(slug),
  ]);
  const g = global?.data;
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };
  const titleFallback =
    typeof software.title === "string" && software.title.trim()
      ? software.title.trim()
      : slug;
  const path = softwarePagePath(slug);
  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}${path}` : path;
  const head = extractPageHeadFields(software);

  return buildMetadataFromStrapi({
    strapiSeo: software.seo,
    fallback: {
      title: titleFallback,
      description: (g?.siteDescription || "").trim(),
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: true },
    keywords: head.metaKeywords,
    extraSeoHead: resolveExtraSeoHeadFromView(head),
  });
}

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export default async function SoftwareSlugRoutePage({ params }) {
  const { slug } = await params;
  const trimmed = typeof slug === "string" ? slug.trim() : "";
  if (!trimmed) {
    notFound();
  }

  let payload = null;

  try {
    payload = await loadSoftwarePagePayload(trimmed);
  } catch (err) {
    logSoftwareCmsPageFatal(err);
  }

  await requireCmsView(payload);

  return (
    <PageWithHeadExtras id={`software-${trimmed}`} view={payload}>
      <StrapiSoftwareBlockRenderer payload={payload} />
    </PageWithHeadExtras>
  );
}
