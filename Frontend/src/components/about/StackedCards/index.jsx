"use client";

import { useRef } from "react";
import Headingblock from "@/components/modules/SectionHeader";
import StackedCardBlock from "./StackedCardBlock";
import useStackedCardsPin from "./useStackedCardsPin";
import "./_stacked-cards.scss";

/**
 * Reusable stacked cards section. Pass all content via `data` from each page.
 * @param {Object} props
 * @param {{ headingBlock?: object, cards: Array }} props.data - Page-specific content
 */
export default function StackedCards({
  data,
  extraClass = "",
  ariaLabel,
}) {
  const sectionRef = useRef(null);
  const headingBlock = data?.headingBlock;
  const cards = data?.cards ?? [];
  const hasHeadingBlock = Boolean(headingBlock?.items?.length);

  useStackedCardsPin(sectionRef, cards.length);

  if (!cards.length) return null;

  const sectionLabel =
    ariaLabel ?? headingBlock?.items?.[0]?.heading ?? "Stacked cards";

  return (
    <section
      ref={sectionRef}
      className={["stacked-cards", extraClass].filter(Boolean).join(" ")}
      aria-label={sectionLabel}
    >
      {hasHeadingBlock ? (
        <Headingblock
          align={headingBlock.align === "center" ? "center" : "left-align"}
          className="stacked-cards__header"
          headingTag="h2"
          animate={headingBlock.animate !== false}
          showActions={headingBlock.showActions ?? false}
          items={headingBlock.items.map((item, index) =>
            index === 0 && headingBlock.actions?.length
              ? { ...item, actions: item.actions ?? headingBlock.actions }
              : item
          )}
        />
      ) : null}

      <div className="stacked-cards__stack">
        {cards.map((card, index) => (
          <StackedCardBlock
            key={card.id ?? `stacked-card-${index}`}
            index={index}
            heading={card.heading}
            body={card.body}
            image={card.image}
          />
        ))}
      </div>
    </section>
  );
}
