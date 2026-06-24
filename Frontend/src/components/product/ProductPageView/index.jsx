import { Suspense } from "react";
import ProductBlockRenderer from "@/components/product/ProductBlockRenderer";
import LegacyPdbQueryRedirect from "@/components/pdb/LegacyPdbQueryRedirect";

/**
 * @param {{ view: Record<string, unknown> | null }} props
 */
export default function ProductPageView({ view }) {
  if (!view) {
    return null;
  }

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];
  const pdbVariantSlug =
    typeof view.pdbVariantSlug === "string" ? view.pdbVariantSlug : "";

  return (
    <main className="product-page">
      {!pdbVariantSlug ? (
        <Suspense fallback={null}>
          <LegacyPdbQueryRedirect view={view} />
        </Suspense>
      ) : null}
      <ProductBlockRenderer
        blocks={blocks}
        theme="product"
        pdbVariantSlug={pdbVariantSlug}
      />
    </main>
  );
}
