import DetailBanner from "./DetailBanner";
import CaseStudyDetailBlockRenderer from "./CaseStudyDetailBlockRenderer";
import {
  BLOG_DETAIL_PAGE_CONFIG,
  CONTENT_DETAIL_PAGE_CLASS,
} from "./contentDetailConfigs";
import { buildLegacyCaseStudyBlocksFromPost } from "@/lib/normalizeCaseStudyDetail";
import { BLOG_AUTHOR_BLOCK_TYPE } from "./CaseStudyDetailBlockRenderer";
import ContentDetailAuthor, {
  getAuthorFromPost,
  normalizeAuthorData,
} from "./ContentDetailAuthor";
import "./ContentDetail/_content-detail-page.scss";

function resolveBlogDetailPage(post) {
  const rawBlocks =
    Array.isArray(post.blocks) && post.blocks.length > 0
      ? [...post.blocks]
      : buildLegacyCaseStudyBlocksFromPost(post);

  let authorData = null;
  const contentBlocks = [];

  for (const block of rawBlocks) {
    if (block?.type === BLOG_AUTHOR_BLOCK_TYPE) {
      authorData = normalizeAuthorData(block.data) ?? authorData;
      continue;
    }
    contentBlocks.push(block);
  }

  if (!authorData?.name) {
    authorData = getAuthorFromPost(post);
  }

  return { contentBlocks, authorData };
}

export default function BlogDetailView({
  post,
  sectionHeadings = BLOG_DETAIL_PAGE_CONFIG.sectionHeadings,
}) {
  if (!post) return null;

  const bannerTitle = post.bannerTitle ?? post.title;
  const bannerLead = post.bannerLead ?? post.excerpt;
  const bannerImage = post.bannerImage ?? post.image;
  const { contentBlocks, authorData } = resolveBlogDetailPage(post);

  const pageClassName = [
    BLOG_DETAIL_PAGE_CONFIG.pageClassName,
    CONTENT_DETAIL_PAGE_CLASS,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main className={pageClassName}>
      <DetailBanner
        label={post.bannerLabel ?? BLOG_DETAIL_PAGE_CONFIG.bannerLabel}
        title={bannerTitle}
        lead={bannerLead}
        image={bannerImage}
        headingId={BLOG_DETAIL_PAGE_CONFIG.bannerHeadingId}
        ariaLabel={BLOG_DETAIL_PAGE_CONFIG.bannerAriaLabel}
      />

      <CaseStudyDetailBlockRenderer
        blocks={contentBlocks}
        sectionHeadings={sectionHeadings}
        detailType="blog"
      />

      {authorData?.name ? (
        <ContentDetailAuthor data={authorData} post={post} />
      ) : null}
    </main>
  );
}
