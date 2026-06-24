import Image from "next/image";
import ListingCardHref from "../ListingCardHref";
import { shouldOpenListingInNewTab } from "../listingLinkUtils";
import "./_listing-card.scss";

export default function ListingCard({
  slug,
  title,
  excerpt,
  image,
  detailBasePath = "/blog",
  href: hrefProp,
  openInNewTab,
  action,
}) {
  if (!slug) return null;

  const detailHref = `${detailBasePath.replace(/\/$/, "")}/${slug}`;
  const cardHref = hrefProp || detailHref;
  const opensNewTab = shouldOpenListingInNewTab({
    href: cardHref,
    detailHref,
    openInNewTab: openInNewTab ?? action?.openInNewTab,
  });

  return (
    <ListingCardHref
      href={cardHref}
      openInNewTab={opensNewTab}
      className="listing-card swiper-no-swiping"
    >
      <article className="listing-card__inner">
        <div className="listing-card__media">
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              className="listing-card__image"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : null}
          <div className="listing-card__overlay" aria-hidden="true" />
        </div>

        <div className="listing-card__content">
          {title ? <div className="listing-card__title">{title}</div> : null}
          {excerpt ? (
            <div className="listing-card__excerpt">{excerpt}</div>
          ) : null}
        </div>
      </article>
    </ListingCardHref>
  );
}
