import Image from "next/image";
import ContentDetailSectionHeader from "../ContentDetailSectionHeader";
import ContentDetailContainer from "../ContentDetailContainer";
import "./_content-detail-applications.scss";

function getItemImages(item) {
  if (Array.isArray(item?.images) && item.images.length > 0) {
    return item.images.filter(Boolean);
  }
  if (item?.image) return [item.image];
  return [];
}

export default function ContentDetailApplications({ data, sectionHeadings = {} }) {
  const sectionTitle = data?.sectionTitle ?? "Industry Applications";
  const sectionDesc = data?.sectionDesc ?? data?.sectionLead ?? data?.lead ?? "";
  const headingTag =
    data?.headingTag ?? sectionHeadings.applications ?? "h2";
  const actions = data?.actions ?? [];
  const items = data?.items ?? [];

  if (!items.length) return null;

  return (
    <section
      className="content-detail-applications"
      aria-label={sectionTitle}
    >
      <ContentDetailSectionHeader
        title={sectionTitle}
        desc={sectionDesc}
        headingTag={headingTag}
        actions={actions}
      />

      <ContentDetailContainer>
        <ul className="content-detail-applications__grid">
          {items.map((item, index) => {
            const images = getItemImages(item);
            if (!images.length) return null;

            const imageAlt = item.imageAlt ?? item.title ?? "";

            return (
              <li
                key={`${item.title ?? "application"}-${index}`}
                className="content-detail-applications__item"
              >
                <article className="content-detail-applications__card">
                  <div
                    className="content-detail-applications__media"
                    data-image-count={images.length}
                  >
                    {images.map((src, imageIndex) => (
                      <div
                        key={`${src}-${imageIndex}`}
                        className="content-detail-applications__media-cell"
                      >
                        <Image
                          src={src}
                          alt={
                            imageIndex === 0
                              ? imageAlt
                              : `${imageAlt} ${imageIndex + 1}`
                          }
                          fill
                          className="content-detail-applications__image"
                          sizes="(max-width: 680px) 100vw, (max-width: 991px) 50vw, 33vw"
                        />
                      </div>
                    ))}
                    <div
                      className="content-detail-applications__overlay"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="content-detail-applications__copy">
                    {item.title ? (
                      <div className="content-detail-applications__card-title">
                        {item.title}
                      </div>
                    ) : null}
                    {item.subtitle ? (
                      <p className="content-detail-applications__card-subtitle">
                        {item.subtitle}
                      </p>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </ContentDetailContainer>
    </section>
  );
}
