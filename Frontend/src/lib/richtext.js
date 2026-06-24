function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function walkChildrenToPlain(children) {
  if (!children || !Array.isArray(children)) return "";
  return children
    .map((node) => {
      if (!node) return "";
      if (node.type === "text") return node.text || "";
      if (node.children) return walkChildrenToPlain(node.children);
      return "";
    })
    .join("");
}

function walkChildrenToHtml(children) {
  if (!children || !Array.isArray(children)) return "";
  return children
    .map((node) => {
      if (!node) return "";
      if (node.type === "text") {
        let t = escapeHtml(node.text || "");
        if (node.bold) t = `<strong>${t}</strong>`;
        if (node.italic) t = `<em>${t}</em>`;
        if (node.underline) t = `<u>${t}</u>`;
        return t;
      }
      if (node.type === "link" && node.url) {
        const inner = walkChildrenToHtml(node.children);
        return `<a href="${escapeHtml(node.url)}">${inner}</a>`;
      }
      if (node.children) return walkChildrenToHtml(node.children);
      return "";
    })
    .join("");
}

/**
 * Split plain textarea / markdown strings into display paragraphs (preserves CMS line breaks).
 * @param {unknown} value
 * @returns {string[]}
 */
export function splitPlainTextParagraphs(value) {
  if (value == null || value === "") return [];
  if (typeof value !== "string") return [];
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Paragraph strings from Strapi `text`, `richtext` markdown, or blocks JSON.
 * @param {unknown} value
 * @returns {string[]}
 */
export function strapiRichTextToParagraphs(value) {
  if (value == null || value === "") return [];
  if (typeof value === "string") return splitPlainTextParagraphs(value);
  if (!Array.isArray(value)) return [];

  return value
    .map((block) => {
      if (!block) return "";
      if (block.type === "paragraph" || block.type === "heading") {
        return walkChildrenToPlain(block.children).trim();
      }
      if (block.type === "list") {
        return (block.children || [])
          .map((li) => walkChildrenToPlain(li?.children).trim())
          .filter(Boolean)
          .join(" ");
      }
      if (block.children) return walkChildrenToPlain(block.children).trim();
      return "";
    })
    .filter(Boolean);
}

export function strapiRichTextToPlain(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value
      .map((block) => {
        if (!block) return "";
        if (block.type === "paragraph" || block.type === "heading") {
          return walkChildrenToPlain(block.children);
        }
        if (block.type === "list") {
          return (block.children || [])
            .map((li) => walkChildrenToPlain(li?.children))
            .join(" ");
        }
        if (block.children) return walkChildrenToPlain(block.children);
        return "";
      })
      .join(" ")
      .trim();
  }
  return "";
}

export function strapiRichTextToHtml(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (!Array.isArray(value)) return "";
  return value
    .map((block) => {
      if (!block) return "";
      if (block.type === "paragraph") {
        const inner = walkChildrenToHtml(block.children);
        return `<p>${inner}</p>`;
      }
      if (block.type === "heading") {
        const level = block.level || 2;
        const tag = `h${Math.min(6, Math.max(1, level))}`;
        const inner = walkChildrenToHtml(block.children);
        return `<${tag}>${inner}</${tag}>`;
      }
      if (block.type === "list") {
        const tag = block.format === "ordered" ? "ol" : "ul";
        const items = (block.children || [])
          .map((li) => {
            const inner = walkChildrenToHtml(li?.children);
            return `<li>${inner}</li>`;
          })
          .join("");
        return `<${tag}>${items}</${tag}>`;
      }
      if (block.children) return `<p>${walkChildrenToHtml(block.children)}</p>`;
      return "";
    })
    .join("");
}
