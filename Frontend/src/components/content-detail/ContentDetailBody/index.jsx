import ContentDetailContainer from "../ContentDetailContainer";
import ActionButtons from "@/components/UI/ActionButton";
import {
  getContentDetailBlockHeadingTags,
  resolveContentDetailHeadingTag,
} from "../contentDetailHeadings";
import "./_content-detail-body.scss";

function getBlockTitle(block) {
  return block?.title ?? block?.heading ?? "";
}

function getBlockSubtitle(block) {
  return block?.subtitle ?? block?.subheading ?? block?.lead ?? "";
}

function isListBlock(block) {
  if (!block || typeof block === "string") return false;
  return (
    block.type === "list" ||
    (Array.isArray(block.items) && block.items.length > 0 && block.type !== "table")
  );
}

function getListType(block) {
  if (block.listType === "ordered" || block.ordered === true) {
    return "ordered";
  }
  return "unordered";
}

function isTableBlock(block) {
  if (!block || typeof block === "string") return false;
  return block.type === "table" && Array.isArray(block.rows) && block.rows.length > 0;
}

function isSectionBlock(block) {
  if (!block || typeof block === "string") return false;
  return block.type === "section" && Array.isArray(block.blocks ?? block.content);
}

function getTableHeaders(block) {
  return block.headers ?? block.columns ?? [];
}

function normalizeTableRow(row) {
  if (Array.isArray(row)) return row;
  if (Array.isArray(row?.cells)) return row.cells;
  if (row?.label != null || row?.value != null) {
    return [row.label ?? "", row.value ?? ""];
  }
  return [];
}

function pushHeadings(
  nodes,
  title,
  subtitle,
  keyPrefix,
  { titleTag = "h2", subtitleTag = "h3" } = {}
) {
  if (title) {
    const TitleTag = resolveContentDetailHeadingTag(titleTag, "h2");
    nodes.push(<TitleTag key={`${keyPrefix}-title`}>{title}</TitleTag>);
  }
  if (subtitle) {
    const SubtitleTag = resolveContentDetailHeadingTag(subtitleTag, "h3");
    nodes.push(<SubtitleTag key={`${keyPrefix}-subtitle`}>{subtitle}</SubtitleTag>);
  }
}

function pushList(nodes, block, keyPrefix) {
  const listType = getListType(block);
  const ListTag = listType === "ordered" ? "ol" : "ul";
  const items = block.items ?? [];

  if (!items.length) return;

  nodes.push(
    <ListTag key={`${keyPrefix}-list`}>
      {items.map((item, itemIndex) => (
        <li key={itemIndex}>{item}</li>
      ))}
    </ListTag>
  );
}

function pushTable(nodes, block, keyPrefix) {
  const headers = getTableHeaders(block);
  const rows = block.rows.map(normalizeTableRow).filter((row) => row.length > 0);
  const columnCount = Math.max(headers.length, ...rows.map((row) => row.length));

  if (!rows.length) return;

  nodes.push(
    <table key={`${keyPrefix}-table`} data-columns={String(Math.min(columnCount, 6))}>
      {headers.length > 0 ? (
        <thead>
          <tr>
            {headers.map((header, headerIndex) => (
              <th key={headerIndex} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
      ) : null}
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {Array.from({ length: columnCount }, (_, cellIndex) => (
              <td key={cellIndex} data-label={headers[cellIndex] ?? ""}>
                {row[cellIndex] ?? ""}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function collectBodyNodes(block, keyPrefix, sectionHeadings = {}) {
  const nodes = [];

  if (typeof block === "string") {
    if (block) nodes.push(<p key={`${keyPrefix}-p`}>{block}</p>);
    return nodes;
  }

  if (!block || typeof block !== "object") return nodes;

  if (isSectionBlock(block)) {
    pushHeadings(
      nodes,
      getBlockTitle(block),
      getBlockSubtitle(block),
      keyPrefix,
      getContentDetailBlockHeadingTags(block, sectionHeadings, {
        titleKey: "bodySection",
        subtitleKey: "bodySubtitle",
        titleFallback: "h2",
        subtitleFallback: "h3",
      })
    );
    (block.blocks ?? block.content ?? []).forEach((child, index) => {
      nodes.push(
        ...collectBodyNodes(child, `${keyPrefix}-${index}`, sectionHeadings)
      );
    });
    return nodes;
  }

  if (block.type === "paragraph" || (block.text && !block.items)) {
    const text = block.text ?? block.content;
    if (text) nodes.push(<p key={`${keyPrefix}-p`}>{text}</p>);
    return nodes;
  }

  if (isListBlock(block)) {
    pushHeadings(
      nodes,
      getBlockTitle(block),
      getBlockSubtitle(block),
      keyPrefix,
      getContentDetailBlockHeadingTags(block, sectionHeadings, {
        titleKey: "bodyBlock",
        subtitleKey: "bodyBlockSubtitle",
        titleFallback: "h3",
        subtitleFallback: "h4",
      })
    );
    pushList(nodes, block, keyPrefix);
    return nodes;
  }

  if (isTableBlock(block)) {
    pushHeadings(
      nodes,
      getBlockTitle(block),
      getBlockSubtitle(block),
      keyPrefix,
      getContentDetailBlockHeadingTags(block, sectionHeadings, {
        titleKey: "bodyBlock",
        subtitleKey: "bodyBlockSubtitle",
        titleFallback: "h3",
        subtitleFallback: "h4",
      })
    );
    pushTable(nodes, block, keyPrefix);
    return nodes;
  }

  return nodes;
}

function resolveSectionTitle(post) {
  if (typeof post === "string") return post;
  if (!post || typeof post !== "object") return "";
  return (
    post.heading ??
    post.bodyTitle ??
    post.title ??
    post.bodySection?.title ??
    ""
  );
}

function resolveSectionDesc(post) {
  if (!post || typeof post !== "object") return "";
  return post.bodyLead ?? post.desc ?? post.bodySection?.lead ?? "";
}

function buildIntroNodes(post, sectionHeadings = {}) {
  const nodes = [];
  const title = resolveSectionTitle(post);
  const desc = resolveSectionDesc(post);
  const headingTag = post?.bodyHeadingTag ?? sectionHeadings.body ?? "h2";
  const HeadingTag = resolveContentDetailHeadingTag(headingTag, "h2");

  if (title) {
    nodes.push(<HeadingTag key="intro-title">{title}</HeadingTag>);
  }

  if (desc) {
    nodes.push(<p key="intro-desc">{desc}</p>);
  }

  return nodes;
}

export default function ContentDetailBody({ post, sectionHeadings = {} }) {
  const body = Array.isArray(post?.body) ? post.body : [];
  const sectionTitle = resolveSectionTitle(post);
  const actions = post?.bodyActions ?? post?.bodySection?.actions ?? [];

  const introNodes = buildIntroNodes(post, sectionHeadings);
  const contentNodes = body.flatMap((block, index) =>
    collectBodyNodes(block, String(index), sectionHeadings)
  );
  const allNodes = [...introNodes, ...contentNodes];

  if (!allNodes.length && !actions.length) {
    return null;
  }

  return (
    <section
      className="content-detail-body"
      aria-label={sectionTitle || "Article content"}
    >
      <ContentDetailContainer>
        <div className="content-detail-body__content">
          {allNodes}
          {actions.length > 0 ? (
            <ActionButtons
              className="content-detail-body__actions"
              actions={actions}
            />
          ) : null}
        </div>
      </ContentDetailContainer>
    </section>
  );
}
