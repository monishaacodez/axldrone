import "./_content-detail-container.scss";

export default function ContentDetailContainer({
  children,
  className = "",
  as: Tag = "div",
}) {
  if (!children) return null;

  return (
    <Tag
      className={["container", "content-detail-container", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
