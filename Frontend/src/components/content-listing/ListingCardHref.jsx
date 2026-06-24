import Link from "next/link";

/**
 * Listing card links use a native anchor when opening in a new tab so
 * `target="_blank"` is honored (Next.js Link does not always apply it).
 */
export default function ListingCardHref({
  href,
  openInNewTab = false,
  className,
  tabIndex,
  children,
}) {
  if (!href) {
    return (
      <span className={className} tabIndex={tabIndex}>
        {children}
      </span>
    );
  }

  if (openInNewTab) {
    return (
      <a
        href={href}
        className={className}
        tabIndex={tabIndex}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} tabIndex={tabIndex}>
      {children}
    </Link>
  );
}
