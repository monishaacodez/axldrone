import { Suspense } from "react";
import ProductBlockRenderer from "@/components/product/ProductBlockRenderer";
import LegacyPdbQueryRedirect from "@/components/pdb/LegacyPdbQueryRedirect";

/**
 * @param {{ view: Record<string, unknown> | null }} props
 */
export default function ComponentPageView({ view }) {
  if (!view) {
    return null;
  }

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];
  const pdbVariantSlug =
    typeof view.pdbVariantSlug === "string" ? view.pdbVariantSlug : "";

  return (
    <main className="component-page">
      {!pdbVariantSlug ? (
        <Suspense fallback={null}>
          <LegacyPdbQueryRedirect view={view} />
        </Suspense>
      ) : null}
      <ProductBlockRenderer
        blocks={blocks}
        theme="component"
        pdbVariantSlug={pdbVariantSlug}
      />
    </main>
  );
}
