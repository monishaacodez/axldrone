import SupportPage from "@/pages/SupportPage";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { loadSupportListingPayload } from "@/lib/loadSupportListingPayload";
import { getGlobal } from "@/lib/getGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export async function generateMetadata() {
  const [global, cms] = await Promise.all([getGlobal(), loadSupportListingPayload()]);
  const g = global?.data;
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };
  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/support` : "/support";

  return buildMetadataFromStrapi({
    strapiSeo: cms?.seo,
    fallback: {
      title: cms?.banner?.title || cms?.hero?.title || "Support",
      description: cms?.banner?.lead || cms?.hero?.subtitle || "",
      image: cms?.banner?.image || cms?.hero?.image || "",
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: true },
    extraSeoHead: resolveExtraSeoHeadFromView(cms),
  });
}

export default async function SupportRoutePage() {
  const cms = await loadSupportListingPayload();
  return (
    <PageWithHeadExtras id="support" view={cms}>
      <SupportPage cms={cms} />
    </PageWithHeadExtras>
  );
}
