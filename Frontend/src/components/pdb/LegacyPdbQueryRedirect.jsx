"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { findPdbVariantSlugsOnView } from "@/lib/pdb/pdbUrl";

/**
 * Redirects legacy `?pdb=tab-slug` to path-based PDB tab URLs.
 * @param {{ view: Record<string, unknown>, activeTab?: string }} props
 */
export default function LegacyPdbQueryRedirect({ view, activeTab = "" }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (activeTab) return;
    const legacy = searchParams.get("pdb")?.trim();
    if (!legacy) return;
    const allowed = findPdbVariantSlugsOnView(view);
    if (!allowed.includes(legacy)) return;
    const base = pathname.endsWith("/") ? pathname : `${pathname}/`;
    router.replace(`${base}${legacy}/`);
  }, [activeTab, pathname, router, searchParams, view]);

  return null;
}
