"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import "./_view360.scss";

/** Fixed viewer viewport: **600×300** (2:1). Uploads may be any size — CSS scales to fit. */
const VIEW_ASPECT = "600 / 300";

function Rotate360Glyph() {
  return (
    <svg
      className="view360-hint__glyph"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M15.1934 13.707L19.0074 15.567L17.1474 19.381"
        stroke="#A5AAB3"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 15.57C17.196 16.455 14.726 17 12 17C6.477 17 2 14.761 2 12C2 9.239 6.477 7 12 7C16.838 7 20.873 8.718 21.8 11"
        stroke="#A5AAB3"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function buildViewerConfig({
  folder,
  filenameX,
  amountX,
  imageListX,
  amountY,
  filenameY,
  imageListY,
  aspectRatio,

  autoplay,
  speed,
  dragSpeed,

  /* Library uses this for initial frame: autoplayReverse true → starts at last image (`amountX - 1`). */
  autoplayReverse = false,
  autoplayBehavior = "spin-xy",
  draggable = true,
  swipeable = true,
  keys = true,
  reverseKeys = false,
  reverseDrag = false,
  inertia = false,
  stopAtEdges = false,

  zoomMax = 5,
  zoomControls = true,
  pinchZoom = true,
  fullscreen = true,

  bottomCircle = false,
  hints = false,
  theme = "light",
}) {
  const base = {
    folder,
    filenameX,
    amountX,
    aspectRatio,
    ...(Array.isArray(imageListX) && imageListX.length
      ? { imageListX, amountX: imageListX.length }
      : {}),
    ...(Array.isArray(imageListY) && imageListY.length ? { imageListY } : {}),

    // 🔁 autoplay
    autoplay,
    speed,
    autoplayReverse,
    autoplayBehavior,

    // 🖱 drag
    draggable,
    swipeable,
    dragSpeed,
    dragReverse: reverseDrag,
    inertia,
    stopAtEdges,

    // ⌨️ keyboard
    keys,
    keysReverse: reverseKeys,

    // 🔍 zoom
    zoomMax,
    zoomControls,
    pinchZoom,
    fullscreen,

    // 🎨 UI
    bottomCircle,
    hints,
    theme,
  };

  if (typeof amountY === "number" && filenameY) {
    return { ...base, amountY, filenameY };
  }

  return base;
}

function resolveFrameSrc(folder, filenameX, frameIndex) {
  const name = filenameX.replace(/\{index\}/g, String(frameIndex));
  const base = folder.endsWith("/") ? folder : `${folder}/`;
  return `${base}${name}`;
}

function posterFromImageList(imageListX, initialFrame = 1) {
  if (!Array.isArray(imageListX) || !imageListX.length) return "";
  const idx = Math.max(0, Math.min(imageListX.length - 1, Number(initialFrame) - 1));
  return imageListX[idx] || imageListX[0];
}

function resolveViewSource({
  folder,
  filenameX,
  amountX,
  imageListX,
  amountY,
  filenameY,
  posterSrc,
  initialFrame,
  tab,
}) {
  const src = tab
    ? {
      folder: tab.folder ?? folder,
      filenameX: tab.filenameX ?? filenameX,
      amountX: tab.amountX ?? amountX,
      imageListX: tab.imageListX ?? imageListX,
      amountY: tab.amountY ?? amountY,
      filenameY: tab.filenameY ?? filenameY,
      posterSrc: tab.posterSrc ?? posterSrc,
      initialFrame: tab.initialFrame ?? initialFrame,
    }
    : {
      folder,
      filenameX,
      amountX,
      imageListX,
      amountY,
      filenameY,
      posterSrc,
      initialFrame,
    };

  const list = Array.isArray(src.imageListX) ? src.imageListX : [];
  const posterUrl =
    src.posterSrc ??
    (list.length
      ? posterFromImageList(list, src.initialFrame)
      : resolveFrameSrc(src.folder, src.filenameX, src.initialFrame));

  const resolvedAmountX = list.length || src.amountX;

  return { ...src, posterUrl, amountX: resolvedAmountX };
}

export default function View360({
  folder = "/section/",
  /**  `data-filename-x`, e.g. `orange-{index}.jpg` or `view{index}.png`. */
  filenameX = "view{index}.png",
  /** When set, loads these URLs instead of folder + filename pattern (e.g. Strapi Section uploads). */
  imageListX,
  amountX = 25,
  amountY,
  filenameY,
  autoplay = false,
  autoplayReverse = false,
  autoplayBehavior = "spin-x",
  speed = 80,
  dragSpeed = 150,
  /** Passed to Cloudimage 360 (`aspectRatio`) — locks canvas box to **600×300** proportions. */
  aspectRatio = VIEW_ASPECT,
  /** Optional pill above the viewer; omit, `null`, or `""` to hide (default). */
  dimensionsLabel = null,
  /** Static hero on first paint; defaults to `folder` + `filenameX` at `initialFrame`. */
  posterSrc,
  /** Frame index for default poster when `posterSrc` is omitted (e.g. `1` → `view1.png`). */
  initialFrame = 1,
  posterAlt = "",
  /** Show size / variant tabs (default `false`). */
  tabOption = false,
  /**
  /**
   * Tab entries when `tabOption` is true. First tab is selected by default.
   * `{ id?, label, folder, filenameX?, amountX?, posterSrc?, initialFrame? }`
   */
  tabs = [],
  activeTabIndex: controlledActiveTabIndex,
  onTabChange,
}) {
  const reactId = useId().replace(/:/g, "");
  const viewerId = `ci360-${reactId}`;
  const rootRef = useRef(null);
  const [is360Active, setIs360Active] = useState(false);
  const [internalActiveTabIndex, setInternalActiveTabIndex] = useState(0);

  const activeTabIndex =
    controlledActiveTabIndex !== undefined
      ? controlledActiveTabIndex
      : internalActiveTabIndex;
  const setActiveTabIndex =
    onTabChange !== undefined ? onTabChange : setInternalActiveTabIndex;

  const showTabs = tabOption && tabs.length > 0;
  const activeTab = showTabs ? tabs[activeTabIndex] : null;

  const activeSource = resolveViewSource({
    folder,
    filenameX,
    amountX,
    imageListX,
    amountY,
    filenameY,
    posterSrc,
    initialFrame,
    tab: activeTab,
  });

  const activate360 = useCallback(() => {
    setIs360Active(true);
  }, []);

  const selectTab = useCallback(
    (index) => {
      if (index === activeTabIndex) return;

      setActiveTabIndex(index);

      if (!is360Active) return;

      const CI360 = window.CI360;
      if (CI360?.destroy) {
        try {
          CI360.destroy(viewerId);
        } catch {
          /* already destroyed */
        }
      }
      setIs360Active(false);
    },
    [activeTabIndex, is360Active, viewerId, setActiveTabIndex]
  );

  useEffect(() => {
    if (!is360Active) return undefined;

    let cancelled = false;

    const boot = async () => {
      await import("@cloudimage/360-view");
      if (cancelled || !rootRef.current) return;

      const CI360 = window.CI360;
      if (!CI360) return;

      const config = buildViewerConfig({
        folder: activeSource.folder,
        filenameX: activeSource.filenameX,
        amountX: activeSource.amountX,
        imageListX: activeSource.imageListX,
        amountY: activeSource.amountY,
        filenameY: activeSource.filenameY,
        imageListY: activeSource.imageListY,
        aspectRatio,
        autoplay,
        autoplayReverse,
        autoplayBehavior,
        speed,
        dragSpeed,
      });

      if (CI360.getViewById(viewerId)) {
        CI360.updateView(viewerId, config);
      } else {
        rootRef.current.id = viewerId;
        CI360.init(rootRef.current, config);
      }
    };

    boot();

    return () => {
      cancelled = true;
    };
  }, [
    is360Active,
    viewerId,
    activeSource.folder,
    activeSource.filenameX,
    activeSource.amountX,
    activeSource.imageListX,
    activeSource.amountY,
    activeSource.filenameY,
    aspectRatio,
    autoplay,
    autoplayReverse,
    autoplayBehavior,
    speed,
    dragSpeed,
  ]);

  useEffect(() => {
    if (!is360Active) return undefined;

    return () => {
      const CI360 = window.CI360;
      if (!CI360?.destroy) return;
      try {
        CI360.destroy(viewerId);
      } catch {
        /* already destroyed */
      }
    };
  }, [is360Active, viewerId]);

  /* Fallback: custom styles previously broke disabled reset styling; ensure reset works when zoomed */
  useEffect(() => {
    if (!is360Active) return undefined;

    const root = rootRef.current;
    if (!root) return undefined;

    const onResetClick = (event) => {
      const resetBtn = event.target.closest?.(".cloudimage-360-zoom-btn-reset");
      if (!resetBtn || !root.contains(resetBtn) || resetBtn.disabled) return;

      const viewer = window.CI360?.getViewById?.(viewerId);
      if (!viewer?.zoomPan?.isZoomed?.()) return;

      event.preventDefault();
      event.stopPropagation();
      viewer.zoomPan.resetZoom();
    };

    root.addEventListener("click", onResetClick, true);
    return () => root.removeEventListener("click", onResetClick, true);
  }, [is360Active, viewerId]);

  const showDimensions = Boolean(
    dimensionsLabel != null && String(dimensionsLabel).trim() !== ""
  );

  return (
    <section className="view360-section" aria-label="360 product view">
      <div className="view360-card">
        {showTabs ? (
          <div
            className="view360-tabs"
            role="tablist"
            aria-label="Product size"
          >
            {tabs.map((tab, index) => {
              const isActive = index === activeTabIndex;
              const tabId = tab.id ?? `view360-tab-${reactId}-${index}`;

              return (
                <button
                  key={tabId}
                  type="button"
                  role="tab"
                  id={tabId}
                  className={[
                    "view360-tabs__tab",
                    isActive && "view360-tabs__tab--active",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-selected={isActive}
                  onClick={() => selectTab(index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        ) : null}
        <div className="view360-frame">
          <div
            className={[
              "view360-canvas",
              is360Active ? "view360-canvas--active" : "view360-canvas--poster",
            ].join(" ")}
          >
            {!is360Active ? (
              <img
                key={activeSource.posterUrl}
                className="view360-poster"
                src={activeSource.posterUrl}
                alt={posterAlt}
                draggable={false}
              />
            ) : (
              <div ref={rootRef} className="cloudimage-360" />
            )}
          </div>
        </div>



        {!is360Active ? (
          <button
            type="button"
            className="view360-hint view360-hint--activate"
            onClick={activate360}
            aria-label="Start 360 degree product view"
          >
            <Rotate360Glyph />
            <span>Rotate 360°</span>
          </button>
        ) : null}
      </div>
    </section>
  );
}
