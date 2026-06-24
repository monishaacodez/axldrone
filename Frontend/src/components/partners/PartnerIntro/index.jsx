import Image from "next/image";
import "./_partner-intro.scss";

export default function PartnerIntro({
  heading = "",
  desc = "",
  image,
  headingTag: HeadingTag = "h2",
}) {
  const hasImage = Boolean(image?.src);
  const hasHeading = Boolean(heading);
  const hasDesc = Boolean(desc);

  if (!hasImage && !hasHeading && !hasDesc) {
    return null;
  }

  const imageWidth = image?.width ?? 285;
  const imageHeight = image?.height ?? 170;

  return (
    <div className="partner-intro">
      <div
        className={[
          "partner-intro__layout",
          !hasImage && "partner-intro__layout--no-media",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {hasImage ? (
          <div className="partner-intro__media">
            <Image
              src={image.src}
              alt={image.alt ?? ""}
              width={imageWidth}
              height={imageHeight}
              className="partner-intro__image"
            />
          </div>
        ) : null}

        {hasHeading || hasDesc ? (
          <div className="partner-intro__copy">
            {hasHeading ? (
              <HeadingTag className="partner-intro__heading">
                {heading}
              </HeadingTag>
            ) : null}
            {hasDesc ? (
              <p className="partner-intro__desc">{desc}</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
