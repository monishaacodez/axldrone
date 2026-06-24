import Link from "next/link";
import Image from "next/image";
import "./_social_links.scss";

const FOOTER_SOCIAL_ICON_SIZE = 18;

/**
 * @param {{ links?: Array<{ id?: string, url: string, ariaLabel: string, iconUrl: string }>, openInNewTab?: boolean }} props
 */
export default function SocialLinks({ links, openInNewTab = false }) {
  const newTabProps = openInNewTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const items = (Array.isArray(links) ? links : []).filter(
    (item) =>
      item &&
      typeof item.iconUrl === "string" &&
      item.iconUrl.trim() &&
      typeof item.ariaLabel === "string" &&
      item.ariaLabel.trim(),
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="social-links">
      {items.map((item) => {
        const href = typeof item.url === "string" ? item.url.trim() : "";
        const inner = (
          <Image
            src={item.iconUrl}
            alt={item.ariaLabel}
            width={FOOTER_SOCIAL_ICON_SIZE}
            height={FOOTER_SOCIAL_ICON_SIZE}
          />
        );
        if (!href) {
          return (
            <span key={item.id ?? item.ariaLabel} aria-label={item.ariaLabel}>
              {inner}
            </span>
          );
        }
        return (
          <Link
            key={item.id ?? item.ariaLabel}
            href={href}
            aria-label={item.ariaLabel}
            {...newTabProps}
          >
            {inner}
          </Link>
        );
      })}
    </div>
  );
}
