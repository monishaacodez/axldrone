import Image from "next/image";
import Link from "next/link";
import {
  FALLBACK_HEADER_LOGO,
  FALLBACK_HEADER_MENU,
  FALLBACK_HEADER_UTILITY_ACTIONS,
} from "@/lib/headerFallbackData";
import {
  flattenHeaderNavLinksForSeo,
  openInNewTabProps,
} from "@/lib/headerNavUtils";

/**
 * Crawler / no-JS navigation (visually hidden; interactive header is client-enhanced).
 *
 * @param {{
 *   headerLogoUrl?: string,
 *   headerMenu?: unknown[],
 *   headerUtilityActions?: unknown[],
 * }} props
 */
export default function HeaderNavStatic({
  headerLogoUrl = FALLBACK_HEADER_LOGO,
  headerMenu = FALLBACK_HEADER_MENU,
  headerUtilityActions = FALLBACK_HEADER_UTILITY_ACTIONS,
}) {
  const menu = Array.isArray(headerMenu) && headerMenu.length ? headerMenu : FALLBACK_HEADER_MENU;
  const utilityActions =
    Array.isArray(headerUtilityActions) && headerUtilityActions.length
      ? headerUtilityActions
      : FALLBACK_HEADER_UTILITY_ACTIONS;
  const links = flattenHeaderNavLinksForSeo(menu);
  const logoSrc = headerLogoUrl || FALLBACK_HEADER_LOGO;

  return (
    <nav className="header-seo-nav" aria-label="Primary site navigation">
      <Link href="/" className="header-seo-nav__logo">
        <Image src={logoSrc} width={183} height={29} alt="axldrone" priority />
      </Link>
      {links.length > 0 ? (
        <ul className="header-seo-nav__list">
          {links.map((item) => (
            <li key={`${item.label}-${item.href}`}>
              <Link href={item.href} {...openInNewTabProps(item.openInNewTab)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {utilityActions.length > 0 ? (
        <ul className="header-seo-nav__list header-seo-nav__list--actions">
          {utilityActions.map((action, index) => {
            const text = typeof action?.text === "string" ? action.text.trim() : "";
            const href = typeof action?.link === "string" ? action.link.trim() : "";
            if (!text || !href) return null;
            return (
              <li key={action?.id ?? `utility-${index}`}>
                <Link href={href} {...openInNewTabProps(action?.openInNewTab)}>
                  {text}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </nav>
  );
}
