"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./_showcase.scss";
import View360 from "@/components/component/360view";
import { dataParallaxAttr, initParallax } from "@/js/parallax";
import SplitReveal from "@/components/home/SplitReveal";

gsap.registerPlugin(ScrollTrigger);

/** Fallbacks for hardcoded pages that pass folder-based 360 (not used when CMS uploads `imageListX`). */
const DEFAULT_VIEW360 = {
  folder: "/section/",
  filenameX: "view{index}.png",
  amountX: 10,
};

/**
 * Each block is optional and controlled by the page:
 * - Split text: pass `splitReveal` (React node). Omit for none.
 * - Watermark: pass truthy `watermarkText`. Omit / null / "" for none. Tabs can override via `tabs[].watermarkText` / `watermark`.
 * - `enable360`: when true and `view360` is configured, show the 360 viewer; otherwise show `staticImage`.
 * - Static image: CMS upload or Support detail still.
 * - `mediaSlot`: optional custom media (e.g. View360Static frame); skips default static/360.
 */
export default function ProductShowcase({
  extraClass = "",
  parallax = false,
  enable360 = false,
  view360,
  watermarkText,
  splitReveal = null,
  splitRevealClassName = "splitextcreative",
  watermarkYOffsetPercent = 0,
  watermarkOutsideContainer = false,
  staticImage = "",
  imageAlt = "",
  title = "",
  description = "",
  mediaSlot = null,
  afterSplit = null,
}) {
  const staticSrc = typeof staticImage === "string" ? staticImage.trim() : "";
  const want360 = Boolean(enable360);
  const hasUploadedFrames =
    Array.isArray(view360?.imageListX) && view360.imageListX.length > 0;
  const hasLegacyFolder =
    typeof view360?.folder === "string" && view360.folder.trim();
  const has360Config =
    want360 &&
    view360 !== null &&
    view360 !== false &&
    typeof view360 === "object" &&
    hasUploadedFrames;
  const hasCustomMedia = mediaSlot != null;
  const showView360 = !hasCustomMedia && Boolean(has360Config);
  const showStatic = !hasCustomMedia && !showView360 && Boolean(staticSrc);
  const view360Config =
    showView360 && typeof view360 === "object"
      ? {
          ...DEFAULT_VIEW360,
          ...view360,
          ...(Array.isArray(view360.imageListX) && view360.imageListX.length
            ? { amountX: view360.imageListX.length }
            : {}),
        }
      : null;

  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const activeTab =
    showView360 &&
    view360Config?.tabOption &&
    view360Config.tabs?.[activeTabIndex]
      ? view360Config.tabs[activeTabIndex]
      : null;

  const currentSplitReveal =
    activeTab && activeTab.splitReveal ? activeTab.splitReveal : splitReveal;

  const currentWatermarkText =
    activeTab && (activeTab.watermarkText || activeTab.watermark)
      ? activeTab.watermarkText || activeTab.watermark
      : watermarkText;

  const headingText = typeof title === "string" ? title.trim() : "";
  const descriptionText = typeof description === "string" ? description.trim() : "";
  const hasIntro = Boolean(headingText || descriptionText);

  const sectionRef = useRef(null);
  const dataParallax = dataParallaxAttr(parallax);

  const showcaseClassName = [
    "product__showcase",
    extraClass,
    showView360 ? "" : "product__showcase--no-360",
    showStatic || hasCustomMedia ? "product__showcase--static" : "",
    hasCustomMedia ? "product__showcase--custom-media" : "",
    hasIntro ? "product__showcase--with-intro" : "",
    watermarkOutsideContainer ? "product__showcase--watermark-outside" : "",
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    if (dataParallax == null) return undefined;
    const cleanup = initParallax();
    return () => cleanup();
  }, [dataParallax]);

  useEffect(() => {
    if (!sectionRef.current || !currentWatermarkText) return undefined;
    const yPercent = Number.isFinite(watermarkYOffsetPercent)
      ? watermarkYOffsetPercent
      : 0;

    const ctx = gsap.context(() => {
      const watermark = sectionRef.current?.querySelector(
        ".product__showcase-watermark",
      );
      if (!watermark) return;

      gsap.fromTo(
        watermark,
        { xPercent: -50, x: 280, yPercent, opacity: 0.45 },
        {
          xPercent: -50,
          x: 0,
          yPercent,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            end: "bottom 58%",
            scrub: 1,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [currentWatermarkText, watermarkYOffsetPercent, watermarkOutsideContainer]);

  useEffect(() => {
    if (!currentWatermarkText || watermarkOutsideContainer) return undefined;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [currentWatermarkText, watermarkOutsideContainer, mediaSlot, showView360, showStatic]);

  return (
    <section className="product-showcase-section">
      {currentSplitReveal ? (
        <SplitReveal
          key={activeTabIndex}
          as="div"
          className={splitRevealClassName}
          showHeading={false}
          splitextcreative={false}
        >
          {currentSplitReveal}
        </SplitReveal>
      ) : null}
      {afterSplit ? (
        <div className="product-showcase-section__after-split">{afterSplit}</div>
      ) : null}
      <section
        ref={sectionRef}
        className={showcaseClassName}
        data-parallax={dataParallax}
      >
        <div className="container">
          {hasIntro ? (
            <div className="product__showcase-intro">
              {headingText ? (
                <h2 className="product__showcase-intro__title">{headingText}</h2>
              ) : null}
              {descriptionText ? (
                <p className="product__showcase-intro__description">{descriptionText}</p>
              ) : null}
            </div>
          ) : null}

          <div className="product__showcase-frame">
            {hasCustomMedia ? (
              <div className="product__showcase-custom-media">{mediaSlot}</div>
            ) : null}

            {showStatic ? (
              <div className="product__showcase-static">
                <Image
                  src={staticSrc}
                  alt={imageAlt?.trim() || headingText || ""}
                  width={1200}
                  height={800}
                  className="product__showcase-static__image"
                  sizes="(max-width: 991px) 100vw, 90rem"
                />
              </div>
            ) : null}

            {showView360 && view360Config ? (
              <View360
                activeTabIndex={activeTabIndex}
                onTabChange={setActiveTabIndex}
                folder={view360Config.folder}
                filenameX={view360Config.filenameX}
                amountX={view360Config.amountX}
                imageListX={view360Config.imageListX}
                tabOption={view360Config.tabOption}
                tabs={view360Config.tabs}
                posterSrc={view360Config.posterSrc}
                initialFrame={view360Config.initialFrame}
                posterAlt={view360Config.posterAlt}
                autoplay={false}
                autoplayReverse={false}
                autoplayBehavior="spin-xy"
                speed={100}
                draggable={true}
                swipeable={true}
                dragSpeed={120}
                reverseDrag={false}
                inertia={false}
                stopAtEdges={false}
                keys={true}
                reverseKeys={false}
                zoomMax={5}
                zoomControls={true}
                pinchZoom={true}
                fullscreen={true}
                bottomCircle={false}
                hints={false}
                theme="light"
              />
            ) : null}

            {currentWatermarkText ? (
              watermarkOutsideContainer ? (
                <div className="product__showcase-watermark-band">
                  <span className="product__showcase-watermark" aria-hidden="true">
                    {currentWatermarkText}
                  </span>
                </div>
              ) : (
                <span className="product__showcase-watermark" aria-hidden="true">
                  {currentWatermarkText}
                </span>
              )
            ) : null}
          </div>
        </div>
      </section>
    </section>
  );
}
