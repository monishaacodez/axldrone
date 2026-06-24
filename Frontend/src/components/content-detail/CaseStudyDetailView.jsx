import DetailBanner from "./DetailBanner";
import CaseStudyDetailBlockRenderer from "./CaseStudyDetailBlockRenderer";
import {
  CASE_STUDY_DETAIL_CONFIG,
  CONTENT_DETAIL_PAGE_CLASS,
} from "./contentDetailConfigs";
import {
  buildLegacyCaseStudyBlocksFromPost,
} from "@/lib/normalizeCaseStudyDetail";
import "./ContentDetail/_content-detail-page.scss";

function resolveCaseStudyDetailBlocks(post) {
  if (Array.isArray(post.blocks) && post.blocks.length > 0) {
    return post.blocks;
  }
  return buildLegacyCaseStudyBlocksFromPost(post);
}

export default function CaseStudyDetailView({
  post,
  sectionHeadings = CASE_STUDY_DETAIL_CONFIG.sectionHeadings,
}) {
  if (!post) return null;

  const bannerTitle = post.bannerTitle ?? post.title;
  const bannerLead = post.bannerLead ?? post.excerpt;
  const bannerImage = post.bannerImage ?? post.image;
  const blocks = resolveCaseStudyDetailBlocks(post);

  const pageClassName = [
    CASE_STUDY_DETAIL_CONFIG.pageClassName,
    CONTENT_DETAIL_PAGE_CLASS,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main className={pageClassName}>
      <DetailBanner
        label={post.bannerLabel ?? CASE_STUDY_DETAIL_CONFIG.bannerLabel}
        title={bannerTitle}
        lead={bannerLead}
        image={bannerImage}
        headingId={CASE_STUDY_DETAIL_CONFIG.bannerHeadingId}
        ariaLabel={CASE_STUDY_DETAIL_CONFIG.bannerAriaLabel}
      />

      <CaseStudyDetailBlockRenderer
        blocks={blocks}
        sectionHeadings={sectionHeadings}
      />
    </main>
  );
}
