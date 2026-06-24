import Image from "next/image";
import { Fragment } from "react";
import ActionButtons from "../../UI/ActionButton";

function newsCardActions(button, link) {
  if (button && typeof button.text === "string" && button.text.trim()) {
    const action = {
      type: button.type || "link",
      text: button.text.trim(),
      link: typeof button.link === "string" ? button.link.trim() : "",
      openInNewTab: Boolean(button.openInNewTab),
    };
    if (action.type === "border-btn") {
      action.variant = "white-border";
    }
    return [action];
  }
  return [];
}

export default function NewsCard({ title, desc, image, highlight, imageAlt, button }) {
  if (!image) return null;

  const getHighlightedText = (text, hl) => {
    if (!text) return null;
    if (!hl) return text;

    const parts = text.split(hl);

    return parts.map((part, i) => (
      <Fragment key={i}>
        {part}
        {i < parts.length - 1 ? (
          <>
            {" "}
            <span className="highlight">{hl}</span>
            {" "}
          </>
        ) : null}
      </Fragment>
    ));
  };

  const alt =
    typeof imageAlt === "string" && imageAlt.trim() ? imageAlt.trim() : "";

  const actions = newsCardActions(button);

  return (
    <div className="news-card">
      <div className="news-card-inner">
        <div className="news-image">
          <Image src={image} alt={alt} width={705} height={470} />
        </div>
        <div className="news-content">
          {title ? <h3 className="news-title">{title}</h3> : null}
          {desc ? (
            <p className="news-desc">{getHighlightedText(desc, highlight)}</p>
          ) : null}
          {actions.length > 0 ? (
            <ActionButtons className=" news-btn-blk" actions={actions} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
