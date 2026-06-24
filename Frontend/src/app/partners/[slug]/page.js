import { notFound, redirect } from "next/navigation";
import { getPartnerPageSlugs } from "@/lib/getPartnerPageSlugs";
import { resolveLegacyPartnersTabRedirect } from "@/lib/partners/partnersTabUrl";

export async function generateStaticParams() {
  const slugs = await getPartnerPageSlugs();
  return slugs.map((slug) => ({ slug }));
}

/**
 * Legacy nested URLs: /partners/resellers/ → /resellers/
 * /partners/technology-academic/ → /partners/
 */
export default async function LegacyPartnersVariantPage({ params }) {
  const { slug } = await params;
  const partnerSlugs = await getPartnerPageSlugs();
  const target = resolveLegacyPartnersTabRedirect(slug, partnerSlugs);

  if (target) {
    redirect(target);
  }

  if (partnerSlugs.includes(slug)) {
    redirect(`/${slug}/`);
  }

  notFound();
}
