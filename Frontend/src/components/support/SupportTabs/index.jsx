"use client";

import { useEffect, useId, useRef, useState } from "react";
import "./_support-tabs.scss";

export default function SupportTabs({ tabs = [], activeId, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const panelId = useId();

  const activeTabId =
    tabs.length && tabs.some((tab) => tab.id === activeId)
      ? activeId
      : tabs[0]?.id;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!tabs.length) return null;

  const activeTab =
    tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];

  const handleSelect = (tabId) => {
    onChange?.(tabId);
    setIsOpen(false);
  };

  return (
    <nav className="support-tabs" aria-label="Support categories">
      <div
        ref={rootRef}
        className={`support-tabs__mobile${isOpen ? " is-open" : ""}`}
      >
        <button
          type="button"
          className="support-tabs__trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="support-tabs__trigger-label">{activeTab.label}</span>
          <span className="support-tabs__arrow" aria-hidden="true" />
        </button>

        <div id={panelId} className="support-tabs__panel">
          <ul className="support-tabs__panel-inner" role="listbox">
            {tabs
              .filter((tab) => tab.id !== activeTabId)
              .map((tab) => (
                <li key={tab.id} className="support-tabs__option-item">
                  <button
                    type="button"
                    role="option"
                    aria-selected={false}
                    className="support-tabs__option"
                    onClick={() => handleSelect(tab.id)}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
          </ul>
        </div>
      </div>

      <ul className="support-tabs__list" role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <li key={tab.id} className="support-tabs__item" role="presentation">
              <button
                type="button"
                role="tab"
                id={`support-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`support-panel-${tab.id}`}
                className={`support-tabs__btn${isActive ? " is-active" : ""}`}
                onClick={() => onChange?.(tab.id)}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
