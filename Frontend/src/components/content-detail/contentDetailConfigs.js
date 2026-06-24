import {
  getBlogPostBySlug,
  getBlogCategoryLabel,
} from "@/constants/blogListing.content";
import {
  getCaseStudyBySlug,
  getCaseStudyCategoryLabel,
} from "@/constants/caseStudyListing.content";
import {
  getNewsPostBySlug,
  getNewsCategoryLabel,
} from "@/constants/newsListing.content";

/** Shared with case study detail — applied on `<main>` in ContentDetail. */
export const CONTENT_DETAIL_PAGE_CLASS = "content-detail-page";

/**
 * Default heading tags (h1–h6). Body uses h2 → h3; optional h4+ via keys below
 * or per-block fields: titleTag, headingTag, subtitleTag, subtitleHeadingTag.
 */
export const CONTENT_DETAIL_SECTION_HEADINGS = {
  highlights: "h2",
  body: "h2",
  bodySection: "h2",
  bodySubtitle: "h3",
  bodyBlock: "h3",
  bodyBlockSubtitle: "h4",
  video: "h2",
  applications: "h2",
  gallery: "h2",
  author: "h2",
};

/** Blog detail only — includes author section heading. */
export const BLOG_DETAIL_SECTION_HEADINGS = {
  ...CONTENT_DETAIL_SECTION_HEADINGS,
};

export const BLOG_DETAIL_CONFIG = {
  pageClassName: "blog-detail-page",
  sectionHeadings: BLOG_DETAIL_SECTION_HEADINGS,
  getPostBySlug: getBlogPostBySlug,
  backLink: {
    text: "Back to Blogs",
    href: "/blog",
  },
  useDetailBanner: true,
  bannerLabel: "Blog",
  bannerHeadingId: "blog-detail-heading",
  bannerAriaLabel: "Blog header",
  getCategoryLabel: getBlogCategoryLabel,
};

/** Strapi-driven blog detail pages (`/blog/[slug]/`). */
export const BLOG_DETAIL_PAGE_CONFIG = {
  pageClassName: "blog-detail-page",
  sectionHeadings: CONTENT_DETAIL_SECTION_HEADINGS,
  bannerLabel: "Blog",
  bannerHeadingId: "blog-detail-heading",
  bannerAriaLabel: "Blog header",
};

export const NEWS_DETAIL_PAGE_CONFIG = {
  pageClassName: "news-detail-page",
  sectionHeadings: CONTENT_DETAIL_SECTION_HEADINGS,
  bannerLabel: "News",
  bannerHeadingId: "news-detail-heading",
  bannerAriaLabel: "News article header",
};

export const NEWS_DETAIL_CONFIG = {
  pageClassName: "news-detail-page",
  sectionHeadings: CONTENT_DETAIL_SECTION_HEADINGS,
  getPostBySlug: getNewsPostBySlug,
  backLink: {
    text: "Back to News",
    href: "/news",
  },
  useDetailBanner: true,
  bannerLabel: "News",
  bannerHeadingId: "news-detail-heading",
  bannerAriaLabel: "News article header",
  getCategoryLabel: getNewsCategoryLabel,
};

export const CASE_STUDY_DETAIL_CONFIG = {
  pageClassName: "case-study-detail-page",
  sectionHeadings: CONTENT_DETAIL_SECTION_HEADINGS,
  getPostBySlug: getCaseStudyBySlug,
  backLink: {
    text: "Back to Case Studies",
    href: "/case-studies",
  },
  useDetailBanner: true,
  bannerLabel: "Case Study",
  bannerHeadingId: "case-study-detail-heading",
  bannerAriaLabel: "Case study header",
  getCategoryLabel: getCaseStudyCategoryLabel,
};
