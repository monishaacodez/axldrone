"use client";

import SupportProductShowcase from "@/components/support/SupportProductShowcase";
import SupportResourceList from "@/components/support/SupportResourceList";
import ListingBanner from "@/components/content-listing/ListingBanner";
import CTABanner from "@/components/modules/CTABanner";

const DEFAULT_BACK_LINK = { href: "/support", text: "Back to Support" };

/**
 * @param {{
 *   detail: { title?: string; detailDescription?: string; backgroundWord?: string; downloads?: unknown[]; showcaseImage?: string; showcaseImageAlt?: string };
 *   listingBanner?: { title?: string; lead?: string; image?: string; imageAlt?: string; backLink?: { href?: string; text?: string } } | null;
 *   ctaBanner?: { titleLine1?: string; titleLine2?: string; description?: string; action?: object } | null;
 * }} props
 */
export default function SupportDetailClient({ detail, listingBanner = null, ctaBanner = null }) {
  const showcaseTitle = detail?.title?.trim() || "";
  const showcaseDescription = detail?.detailDescription?.trim() || "";
  const showcaseImage = detail?.showcaseImage?.trim() || "";
  const showcaseImageAlt = detail?.showcaseImageAlt?.trim() || "";
  const backgroundWord = detail?.backgroundWord?.trim() || "";

  const backLink =
    listingBanner?.backLink?.href?.trim() && listingBanner?.backLink?.text?.trim()
      ? {
          href: listingBanner.backLink.href.trim(),
          text: listingBanner.backLink.text.trim(),
        }
      : DEFAULT_BACK_LINK;

  return (
    <main className="support-page support-detail-page">
      {listingBanner ? (
        <ListingBanner
          data={listingBanner}
          ariaLabel="Support product header"
          showLink
          backLink={backLink}
        />
      ) : null}
      <SupportProductShowcase
        title={showcaseTitle}
        description={showcaseDescription}
        backgroundWord={backgroundWord}
        imageAlt={showcaseImageAlt || showcaseTitle}
        image={showcaseImage}
      />
      <SupportResourceList items={detail?.downloads} />
      {ctaBanner ? (
        <CTABanner
          titleLine1={ctaBanner.titleLine1 ?? ""}
          titleLine2={ctaBanner.titleLine2 ?? ""}
          description={ctaBanner.description ?? ""}
          action={ctaBanner.action ?? null}
        />
      ) : null}
    </main>
  );
}
