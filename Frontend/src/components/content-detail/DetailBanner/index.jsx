import Image from "next/image";
import "./_detail-banner.scss";

function resolveImage(image) {
  if (!image) return null;

  const src = typeof image === "string" ? image.trim() : image.src?.trim?.() ?? "";

  if (!src) return null;

  return {
    src,
    alt: typeof image === "string" ? "" : image.alt ?? "",
  };
}

export default function DetailBanner({
  label,
  title,
  lead,
  image,
  headingId,
  ariaLabel = "Page header",
  extraClass = "",
}) {
  const resolvedImage = resolveImage(image);
  const hasMedia = Boolean(resolvedImage);

  if (!label && !title && !lead && !hasMedia) {
    return null;
  }

  return (
    <section
      className={[
        "detail-banner",
        hasMedia && "detail-banner--has-media",
        extraClass,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={ariaLabel}
    >
      <div className="detail-banner__hero">
        <div className="container  detail-banner__container">
          {label || title || lead ? (
            <div
              className="detail-banner__copy"
              aria-labelledby={headingId || undefined}
            >
              {label ? (
                <div className="detail-banner__label">{label}</div>
              ) : null}
              {title ? (
                <h1 id={headingId} className="detail-banner__title">
                  {title}
                </h1>
              ) : null}
              {lead ? <div className="detail-banner__lead">{lead}</div> : null}
            </div>
          ) : null}
        </div>
      </div>

      {hasMedia ? (
        <div className="detail-banner__media-wrap">
          <div className="container detail-banner__media-container">
            <div className="detail-banner__media">
              <Image
                src={resolvedImage.src}
                alt={resolvedImage.alt}
                fill
                className="detail-banner__image"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
