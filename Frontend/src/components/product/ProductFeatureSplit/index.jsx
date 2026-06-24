"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ActionButtons from "@/components/UI/ActionButton";
import Headingblock from "@/components/modules/SectionHeader";
import "./_product-feature-split.scss";

gsap.registerPlugin(ScrollTrigger);

export default function ProductFeatureSplit({
  rows = [],
  extraClass = "",
  ariaLabel = "Product highlights",
  showHeadingBlock = false,
  headingBlock = {
    items: [],
    align: "center",
    className: "product-feature-split__header",
  },
}) {
  const hasHeadingBlock =
    showHeadingBlock && Boolean(headingBlock?.items?.length);
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const rowEls = root.querySelectorAll(".product-feature-split__row");

      const animateRows = ({ duration, stagger, y, start, end }) => {
        rowEls.forEach((row, index) => {
          gsap.fromTo(
            row,
            { opacity: 0, y },
            {
              opacity: 1,
              y: 0,
              duration,
              delay: index * stagger,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start,
                end,
                toggleActions: "play none none reset",
              },
            }
          );
        });
      };

      const mm = gsap.matchMedia();

      mm.add("(max-width: 990px)", () => {
        animateRows({
          duration: 0.34,
          stagger: 0.02,
          y: 24,
          start: "top 95%",
          end: "top 74%",
        });
      });

      mm.add("(min-width: 991px)", () => {
        animateRows({
          duration: 0.44,
          stagger: 0.03,
          y: 34,
          start: "top 93%",
          end: "top 70%",
        });
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, []);

  if (!rows.length) return null;

  return (
    <section
      ref={sectionRef}
      className={[
        "product-feature-split",
        hasHeadingBlock && "product-feature-split--has-heading",
        extraClass,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={ariaLabel}
    >
      {hasHeadingBlock ? (
        <Headingblock
          className={headingBlock.className}
          align={headingBlock.align ?? "center"}
          items={headingBlock.items}
        />
      ) : null}
      <div className="container product-feature-split__inner">
        {rows.map((row, index) => {
          const reversed = row.reverse ?? index % 2 === 1;
          const { heading, body, image, actions } = row;
          const { src, alt = "" } = image ?? {};

          const copy = (
            <div className="product-feature-split__copy">
              <div className="product-feature-split__heading">{heading}</div>
              <div className="product-feature-split__body">{body}</div>
              {actions?.length > 0 ? (
                <ActionButtons
                  className="product-feature-split__actions"
                  actions={actions}
                />
              ) : null}
            </div>
          );

          const media = (
            <div className="product-feature-split__media">
              {src ? (
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="product-feature-split__image"
                  sizes="(max-width: 990px) 100vw, 50vw"
                />
              ) : null}
            </div>
          );

          return (
            <div
              key={row.id ?? `product-feature-split-${index}`}
              className="product-feature-split__row"
            >
              {reversed ? (
                <>
                  {media}
                  {copy}
                </>
              ) : (
                <>
                  {copy}
                  {media}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
