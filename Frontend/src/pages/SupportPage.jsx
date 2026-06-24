"use client";

import { useEffect, useMemo, useState } from "react";
import ListingBanner from "@/components/content-listing/ListingBanner";
import SupportTabs from "@/components/support/SupportTabs";
import SupportGrid from "@/components/support/SupportGrid";
import CTABanner from "@/components/modules/CTABanner";

import "./_support-page.scss";

/**
 * @param {{ cms?: {
 *   banner?: { title?: string; lead?: string; image?: string } | null;
 *   tabs?: { id: string; label: string }[];
 *   itemsByTab?: Record<string, unknown[]>;
 *   downloadModal?: object | null;
 *   ctaBanner?: object | null;
 * } }} props
 */
export default function SupportPage({ cms }) {
  const tabs = cms?.tabs?.length ? cms.tabs : [];
  const itemsByTab = cms?.itemsByTab ?? {};
  const ctaBanner = cms?.ctaBanner ?? null;
  const downloadModal = cms?.downloadModal ?? null;
  const banner = cms?.banner ?? null;

  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id ?? "");

  useEffect(() => {
    if (!tabs.length) {
      setActiveTabId("");
      return;
    }
    if (!tabs.some((t) => t.id === activeTabId)) {
      setActiveTabId(tabs[0].id);
    }
  }, [tabs, activeTabId]);

  const items = useMemo(
    () => (activeTabId ? itemsByTab[activeTabId] ?? [] : []),
    [itemsByTab, activeTabId],
  );

  const activeTab = tabs.find((tab) => tab.id === activeTabId);
  const hasTabs = tabs.length > 0;

  return (
    <main className="support-page">
      {banner ? (
        <ListingBanner data={banner} ariaLabel="Support page header" />
      ) : null}
      <section className="support-page__content">
        {hasTabs ? (
          <div className="support-page__tabs">
            <div className="container">
              <SupportTabs
                tabs={tabs}
                activeId={activeTabId}
                onChange={setActiveTabId}
              />
            </div>
          </div>
        ) : null}
        <div className="container">
          <SupportGrid
            items={items}
            {...(activeTabId ? { panelId: `support-panel-${activeTabId}` } : {})}
            {...(activeTab ? { labelledBy: `support-tab-${activeTab.id}` } : {})}
            downloadModal={downloadModal}
          />
        </div>
        {ctaBanner ? (
          <CTABanner
            titleLine1={ctaBanner.titleLine1 ?? ""}
            titleLine2={ctaBanner.titleLine2 ?? ""}
            description={ctaBanner.description ?? ""}
            action={ctaBanner.action ?? null}
          />
        ) : null}
      </section>
    </main>
  );
}
