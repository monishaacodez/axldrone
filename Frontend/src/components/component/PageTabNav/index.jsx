"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  PAGE_TAB_PANEL_ID,
  TAB_PANEL_SCROLL_OFFSET_VAR,
} from "@/utils/scrollPageStart";
import "./_page-tab-nav.scss";

const PAGE_TAB_SCROLL_EPSILON = 1;
const PAGE_TAB_SCROLL_PADDING = 16;

function measurePageTabsOverflow(listEl) {
  if (!listEl) return false;

  const tabEls = listEl.querySelectorAll(".page-tab-nav__tab");
  if (!tabEls.length) return false;

  let totalTabsWidth = 0;
  tabEls.forEach((tab) => {
    totalTabsWidth += tab.getBoundingClientRect().width;
  });

  const availableWidth = listEl.clientWidth;
  const scrollOverflow =
    listEl.scrollWidth > availableWidth + PAGE_TAB_SCROLL_EPSILON;

  return (
    scrollOverflow ||
    totalTabsWidth > availableWidth + PAGE_TAB_SCROLL_EPSILON
  );
}

function scrollPageTabIntoView(listEl, tabEl, { smooth = false } = {}) {
  if (!listEl) return;

  const tab =
    tabEl ??
    listEl.querySelector(".page-tab-nav__tab--active") ??
    listEl.querySelector(".page-tab-nav__tab[aria-selected='true']") ??
    listEl.querySelector(".page-tab-nav__tab[aria-current='page']");
  if (!tab) return;

  const padding = PAGE_TAB_SCROLL_PADDING;
  const listRect = listEl.getBoundingClientRect();
  const tabRect = tab.getBoundingClientRect();
  let delta = 0;

  if (tabRect.left < listRect.left + padding) {
    delta = tabRect.left - listRect.left - padding;
  } else if (tabRect.right > listRect.right - padding) {
    delta = tabRect.right - listRect.right + padding;
  } else {
    return;
  }

  const maxScroll = Math.max(0, listEl.scrollWidth - listEl.clientWidth);
  const targetScroll = Math.max(
    0,
    Math.min(listEl.scrollLeft + delta, maxScroll),
  );

  if (Math.abs(targetScroll - listEl.scrollLeft) < PAGE_TAB_SCROLL_EPSILON) {
    return;
  }

  listEl.scrollTo({
    left: targetScroll,
    behavior: smooth ? "smooth" : "auto",
  });
}

function isPageTabPartiallyHidden(listEl, tabEl) {
  if (!listEl || !tabEl) return false;

  const padding = 4;
  const listRect = listEl.getBoundingClientRect();
  const tabRect = tabEl.getBoundingClientRect();

  return (
    tabRect.left < listRect.left + padding ||
    tabRect.right > listRect.right - padding
  );
}

function pathsMatch(pathname, href) {
  if (!pathname || !href) return false;
  const a = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const b = href.endsWith("/") ? href : `${href}/`;
  return a === b;
}

/** Last path segment (e.g. pdb-80a from /products/foo/pdb-80a/). */
function lastPathSegment(pathname) {
  const segments = (pathname || "").split("/").filter(Boolean);
  return segments[segments.length - 1] || "";
}

function isTabSelected({
  tab,
  index,
  tabKey,
  useLinks,
  pathname,
  activeId,
  activeIndex,
  onTabLinkClick,
}) {
  const hrefPdb =
    useLinks && tab.href
      ? (() => {
          try {
            return new URL(tab.href, "http://local").searchParams.get("pdb");
          } catch {
            return null;
          }
        })()
      : null;
  const preferActiveId = Boolean(onTabLinkClick && activeId != null);
  return useLinks && tab.href
    ? preferActiveId
      ? tabKey === activeId
      : pathsMatch(pathname, tab.href) ||
        (hrefPdb != null && hrefPdb === tabKey) ||
        lastPathSegment(pathname) === tabKey ||
        (activeId != null && tabKey === activeId)
    : activeId != null
      ? tabKey === activeId
      : index === activeIndex;
}

/**
 * Product variant tabs. Pass `href` on tabs for route links (SEO); pass `onTabChange` for in-page switching.
 */
