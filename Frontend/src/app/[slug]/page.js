import { notFound } from "next/navigation";
import CmsPageView from "@/components/pages/CmsPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { buildCmsPageMetadata } from "@/lib/cmsPageRouteShared";
import { CmsUnavailableError } from "@/lib/cmsUnavailable";
import { generateRootSlugStaticParams } from "@/lib/generateRootSlugStaticParams";
import { getAllPageSlugs, getPageBySlug } from "@/lib/getPageBySlug";
import {
  buildPartnerPageMetadata,
  renderPartnerRoute,
} from "@/lib/partnerRouteShared";
import { getPartnerPageSlugs } from "@/lib/getPartnerPageSlugs";
import { isReservedNonPartnerSegment } from "@/lib/partners/reservedAppSegments";

export const revalidate = 0;
export const dynamicParams = true;

export async function generateStaticParams() {
  return generateRootSlugStaticParams();
}

/**
 * @param {string} slug
 */
async function resolveRootSlugKind(slug) {
  const segment = typeof slug === "string" ? slug.trim() : "";
  if (!segment) return { kind: "none", slug: "" };

  const partnerSlugs = await getPartnerPageSlugs();
  if (partnerSlugs.includes(segment)) {
    return { kind: "partner", slug: segment };
  }

  if (isReservedNonPartnerSegment(segment, partnerSlugs)) {
    return { kind: "none", slug: segment };
  }

  const view = await getPageBySlug(segment);
  if (view) {
    return { kind: "cms", slug: segment, view };
  }

  return { kind: "none", slug: segment };
}

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const resolved = await resolveRootSlugKind(slug);

  if (resolved.kind === "partner") {
    return buildPartnerPageMetadata(resolved.slug);
  }

  if (resolved.kind === "cms") {
    return buildCmsPageMetadata(resolved.slug);
  }

  return { title: "Page | AxlDrone" };
}

/**
 * Top-level Partner pages and CMS pages: /{slug}/
 *
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export default async function RootSlugPage({ params }) {
  const { slug } = await params;
  const resolved = await resolveRootSlugKind(slug);

  if (resolved.kind === "partner") {
    return renderPartnerRoute(resolved.slug);
  }

  if (resolved.kind === "cms" && resolved.view) {
    return (
      <PageWithHeadExtras id={`page-${resolved.view.slug}`} view={resolved.view}>
        <CmsPageView view={resolved.view} />
      </PageWithHeadExtras>
    );
  }

  const segment = resolved.slug;
  if (segment) {
    const [partnerSlugs, pageSlugs] = await Promise.all([
      getPartnerPageSlugs(),
      getAllPageSlugs(),
    ]);
    if (partnerSlugs.length === 0 && pageSlugs.length === 0) {
      throw new CmsUnavailableError();
    }
  }

  notFound();
}
