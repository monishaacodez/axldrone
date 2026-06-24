import ContentDetailContainer from "@/components/content-detail/ContentDetailContainer";
import MarkdownContent from "@/components/shared/MarkdownContent";
import "@/components/content-detail/ContentDetailBody/_content-detail-body.scss";

export default function ContentHtmlSection({
  content,
  ariaLabel = "Page content",
  className = "",
}) {
  const trimmed = typeof content === "string" ? content.trim() : "";
  if (!trimmed) return null;

  return (
    <section
      className={["content-detail-body", className].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
    >
      <ContentDetailContainer>
        <div className="content-detail-body__content">
          <MarkdownContent content={trimmed} />
        </div>
      </ContentDetailContainer>
    </section>
  );
}
