"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";

function isPageReady() {
  if (typeof document === "undefined") return false;
  if (document.querySelector(".site-page-loading")) return false;
  return Boolean(document.querySelector("main"));
}

/**
 * Client gate: hide footer until route content (`main`) is in the DOM.
 * Covers streaming/hydration races that CSS alone can miss for one frame.
 *
 * @param {{ children: React.ReactNode }} props
 */
export default function FooterGate({ children }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    setReady(false);

    const sync = () => setReady(isPageReady());
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [pathname]);

  if (!ready) return null;

  return children;
}