export default function PageTabNav({
  id = "page-product-tabs",
  panelId = PAGE_TAB_PANEL_ID,
  tabs = [],
  activeIndex = 0,
  activeId,
  onTabChange,
  /** When set, PDB-style tabs: prevent default navigation and handle in parent (instant switch + scroll). */
  onTabLinkClick,
  ariaLabel = "Product variants",
  /** Overrides `--tab-panel-scroll-offset` (e.g. "6rem") for tab-change scroll position. */
  panelScrollOffset,
}) {
  const useLinks = tabs.some((tab) => tab.href);
  const pathname = usePathname();
  const listRef = useRef(null);
  const scrollActiveTabSmoothRef = useRef(false);

  const [tabsOverflow, setTabsOverflow] = useState(false);
  const [canScrollTabsLeft, setCanScrollTabsLeft] = useState(false);
  const [canScrollTabsRight, setCanScrollTabsRight] = useState(false);

  const updateTabsScrollState = useCallback(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    const hasOverflow = measurePageTabsOverflow(listEl);
    setTabsOverflow(hasOverflow);

    if (!hasOverflow) {
      setCanScrollTabsLeft(false);
      setCanScrollTabsRight(false);
      return;
    }

    setCanScrollTabsLeft(listEl.scrollLeft > PAGE_TAB_SCROLL_EPSILON);
    setCanScrollTabsRight(
      listEl.scrollLeft + listEl.clientWidth <
        listEl.scrollWidth - PAGE_TAB_SCROLL_EPSILON,
    );
  }, []);

  const tabsMeasureKey = tabs.map((tab) => tab.label).join("\u0001");

  const scrollTabsBy = useCallback((direction) => {
    const listEl = listRef.current;
    if (!listEl) return;

    const distance = Math.max(listEl.clientWidth * 0.6, 120);
    listEl.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }, []);

  const handleTabPointerDown = useCallback((event) => {
    const listEl = listRef.current;
    const tabEl = event.currentTarget;
    if (!listEl || !isPageTabPartiallyHidden(listEl, tabEl)) return;

    scrollPageTabIntoView(listEl, tabEl, { smooth: false });
  }, []);

  const handleTabActivate = useCallback(
    (tabEl) => {
      scrollActiveTabSmoothRef.current = true;

      const listEl = listRef.current;
      if (!listEl || !tabEl) return;

      scrollPageTabIntoView(listEl, tabEl, { smooth: false });

      requestAnimationFrame(() => {
        scrollPageTabIntoView(listEl, tabEl, { smooth: true });
        updateTabsScrollState();
      });
    },
    [updateTabsScrollState],
  );

  const activeTabKey =
    tabs.find((tab, index) => {
      const tabKey = tab.id ?? `tab-${index}`;
      return isTabSelected({
        tab,
        index,
        tabKey,
        useLinks,
        pathname,
        activeId,
        activeIndex,
        onTabLinkClick,
      });
    })?.id ??
    (tabs.length ? (tabs[activeIndex]?.id ?? `tab-${activeIndex}`) : null);

  useLayoutEffect(() => {
    if (!tabs.length) return;

    const listEl = listRef.current;
    if (!listEl) return;

    const syncTabsScroll = ({ scrollActiveTab = false, smooth = false } = {}) => {
      updateTabsScrollState();
      if (scrollActiveTab) {
        scrollPageTabIntoView(listEl, null, { smooth });
      }
      updateTabsScrollState();
    };

    syncTabsScroll({ scrollActiveTab: true });

    const frameId = requestAnimationFrame(() => {
      syncTabsScroll({ scrollActiveTab: true });
    });

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => syncTabsScroll({ scrollActiveTab: true }))
        : null;
    observer?.observe(listEl);
    if (listEl.parentElement) {
      observer?.observe(listEl.parentElement);
    }

    listEl.querySelectorAll(".page-tab-nav__tab").forEach((tab) => {
      observer?.observe(tab);
    });

    const mutationObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => syncTabsScroll({ scrollActiveTab: true }))
        : null;
    mutationObserver?.observe(listEl, { childList: true, subtree: true });

    listEl.addEventListener("scroll", updateTabsScrollState, { passive: true });
    listEl.addEventListener("scrollend", updateTabsScrollState, { passive: true });

    const handleResize = () => syncTabsScroll({ scrollActiveTab: true });
    window.addEventListener("resize", handleResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => syncTabsScroll({ scrollActiveTab: true }));
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer?.disconnect();
      mutationObserver?.disconnect();
      listEl.removeEventListener("scroll", updateTabsScrollState);
      listEl.removeEventListener("scrollend", updateTabsScrollState);
      window.removeEventListener("resize", handleResize);
    };
  }, [tabs.length, tabsMeasureKey, updateTabsScrollState]);

  useLayoutEffect(() => {
    if (!tabs.length || activeTabKey == null) return;

    const listEl = listRef.current;
    if (!listEl) return;

    const smooth = scrollActiveTabSmoothRef.current;
    scrollActiveTabSmoothRef.current = false;

    scrollPageTabIntoView(listEl, null, { smooth });
    updateTabsScrollState();

    const frameId = requestAnimationFrame(() => {
      scrollPageTabIntoView(listEl, null, { smooth });
      updateTabsScrollState();
    });

    return () => cancelAnimationFrame(frameId);
  }, [
    tabs.length,
    activeTabKey,
    pathname,
    activeId,
    activeIndex,
    updateTabsScrollState,
  ]);

  useLayoutEffect(() => {
    if (!tabs.length) return;
    updateTabsScrollState();
  }, [tabsOverflow, tabs.length, updateTabsScrollState]);

  if (!tabs.length) return null;

  return (
    <nav
      id={id}
      className="page-tab-nav"
      aria-label={ariaLabel}
      style={
        panelScrollOffset
          ? { [TAB_PANEL_SCROLL_OFFSET_VAR]: panelScrollOffset }
          : undefined
      }
    >
      <div className="container">
        <div
          className={[
            "page-tab-nav__wrap",
            tabsOverflow && "page-tab-nav__wrap--overflow",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <button
            type="button"
            className="page-tab-nav__arrow page-tab-nav__arrow--prev"
            aria-label="Scroll tabs left"
            aria-hidden={!tabsOverflow}
            tabIndex={tabsOverflow ? 0 : -1}
            disabled={!tabsOverflow || !canScrollTabsLeft}
            onClick={() => scrollTabsBy(-1)}
          >
            <Image
              src="/images/tab-arrow1.svg"
              alt=""
              width={26}
              height={26}
              aria-hidden="true"
              className="page-tab-nav__arrow-icon"
            />
          </button>

          <div
            ref={listRef}
            className="page-tab-nav__list"
            role={useLinks ? undefined : "tablist"}
          >
            {tabs.map((tab, index) => {
              const tabKey = tab.id ?? `tab-${index}`;
              const selected = isTabSelected({
                tab,
                index,
                tabKey,
                useLinks,
                pathname,
                activeId,
                activeIndex,
                onTabLinkClick,
              });
              const className = [
                "page-tab-nav__tab",
                selected && "page-tab-nav__tab--active",
              ]
                .filter(Boolean)
                .join(" ");

              if (useLinks && tab.href) {
                return (
                  <Link
                    key={tabKey}
                    href={tab.href}
                    scroll={false}
                    prefetch={!onTabLinkClick}
                    className={className}
                    aria-current={selected ? "page" : undefined}
                    onPointerDown={handleTabPointerDown}
                    onClick={(event) => {
                      if (onTabLinkClick) {
                        onTabLinkClick(event, tab, index);
                      }
                      handleTabActivate(event.currentTarget);
                    }}
                  >
                    {tab.label}
                  </Link>
                );
              }

              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  id={`${id}-${tabKey}-tab`}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  className={className}
                  onPointerDown={handleTabPointerDown}
                  onClick={(event) => {
                    onTabChange?.(index);
                    handleTabActivate(event.currentTarget);
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="page-tab-nav__arrow page-tab-nav__arrow--next"
            aria-label="Scroll tabs right"
            aria-hidden={!tabsOverflow}
            tabIndex={tabsOverflow ? 0 : -1}
            disabled={!tabsOverflow || !canScrollTabsRight}
            onClick={() => scrollTabsBy(1)}
          >
            <Image
              src="/images/tab-arrow2.svg"
              alt=""
              width={26}
              height={26}
              aria-hidden="true"
              className="page-tab-nav__arrow-icon"
            />
          </button>
        </div>
      </div>
    </nav>
  );
}
