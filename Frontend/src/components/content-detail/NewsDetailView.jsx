import DetailBanner from "./DetailBanner";
import CaseStudyDetailBlockRenderer from "./CaseStudyDetailBlockRenderer";
import {
  NEWS_DETAIL_PAGE_CONFIG,
  CONTENT_DETAIL_PAGE_CLASS,
} from "./contentDetailConfigs";
import { buildLegacyCaseStudyBlocksFromPost } from "@/lib/normalizeCaseStudyDetail";
import "./ContentDetail/_content-detail-page.scss";

function resolveNewsDetailBlocks(post) {
  if (Array.isArray(post.blocks) && post.blocks.length > 0) {
    return post.blocks;
  }
  return buildLegacyCaseStudyBlocksFromPost(post);
}

export default function NewsDetailView({
  post,
  sectionHeadings = NEWS_DETAIL_PAGE_CONFIG.sectionHeadings,
}) {
  if (!post) return null;

  const bannerTitle = post.bannerTitle ?? post.title;
  const bannerLead = post.bannerLead ?? post.excerpt;
  const bannerImage = post.bannerImage ?? post.image;
  const blocks = resolveNewsDetailBlocks(post);

  const pageClassName = [
    NEWS_DETAIL_PAGE_CONFIG.pageClassName,
    CONTENT_DETAIL_PAGE_CLASS,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main className={pageClassName}>
      <DetailBanner
        label={post.bannerLabel ?? NEWS_DETAIL_PAGE_CONFIG.bannerLabel}
        title={bannerTitle}
        lead={bannerLead}
        image={bannerImage}
        headingId={NEWS_DETAIL_PAGE_CONFIG.bannerHeadingId}
        ariaLabel={NEWS_DETAIL_PAGE_CONFIG.bannerAriaLabel}
      />

      <CaseStudyDetailBlockRenderer
        blocks={blocks}
        sectionHeadings={sectionHeadings}
      />
    </main>
  );
}
