import TeamPageView from "@/components/team/TeamPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getTeamData } from "@/lib/getTeamData";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";

export const revalidate = 0;

export async function generateMetadata() {
  const [view, global] = await Promise.all([getTeamData(), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  return buildMetadataFromStrapi({
    strapiSeo: view?.seo,
    fallback: {
      title: view?.banner?.title || "Team",
      description: view?.banner?.subtitle || "",
    },
    siteDefaults,
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

export default async function TeamPage() {
  const view = await requireCmsView(await getTeamData());
  return (
    <PageWithHeadExtras id="team" view={view}>
      <TeamPageView view={view} />
    </PageWithHeadExtras>
  );
}
