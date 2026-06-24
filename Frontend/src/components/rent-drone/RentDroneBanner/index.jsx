"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ActionButtons from "@/components/UI/ActionButton";
import { dataParallaxAttr, initElementParallax } from "@/js/parallax";
import "./_rent-drone-banner.scss";

gsap.registerPlugin(ScrollTrigger);

const RENT_DRONE_BANNER_PARALLAX_INTENSITY = 0.16;
const RENT_DRONE_BANNER_PARALLAX_SCRUB = 3.5;

export default function RentDroneBanner({
  imageSrc,
  imageAlt,
  logoSrc,
  heading,
  actions = [],
}) {
  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const parallaxEl = parallaxRef.current;
    if (!sectionEl || !parallaxEl || !imageSrc) return undefined;

    let cleanup = () => {};

    const setupParallax = () => {
      cleanup();
      cleanup = initElementParallax(parallaxEl, {
        intensity: RENT_DRONE_BANNER_PARALLAX_INTENSITY,
        scrub: RENT_DRONE_BANNER_PARALLAX_SCRUB,
        trigger: sectionEl,
      });
      ScrollTrigger.refresh();
    };

    const frame = requestAnimationFrame(setupParallax);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      cleanup();
    };
  }, [imageSrc]);

  if (!imageSrc && !heading) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className="rent-drone-banner rent-drone-banner--parallax"
      aria-label="Rent a drone call to action"
    >
      {imageSrc ? (
        <div className="rent-drone-banner__media">
          <div
            ref={parallaxRef}
            className="rent-drone-banner__parallax"
            data-parallax={dataParallaxAttr(true)}
          >
            <Image
              src={imageSrc}
              alt={imageAlt ?? ""}
              fill
              sizes="100vw"
              className="rent-drone-banner__image"
              priority
              onLoadingComplete={() => ScrollTrigger.refresh()}
            />
          </div>
          <span className="rent-drone-banner__overlay" aria-hidden="true" />
        </div>
      ) : null}

      <div className="container rent-drone-banner__container">
        <div className="rent-drone-banner__content">
          {logoSrc ? (
            <div className="rent-drone-banner__logo">
              <Image
                src={logoSrc}
                alt="axldrone"
                width={292}
                height={46}
                priority
              />
            </div>
          ) : null}

          <span className="rent-drone-banner__line" aria-hidden="true" />

          {heading ? (
            <h2 className="rent-drone-banner__title">{heading}</h2>
          ) : null}

          {actions.length ? (
            <ActionButtons
              className="rent-drone-banner__actions"
              actions={actions}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
