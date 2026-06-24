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

export function initFooterFigureReveal(rootEl) {
  if (typeof window === "undefined" || !rootEl) return () => {};

  const bg = rootEl.querySelector(".footer-bg");
  const figure = rootEl.querySelector(".footer-bg__figure");
  if (!bg && !figure) return () => {};

  const spacer =
    rootEl.previousElementSibling &&
    rootEl.previousElementSibling.classList?.contains("footer-lastparallax-spacer")
      ? rootEl.previousElementSibling
      : null;
  const triggerEl = spacer || rootEl;

  // if (bg) gsap.set(bg, { autoAlpha: 1, y: 2000, scale: 1.1 });
  // if (figure) gsap.set(figure, { autoAlpha: 1, y: 80, scale: 1 });

  if (bg) gsap.set(bg, { autoAlpha: 1, y: 200, scale: 1.1 });
  if (figure) gsap.set(figure, { autoAlpha: 1, y: 25, scale: 1 });

  const tweens = [];

  // if (bg) {
  //   tweens.push(
  //     gsap.to(bg, {
  //       y: 0,
  //       ease: "none",
  //       scrollTrigger: {
  //         trigger: triggerEl,
  //         start: "top 98%",
  //         end: "bottom 20%",
  //         scrub: 3.1,
  //       },
  //     })
  //   );
  // }

  // if (figure) {
  //   tweens.push(
  //     gsap.to(figure, {
  //       y: 0,
  //       ease: "none",
  //       scrollTrigger: {
  //         trigger: triggerEl,
  //         start: "top bottom",
  //         end: "bottom top",
  //         scrub: 1.5,
  //       },
  //     })
  //   );
  // }

   if (bg) {
    tweens.push(
      gsap.to(bg, {
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 7,
        },
      })
    );
  }

  if (figure) {
    tweens.push(
      gsap.to(figure, {
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 6,
        },
      })
    );
  }


  return () => {
    tweens.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
    if (bg) gsap.set(bg, { clearProps: "all" });
    if (figure) gsap.set(figure, { clearProps: "all" });
  };
}