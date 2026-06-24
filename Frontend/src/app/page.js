import { loadHomePagePayload } from "@/lib/loadHomePagePayload";
import StrapiBlockRenderer from "@/components/home/StrapiBlockRenderer";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { getGlobal } from "@/lib/getGlobal";
import { getHomeForMetadata } from "@/lib/getHomeForMetadata";
import { logHomeCmsPageFatal } from "@/lib/homePageApiLog";
import { CmsUnavailableError } from "@/lib/cmsUnavailable";
import { StrapiHomeValidationError } from "@/lib/homeApiValidation";
import { extractPageHeadFields, resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";
import { notFound } from "next/navigation";

export const revalidate = 0;

export async function generateMetadata() {
  // SEO metadata source path (head): Strapi home/global -> buildMetadataFromStrapi.
  // UI render path (body): loadHomePagePayload -> StrapiBlockRenderer.
  const [global, home] = await Promise.all([getGlobal(), getHomeForMetadata()]);
  const g = global?.data;
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };
  const titleFallback =
    typeof home.title === "string" && home.title.trim() ? home.title.trim() : "Home";
  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/` : "/";

  const head = extractPageHeadFields(home);
  return buildMetadataFromStrapi({
    strapiSeo: home.seo,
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

export default async function Home() {
  let payload = null;

  try {
    payload = await loadHomePagePayload();
  } catch (err) {
    logHomeCmsPageFatal(err);
    if (err instanceof StrapiHomeValidationError) {
      notFound();
    }
    throw new CmsUnavailableError("We are syncing homepage content");
  }

  if (!payload) {
    notFound();
  }

  return (
    <PageWithHeadExtras id="home" view={payload}>
      <StrapiBlockRenderer payload={payload} />
    </PageWithHeadExtras>
  );
}
