import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import "./_markdown-content.scss";

export default function MarkdownContent({
	content,
	className = "markdown-content",
}) {
	const trimmed = typeof content === "string" ? content.trim() : "";
	if (!trimmed) return null;

	const resolvedClassName =
		typeof className === "string" ? className.trim() : "markdown-content";

	return (
			<ReactMarkdown
				remarkPlugins={[remarkGfm]}
				rehypePlugins={[rehypeRaw, rehypeSanitize]}
			>
				{trimmed}
			</ReactMarkdown>
	);
}
