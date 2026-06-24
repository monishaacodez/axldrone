"use client";

import { useMemo } from "react";
import PdbSection from "@/components/pdb/PdbSection";
import CTABanner from "@/components/modules/CTABanner";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import {
  isValidPdbVariantSlug,
  PDB_DEFAULT_SLUG,
} from "@/constants/pdb-variants";
import { buildPdbSectionStaticDefaults } from "@/lib/pdb/buildPdbStaticDefaults";

export default function PDBPage({ variantSlug }) {
  const resolvedSlug = isValidPdbVariantSlug(variantSlug)
    ? variantSlug
    : PDB_DEFAULT_SLUG;

  const pdbSection = useMemo(() => buildPdbSectionStaticDefaults(), []);

  const industryLogos = [
    { src: "/images/home/logos8.svg", alt: "industry 1" },
    { src: "/images/home/logos9.svg", alt: "industry 2" },
    { src: "/images/home/logos10.svg", alt: "industry 3" },
    { src: "/images/home/logos11.svg", alt: "industry 4" },
    { src: "/images/home/logos12.svg", alt: "industry 5" },
    { src: "/images/home/logos13.svg", alt: "industry 6" },
  ];

  return (
    <main className="product-detail-page">
      <PdbSection {...pdbSection} initialVariantSlug={resolvedSlug} theme="component" />
      <CTABanner />
      <LogoSliderHeading
        showHeading={false}
        logos={industryLogos}
        className="industry-slider"
      />
    </main>
  );
}
