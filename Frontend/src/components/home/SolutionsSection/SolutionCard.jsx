import Image from "next/image";
import Link from "next/link";
import { openInNewTabProps } from "@/lib/headerNavUtils";

export default function SolutionCard({
  title,
  desc,
  image,
  imageAlt,
  href = "",
  openInNewTab = false,
}) {
  if (!image) return null;

  const link = typeof href === "string" ? href.trim() : "";

  const content = (
    <>
      <Image
        src={image}
        alt={imageAlt || ""}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="bg-img"
      />
      <div className="overlay">
        {title ? <div className="sol-title">{title}</div> : null}
        {desc ? <div className="sol-desc">{desc}</div> : null}
      </div>
    </>
  );

  if (!link) {
    return <div className="solution-card">{content}</div>;
  }

  return (
    <Link
      href={link}
      className="solution-card"
      {...openInNewTabProps(Boolean(openInNewTab))}
    >
      {content}
    </Link>
  );
}
