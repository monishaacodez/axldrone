"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import PageTabNav from "@/components/component/PageTabNav";
import ProductBlockRenderer from "@/components/product/ProductBlockRenderer";
import {
  pdbTabPathHref,
  resolvePdbUrlState,
} from "@/lib/pdb/pdbUrl";
import { scrollPdbTabPanelStartWithRetries } from "@/utils/scrollPageStart";
import "./_pdb-section.scss";

const PDB_TAB_NAV_ID = "pdb-product-tabs";
const DEFAULT_PDB_ARIA_LABEL = "PDB product line";

/**
 * Tabbed PDB block.
 * Each tab is a real route link (SEO-friendly): /products/{slug}/{tab}/ or /component/{slug}/{tab}/.
 *
 * @param {object} props
 * @param {Array<{ id: string, label: string, blocks?: unknown[] }>} [props.variants]
 * @param {string} [props.initialVariantSlug]
 * @param {'product' | 'component'} [props.theme]
 * @param {typeof ProductBlockRenderer} [props.BlockRenderer]
 * @param {(variantSlug: string) => string | null} [props.buildTabHref]
 * @param {(pathname: string, variants: Array<{ id?: string }>) => { activeSlug: string, pageBase: string }} [props.resolveTabState]
 * @param {string} [props.ariaLabel]
 * @param {string} [props.tabNavId]
 * @param {string} [props.panelScrollOffset]
 * @param {boolean} [props.instantTabSwitch] — client-side tab switch (default). Partners use link navigation.
 */
export default function PdbSection({
  variants = [],
  initialVariantSlug = "",
  theme = "product",
  BlockRenderer = ProductBlockRenderer,
  buildTabHref,
  resolveTabState,
  ariaLabel = DEFAULT_PDB_ARIA_LABEL,
  tabNavId = PDB_TAB_NAV_ID,
  panelScrollOffset,
  instantTabSwitch = true,
}) {
  const variantList = Array.isArray(variants) ? variants : [];
  const pathname = usePathname();
  const router = useRouter();
  const sectionRef = useRef(null);
  const [pendingSlug, setPendingSlug] = useState(null);
  const prevPanelSlugRef = useRef("");
  const isFirstPanelEffectRef = useRef(true);

  const { pageBase, activeSlug: slugFromPath } = useMemo(() => {
    if (resolveTabState) {
      return resolveTabState(pathname, variantList);
    }
    return resolvePdbUrlState(pathname, variantList);
  }, [pathname, variantList, resolveTabState]);

  const resolvedInitialSlug = useMemo(() => {
    if (slugFromPath) return slugFromPath;
    if (initialVariantSlug) return initialVariantSlug;
    return variantList[0]?.id || "";
  }, [slugFromPath, initialVariantSlug, variantList]);

  const tabActiveSlug = pendingSlug ?? slugFromPath ?? resolvedInitialSlug;
  const panelSlug = slugFromPath || resolvedInitialSlug;

  const tabActiveIndex = useMemo(() => {
    if (!tabActiveSlug) return 0;
    const index = variantList.findIndex((item) => item.id === tabActiveSlug);
    return index >= 0 ? index : 0;
  }, [variantList, tabActiveSlug]);

  const panelIndex = useMemo(() => {
    if (!panelSlug) return 0;
    const index = variantList.findIndex((item) => item.id === panelSlug);
    return index >= 0 ? index : 0;
  }, [variantList, panelSlug]);

  useEffect(() => {
    if (!instantTabSwitch) return;
    if (pendingSlug && slugFromPath === pendingSlug) {
      setPendingSlug(null);
    }
  }, [slugFromPath, pendingSlug, instantTabSwitch]);

  const scrollToPanelTop = useCallback(() => {
    if (!instantTabSwitch) return undefined;
    return scrollPdbTabPanelStartWithRetries(sectionRef.current, { force: true });
  }, [instantTabSwitch]);

  useLayoutEffect(() => {
    if (!instantTabSwitch) return undefined;

    const isInitialMount = isFirstPanelEffectRef.current;
    if (isInitialMount) {
      isFirstPanelEffectRef.current = false;
      prevPanelSlugRef.current = panelSlug;
      if (slugFromPath) {
        return scrollToPanelTop();
      }
      return undefined;
    }

    if (prevPanelSlugRef.current === panelSlug) {
      return undefined;
    }
    prevPanelSlugRef.current = panelSlug;
    return scrollToPanelTop();
  }, [panelSlug, slugFromPath, scrollToPanelTop, instantTabSwitch]);

  const handleTabLinkClick = useCallback(
    (event, tab) => {
      if (!instantTabSwitch) return;

      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      const nextSlug = tab?.id;
      const href = tab?.href;
      if (!nextSlug || !href || nextSlug === tabActiveSlug) return;

      event.preventDefault();
      setPendingSlug(nextSlug);

      startTransition(() => {
        router.push(href, { scroll: false });
      });
    },
    [tabActiveSlug, router, instantTabSwitch],
  );

  const tabHref = useMemo(() => {
    if (buildTabHref) {
      return (id) => buildTabHref(id) || "/";
    }
    return (id) => pdbTabPathHref(pageBase, id);
  }, [buildTabHref, pageBase]);

  const tabs = useMemo(
    () =>
      variantList.map((item) => ({
        id: item.id,
        label: item.label,
        href: tabHref(item.id),
      })),
    [variantList, tabHref],
  );

  const tabActiveVariant = variantList[tabActiveIndex];
  const panelVariant = variantList[panelIndex];
  if (!tabActiveVariant || !panelVariant) return null;

  const panelBlocks = Array.isArray(panelVariant.blocks)
    ? panelVariant.blocks
    : [];

  const panelId = `${tabNavId}-panel`;
  const pdbTabSlugs = variantList.map((item) => item.id).filter(Boolean).join(",");

  return (
    <section
      ref={sectionRef}
      className="pdb-section"
      aria-label={ariaLabel}
    >
      {tabs.length > 0 ? (
        <PageTabNav
          id={tabNavId}
          panelId={panelId}
          tabs={tabs}
          activeIndex={tabActiveIndex}
          activeId={tabActiveVariant.id}
          ariaLabel={ariaLabel}
          panelScrollOffset={panelScrollOffset}
          onTabLinkClick={instantTabSwitch ? handleTabLinkClick : undefined}
        />
      ) : null}

      <div
        className="pdb-section__panel"
        role="tabpanel"
        id={panelId}
        aria-labelledby={`${tabNavId}-${tabActiveVariant.id}-tab`}
      >
        <BlockRenderer
          key={panelVariant.id}
          blocks={panelBlocks}
          theme={theme}
          keyPrefix={`pdb-${panelVariant.id}`}
          nestedPdb
        />
      </div>
    </section>
  );
}
