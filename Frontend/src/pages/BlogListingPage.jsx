import ContentListing from "@/components/content-listing";
import { BLOG_DATA } from "../constants/blogListing.content";

export default function BlogListingPage() {
  return (
    <main className="blog-page">
      <ContentListing
        data={BLOG_DATA}
        detailBasePath="/blog"
        sliderNavId="blog"
        bannerAriaLabel="Blog listing header"
        sliderAriaLabel="Latest blog posts"
        gridAriaLabel="Blog industry insights"
        readMoreLabel="Read Blog"
        sliderDefaults={BLOG_DATA}
      />
    </main>
  );
}
