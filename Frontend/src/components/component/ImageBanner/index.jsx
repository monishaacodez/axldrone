"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { dataParallaxAttr, initElementParallax } from "@/js/parallax";
import "./_imagebanner.scss";

const IMAGE_BANNER_PARALLAX_INTENSITY = 0.16;
const IMAGE_BANNER_PARALLAX_SCRUB = 3.5;

export default function ImageBanner({
  noContainer = false,
  parallax = true,
  data = {
    image: "/images/banner/banner.jpg",
    alt: "Banner Image",
  },
}) {
  const sectionRef = useRef(null);
  const dataParallax = dataParallaxAttr(parallax);

  useEffect(() => {
    if (dataParallax == null || !sectionRef.current) return undefined;

    const parallaxEl = sectionRef.current.querySelector(".imageBanner__parallax");
    if (!parallaxEl) return undefined;

    const intensity =
      typeof parallax === "number" && Number.isFinite(parallax)
        ? parallax
        : IMAGE_BANNER_PARALLAX_INTENSITY;

    return initElementParallax(parallaxEl, {
      intensity,
      scrub: IMAGE_BANNER_PARALLAX_SCRUB,
      trigger: sectionRef.current,
    });
  }, [dataParallax, parallax]);

  const bannerContent = (
    <div className="imageBannerWrapper">
      {dataParallax ? (
        <div className="imageBanner__parallax" data-parallax={dataParallax}>
          <Image
            src={data.image}
            alt={data.alt}
            fill
            sizes="100vw"
            className="bannerImage"
            priority
          />
        </div>
      ) : (
        <Image
          src={data.image}
          alt={data.alt}
          fill
          sizes="100vw"
          className="bannerImage"
          priority
        />
      )}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className={[
        "imageBanner",
        dataParallax ? "imageBanner--parallax" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {noContainer ? bannerContent : <div className="container">{bannerContent}</div>}
    </section>
  );
}
