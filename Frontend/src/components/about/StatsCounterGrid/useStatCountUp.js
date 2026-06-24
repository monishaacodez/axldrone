import { useEffect, useMemo, useState } from "react";
import { formatStatValue, parseStatValue } from "./parseStatValue";

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function useStatCountUp(value, options = {}) {
  const {
    isActive = false,
    duration = 1600,
    stagger = 0,
  } = options;

  const parsed = useMemo(() => parseStatValue(value), [value]);
  const [display, setDisplay] = useState(() =>
    formatStatValue(0, parsed)
  );

  useEffect(() => {
    setDisplay(formatStatValue(0, parsed));
  }, [parsed]);

  useEffect(() => {
    if (!isActive) {
      setDisplay(formatStatValue(0, parsed));
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || parsed.end === 0) {
      setDisplay(formatStatValue(parsed.end, parsed));
      return;
    }

    let frameId = 0;
    let start = 0;
    let delayId = 0;

    const run = () => {
      setDisplay(formatStatValue(0, parsed));
      start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const current = parsed.end * easeOutCubic(progress);
        setDisplay(formatStatValue(current, parsed));

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setDisplay(formatStatValue(parsed.end, parsed));
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    if (stagger > 0) {
      delayId = window.setTimeout(run, stagger);
    } else {
      run();
    }

    return () => {
      window.clearTimeout(delayId);
      cancelAnimationFrame(frameId);
    };
  }, [isActive, parsed, duration, stagger]);

  return { display };
}
