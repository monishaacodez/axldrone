export const PAGE_TAB_PANEL_ID = "page-product-tabs-panel";
export const TAB_PANEL_SCROLL_OFFSET_VAR = "--tab-panel-scroll-offset";

function getHeaderOffset() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--site-header-height")
    .trim();
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseCssLengthToPx(value, contextEl = document.documentElement) {
  if (!value) return 0;
  const probe = document.createElement("div");
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  probe.style.height = value;
  contextEl.appendChild(probe);
  const px = probe.offsetHeight;
  probe.remove();
  return px;
}

function getTabPanelScrollOffset(tabNavEl) {
  const tabNav =
    tabNavEl || document.querySelector("main .page-tab-nav");
  if (!tabNav) return 0;

  const raw = getComputedStyle(tabNav)
    .getPropertyValue(TAB_PANEL_SCROLL_OFFSET_VAR)
    .trim();

  return parseCssLengthToPx(raw, tabNav);
}

function getScrollYForElement(el, extraOffset = 0) {
  const headerOffset = getHeaderOffset();
  const rect = el.getBoundingClientRect();
  return Math.max(0, rect.top + window.scrollY - headerOffset - extraOffset);
}

function getMaxScrollY() {
  if (typeof window === "undefined") return 0;
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
}

/** Document Y from layout flow (stable for sticky tab bars when panel height changes). */
function getElementDocumentTop(el) {
  if (!(el instanceof HTMLElement)) return 0;
  let top = 0;
  let node = el;
  while (node instanceof HTMLElement) {
    top += node.offsetTop;
    node =
      node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
  }
  return top;
}

function scrollToDocumentY(targetY) {
  if (!Number.isFinite(targetY)) return;
  const clampedY = Math.min(Math.max(0, targetY), getMaxScrollY());
  if (Math.abs(window.scrollY - clampedY) < 2) return;

  const html = document.documentElement;
  const body = document.body;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";

  window.scrollTo(0, clampedY);
  html.scrollTop = clampedY;
  body.scrollTop = clampedY;
  html.style.scrollBehavior = prevBehavior;
}

/** Stable scroll Y to align the PDB tab bar under the sticky header. */
export function measurePdbTabFlowAnchor(sectionRoot) {
  if (typeof window === "undefined" || !sectionRoot) return null;

  const tabNav = sectionRoot.querySelector(".page-tab-nav");
  const el = tabNav || sectionRoot;

  return Math.max(0, getElementDocumentTop(el) - getHeaderOffset());
}

/** True when the tab bar is already pinned under the site header. */
export function isPdbTabNavAligned(sectionRoot) {
  if (typeof window === "undefined" || !sectionRoot) return true;

  const tabNav = sectionRoot.querySelector(".page-tab-nav");
  if (!tabNav) return true;

  const headerOffset = getHeaderOffset();
  return Math.abs(tabNav.getBoundingClientRect().top - headerOffset) < 8;
}

/** @deprecated Use measurePdbTabFlowAnchor */
export function measurePdbTabScrollAnchor(sectionRoot) {
  return measurePdbTabFlowAnchor(sectionRoot);
}

function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

/** Tab-to-tab route changes (PDB variants, Partners ↔ Resellers). */
export function isTabSiblingRoute(prevPath, nextPath) {
  const prev = normalizePath(prevPath);
  const next = normalizePath(nextPath);

  if (prev.startsWith("/pdb/") && next.startsWith("/pdb/")) return true;

  if (isProductComponentPdbTabSiblingRoute(prev, next)) {
    return true;
  }

  if (prev.startsWith("/about/") && next.startsWith("/about/")) return true;

  return isPartnerTabSiblingRoute(prev, next);
}

/** Product/component PDB tab URL changes on the same page slug. */
export function isProductComponentPdbTabSiblingRoute(prevPath, nextPath) {
  const prev = normalizePath(prevPath);
  const next = normalizePath(nextPath);
  const prevParts = prev.split("/").filter(Boolean);
  const nextParts = next.split("/").filter(Boolean);
  const prevRoot = prevParts[0];
  const nextRoot = nextParts[0];
  const isProductOrComponent =
    (prevRoot === "products" || prevRoot === "component") &&
    prevRoot === nextRoot;

  if (
    isProductOrComponent &&
    prevParts.length >= 2 &&
    nextParts.length >= 2 &&
    prevParts[0] === nextParts[0] &&
    prevParts[1] === nextParts[1] &&
    (prevParts.length >= 3 || nextParts.length >= 3)
  ) {
    return true;
  }

  return false;
}

