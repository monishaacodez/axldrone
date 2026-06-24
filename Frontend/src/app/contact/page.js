import ContactPage from "@/pages/ContactPage";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getContactData } from "@/lib/getContactData";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export const revalidate = 0;

export async function generateMetadata() {
  const [view, global] = await Promise.all([getContactData(), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/contact/` : "/contact/";

  return buildMetadataFromStrapi({
    strapiSeo: view?.seo,
    fallback: {
      title: view?.title || "Contact",
      description: "",
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: false },
    keywords: view?.metaKeywords || "",
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

export default async function Contact() {
  const view = await requireCmsView(await getContactData());

  return (
    <PageWithHeadExtras id="contact" view={view}>
      <ContactPage view={view} />
    </PageWithHeadExtras>
  );
}
