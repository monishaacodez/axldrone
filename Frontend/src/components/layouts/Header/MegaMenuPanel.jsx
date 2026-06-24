"use client";

import Link from "next/link";
import Image from "next/image";
import ActionButtons from "@/components/UI/ActionButton";
import { withInquiryQuoteTrigger } from "@/lib/inquiryQuoteModal";

function linkNewTabProps(openInNewTab) {
  return openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** One link column in the products mega menu (matches static markup). */
function LinkColumn({ col, onNavigate }) {
  const title = typeof col?.columnTitle === "string" ? col.columnTitle.trim() : "";
  const links = Array.isArray(col?.links) ? col.links : [];
  const titleHref =
    typeof col?.columnTitleUrl === "string" ? col.columnTitleUrl.trim() : "";

  return (
    <div className="link-col">
      {title ? (
        col.isLink && titleHref ? (
          <Link
            href={titleHref}
            className="link-top-head"
            onClick={onNavigate}
            {...linkNewTabProps(col.openInNewTab)}
          >
            {title}
          </Link>
        ) : (
          <div className="link-top-head">{title}</div>
        )
      ) : null}

      {links.length > 0 && title ? (
        <ul>
          {links.map((lnk, j) => (
            <li key={lnk.id ?? j}>
              <Link
                href={lnk.url || "#"}
                onClick={onNavigate}
                {...linkNewTabProps(lnk.openInNewTab)}
              >
                {lnk.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      {links.length > 0 && !title
        ? links.map((lnk, j) => (
            <Link
              key={lnk.id ?? j}
              href={lnk.url || "#"}
              className="link-top-head"
              onClick={onNavigate}
              {...linkNewTabProps(lnk.openInNewTab)}
            >
              {lnk.label}
            </Link>
          ))
        : null}
    </div>
  );
}

export default function MegaMenuPanel({ panel, resolveMedia, onNavigate }) {
  if (!panel) return null;

  const teasers = panel.productTeasers || [];
  const leftCols = panel.linkColumnsLeft || [];
  const rightCols = panel.linkColumnsRight || [];
  const promoSrc = resolveMedia(panel.promoImage);

  return (
    <div className="mega-container">
      <div className="mega-left">
        {teasers.map((t, i) => {
          const href = t.link || "#";
          const img = resolveMedia(t.image);
          return (
            <Link
              key={t.id ?? i}
              href={href}
              className="product-link-wrap"
              onClick={onNavigate}
            >
              <div className="product-item">
                {img ? (
                  <Image src={img} alt={t.title || ""} width={162} height={93} />
                ) : null}
                <div className="content-wrap">
                  <div className="left-head">{t.title}</div>
                  {t.subtitle ? <div className="left-desc">{t.subtitle}</div> : null}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mega-links">
        <div className="center-left">
          {leftCols.map((col, i) => (
            <LinkColumn key={col.id ?? `lc-${i}`} col={col} onNavigate={onNavigate} />
          ))}
        </div>
        <div className="center-right">
          {rightCols.map((col, i) => (
            <LinkColumn key={col.id ?? `rc-${i}`} col={col} onNavigate={onNavigate} />
          ))}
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
