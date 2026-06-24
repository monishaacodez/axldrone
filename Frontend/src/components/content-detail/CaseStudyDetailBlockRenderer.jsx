import ContentDetailHighlights from "./ContentDetailHighlights";
import ContentDetailBody from "./ContentDetailBody";
import ContentDetailVideo from "./ContentDetailVideo";
import ContentDetailApplications from "./ContentDetailApplications";
import ContentDetailGallery from "./ContentDetailGallery";
import ContentDetailProjectActions from "./ContentDetailProjectActions";
import ContentDetailAuthor from "./ContentDetailAuthor";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import { coalesceProjectActionBlocks } from "@/lib/normalizeCaseStudyDetail";

/** Blog-only block; case study detail must not render it. */
export const BLOG_AUTHOR_BLOCK_TYPE = "blog.author-section";

/**
 * @param {{ type: string, data: unknown }} block
 * @param {number} index
 * @param {{ sectionHeadings?: Record<string, string> }} [options]
 */
export function renderCaseStudyDetailBlock(block, index, options = {}) {
  const { sectionHeadings = {} } = options;
  const key = `${block.type}-${index}`;

  switch (block.type) {
    case "case-study.key-highlights":
      return (
        <ContentDetailHighlights
          key={key}
          post={{ highlightSections: [block.data] }}
          sectionHeadings={sectionHeadings}
        />
      );
    case "shared.content-html":
      return (
        <ContentHtmlSection
          key={key}
          content={block.data}
          ariaLabel="Case study content"
        />
      );
    case "case-study.structured-body":
      return Array.isArray(block.data) && block.data.length > 0 ? (
        <ContentDetailBody
          key={key}
          post={{ body: block.data }}
          sectionHeadings={sectionHeadings}
        />
      ) : null;
    case "case-study.case-study-video":
      return block.data ? (
        <ContentDetailVideo
          key={key}
          post={{ video: block.data }}
          sectionHeadings={sectionHeadings}
        />
      ) : null;
    case "case-study.case-study-gallery":
      return block.data ? (
        <ContentDetailGallery
          key={key}
          data={block.data}
          sectionHeadings={sectionHeadings}
        />
      ) : null;
    case "case-study.applications":
      return block.data ? (
        <ContentDetailApplications
          key={key}
          data={block.data}
          sectionHeadings={sectionHeadings}
        />
      ) : null;
    case "case-study.project-actions":
      return (
        <ContentDetailProjectActions
          key={key}
          share={block.data?.share}
          download={block.data?.download}
        />
      );
    case BLOG_AUTHOR_BLOCK_TYPE:
      if (detailType !== "blog" || !block.data) return null;
      return (
        <ContentDetailAuthor
          key={key}
          data={block.data}
          sectionHeadings={sectionHeadings}
        />
      );
    default:
      return null;
  }
}

/**
 * Shared block renderer for blog + case study detail (same blocks; author is blog-only).
 * @param {Array<{ type: string, data: unknown }>} blocks
 * @param {{ sectionHeadings?: Record<string, string>, detailType?: 'blog' | 'case-study' }} [options]
 */
export default function CaseStudyDetailBlockRenderer({
  blocks = [],
  sectionHeadings = {},
  detailType = "case-study",
}) {
  if (!blocks.length) return null;

  return coalesceProjectActionBlocks(blocks).map((block, index) =>
    renderCaseStudyDetailBlock(block, index, { sectionHeadings, detailType }),
  );
}
