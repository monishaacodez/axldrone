"use client";

import Image from "next/image";
import Headingblock from "@/components/modules/SectionHeader";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./_specification.scss";

gsap.registerPlugin(ScrollTrigger);

const SPEC_TAB_SCROLL_EPSILON = 1;
const SPEC_TAB_SCROLL_PADDING = 16;

function measureTabsOverflow(listEl) {
  if (!listEl) return false;

  const tabButtons = listEl.querySelectorAll(".spec_sheet__tab");
  if (!tabButtons.length) return false;

  let totalTabsWidth = 0;
  tabButtons.forEach((tab) => {
    totalTabsWidth += tab.getBoundingClientRect().width;
  });

  const availableWidth = listEl.clientWidth;
  const scrollOverflow =
    listEl.scrollWidth > availableWidth + SPEC_TAB_SCROLL_EPSILON;

  return (
    scrollOverflow ||
    totalTabsWidth > availableWidth + SPEC_TAB_SCROLL_EPSILON
  );
}

function scrollSpecTabIntoView(listEl, tabEl, { smooth = false } = {}) {
  if (!listEl) return;

  const tab =
    tabEl ??
    listEl.querySelector(".spec_sheet__tab--active") ??
    listEl.querySelector(".spec_sheet__tab[aria-selected='true']");
  if (!tab) return;

  const padding = SPEC_TAB_SCROLL_PADDING;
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
  const targetScroll = Math.max(0, Math.min(listEl.scrollLeft + delta, maxScroll));

  if (Math.abs(targetScroll - listEl.scrollLeft) < SPEC_TAB_SCROLL_EPSILON) return;

  listEl.scrollTo({
    left: targetScroll,
    behavior: smooth ? "smooth" : "auto",
  });
}

function isSpecTabPartiallyHidden(listEl, tabEl) {
  if (!listEl || !tabEl) return false;

  const padding = 4;
  const listRect = listEl.getBoundingClientRect();
  const tabRect = tabEl.getBoundingClientRect();

  return (
    tabRect.left < listRect.left + padding ||
    tabRect.right > listRect.right - padding
  );
}

