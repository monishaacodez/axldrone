import ContentDetailSectionHeader from "../ContentDetailSectionHeader";
import ContentDetailContainer from "../ContentDetailContainer";
import "./_content-detail-highlights.scss";

/**
 * @typedef {{ label: string, value: string }} ContentDetailHighlightItem
 * @typedef {{ variant: 'number' | 'text', items: ContentDetailHighlightItem[] }} ContentDetailHighlightSection
 */

function normalizeVariant(variant) {
  return variant === "text" ? "text" : "number";
}

export function getHighlightSections(post) {
  if (!post) return [];

  if (Array.isArray(post.highlightSections) && post.highlightSections.length) {
    return post.highlightSections.filter((section) => section?.items?.length);
  }

  const sections = [];

  if (post.stats?.items?.length) {
    sections.push({
      variant: post.stats.variant ?? "number",
      sectionTitle: post.stats.sectionTitle ?? post.stats.title,
      sectionLead: post.stats.sectionLead ?? post.stats.lead,
      items: post.stats.items,
    });
  }

  if (post.details?.items?.length) {
    sections.push({
      variant: post.details.variant ?? "text",
      sectionTitle: post.details.sectionTitle ?? post.details.title,
      sectionLead: post.details.sectionLead ?? post.details.lead,
      items: post.details.items,
    });
  }

  return sections;
}

function HighlightList({ variant = "number", items = [] }) {
  if (!items.length) return null;

  const resolvedVariant = normalizeVariant(variant);
  const isNumber = resolvedVariant === "number";

  return (
    <ul
      className={[
        "content-detail-highlights",
        `content-detail-highlights--${resolvedVariant}`,
      ].join(" ")}
      role="list"
    >
      {items.map((item, index) => {
        const primary = isNumber ? item.value : item.label;
        const secondary = isNumber ? item.label : item.value;

        if (!primary && !secondary) return null;

        return (
          <li
            key={`${resolvedVariant}-${item.label ?? item.value}-${index}`}
            className="content-detail-highlights__item"
          >
            {primary ? (
              <div className="content-detail-highlights__primary">{primary}</div>
            ) : null}
            {secondary ? (
              <div className="content-detail-highlights__secondary">{secondary}</div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export default function ContentDetailHighlights({ post, sectionHeadings = {} }) {
  const highlightsTag = post?.highlightsHeadingTag ?? sectionHeadings.highlights ?? "h2";
  const highlightSectionTag =
    sectionHeadings.highlightSection ?? "h3";
  const sections = getHighlightSections(post);
  const hasPageHeader = Boolean(post?.highlightsTitle || post?.highlightsLead);

  if (!sections.length && !hasPageHeader) {
    return null;
  }

  return (
    <section
      className="content-detail-highlights-area"
      aria-label={post?.highlightsTitle ?? "Key highlights"}
    >
      {hasPageHeader ? (
        <ContentDetailSectionHeader
          title={post.highlightsTitle}
          desc={post.highlightsLead}
          headingTag={highlightsTag}
        />
      ) : null}

      {sections.map((section, index) => (
        <div
          key={`${section.variant}-${index}`}
          className="content-detail-highlights-area__group"
        >
          <ContentDetailSectionHeader
            title={section.sectionTitle ?? section.title}
            desc={section.sectionLead ?? section.lead}
            headingTag={section.headingTag ?? highlightSectionTag}
          />
          <ContentDetailContainer>
            <HighlightList variant={section.variant} items={section.items} />
          </ContentDetailContainer>
        </div>
      ))}
    </section>
  );
}
