"use client";

import { useMemo } from "react";
import { ListingBanner } from "@/components/content-listing";
import PdbSection from "@/components/pdb/PdbSection";
import PartnerBlockRenderer from "@/components/partners/PartnerBlockRenderer";
import {
  PARTNERS_BANNER,
  PARTNERS_SECTIONS,
} from "@/constants/partners.content";
import { partnersVariantHref } from "@/constants/partners-variants";
import { resolvePartnersTabFromPathname } from "@/lib/partners/partnersTabUrl";

const RESELLERS_BANNER = {
  title: PARTNERS_BANNER.title,
  lead: PARTNERS_BANNER.bannerLead,
  image: PARTNERS_BANNER.image?.src || "",
};

export default function ResellerPage() {
  const variants = useMemo(
    () =>
      PARTNERS_SECTIONS.map((section) => ({
        id: section.id,
        label: section.label,
        blocks: [
          {
            type: "partner.partner-section",
            data: { intro: section.intro, logos: section.logos },
          },
        ],
      })),
    [],
  );

  return (
    <main className="partners-page">
      <ListingBanner data={RESELLERS_BANNER} ariaLabel="Resellers page header" />

      <PdbSection
        variants={variants}
        initialVariantSlug="resellers"
        BlockRenderer={PartnerBlockRenderer}
        buildTabHref={partnersVariantHref}
        resolveTabState={resolvePartnersTabFromPathname}
        ariaLabel="Partners"
        tabNavId="partners-tabs"
        panelScrollOffset="8rem"
      />
    </main>
  );
}
