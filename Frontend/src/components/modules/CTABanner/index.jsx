import ActionButtons from "@/components/UI/ActionButton";
import { withInquiryQuoteTrigger } from "@/lib/inquiryQuoteModal";
import "./_ctabanner.scss";

export default function CTABanner({
  titleLine1 = "",
  titleLine2 = "",
  description = "",
  action = null,
}) {
  const hasTitle = Boolean(titleLine1?.trim() || titleLine2?.trim());
  const hasDesc = Boolean(description?.trim());
  const hasAction =
    action &&
    typeof action.text === "string" &&
    action.text.trim();

  if (!hasTitle && !hasDesc && !hasAction) return null;

  return (
    <section className="cta-banner">
      <div className="container cta-banner__inner">
        <div className="cta-banner__content">
          {hasTitle ? (
            <div className="cta-banner__title">
              {titleLine1?.trim() ? (
                <>
                  {titleLine1}
                  <br />
                </>
              ) : null}
              {titleLine2?.trim() || null}
            </div>
          ) : null}
          {hasDesc ? (
            <div className="cta-banner__description">{description}</div>
          ) : null}
        </div>
        {hasAction ? (
          <ActionButtons
            className="cta-banner__actions"
            actions={[withInquiryQuoteTrigger(action) ?? action]}
          />
        ) : null}
      </div>
    </section>
  );
}
