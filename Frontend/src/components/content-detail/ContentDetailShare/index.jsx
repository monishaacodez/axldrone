import Image from "next/image";
import Link from "next/link";
import "./_content-detail-share.scss";

const PLATFORM_ICONS = {
  x: { src: "/images/twitter.svg", label: "X" },
  twitter: { src: "/images/twitter.svg", label: "X" },
  linkedin: { src: "/images/linkedin.svg", label: "LinkedIn" },
  facebook: { src: "/images/facebook.svg", label: "Facebook" },
};

const DEFAULT_LINKS = [
  { platform: "x", href: "#" },
  { platform: "linkedin", href: "#" },
  { platform: "facebook", href: "#" },
];

export default function ContentDetailShare({ data }) {
  const title = data?.title ?? "Share This Project";
  const links = data?.links?.length ? data.links : DEFAULT_LINKS;

  if (!links.length) return null;

  return (
    <div className="content-detail-share">
      <div className="content-detail-share__title">{title}</div>
      <ul className="content-detail-share__list">
        {links.map((item, index) => {
          const platform = item.platform ?? item.id ?? "";
          const icon = PLATFORM_ICONS[platform];

          if (!icon?.src) return null;

          const label =
            item.label ?? item.ariaLabel ?? `Share on ${icon.label}`;

          return (
            <li key={`${platform}-${index}`}>
              <Link
                href={item.href ?? "#"}
                className="content-detail-share__link"
                aria-label={label}
                target={item.href?.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href?.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                <Image
                  src={icon.src}
                  alt=""
                  width={18}
                  height={18}
                  className="content-detail-share__icon"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
