"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import useStickyHeader from "@/components/layouts/Header/Stickyheader";
import Link from "next/link";
import Image from "next/image";
import ActionButtons from "@/components/UI/ActionButton";
import MegaMenuPanel from "@/components/layouts/Header/MegaMenuPanel";
import MegaMenuIndustriesPanel from "@/components/layouts/Header/MegaMenuIndustriesPanel";
import {
  FALLBACK_HEADER_LOGO,
  FALLBACK_HEADER_MENU,
  FALLBACK_HEADER_UTILITY_ACTIONS,
} from "@/lib/headerFallbackData";
import {
  buildDropdownMobileLinks,
  buildIndustriesMobileLinks,
  buildProductsMobileBlocks,
  headerMenuKey,
  normalizeHeaderMenuType,
  openInNewTabProps,
} from "@/lib/headerNavUtils";
import {
  isPartnerTabSiblingRoute,
  isProductComponentPdbTabSiblingRoute,
  isTabSiblingRoute,
  scrollActivePdbTabPanelFromPage,
  scrollPageStart,
} from "@/utils/scrollPageStart";
import "./_header.scss";

function getApiBaseForMedia() {
  const raw =
    process.env.NEXT_PUBLIC_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_STRAPI_URL?.trim() ||
    "";
  return raw ? raw.replace(/\/$/, "") : "";
}

function resolveMediaForHeader(input) {
  if (!input) return "";
  if (typeof input === "string") {
    if (input.startsWith("http://") || input.startsWith("https://")) {
      return input;
    }
    if (input.startsWith("/uploads/")) {
      const base = getApiBaseForMedia();
      return base ? `${base}${input}` : input;
    }
    if (input.startsWith("/")) return input;
    const base = getApiBaseForMedia();
    return base ? `${base}/${input}` : input;
  }

  const u =
    input?.url ||
    input?.formats?.large?.url ||
    input?.formats?.medium?.url ||
    input?.formats?.small?.url ||
    input?.data?.attributes?.url ||
    input?.data?.url ||
    "";

  if (!u || typeof u !== "string") return "";
  if (u.startsWith("http://") || u.startsWith("https://")) return u;
  if (u.startsWith("/uploads/")) {
    const base = getApiBaseForMedia();
    return base ? `${base}${u}` : u;
  }
  if (u.startsWith("/")) return u;
  const base = getApiBaseForMedia();
  return base ? `${base}${u}` : u;
}

function safeMenu(menu) {
  return Array.isArray(menu) && menu.length ? menu : FALLBACK_HEADER_MENU;
}

function safeActions(actions) {
  return Array.isArray(actions) && actions.length
    ? actions
    : FALLBACK_HEADER_UTILITY_ACTIONS;
}