const PARTNER_TAB_PATHS = ["/partners/", "/resellers/"];

/** Partners tabs: /partners/ ↔ /resellers/ (ListingBanner + PageTabNav). */
export function isPartnerTabSiblingRoute(prevPath, nextPath) {
  const prev = normalizePath(prevPath);
  const next = normalizePath(nextPath);
  return PARTNER_TAB_PATHS.includes(prev) && PARTNER_TAB_PATHS.includes(next);
}

/**
 * @param {{ belowBanner?: boolean }} options
 * - belowBanner: scroll to main tab content (below banner + tab bar), not page top
 */
export function scrollPageStart({ belowBanner = false } = {}) {
  if (typeof window === "undefined") return;

  let targetY = 0;

  if (belowBanner) {
    const panel =
      document.getElementById(PAGE_TAB_PANEL_ID) ||
      document.querySelector(".pdb-section .pdb-section__panel");
    const tabNav = document.querySelector("main .page-tab-nav");
    const target = panel || tabNav?.nextElementSibling;

    if (!target) return;

    targetY = getScrollYForElement(target, getTabPanelScrollOffset(tabNav));
  }

  scrollToDocumentY(targetY);
}

/** Scroll the first PDB section panel top into view (below sticky tab bar). */
export function scrollActivePdbTabPanelFromPage() {
  if (typeof window === "undefined") return undefined;
  const section = document.querySelector("main .pdb-section");
  if (!section) return undefined;
  return scrollPdbTabPanelStartWithRetries(section, { force: true });
}

let pdbPanelScrollCleanup = null;

/**
 * Scroll so the top of `.pdb-section__panel` sits below the sticky header + tab bar.
 * @param {Element | null} sectionRoot
 * @param {{ force?: boolean }} [options]
 */
export function scrollPdbTabPanelStartWithRetries(sectionRoot, options = {}) {
  if (typeof window === "undefined" || !sectionRoot) return undefined;

  pdbPanelScrollCleanup?.();

  let cancelled = false;
  let lateId = 0;
  let lateId2 = 0;
  let frameId = 0;

  const cleanup = () => {
    cancelled = true;
    cancelAnimationFrame(frameId);
    window.clearTimeout(lateId);
    window.clearTimeout(lateId2);
    if (pdbPanelScrollCleanup === cleanup) {
      pdbPanelScrollCleanup = null;
    }
  };

  const run = () => {
    if (cancelled) return;
    scrollPdbTabPanelStart(sectionRoot, {
      threshold: options.force ? 0 : 12,
    });
  };

  pdbPanelScrollCleanup = cleanup;

  frameId = requestAnimationFrame(() => {
    requestAnimationFrame(run);
  });
  lateId = window.setTimeout(run, 120);
  lateId2 = window.setTimeout(run, 280);

  return cleanup;
}

/** @param {{ threshold?: number }} [options] */
export function scrollPdbTabPanelStart(sectionRoot, options = {}) {
  if (typeof window === "undefined" || !sectionRoot) return;

  const threshold = options.threshold ?? 0;
  const panel = sectionRoot.querySelector(".pdb-section__panel");
  const tabNav = sectionRoot.querySelector(".page-tab-nav");
  const target = panel || tabNav || sectionRoot;
  if (!target) return;

  const extraOffset =
    panel && tabNav
      ? tabNav.offsetHeight + getTabPanelScrollOffset(tabNav)
      : 0;
  const targetY = getScrollYForElement(target, extraOffset);
  const currentY = window.scrollY;

  if (Math.abs(currentY - targetY) <= threshold) return;

  const html = document.documentElement;
  const body = document.body;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";

  window.scrollTo(0, targetY);
  html.scrollTop = targetY;
  body.scrollTop = targetY;
  html.style.scrollBehavior = prevBehavior;
}
