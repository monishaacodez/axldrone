import IndustryPageView from "@/components/industry/IndustryPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getIndustryData } from "@/lib/getIndustryData";
import { getIndustrySlugs } from "@/lib/getIndustrySlugs";
import { redirect } from "next/navigation";

export default async function Industry() {
  const slugs = await getIndustrySlugs();
  if (slugs.length > 0) {
    redirect(`/industry/${slugs[0]}/`);
  }

  const view = await requireCmsView(await getIndustryData());
  return (
    <PageWithHeadExtras id="industry" view={view}>
      <IndustryPageView view={view} />
    </PageWithHeadExtras>
  );
}