function DesktopNavItem({
  item,
  activeMenu,
  activeSubmenu,
  onEnter,
  onSubmenuEnter,
  onSubmenuLeave,
  onLeave,
  onNavigate,
  resolveMedia,
}) {
  const key = headerMenuKey(item);
  const menuType = normalizeHeaderMenuType(item.menuType);
  const label = item.label || "";
  const href = item.url || "#";
  const isMegaOpen = activeMenu === key;
  const isSubmenuOpen = activeSubmenu === key;

  if (menuType === "mega_products") {
    return (
      <li className="has-mega" onMouseEnter={() => onEnter(key)} onMouseLeave={onLeave}>
        <span className="nav-label">{label}</span>
        <div className={`mega-menu ${isMegaOpen ? "open" : ""}`}>
          <MegaMenuPanel
            panel={item.megaPanel}
            resolveMedia={resolveMedia}
            onNavigate={onNavigate}
          />
        </div>
      </li>
    );
  }

  if (menuType === "mega_industries") {
    return (
      <li className="has-mega" onMouseEnter={() => onEnter(key)} onMouseLeave={onLeave}>
        <span className="nav-label">{label}</span>
        <div className={`mega-menu mega-menu--industries ${isMegaOpen ? "open" : ""}`}>
          <MegaMenuIndustriesPanel
            panel={item.megaPanelIndustries}
            resolveMedia={resolveMedia}
            onNavigate={onNavigate}
          />
        </div>
      </li>
    );
  }

  if (menuType === "dropdown") {
    const children = Array.isArray(item.children) ? item.children : [];
    return (
      <li
        className="has-dropdown"
        onMouseEnter={() => onSubmenuEnter(key)}
        onMouseLeave={onSubmenuLeave}
      >
        <span className="nav-label">{label}</span>
        <ul
          className={`submenu ${isSubmenuOpen ? "open" : ""}`}
          onMouseEnter={() => onSubmenuEnter(key)}
          onMouseLeave={onSubmenuLeave}
        >
          {children.map((child, index) => (
            <li key={child.id ?? `${key}-${index}`}>
              <Link
                href={child.url || "#"}
                onClick={onNavigate}
                {...openInNewTabProps(child.openInNewTab)}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </li>
    );
  }

  return (
    <li>
      <Link href={href} onClick={onNavigate} {...openInNewTabProps(item.openInNewTab)}>
        {label}
      </Link>
    </li>
  );
}

function MobileSubmenuPanel({ menuKey, item, closeMobileMenu }) {
  if (!menuKey || !item) return null;

  const type = normalizeHeaderMenuType(item.menuType);

  if (menuKey === "products" && type === "mega_products") {
    const blocks = buildProductsMobileBlocks(item);
    return (
      <>
        {blocks.map((block, blockIndex) => {
          if (block.kind === "group" && block.links?.length) {
            return (
              <div key={`products-group-${blockIndex}`} className="mobile-submenu__group">
                {block.heading ? (
                  <div className="mobile-submenu__heading">{block.heading}</div>
                ) : null}
                {block.links.map((link, linkIndex) => (
                  <Link
                    key={`${block.heading}-${linkIndex}`}
                    href={link.href}
                    onClick={closeMobileMenu}
                    {...openInNewTabProps(link.openInNewTab)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            );
          }

          if (block.kind === "titleLink" && block.links?.[0]) {
            const link = block.links[0];
            return (
              <Link
                key={`products-title-${blockIndex}`}
                href={link.href}
                className="mobile-submenu__heading mobile-submenu__heading--link"
                onClick={closeMobileMenu}
                {...openInNewTabProps(link.openInNewTab)}
              >
                {link.label}
              </Link>
            );
          }

          return null;
        })}
      </>
    );
  }

  if (menuKey === "industries" && type === "mega_industries") {
    return buildIndustriesMobileLinks(item).map((link, index) => (
      <Link
        key={`industries-mobile-${index}`}
        href={link.href}
        onClick={closeMobileMenu}
        {...openInNewTabProps(link.openInNewTab)}
      >
        {link.label}
      </Link>
    ));
  }

  return buildDropdownMobileLinks(item).map((link, index) => (
    <Link
      key={`dropdown-mobile-${index}`}
      href={link.href}
      onClick={closeMobileMenu}
      {...openInNewTabProps(link.openInNewTab)}
    >
      {link.label}
    </Link>
  ));
}

export default function HeaderClient({
  headerLogoUrl = FALLBACK_HEADER_LOGO,
  headerMenu = FALLBACK_HEADER_MENU,
  headerUtilityActions = FALLBACK_HEADER_UTILITY_ACTIONS,
}) {
  useStickyHeader();
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileOpenMenu, setMobileOpenMenu] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const timeoutRef = useRef(null);
  const submenuTimeoutRef = useRef(null);

  const menu = useMemo(() => safeMenu(headerMenu), [headerMenu]);
  const utilityActions = useMemo(
    () => safeActions(headerUtilityActions),
    [headerUtilityActions],
  );
  const logoSrc = headerLogoUrl || FALLBACK_HEADER_LOGO;

  const mobileMenuItem = useMemo(
    () => menu.find((item) => headerMenuKey(item) === mobileOpenMenu) || null,
    [menu, mobileOpenMenu],
  );

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  const closeDesktopMenus = () => {
    clearTimeout(timeoutRef.current);
    clearTimeout(submenuTimeoutRef.current);
    setActiveMenu(null);
    setActiveSubmenu(null);
  };

  useEffect(() => {
    const prev = prevPathname.current;
    const isRouteChange = prev !== pathname;
    prevPathname.current = pathname;

    closeDesktopMenus();
    setIsMenuOpen(false);
    setMobileOpenMenu(null);

    if (!isRouteChange) {
      return undefined;
    }

    if (isTabSiblingRoute(prev, pathname)) {
      return scrollActivePdbTabPanelFromPage();
    }

    const runScroll = () => scrollPageStart({ belowBanner: false });
    runScroll();
    const frameId = requestAnimationFrame(runScroll);
    const lateId = window.setTimeout(runScroll, 200);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(lateId);
    };
  }, [pathname]);

  const handleEnter = (menuId) => {
    clearTimeout(timeoutRef.current);
    setActiveMenu(menuId);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const handleSubmenuEnter = (menuId) => {
    clearTimeout(submenuTimeoutRef.current);
    setActiveSubmenu(menuId);
  };

  const handleSubmenuLeave = () => {
    submenuTimeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
    }, 250);
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setMobileOpenMenu(null);
  };

  const toggleMobileMenuPanel = () => {
    if (isMenuOpen) {
      closeMobileMenu();
      return;
    }
    setIsMenuOpen(true);
  };

  const isMobileSubmenuOpen = isMenuOpen && mobileOpenMenu;

  useEffect(() => {
    document.body.classList.toggle("no-scroll", isMenuOpen);
    document.documentElement.classList.toggle("no-scroll", isMenuOpen);

    return () => {
      document.body.classList.remove("no-scroll");
      document.documentElement.classList.remove("no-scroll");
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1200px)");
    const handleBreakpointChange = () => {
      if (!desktopMq.matches) {
        clearTimeout(timeoutRef.current);
        clearTimeout(submenuTimeoutRef.current);
        setActiveMenu(null);
        setActiveSubmenu(null);
      }
    };

    desktopMq.addEventListener("change", handleBreakpointChange);
    return () => desktopMq.removeEventListener("change", handleBreakpointChange);
  }, []);

  return (
    <header
      className={`header_block ${isMenuOpen ? "menu-open" : ""} ${isMobileSubmenuOpen ? "menu-open--nested" : ""}`}
    >
      <div className="header_container">
        <div className="header_area">
          <div className="logo">
            <Link href="/">
              <Image
                src={logoSrc}
                width={183}
                height={29}
                alt="axldrone"
                priority
              />
            </Link>
          </div>

          <nav className="main-navigation desktop-nav">
            <ul className="hdr_menu">
              {menu.map((item) => (
                <DesktopNavItem
                  key={item.id ?? headerMenuKey(item)}
                  item={item}
                  activeMenu={activeMenu}
                  activeSubmenu={activeSubmenu}
                  onEnter={handleEnter}
                  onSubmenuEnter={handleSubmenuEnter}
                  onSubmenuLeave={handleSubmenuLeave}
                  onLeave={handleLeave}
                  onNavigate={closeDesktopMenus}
                  resolveMedia={resolveMediaForHeader}
                />
              ))}
            </ul>
          </nav>

          <nav
            className={`mobile-navigation ${isMenuOpen ? "menu-active" : ""} ${isMobileSubmenuOpen ? "mobile-navigation--nested" : ""}`}
          >
            <div className="mobile-nav-stage">
              <div className="mobile-nav-view mobile-nav-view--main">
                <ul className="mobile-nav-list">
                  {menu.map((item) => {
                    const key = headerMenuKey(item);
                    const type = normalizeHeaderMenuType(item.menuType);
                    const isExpandable =
                      type === "mega_products" ||
                      type === "mega_industries" ||
                      type === "dropdown";
                    const href = item.url || "#";

                    if (!isExpandable) {
                      return (
                        <li
                          key={item.id ?? key}
                          className={pathname === href ? "mobile-link-active" : ""}
                        >
                          <Link href={href} onClick={closeMobileMenu} {...openInNewTabProps(item.openInNewTab)}>
                            {item.label}
                          </Link>
                        </li>
                      );
                    }

                    return (
                      <li key={item.id ?? key}>
                        <button type="button" onClick={() => setMobileOpenMenu(key)}>
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div
                className={`mobile-nav-view mobile-nav-view--sub ${mobileOpenMenu ? "is-active" : ""}`}
              >
                <div className="mobile-submenu">
                  <MobileSubmenuPanel
                    menuKey={mobileOpenMenu}
                    item={mobileMenuItem}
                    closeMobileMenu={closeMobileMenu}
                  />
                </div>
              </div>
            </div>

            <div className="mobile-nav-footer">
              {utilityActions[0] ? (
                <ActionButtons
                  className="mobile-nav-footer__shop"
                  actions={[utilityActions[0]]}
                />
              ) : null}
              {utilityActions[1] ? (
                <ActionButtons
                  className="mobile-nav-footer__connect"
                  actions={[utilityActions[1]]}
                />
              ) : null}
            </div>
          </nav>

          <button
            type="button"
            className={`mobile-nav-overlay ${isMenuOpen ? "show" : ""}`}
            aria-label="Close mobile menu"
            onClick={closeMobileMenu}
          />

          <button
            type="button"
            className={`mobile-nav-back ${isMobileSubmenuOpen ? "is-visible" : ""}`}
            aria-label="Back to main menu"
            aria-hidden={!isMobileSubmenuOpen}
            tabIndex={isMobileSubmenuOpen ? 0 : -1}
            onClick={() => setMobileOpenMenu(null)}
          />

          <button
            type="button"
            className={`mobile-menu-toggle ${isMenuOpen ? "is-active" : ""}`}
            onClick={toggleMobileMenuPanel}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <Image
              src="/images/menu-open.svg"
              alt=""
              width={24}
              height={24}
              className="menu-icon menu-icon--open"
              aria-hidden
            />
            <Image
              src="/images/menu-close.svg"
              alt=""
              width={24}
              height={24}
              className="menu-icon menu-icon--close"
              aria-hidden
            />
          </button>

          <div className="header-btn-blk">
            {utilityActions[0] ? (
              <ActionButtons className="shop-btn-blk" actions={[utilityActions[0]]} />
            ) : null}
            {utilityActions[1] ? (
              <ActionButtons className="visit-btn-blk" actions={[utilityActions[1]]} />
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
