import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function clampIntensity(value, fallback = 0.12) {
  const numeric = Number.isFinite(value) ? value : fallback;
  return gsap.utils.clamp(-0.4, 0.4, numeric);
}

export const DATA_PARALLAX_ON = "0.3";

export function dataParallaxAttr(parallax) {
  if (parallax === true) return DATA_PARALLAX_ON;
  if (typeof parallax === "number" && Number.isFinite(parallax))
    return String(parallax);
  return undefined;
}

function createSmoothParallaxTween(target, {
  intensity = 0.12,
  start = "top bottom",
  end = "bottom top",
  scrub = 1.6,
  trigger = target,
} = {}) {
  const safeIntensity = clampIntensity(intensity);

  gsap.killTweensOf(target);

  return gsap.fromTo(
    target,
    { y: 0, force3D: true },
    {
      y: () => target.offsetHeight * safeIntensity,
      ease: "none",
      immediateRender: false,
      overwrite: "auto",
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub,
        markers: false,
        invalidateOnRefresh: true,
      },
    }
  );
}

export function initElementParallax(el, options = {}) {
  if (typeof window === "undefined" || !el) return () => {};

  const intensity = clampIntensity(
    options.intensity ?? parseFloat(el.dataset.parallax),
    0.12
  );

  const tween = createSmoothParallaxTween(el, {
    intensity,
    start: options.start ?? "top bottom",
    end: options.end ?? "bottom top",
    scrub: options.scrub ?? 1.5,
    trigger: options.trigger ?? el,
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

export function initParallax() {
  if (typeof window === "undefined") return () => {};

  const elements = document.querySelectorAll("[data-parallax], .parallax");
  if (!elements.length) return () => {};

  const cleanups = [];

  elements.forEach((el) => {
    if (!el) return;

    const intensity = clampIntensity(parseFloat(el.dataset.parallax), 0.12);
    cleanups.push(
      initElementParallax(el, {
        intensity,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        trigger: el,
      })
    );
  });

  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}

/** @deprecated Footer parallax uses Framer Motion in FooterVisual.jsx */
export function initFooterFigureReveal() {
  return () => {};
}
