"use client";

import SupportCard from "../SupportCard";
import "./_support-grid.scss";

export default function SupportGrid({
  items = [],
  panelId,
  labelledBy,
  downloadModal = null,
}) {
  const panelProps = {
    role: "tabpanel",
    ...(panelId ? { id: panelId } : {}),
    ...(labelledBy ? { "aria-labelledby": labelledBy } : {}),
  };

  if (!items.length) {
    return (
      <div className="support-grid support-grid--empty" {...panelProps}>
        <p className="support-grid__empty">No downloads available in this category yet.</p>
      </div>
    );
  }

  return (
    <div className="support-grid" {...panelProps}>
      <ul className="support-grid__list">
        {items
          .filter((item) => item?.id)
          .map((item) => (
            <li key={item.id} className="support-grid__item">
              <SupportCard
                id={item.id}
                title={item.title ?? ""}
                description={item.description ?? ""}
                image={item.image ?? ""}
                downloadHref={item.downloadHref}
                downloadLabel={item.downloadLabel}
                downloadModal={downloadModal}
              />
            </li>
          ))}
      </ul>
    </div>
  );
}
