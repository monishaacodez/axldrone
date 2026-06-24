"use client";

import { useMemo, useState } from "react";
import ProductShowcaseBlock from "@/components/component/ProductShowcase/ProductShowcaseBlock";
import { hasShowcasePayload, pickShowcasePayload } from "@/components/component/ProductShowcase/showcasePayload";
import "./_multi-360.scss";

/**
 * @typedef {{
 *   id?: string;
 *   label: string;
 *   splitRevealText?: string;
 *   splitReveal?: import('react').ReactNode;
 *   showcase?: import('@/components/component/ProductShowcase/showcasePayload').ShowcasePayload;
 *   watermarkText?: string;
 *   enable360?: boolean;
 *   staticImage?: string;
 *   imageAlt?: string;
 *   view360?: Record<string, unknown> | null;
 * }} Multi360Tab
 */

/** @param {Multi360Tab} tab @param {import('react').ReactNode | null} [sectionSplitReveal] */
function tabIsRenderable(tab, sectionSplitReveal = null) {
  if (!tab?.label?.trim()) return false;
  const tabSplit =
    tab.splitReveal ||
    (typeof tab.splitRevealText === "string" && tab.splitRevealText.trim());
  const sectionSplit = Boolean(sectionSplitReveal);
  return Boolean(tabSplit || sectionSplit || hasShowcasePayload(pickShowcasePayload(tab)));
}

/**
 * Multi variant 360° block — same layout as Drone Kit: split text → tabs → ProductShowcase.
 *
 * @param {{
 *   tabs: Multi360Tab[],
 *   splitReveal?: import('react').ReactNode,
 *   splitRevealClassName?: string,
 *   extraClass?: string,
 *   parallax?: boolean,
 * }} props
 */
export default function Multi360View({
  tabs = [],
  splitReveal = null,
  splitRevealClassName = "splitextcreative dark-split-reveal",
  extraClass = "dark-product-showcase",
  parallax = false,
}) {
  const tabList = useMemo(
    () =>
      (Array.isArray(tabs) ? tabs : []).filter((tab) =>
        tabIsRenderable(tab, splitReveal),
      ),
    [tabs, splitReveal],
  );
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const safeIndex =
    activeTabIndex >= 0 && activeTabIndex < tabList.length ? activeTabIndex : 0;
  const activeTab = tabList[safeIndex];

  if (!tabList.length || !activeTab) {
    return null;
  }

  const tabSplitReveal = activeTab.splitReveal || null;
  const tabSplitText = tabSplitReveal
    ? ""
    : activeTab.splitRevealText?.trim() || "";

  const tabsUi = (
    <div
      className="multi-360-view__tabs-wrap"
      role="tablist"
      aria-label="Product size"
    >
      <div className="view360-tabs multi-360-view__tabs">
        {tabList.map((tab, index) => {
          const isActive = index === safeIndex;
          const tabId = tab.id || `multi-360-tab-${index}`;
          return (
            <button
              key={tabId}
              type="button"
              role="tab"
              id={tabId}
              className={[
                "view360-tabs__tab",
                isActive && "view360-tabs__tab--active",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-selected={isActive}
              onClick={() => setActiveTabIndex(index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );

  const showcaseExtraClass = [extraClass, "multi-360-view__showcase"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="multi-360-view" aria-label="Product variants">
      <ProductShowcaseBlock
        key={`multi-360-${safeIndex}`}
        data={activeTab}
        splitReveal={
          tabSplitReveal || (tabSplitText ? null : splitReveal)
        }
        splitRevealText={tabSplitText}
        afterSplit={tabsUi}
        extraClass={showcaseExtraClass}
        parallax={parallax}
        splitRevealClassName={splitRevealClassName}
        useStaticFrame
      />
    </div>
  );
}
