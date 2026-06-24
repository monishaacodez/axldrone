"use client";

import { useCallback, useMemo, useState } from "react";
import SpecificationsBox from "@/components/component/SpecificationsBox";
import Headingblock from "@/components/modules/SectionHeader";
import CTAOneViewBrochure from "@/components/modules/CTAOneViewBrochure";
import "./_specifications-with-download.scss";

export default function SpecificationsWithDownload({
  specifications,
  extraClass = "",
}) {
  const [activeSpecTabIndex, setActiveSpecTabIndex] = useState(0);

  const specs =
    specifications?.tabs != null
      ? specifications
      : specifications?.specifications ?? specifications;

  const tabs = specs?.tabs ?? [];
  const tabOption = tabs.length > 0;

  const onActiveTabChange = useCallback((index) => {
    setActiveSpecTabIndex(index);
  }, []);

  const activeTab = tabOption ? tabs[activeSpecTabIndex] : null;

  const tabsForSpecBox = useMemo(
    () =>
      tabs.map((tab) => ({
        ...tab,
        groups: (tab.groups || []).filter((group) => !group.showHeading),
      })),
    [tabs],
  );

  const recommendedGroups = useMemo(
    () => (activeTab?.groups || []).filter((group) => group.showHeading),
    [activeTab],
  );

  const brochureForDownload = useMemo(() => {
    if (activeTab?.brochure && typeof activeTab.brochure === "object") {
      return activeTab.brochure;
    }
    if (specs?.brochure && typeof specs.brochure === "object") {
      return specs.brochure;
    }
    return null;
  }, [activeTab, specs]);

  const brochureKey =
    brochureForDownload?.headingId ?? `spec-download-tab-${activeSpecTabIndex}`;

  const mainHeading =
    specs?.headingBlock?.heading?.trim() ||
    specs?.sectionIntroHeading?.trim() ||
    "";
  const mainDesc =
    specs?.headingBlock?.desc?.trim() || specs?.sectionIntroDesc?.trim() || "";
  const showMainHeader = Boolean(mainHeading || mainDesc);

  if (!specs) return null;

  return (
    <section
      className={["specs-with-download", extraClass].filter(Boolean).join(" ")}
    >
      {showMainHeader ? (
        <Headingblock
          className="specs-with-download__main-header"
          align={specs.headingBlock?.align || "center"}
          showActions={false}
          items={[
            {
              heading: mainHeading,
              desc: mainDesc,
              actions: [],
            },
          ]}
        />
      ) : null}
      <SpecificationsBox
        {...specs}
        tabOption={tabOption}
        tabs={tabsForSpecBox}
        suppressMainHeader
        onActiveTabChange={onActiveTabChange}
      />
      {recommendedGroups.map((group, index) => {
        const recommendedKey = `spec-recommended-${activeSpecTabIndex}-${index}`;
        const heading = group.sectionHeading?.trim() || "";
        const rows = group.rows || [];
        if (!heading && rows.length === 0) return null;

        return (
          <div key={recommendedKey} className="specs-with-download__recommended">
            {heading ? (
              <Headingblock
                className="specs-with-download__recommended-header"
                align="center"
                showActions={false}
                items={[
                  {
                    heading,
                    desc: "",
                    actions: [],
                  },
                ]}
              />
            ) : null}
            <SpecificationsBox
              key={recommendedKey}
              groups={[{ title: "", rows }]}
              hideGroupTitle
              embedded
              extraClass="spec_sheet--recommended"
            />
          </div>
        );
      })}
      {brochureForDownload ? (
        <CTAOneViewBrochure key={brochureKey} {...brochureForDownload} />
      ) : null}
    </section>
  );
}