export default function SpecificationsBox({
  groups = [],
  headingBlock,
  tabOption = false,
  tabs = [],
  sectionIntroHeading,
  sectionIntroDesc,
  extraClass = "",
  /** When true, main section title/description are rendered by the parent (SpecificationsWithDownload). */
  suppressMainHeader = false,
  /** Hides uppercase group titles inside each spec box. */
  hideGroupTitle = false,
  /** Nested instance: no page-level `id`, uses a `div` wrapper instead of `section`. */
  embedded = false,
  /** When `tabOption` is enabled, notifies parent (e.g. for paired download CTA) on mount and whenever the tab changes. */
  onActiveTabChange,
}) {
  const sectionRef = useRef(null);
  const tabsListRef = useRef(null);
  const scrollActiveTabSmoothRef = useRef(false);

  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [tabsOverflow, setTabsOverflow] = useState(false);
  const [canScrollTabsLeft, setCanScrollTabsLeft] = useState(false);
  const [canScrollTabsRight, setCanScrollTabsRight] = useState(false);

  const updateTabsScrollState = useCallback(() => {
    const listEl = tabsListRef.current;
    if (!listEl) return;

    const hasOverflow = measureTabsOverflow(listEl);
    setTabsOverflow(hasOverflow);

    if (!hasOverflow) {
      setCanScrollTabsLeft(false);
      setCanScrollTabsRight(false);
      return;
    }

    setCanScrollTabsLeft(listEl.scrollLeft > SPEC_TAB_SCROLL_EPSILON);
    setCanScrollTabsRight(
      listEl.scrollLeft + listEl.clientWidth <
        listEl.scrollWidth - SPEC_TAB_SCROLL_EPSILON,
    );
  }, []);

  const tabsMeasureKey = tabs.map((tab) => tab.label).join("\u0001");

  const scrollTabsBy = useCallback((direction) => {
    const listEl = tabsListRef.current;
    if (!listEl) return;

    const distance = Math.max(listEl.clientWidth * 0.6, 120);
    listEl.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }, []);

  const handleTabSelect = useCallback(
    (index, tabEl) => {
      scrollActiveTabSmoothRef.current = true;
      setActiveTabIndex(index);

      const listEl = tabsListRef.current;
      if (!listEl || !tabEl) return;

      scrollSpecTabIntoView(listEl, tabEl, { smooth: false });

      requestAnimationFrame(() => {
        scrollSpecTabIntoView(listEl, tabEl, { smooth: true });
        updateTabsScrollState();
      });
    },
    [updateTabsScrollState],
  );

  const handleTabPointerDown = useCallback((event) => {
    const listEl = tabsListRef.current;
    const tabEl = event.currentTarget;
    if (!listEl || !isSpecTabPartiallyHidden(listEl, tabEl)) return;

    scrollSpecTabIntoView(listEl, tabEl, { smooth: false });
  }, []);

  useEffect(() => {
    if (!tabOption || !tabs.length || !onActiveTabChange) return;
    onActiveTabChange(activeTabIndex);
  }, [activeTabIndex, tabOption, tabs.length, onActiveTabChange]);

  useLayoutEffect(() => {
    if (!tabOption || !tabs.length) return;

    const listEl = tabsListRef.current;
    if (!listEl) return;

    const syncTabsScroll = ({ scrollActiveTab = false, smooth = false } = {}) => {
      updateTabsScrollState();
      if (scrollActiveTab) {
        scrollSpecTabIntoView(listEl, null, { smooth });
      }
      updateTabsScrollState();
    };

    syncTabsScroll({ scrollActiveTab: true });

    const frameId = requestAnimationFrame(() => {
      syncTabsScroll({ scrollActiveTab: true });
    });
    const frameId2 = requestAnimationFrame(() => {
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

    listEl.querySelectorAll(".spec_sheet__tab").forEach((tab) => {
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
      cancelAnimationFrame(frameId2);
      observer?.disconnect();
      mutationObserver?.disconnect();
      listEl.removeEventListener("scroll", updateTabsScrollState);
      listEl.removeEventListener("scrollend", updateTabsScrollState);
      window.removeEventListener("resize", handleResize);
    };
  }, [tabOption, tabs.length, tabsMeasureKey, updateTabsScrollState]);

  useLayoutEffect(() => {
    if (!tabOption || !tabs.length) return;

    const listEl = tabsListRef.current;
    if (!listEl) return;

    const smooth = scrollActiveTabSmoothRef.current;
    scrollActiveTabSmoothRef.current = false;

    scrollSpecTabIntoView(listEl, null, { smooth });
    updateTabsScrollState();

    const frameId = requestAnimationFrame(() => {
      scrollSpecTabIntoView(listEl, null, { smooth });
      updateTabsScrollState();
    });

    return () => cancelAnimationFrame(frameId);
  }, [activeTabIndex, tabOption, tabs.length, updateTabsScrollState]);

  useLayoutEffect(() => {
    if (!tabOption || !tabs.length) return;
    updateTabsScrollState();
  }, [tabsOverflow, tabOption, tabs.length, updateTabsScrollState]);

  // Active tab content
  const activeData =
    tabOption && tabs.length > 0
      ? tabs[activeTabIndex]
      : { groups };

  const specificationGroups = (activeData.groups || []).filter(
    (group) => !group.showHeading,
  );

  const headerHeading =
    (headingBlock?.heading && String(headingBlock.heading).trim()) ||
    (sectionIntroHeading && String(sectionIntroHeading).trim()) ||
    "";
  const headerDesc =
    (headingBlock?.desc && String(headingBlock.desc).trim()) ||
    (sectionIntroDesc && String(sectionIntroDesc).trim()) ||
    "";
  const showHeader =
    !embedded && !suppressMainHeader && Boolean(headerHeading || headerDesc);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

      const ctx = gsap.context(() => {
      const groups = root.querySelectorAll(".spec_sheet__group");

      groups.forEach((group) => {
        gsap.fromTo(
          group,
          {
            opacity: 0,
            y: 60,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: group,
              start: "top 90%",
              toggleActions: "play none none reset",
              // markers: true,
            },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, [activeTabIndex]);

  const RootTag = embedded ? "div" : "section";

  return (
    <RootTag
      ref={sectionRef}
      {...(!embedded ? { id: "specifications" } : {})}
      className={["spec_sheet", extraClass].filter(Boolean).join(" ")}
      {...(!embedded ? { "aria-labelledby": "specifications-heading" } : {})}
    >
      {showHeader ? (
        <Headingblock
          className="spec_sheet__header"
          align={headingBlock?.align || "center"}
          showActions={headingBlock?.showActions || false}
          items={[
            {
              heading: headerHeading,
              desc: headerDesc,
              actions: headingBlock?.actions || [],
            },
          ]}
        />
      ) : null}

      <div className="container">
        {tabOption && tabs.length > 0 && (
          <div
            className={[
              "spec_sheet__tabs-wrap",
              tabsOverflow && "spec_sheet__tabs-wrap--overflow",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <button
              type="button"
              className="spec_sheet__tabs-arrow spec_sheet__tabs-arrow--prev"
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
                className="spec_sheet__tabs-arrow-icon"
              />
            </button>

            <div
              ref={tabsListRef}
              className="spec_sheet__tabs"
              role="tablist"
              aria-label="Specification categories"
            >
              {tabs.map((tab, index) => (
                <button
                  key={tab.id ?? `${tab.label}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTabIndex === index}
                  className={[
                    "spec_sheet__tab",
                    activeTabIndex === index && "spec_sheet__tab--active",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onPointerDown={handleTabPointerDown}
                  onClick={(event) => {
                    handleTabSelect(index, event.currentTarget);
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="spec_sheet__tabs-arrow spec_sheet__tabs-arrow--next"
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
                className="spec_sheet__tabs-arrow-icon"
              />
            </button>
          </div>
        )}

        {tabOption && activeData && (activeData.image || activeData.description) && (
          <div className="spec_sheet__tab-content">
            {activeData.image && (
              <div className="spec_sheet__tab-media">
                <Image
                  src={activeData.image}
                  alt={
                    activeData.imageAlt ||
                    activeData.label ||
                    "Specification image"
                  }
                  width={348}
                  height={220}
                  className="spec_sheet__tab-image"
                />
              </div>
            )}
            {activeData.description && (
              <div className="spec_sheet__tab-info">
                <div className="spec_sheet__tab-desc">
                  {activeData.description}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Specification Groups */}
        <div className="spec_sheet__groups">
          {specificationGroups.map((group, groupIndex) => {
            const groupKey =
              group.title ||
              group.rows?.[0]?.[0] ||
              `group-${groupIndex}`;

            return (
              <div key={`${groupKey}-${groupIndex}`} className="spec_sheet__group">
                {!hideGroupTitle &&
                group.showGroupTitle !== false &&
                group.title ? (
                  <div className="spec_sheet__group-title">{group.title}</div>
                ) : null}
                <ul className="spec_sheet__group-list">
                  {group.rows.map(([label, value], rowIndex) => (
                    <li
                      key={`${groupIndex}-${rowIndex}-${label}`}
                      className="spec_sheet__group-row"
                    >
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </RootTag>
  );
}