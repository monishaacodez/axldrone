"use client";

import ActionButtons from "@/components/UI/ActionButton";
import "../ContentDetailContainer/_content-detail-container.scss";
import "./_content-detail-section-header.scss";

const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

export default function ContentDetailSectionHeader({
  title,
  desc,
  lead,
  headingTag = "h2",
  actions = [],
  className = "",
  containerClassName = "",
  id,
}) {
  const description = desc ?? lead;
  const Tag = HEADING_TAGS.has(headingTag) ? headingTag : "h2";

  if (!title && !description && !actions.length) {
    return null;
  }

  return (
    <div
      className={["content-detail-section-header", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={[
          "container",
          "content-detail-container",
          "content-detail-section-header__container",
          containerClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="content-detail-section-header__inner">
          {title ? (
            <Tag id={id}>{title}</Tag>
          ) : null}
          {description ? (
            <p className="content-detail-section-header__desc">{description}</p>
          ) : null}
          {actions.length > 0 ? (
            <ActionButtons
              className="content-detail-section-header__actions"
              actions={actions}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
