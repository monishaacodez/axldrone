import {
  buildPartnerPageMetadata,
  renderPartnerRoute,
} from "@/lib/partnerRouteShared";

export async function generateMetadata() {
  return buildPartnerPageMetadata("partners");
}

/**
 * Partners hub: /partners/ — Strapi Partner entry with slug `partners`.
 */
export default async function PartnersPage() {
  return renderPartnerRoute("partners");
}
