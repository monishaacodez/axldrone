import Image from "next/image";
import Link from "next/link";
import "./_footer.scss";
import SocialLinks from "@/components/UI/SocialLinks";
import FooterVisual from "./FooterVisual";
import FooterNewsletterForm from "./FooterNewsletterForm";
import {
  FOOTER_DEFAULTS,
  footerLinkTargetProps,
  getFooterSafeHref,
  groupFooterColumns,
  groupFooterItemsInColumn,
  isVisibleFooterItem,
} from "@/lib/footerLayout";

export const SITE_FOOTER_ID = "site-footer";

/**
 * @param {unknown} item
 */
function FooterItemTitle({ item }) {
  const heading = typeof item?.heading === "string" ? item.heading.trim() : "";
  if (!heading) return null;
  if (item?.isLink) {
    return (
      <Link
        href={getFooterSafeHref(item?.headingUrl)}
        className="footer-title"
      >
        {heading}
      </Link>
    );
  }
  return <div className="footer-title">{heading}</div>;
}

/**
 * @param {{ global?: Record<string, unknown> }} props
 */
export default function Footer({ global }) {
  const footerColumns = Array.isArray(global?.footerColumns) ? global.footerColumns : [];
  const footerMiddle = global?.footerMiddle || {};
  const footerBottom = global?.footerBottom || {};
  const footerLogoUrl =
    typeof global?.footerLogoUrl === "string" && global.footerLogoUrl.trim()
      ? global.footerLogoUrl
      : FOOTER_DEFAULTS.footerLogo;
  const groupedColumns = groupFooterColumns(footerColumns);

  const gemIdLabel =
    typeof footerMiddle.gemIdLabel === "string" && footerMiddle.gemIdLabel.trim()
      ? footerMiddle.gemIdLabel
      : "";
  const gemSellerId =
    typeof footerMiddle.gemSellerId === "string" && footerMiddle.gemSellerId.trim()
      ? footerMiddle.gemSellerId
      : "";
  const newsletterHeading =
    typeof footerMiddle.newsletterHeading === "string" && footerMiddle.newsletterHeading.trim()
      ? footerMiddle.newsletterHeading
      : FOOTER_DEFAULTS.newsletterHeading;
  const newsletterEmailPlaceholder =
    typeof footerMiddle.newsletterEmailPlaceholder === "string" &&
    footerMiddle.newsletterEmailPlaceholder.trim()
      ? footerMiddle.newsletterEmailPlaceholder
      : FOOTER_DEFAULTS.newsletterPlaceholder;
  const newsletterButtonLabel =
    typeof footerMiddle.newsletterButtonLabel === "string" &&
    footerMiddle.newsletterButtonLabel.trim()
      ? footerMiddle.newsletterButtonLabel
      : FOOTER_DEFAULTS.newsletterButton;
  const legalLinks = Array.isArray(footerBottom.legalLinks) ? footerBottom.legalLinks : [];
  const copyrightText =
    typeof footerBottom.copyrightText === "string" && footerBottom.copyrightText.trim()
      ? footerBottom.copyrightText
      : FOOTER_DEFAULTS.copyrightText;
  const siteByLabel =
    typeof footerBottom.siteByLabel === "string" ? footerBottom.siteByLabel.trim() : "";
  const siteByUrl = getFooterSafeHref(footerBottom.siteByUrl, "#");
  const logoHref = getFooterSafeHref(footerBottom.logoHref, "/");
  const awardBadges = Array.isArray(footerMiddle.awardBadges) ? footerMiddle.awardBadges : [];
  const socialLinks = Array.isArray(footerBottom.socialLinks) ? footerBottom.socialLinks : [];
  const mailchimpSubscribeUrl =
    typeof global?.mailchimpSubscribeUrl === "string" && global.mailchimpSubscribeUrl.trim()
      ? global.mailchimpSubscribeUrl.trim()
      : "";

  const visibleColumnGroups = groupedColumns
    .map((group) => group.filter(isVisibleFooterItem))
    .filter((group) => group.length > 0);

  const hasFooterTop = visibleColumnGroups.length > 0;

  const showGemBlock =
    Boolean(footerMiddle.gemIconUrl) || Boolean(gemIdLabel) || Boolean(gemSellerId);
  const showAwardBadges = awardBadges.length > 0;
  const showNewsletter = Boolean(
    mailchimpSubscribeUrl ||
      footerMiddle.newsletterHeading?.trim() ||
      footerMiddle.newsletterEmailPlaceholder?.trim() ||
      footerMiddle.newsletterButtonLabel?.trim() ||
      showGemBlock ||
      showAwardBadges,
  );

  const hasFooterMiddleContent =
    showGemBlock || showAwardBadges || showNewsletter;

  const hasFooterBottomContent =
    Boolean(footerLogoUrl) ||
    Boolean(copyrightText) ||
    legalLinks.length > 0 ||
    Boolean(siteByLabel) ||
    socialLinks.length > 0;

  return (
    <footer id={SITE_FOOTER_ID} className="footer lastparallax">
      <FooterVisual footerTargetId={SITE_FOOTER_ID} />
      <div className="container">
        {hasFooterTop ? (
          <div
            className={`footer-top${visibleColumnGroups.length === 1 ? " footer-top--single-col" : ""}`}
          >
            {visibleColumnGroups.map((columnGroup, colIndex) => {
              const visibleItems = columnGroup.filter(isVisibleFooterItem);
              if (!visibleItems.length) return null;

              const itemGroups = groupFooterItemsInColumn(visibleItems);

              return (
                <div key={`footer-col-${colIndex}`} className="footer-col">
                  {itemGroups.map((group, groupIndex) => {
                    if (group.kind === "merged") {
                      const mergeKey =
                        group.items
                          .map(
                            (it) =>
                              it?.id ??
                              (typeof it?.heading === "string" ? it.heading : ""),
                          )
                          .join("-") || `merged-${colIndex}-${groupIndex}`;
                      return (
                        <div key={mergeKey} className="footer-item">
                          {group.items.map((item, itemIndex) => (
                            <FooterItemTitle
                              key={
                                item?.id ??
                                `${mergeKey}-title-${itemIndex}`
                              }
                              item={item}
                            />
                          ))}
                        </div>
                      );
                    }

                    const item = group.item;
                    const heading =
                      typeof item?.heading === "string" ? item.heading.trim() : "";
                    const links = (Array.isArray(item?.links) ? item.links : []).filter(
                      (row) => typeof row?.label === "string" && row.label.trim(),
                    );
                    const itemKey = item?.id ?? `${colIndex}-${heading || "item"}`;

                    return (
                      <div key={itemKey} className="footer-item">
                        <FooterItemTitle item={item} />
                        {links.length > 0 ? (
                          <ul className="footer-submenu">
                            {links.map((row, rowIndex) => {
                              const label = row.label.trim();
                              const url = getFooterSafeHref(row?.url);
                              return (
                                <li key={row?.id ?? `${itemKey}-${rowIndex}`}>
                                  <Link
                                    href={url}
                                    {...footerLinkTargetProps(Boolean(row?.openInNewTab))}
                                  >
                                    {label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ) : null}

        {hasFooterMiddleContent ? (
          <div className="footer-middle">
            <div className="footer-awrd-logo">
              {showGemBlock || showAwardBadges ? (
                <div className="footer-awrd-logo__strip">
                  {showGemBlock ? (
                    <div className="image-block">
                      {footerMiddle.gemIconUrl ? (
                        <div className="left">
                          <Image
                            src={footerMiddle.gemIconUrl}
                            alt={gemIdLabel || "gem seller"}
                            title={gemIdLabel || "gem seller"}
                            width={49}
                            height={55}
                          />
                        </div>
                      ) : null}
                      {gemIdLabel || gemSellerId ? (
                        <div className="right">
                          {gemIdLabel ? <div className="id-text">{gemIdLabel}</div> : null}
                          {gemSellerId ? (
                            <div className="id-text">{gemSellerId}</div>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  ) : null}

                  {awardBadges.map((badge, badgeIndex) => (
                    <div key={badge.id ?? `award-${badgeIndex}`} className="awrd-logo">
                      <Image
                        src={badge.imageUrl}
                        alt={badge.altText || "award badge"}
                        title={badge.titleText || badge.altText || "award badge"}
                        width={59}
                        height={78}
                      />
                    </div>
                  ))}
                </div>
              ) : null}

              {showNewsletter ? (
                <FooterNewsletterForm
                  heading={newsletterHeading}
                  emailPlaceholder={newsletterEmailPlaceholder}
                  buttonLabel={newsletterButtonLabel}
                  mailchimpSubscribeUrl={mailchimpSubscribeUrl}
                />
              ) : null}
            </div>
          </div>
        ) : null}

        {hasFooterBottomContent ? (
          <div className="footer-bottom">
            <div className="logo">
              <Link href={logoHref}>
                <Image
                  src={footerLogoUrl}
                  alt="axldrone"
                  title="axldrone"
                  width={436}
                  height={68}
                />
              </Link>
            </div>
            <div className="btm-wrap">
              <p className="copyright">{copyrightText}</p>
              {legalLinks.length > 0 ? (
                <ul className="footer-privacymenu">
                  {legalLinks.map((item, i) => (
                    <li key={item?.id ?? `legal-${i}`}>
                      <Link
                        href={getFooterSafeHref(item?.url)}
                        {...footerLinkTargetProps(true)}
                      >
                        {item?.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
              {siteByLabel ? (
                <Link href={siteByUrl} className="siteby">
                  {siteByLabel}
                </Link>
              ) : null}
            </div>
            <SocialLinks links={socialLinks} openInNewTab />
          </div>
        ) : null}
      </div>
    </footer>
  );
}
