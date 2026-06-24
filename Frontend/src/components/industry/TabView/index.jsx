"use client";

import Image from "next/image";
import { useCallback, useId, useState } from "react";
import "./_tab-view.scss";

export default function TabView({
  label = "",
  tabs = [],
  extraClass = "",
  ariaLabel = "Tabbed content",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabListId = useId();

  const safeIndex =
    tabs.length > 0 ? Math.min(activeIndex, tabs.length - 1) : 0;
  const activeTab = tabs[safeIndex];

  const selectTab = useCallback(
    (index) => {
      if (index < 0 || index >= tabs.length) return;
      setActiveIndex(index);
    },
    [tabs.length]
  );

  const handleKeyDown = useCallback(
    (event) => {
      if (!tabs.length) return;

      let nextIndex = safeIndex;

      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
          nextIndex = (safeIndex + 1) % tabs.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          nextIndex = (safeIndex - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      selectTab(nextIndex);
    },
    [tabs.length, safeIndex, selectTab]
  );

  if (!tabs.length || !activeTab) return null;

  const { src, alt = "" } = activeTab.image ?? {};

  return (
    <section
      className={["tab-view", extraClass].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
    >
      <div className="container tab-view__inner">
        {label ? (
          <div className="tab-view__header">
            <div className="tab-view__label">{label}</div>
          </div>
        ) : null}

        <div className="tab-view__layout">
          <div className="tab-view__nav">

            <div
              className="tab-view__list"
              role="tablist"
              id={tabListId}
              aria-orientation="vertical"
              onKeyDown={handleKeyDown}
            >
              {tabs.map((tab, index) => {
                const isActive = index === safeIndex;
                const tabId = `${tabListId}-tab-${tab.id ?? index}`;
                const panelId = `${tabListId}-panel-${tab.id ?? index}`;

                return (
                  <div
                    key={tab.id ?? `tab-${index}`}
                    className={["tab-view__item", isActive && "is-active"]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <button
                      type="button"
                      role="tab"
                      id={tabId}
                      className="tab-view__trigger"
                      aria-selected={isActive}
                      aria-controls={panelId}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectTab(index)}
                    >
                      <span className="tab-view__title">{tab.title}</span>
                      {isActive && tab.body ? (
                        <span className="tab-view__body">{tab.body}</span>
                      ) : null}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            key={activeTab.id ?? safeIndex}
            className="tab-view__media"
            role="tabpanel"
            id={`${tabListId}-panel-${activeTab.id ?? safeIndex}`}
            aria-labelledby={`${tabListId}-tab-${activeTab.id ?? safeIndex}`}
          >
            {src ? (
              <Image
                src={src}
                alt={alt}
                fill
                className="tab-view__image"
                sizes="(max-width: 991px) 100vw, 55vw"
                priority={safeIndex === 0}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
