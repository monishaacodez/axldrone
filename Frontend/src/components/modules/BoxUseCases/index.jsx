"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./_cases.scss";
import Headingblock from "@/components/modules/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const BOX_USE_CASES_LAYOUT = {
  containerGrid: "two-grid",
};

const CONTAINER_GRID_CLASS = {
  "two-grid": "two-grid",
  "four-grid": "four-grid",
  "one-grid": "one-grid",
  "small-grid": "small-grid",
};

/** Next/Image requires a non-empty string src — never pass objects or "". */
function isValidImageSrc(src) {
  return typeof src === "string" && src.trim().length > 0;
}

function FeaturedCase({ item }) {
  if (!item) return null;
  const imageSrc = isValidImageSrc(item.image) ? item.image.trim() : "";

  return (
    <article className="use_case_article use_case_article--featured">
      <div className="use_case_article__text">
        <span className="use_case_article__accent" aria-hidden />
        <div className="use_case_article__title">{item.title}</div>
        <div className="use_case_article__desc">{item.desc}</div>
      </div>
      {imageSrc ? (
        <div className="use_case_article__media">
          <Image
            src={imageSrc}
            alt={item.imageAlt || item.title || ""}
            width={793}
            height={480}
            className="use_case_article__image use_case_article__image--featured"
          />
        </div>
      ) : null}
    </article>
  );
}

/**
 * @param featured Optional top featured row (text + image). Omit for box cases only.
 * @param featuredEnd Optional bottom featured row. Omit when not needed (e.g. featured + boxes only).
 * @param cases Box cards (image on top, text below).
 */
export default function BoxUseCases({
  featured,
  featuredEnd,
  cases = [],
  sectionIntroHeading,
  sectionIntroDesc,
  headingBlock,
  extraClass = "",
}) {
  const sectionRef = useRef(null);
  const caseList = Array.isArray(cases) ? cases : [];
  const oddBoxCount = caseList.length % 2 === 1;
  const introHeading =
    typeof sectionIntroHeading === "string" ? sectionIntroHeading.trim() : "";
  const introDesc =
    typeof sectionIntroDesc === "string" ? sectionIntroDesc.trim() : "";
  const hasFeatured = Boolean(
    featured &&
      (featured.title || featured.desc || isValidImageSrc(featured.image)),
  );
  const hasFeaturedEnd = Boolean(
    featuredEnd &&
      (featuredEnd.title ||
        featuredEnd.desc ||
        isValidImageSrc(featuredEnd.image)),
  );

  if (
    !hasFeatured &&
    !hasFeaturedEnd &&
    caseList.length === 0 &&
    !introHeading &&
    !introDesc
  ) {
    return null;
  }

  const containerGridClass =
    CONTAINER_GRID_CLASS[BOX_USE_CASES_LAYOUT.containerGrid] ??
    CONTAINER_GRID_CLASS["two-grid"];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const articles = root.querySelectorAll(".use_case_article");

      const animateArticles = ({ duration, stagger, y, start, end }) => {
        articles.forEach((article, index) => {
          gsap.fromTo(
            article,
            {
              opacity: 0,
              y,
            },
            {
              opacity: 1,
              y: 0,
              duration,
              delay: index * stagger,
              ease: "power3.out",
              scrollTrigger: {
                trigger: article,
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
        animateArticles({
          duration: 0.42,
          stagger: 0.03,
          y: 26,
          start: "top 92%",
          end: "top 70%",
        });
      });

      mm.add("(min-width: 991px)", () => {
        animateArticles({
          duration: 0.58,
          stagger: 0.05,
          y: 48,
          start: "top 88%",
          end: "top 65%",
        });
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [featured, featuredEnd, cases.length]);

  return (
    <section
      ref={sectionRef}
      className={["use-cases", extraClass].filter(Boolean).join(" ")}
      aria-labelledby="use-cases-heading"
    >
       {/* {headingBlock && ( */}
        <Headingblock
          className="use-cases__header"
          align={"center"}
          showActions={false}
          items={[
            {
              heading: introHeading,
              desc: introDesc,
            },
          ]}
        />
      {/* )} */}
      <div className="container">
        <div
          className={["use_case_container", containerGridClass].join(" ")}
        >
          {hasFeatured ? <FeaturedCase item={featured} /> : null}

          {caseList.map((item, index) => {
            const imageSrc = isValidImageSrc(item?.image) ? item.image.trim() : "";
            return (
            <article
              key={item?.title ? `${item.title}-${index}` : `use-case-${index}`}
              className={[
                "use_case_article",
                oddBoxCount &&
                index === cases.length - 1 &&
                "use_case_article--span-wide",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {imageSrc ? (
                <div className="use_case_article__media">
                <Image
                  src={imageSrc}
                  alt={(item?.imageAlt && String(item.imageAlt).trim()) || item?.title || ""}
                  width={590}
                  height={288}
                  className="use_case_article__image"
                />
              </div>
              ) : null}
               
              <div className="use_case_article__body">
                <div className="use_case_article__title">{item?.title ?? ""}</div>
                <div className="use_case_article__desc">{item?.desc ?? ""}</div>
              </div>
            </article>
            );
          })}

          {hasFeaturedEnd ? <FeaturedCase item={featuredEnd} /> : null}
        </div>
      </div>
    </section>
  );
}
