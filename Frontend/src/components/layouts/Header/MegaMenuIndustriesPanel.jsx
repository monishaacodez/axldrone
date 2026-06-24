"use client";

import Link from "next/link";
import Image from "next/image";
import ActionButtons from "@/components/UI/ActionButton";
import { withInquiryQuoteTrigger } from "@/lib/inquiryQuoteModal";

export default function MegaMenuIndustriesPanel({ panel, resolveMedia, onNavigate }) {
  if (!panel) return null;

  const sectionTitle =
    typeof panel.sectionTitle === "string" ? panel.sectionTitle.trim() : "Industries";
  const caseStudiesTitle =
    typeof panel.caseStudiesTitle === "string"
      ? panel.caseStudiesTitle.trim()
      : "Case Studies";
  const columns = Array.isArray(panel.industryColumns) ? panel.industryColumns : [];
  const caseStudies = Array.isArray(panel.caseStudies) ? panel.caseStudies : [];
  const promoSrc = resolveMedia(panel.promoImage);

  return (
    <div className="mega-container mega-container--industries">
      <div className="mega-industries">
        {sectionTitle ? <div className="link-top-head">{sectionTitle}</div> : null}
        <div className="mega-industries__cols">
          {columns.map((column, columnIndex) => (
            <ul key={column.id ?? `industries-col-${columnIndex}`}>
              {(column.links || []).map((item, linkIndex) => (
                <li key={item.id ?? `${columnIndex}-${linkIndex}`}>
                  <Link
                    href={item.url || "#"}
                    onClick={onNavigate}
                    {...(item.openInNewTab
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mega-case-studies">
        {caseStudiesTitle ? (
          <div className="link-top-head">{caseStudiesTitle}</div>
        ) : null}
        <div className="mega-case-studies__list">
          {caseStudies.map((item, index) => {
            const href = item.link || "#";
            const imageSrc = resolveMedia(item.image);
            return (
              <div
                key={item.id ?? `case-study-${index}`}
                className="mega-case-study-item"
              >
                <Link
                  href={href}
                  className="mega-case-study-item__thumb"
                  tabIndex={-1}
                  onClick={onNavigate}
                  {...(item.openInNewTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {imageSrc ? (
                    <Image src={imageSrc} alt="" width={120} height={80} />
                  ) : null}
                </Link>
                <div className="mega-case-study-item__content">
                  <div className="mega-case-study-item__title">
                    <Link
                      href={href}
                      onClick={onNavigate}
                      {...(item.openInNewTab
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {item.title}
                    </Link>
                  </div>
                  <ActionButtons
                    className="mega-case-study-item__actions"
                    actions={[
                      {
                        text: item.ctaLabel || "Read Blog",
                        link: href,
                        openInNewTab: Boolean(item.openInNewTab),
                      },
                    ]}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mega-right">
        {promoSrc ? (
          <Image src={promoSrc} alt="" width={350} height={460} />
        ) : null}
        {panel.promoButton?.text ? (
          <ActionButtons
            className="quote-btn-blk"
            actions={[withInquiryQuoteTrigger(panel.promoButton) ?? panel.promoButton]}
          />
        ) : null}
      </div>
    </div>
  );
}
