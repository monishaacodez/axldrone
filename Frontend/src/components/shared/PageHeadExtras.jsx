import Script from "next/script";
import { parseExtraSeoHead } from "@/lib/extraSeoHead";

/**
 * Renders page-level custom CSS and manual SEO head markup from Strapi.
 *
 * @param {{ id: string, customCss?: string, extraSeoHead?: string }} props
 */
export default function PageHeadExtras({ id, customCss = "", extraSeoHead = "" }) {
  const css = typeof customCss === "string" ? customCss.trim() : "";
  const parsed = parseExtraSeoHead(extraSeoHead);

  return (
    <>
      {css ? (
        <style
          id={`custom-css-${id}`}
          dangerouslySetInnerHTML={{ __html: css }}
        />
      ) : null}
      {parsed.jsonLdScripts.map((json, index) => (
        <Script
          key={`extra-seo-ld-${id}-${index}`}
          id={`extra-seo-ld-${id}-${index}`}
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: json.replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
