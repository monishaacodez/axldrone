import Image from "next/image";
import { openInNewTabProps } from "@/lib/headerNavUtils";

export default function FeatureCard({
  title,
  desc,
  image,
  imageAlt,
  link = "",
  openInNewTab = false,
}) {
  if (!image) return null;

  const alt =
    typeof imageAlt === "string" && imageAlt.trim() ? imageAlt.trim() : "";
  const href = typeof link === "string" ? link.trim() : "";
  const content = (
    <>
      <Image
        src={image}
        alt={alt}
        fill
        className="bg-img"
        sizes="(max-width: 768px) 100vw, 50vw"
      />

      <div className="overlay">
        <span className="line" />
        {title ? <div className="ftr-title">{title}</div> : null}
        {desc ? <div className="ftr-desc">{desc}</div> : null}
      </div>
    </>
  );

  return (
    <div className="feature-card">
      {href ? (
        <a
          href={href}
          className="feature-card__link"
          {...openInNewTabProps(Boolean(openInNewTab))}
        >
          {content}
        </a>
      ) : (
        <div className="feature-card__link">{content}</div>
      )}
    </div>
  );
}