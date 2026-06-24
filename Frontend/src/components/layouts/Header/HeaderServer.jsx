import HeaderClient from "@/components/layouts/Header/HeaderClient";
import HeaderNavStatic from "@/components/layouts/Header/HeaderNavStatic";
import {
  FALLBACK_HEADER_LOGO,
  FALLBACK_HEADER_MENU,
  FALLBACK_HEADER_UTILITY_ACTIONS,
} from "@/lib/headerFallbackData";

/**
 * @param {{ global?: Record<string, unknown> }} props
 */
export default async function HeaderServer({ global }) {
  const headerLogoUrl = global?.headerLogoUrl || FALLBACK_HEADER_LOGO;
  const headerMenu = global?.headerMenu || FALLBACK_HEADER_MENU;
  const headerUtilityActions =
    global?.headerUtilityActions || FALLBACK_HEADER_UTILITY_ACTIONS;

  return (
    <>
      <HeaderNavStatic
        headerLogoUrl={headerLogoUrl}
        headerMenu={headerMenu}
        headerUtilityActions={headerUtilityActions}
      />
      <HeaderClient
        headerLogoUrl={headerLogoUrl}
        headerMenu={headerMenu}
        headerUtilityActions={headerUtilityActions}
      />
    </>
  );
}
