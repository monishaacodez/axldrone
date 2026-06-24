"use client";

import { useMemo } from "react";
import PageTabNav from "@/components/component/PageTabNav";
import MiniSubBanner from "@/components/component/MiniSubBanner";
import PartnerSection from "@/components/partners/PartnerSection";
import {
  PARTNERS_BANNER,
  PARTNERS_SECTIONS,
} from "@/constants/partners.content";
import {
  isValidPartnersVariantSlug,
  PARTNERS_DEFAULT_SLUG,
  partnersVariantHref,
} from "@/constants/partners-variants";

const TAB_NAV_ID = "partners-tabs";

export default function PartnersPage({ variantSlug }) {
  const resolvedSlug = isValidPartnersVariantSlug(variantSlug)
    ? variantSlug
    : PARTNERS_DEFAULT_SLUG;

  const variants = useMemo(() => PARTNERS_SECTIONS, []);

  const activeIndex = useMemo(() => {
    const index = variants.findIndex((item) => item.id === resolvedSlug);
    return index >= 0 ? index : 0;
  }, [variants, resolvedSlug]);

  const tabs = useMemo(
    () =>
      variants.map((item) => ({
        id: item.id,
        label: item.label,
        href: partnersVariantHref(item.id),
      })),
    [variants]
  );

  const v = variants[activeIndex];

  return (
    <main className="partners-page">
      <MiniSubBanner {...PARTNERS_BANNER} />

      <PageTabNav
        id={TAB_NAV_ID}
        tabs={tabs}
        activeIndex={activeIndex}
        activeId={v.id}
        ariaLabel="Partners"
        panelScrollOffset="8rem"
      />

      <div id="page-product-tabs-panel">
        {PARTNERS_SECTIONS.map((section) => (
          <PartnerSection
            key={section.id}
            intro={section.intro}
            logos={section.logos}
          />
        ))}
      </div>
    </main>
  );
}
