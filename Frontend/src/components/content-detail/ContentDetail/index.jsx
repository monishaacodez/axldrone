import DetailBanner from "../DetailBanner";
import ContentDetailHighlights from "../ContentDetailHighlights";
import ContentDetailBody from "../ContentDetailBody";
import ContentDetailVideo from "../ContentDetailVideo";
import ContentDetailApplications from "../ContentDetailApplications";
import ContentDetailGallery from "../ContentDetailGallery";
import ContentDetailProjectActions from "../ContentDetailProjectActions";
import { CONTENT_DETAIL_PAGE_CLASS } from "../contentDetailConfigs";
import "./_content-detail-page.scss";

export default function ContentDetail({ slug, config }) {
  const post = config.getPostBySlug(slug);

  if (!post) return null;

  const useDetailBanner = config.useDetailBanner ?? false;

  const bannerTitle = post.bannerTitle ?? post.title;
  const bannerLead = post.bannerLead ?? post.excerpt;
  const bannerImage = post.bannerImage ?? post.image;

  const pageClassName = [config.pageClassName, CONTENT_DETAIL_PAGE_CLASS]
    .filter(Boolean)
    .join(" ");

  return (
    <main className={pageClassName}>
      {useDetailBanner ? (
        <DetailBanner
          label={config.bannerLabel}
          title={bannerTitle}
          lead={bannerLead}
          image={bannerImage}
          headingId={config.bannerHeadingId}
          ariaLabel={config.bannerAriaLabel}
        />
      ) : null}

      <ContentDetailHighlights
        post={post}
        sectionHeadings={config.sectionHeadings}
      />
      <ContentDetailBody post={post} sectionHeadings={config.sectionHeadings} />
      <ContentDetailVideo post={post} sectionHeadings={config.sectionHeadings} />
      <ContentDetailGallery
        data={post.gallery}
        sectionHeadings={config.sectionHeadings}
      />
      <ContentDetailApplications
        data={post.applications}
        sectionHeadings={config.sectionHeadings}
      />
      <ContentDetailProjectActions
        share={post.share}
        download={post.download}
      />
    </main>
  );
}
