import Image from "next/image";
import ActionButtons from "@/components/UI/ActionButton";
import ListingCardHref from "../ListingCardHref";
import { shouldOpenListingInNewTab } from "../listingLinkUtils";
import "./_listing-grid-card.scss";

export default function ListingGridCard({
  slug,
  title,
  excerpt,
  image,
  date,
  categoryLabel,
  categoryColor,
  detailBasePath = "/blog",
  readMoreLabel = "Read Case Study",
  href: hrefProp,
  openInNewTab,
}) {
  if (!slug) return null;

  const detailHref = `${detailBasePath.replace(/\/$/, "")}/${slug}`;
  const cardHref = hrefProp || detailHref;
  const opensNewTab = shouldOpenListingInNewTab({
    href: cardHref,
    detailHref,
    openInNewTab,
  });

  return (
    <article className="listing-grid-card">
      <ListingCardHref
        href={cardHref}
        openInNewTab={opensNewTab}
        className="listing-grid-card__media"
        tabIndex={-1}
      >
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            className="listing-grid-card__image"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : null}
      </ListingCardHref>

      <div className="listing-grid-card__body">
        {date ? (
          <time className="listing-grid-card__date" dateTime={date}>
            {date}
          </time>
        ) : null}
        {title ? (
          <div className="listing-grid-card__title">
            <ListingCardHref
              href={cardHref}
              openInNewTab={opensNewTab}
              className="listing-grid-card__title-link"
            >
              {title}
            </ListingCardHref>
          </div>
        ) : null}
        {excerpt ? (
          <div className="listing-grid-card__excerpt">{excerpt}</div>
        ) : null}
        {categoryLabel ? (
          <span
            className="listing-grid-card__tag"
            style={
              categoryColor ? { backgroundColor: categoryColor } : undefined
            }
          >
            {categoryLabel}
          </span>
        ) : null}
        <ActionButtons
          className="listing-grid-card__actions"
          actions={[
            {
              text: readMoreLabel,
              link: cardHref,
              openInNewTab: opensNewTab,
            },
          ]}
        />
      </div>
    </article>
  );
}
