import ContentDetailContainer from "../ContentDetailContainer";
import ContentDetailShare from "../ContentDetailShare";
import ContentDetailDownload from "../ContentDetailDownload";
import "./_content-detail-project-actions.scss";

export default function ContentDetailProjectActions({ share, download }) {
  const hasShare = Boolean(share);
  const hasDownload = Boolean(download?.file?.href);

  if (!hasShare && !hasDownload) return null;

  return (
    <section
      className="content-detail-project-actions"
      aria-label="Project actions"
    >
      <ContentDetailContainer>
        <div className="content-detail-project-actions__row">
          {hasShare ? <ContentDetailShare data={share} /> : null}
          {hasDownload ? <ContentDetailDownload data={download} /> : null}
        </div>
      </ContentDetailContainer>
    </section>
  );
}
