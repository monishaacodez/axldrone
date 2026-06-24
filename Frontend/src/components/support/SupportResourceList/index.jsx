"use client";

import ActionButtons from "@/components/UI/ActionButton";
import "./_support-resource-list.scss";

export default function SupportResourceList({ items = [] }) {
  const list = Array.isArray(items)
    ? items.filter((item) => item?.title?.trim())
    : [];

  if (!list.length) return null;

  return (
    <section className="support-resource-list">
      <div className="container">
        <ul className="support-resource-list__items">
          {list.map((item) => {
            const href =
              typeof item.href === "string" && item.href.trim()
                ? item.href.trim()
                : "";
            const canDownload =
              item.canDownload !== false && Boolean(href);
            const buttonText = item.isExternal ? "Click here" : "Download";

            return (
              <li
                key={item.id || item.title}
                className="support-resource-list__item"
              >
                <div className="support-resource-list__content">
                  <h3 className="support-resource-list__title">{item.title}</h3>
                  {item.description ? (
                    <p className="support-resource-list__description">
                      {item.description}
                    </p>
                  ) : null}
                </div>
                {canDownload ? (
                  <ActionButtons
                    className="support-resource-list__action"
                    actions={[
                      {
                        text: buttonText,
                        link: href,
                        openInNewTab: item.openInNewTab !== false,
                      },
                    ]}
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
