import Image from "next/image";
import ActionButtons from "@/components/UI/ActionButton";
import "./_ctaoneviewbrochure.scss";

const DEFAULT_BROCHURE_SRC = "/images/comp/book.png";

/** Brochure CTA: orange border + optional file-download — never arrow-btn-blk. */
function normalizeBrochureAction(action) {
  if (!action || typeof action !== "object") return null;

  const text = typeof action.text === "string" ? action.text.trim() : "";
  if (!text) return null;

  const link = typeof action.link === "string" ? action.link.trim() : "";
  const hasDownload =
    action.download === true || typeof action.download === "string";

  const variantParts = (action.variant || "orange-border")
    .trim()
    .split(/\s+/)
    .filter(
      (className) =>
        className && className !== "arrow-btn-blk" && className !== "arrow-btn",
    );

  if (!variantParts.includes("orange-border")) {
    variantParts.unshift("orange-border");
  }
  if (hasDownload && !variantParts.includes("file-download")) {
    variantParts.push("file-download");
  }

  return {
    ...action,
    type: action.type || "border-btn",
    text,
    link,
    variant: variantParts.join(" "),
  };
}

function normalizeBrochureActions(actions) {
  return (Array.isArray(actions) ? actions : [])
    .map(normalizeBrochureAction)
    .filter(Boolean);
}

export default function CTAOneViewBrochure({
  headingId = "cta-oneview-heading",

  title = "Learn More About axl OneView?",

  brochureSrc = DEFAULT_BROCHURE_SRC,
  brochureAlt = "axl brochure",

  actions,

  // Backward compatible single button props
  brochurePdfHref,
  brochureDownloadFilename,
  downloadButtonText = "Download Brochure",
}) {
  const buttonActions = normalizeBrochureActions(
    actions ||
      (brochurePdfHref
        ? [
            {
              type: "border-btn",
              text: downloadButtonText,
              link: brochurePdfHref,
              variant: "orange-border file-download",
              download: brochureDownloadFilename,
            },
          ]
        : []),
  );

  return (
    <section className="cta-oneview" aria-labelledby={headingId}>
      <div className="container cta-oneview__inner">
        <div className="cta-oneview__visual">
          <figure className="cta-oneview__figure">
            <Image
              className="cta-oneview__img"
              src={brochureSrc}
              alt={brochureAlt}
              width={170}
              height={229}
              sizes="(max-width: 767px) 120px, 170px"
            />
          </figure>
        </div>

        <div className="cta-oneview__content">
          <h2 id={headingId} className="cta-oneview__heading">
            {title}
          </h2>

          {buttonActions.length > 0 && (
            <ActionButtons
              className="cta-oneview__actions"
              actions={buttonActions}
            />
          )}
        </div>
      </div>
    </section>
  );
}
