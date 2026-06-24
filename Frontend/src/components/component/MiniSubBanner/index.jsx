import ActionButtons from "@/components/UI/ActionButton";
import Image from "next/image";
import "./_mini-banner.scss";

/** All mini-banner media: 919×737 — layout in `_mini-banner.scss` only (91.9rem × 73.7rem). */
const BANNER_IMAGE_WIDTH = 919;
const BANNER_IMAGE_HEIGHT = 737;

/** @typedef {{ src: string, alt?: string }} MiniSubBannerImage */

export default function MiniSubBanner({
  extraClass = "",
  title,
  bannerLead,
  actions,
  image,
  headingId,
  titleTag: TitleTag = "h1",
}) {
  const { src, alt = "" } = image ?? {};

  return (
    <section
      className={["mini-sub-banner", extraClass].filter(Boolean).join(" ")}
      aria-labelledby={headingId}
    >
      <div className="mini-sub-banner__inner">
        <div className="container mini-sub-banner__layout">
          <div className="mini-sub-banner__copy-wrap">
            <div className="mini-sub-banner__copy">
              <TitleTag id={headingId} className="mini-sub-banner__title">
                {title}
              </TitleTag>
              <div className="mini-sub-banner__lead">{bannerLead}</div>
              {actions?.length > 0 && (
                <ActionButtons
                  className="mini-sub-banner__actions"
                  actions={actions}
                />
              )}
            </div>
          </div>
          <div className="mini-sub-banner__media" aria-hidden="true">
            <Image
              src={src}
              alt={alt}
              width={BANNER_IMAGE_WIDTH}
              height={BANNER_IMAGE_HEIGHT}
              sizes="(min-width: 991px) 919px, 100vw"
              priority
              className="mini-sub-banner__image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
