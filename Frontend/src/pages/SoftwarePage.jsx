"use client";

import { useEffect } from "react";
import { useRouter } from "next/router";

/** Pre-CMS static snapshot (Strapi seed reference). */
export { SOFTWARE_PAGE_STATIC_BACKUP } from "@/lib/softwarePageStaticBackup";

/**
 * Legacy route `/SoftwarePage` — App Router serves `/software/[slug]`.
 */
export default function SoftwarePage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/software/software");
  }, [router]);
  return null;
}
