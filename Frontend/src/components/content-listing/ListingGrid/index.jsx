"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  getCategoryLabel,
  getItemTagColor,
  getFilteredItems,
  getListingItems,
} from "../listingUtils";
import ListingGridCard from "../ListingGridCard";
import "./_listing-grid.scss";

export default function ListingGrid({
  data,
  detailBasePath = "/blog",
  readMoreLabel = "Read Case Study",
  ariaLabel = "Content listing",
}) {
  const categories = data?.categories || [];
  const listingConfig = data?.listing ?? {};
  const sectionTitle = listingConfig.sectionTitle ?? "Industry Insights";
  const defaultCategory = listingConfig.defaultCategory ?? "all";

  const [category, setCategory] = useState(defaultCategory);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterId = useId();
  const filterRef = useRef(null);

  const selectedCategory =
    categories.find((item) => item.value === category) ?? categories[0];

  useEffect(() => {
    if (!isFilterOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!filterRef.current?.contains(event.target)) {
        setIsFilterOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFilterOpen]);

  const allItems = getListingItems(data);

  const items = useMemo(
    () => getFilteredItems(category, data, categories),
    [category, data, categories]
  );

  if (!allItems.length) return null;

  return (
    <section className="listing-grid" aria-label={ariaLabel}>
      <div className="container">
        <div className="listing-grid__header">
          <h2 className="listing-grid__title">{sectionTitle}</h2>

          {categories.length > 0 ? (
            <div className="listing-grid__filter" ref={filterRef}>
              <label className="listing-grid__filter-label" id={`${filterId}-label`}>
                Filter by category
              </label>
              <div className="listing-grid__select-wrap">
                <button
                  type="button"
                  id={filterId}
                  className={[
                    "listing-grid__select",
                    isFilterOpen && "is-open",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-haspopup="listbox"
                  aria-expanded={isFilterOpen}
                  aria-labelledby={`${filterId}-label`}
                  onClick={() => setIsFilterOpen((open) => !open)}
                >
                  {selectedCategory?.label ?? "All"}
                </button>
                {isFilterOpen ? (
                  <ul
                    className="listing-grid__select-menu"
                    role="listbox"
                    aria-labelledby={`${filterId}-label`}
                  >
                    {categories.map((item) => {
                      const isSelected = item.value === category;

                      return (
                        <li key={item.value} role="presentation">
                          <button
                            type="button"
                            role="option"
                            className={[
                              "listing-grid__select-option",
                              isSelected && "is-selected",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            aria-selected={isSelected}
                            onClick={() => {
                              setCategory(item.value);
                              setIsFilterOpen(false);
                            }}
                          >
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

        {items.length > 0 ? (
          <ul className="listing-grid__list">
            {items.map((item) => (
              <li key={item.slug} className="listing-grid__item">
                <ListingGridCard
                  slug={item.slug}
                  title={item.title}
                  excerpt={item.excerpt}
                  image={item.image}
                  date={item.date}
                  categoryLabel={
                    item.tagLabel ||
                    getCategoryLabel(item.category, categories)
                  }
                  categoryColor={getItemTagColor(item, categories)}
                  detailBasePath={detailBasePath}
                  readMoreLabel={item.buttonText}
                  href={item.link}
                  openInNewTab={item.openInNewTab}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="listing-grid__empty" role="status">
            No posts match this category.
          </p>
        )}
      </div>
    </section>
  );
}
