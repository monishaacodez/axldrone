import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { flattenStrapiComponent } from "./strapiDocument";

function pickText(obj, keys) {
	if (!obj || typeof obj !== "object") return "";
	for (const key of keys) {
		const v = obj?.[key];
		if (typeof v === "string" && v.trim()) return v.trim();
	}
	return "";
}

function slugify(value) {
	if (typeof value !== "string") return "";
	return value
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

function resolveFirstMedia(raw) {
	if (!raw) return null;
	if (Array.isArray(raw)) return raw[0] ?? null;
	return raw;
}

const EMPTY_BANNER = {
	heading: "",
	lead: "",
	year: "",
	highlight: { heading: "", body: "" },
};

function normalizeBanner(doc) {
	if (!doc || typeof doc !== "object") return EMPTY_BANNER;
	const heading = pickText(doc, [
		"BannerTitle",
		"bannerTitle",
		"title",
		"Title",
	]);
	const lead = pickText(doc, [
		"BannerDescription",
		"bannerDescription",
		"description",
		"Description",
	]);
	const year = pickText(doc, ["CardYear", "cardYear", "year", "Year"]);
	const highlightHeading = pickText(doc, [
		"CardTitle",
		"cardTitle",
		"highlightTitle",
	]);
	const highlightBody = pickText(doc, [
		"CardDescription",
		"cardDescription",
		"highlightDescription",
	]);
	return {
		heading,
		lead,
		year,
		highlight: { heading: highlightHeading, body: highlightBody },
	};
}

function normalizeDocImageBanner(doc) {
	if (!doc || typeof doc !== "object") return null;
	const raw = doc.imageBanner || doc.ImageBanner;
	const item = flattenStrapiComponent(resolveFirstMedia(raw));
	if (!item) return null;
	const image =
		resolveMediaUrl(item.Image || item.image) || "";
	if (!image) return null;
	const alt =
		pickText(item, ["ImageAlt", "imageAlt"]) ||
		resolveMediaAlt(item.Image || item.image) ||
		"";
	return { image, alt };
}

function normalizeGlobalPresence(raw) {
	const m = flattenStrapiComponent(raw);
	if (!m) return null;
	const title = pickText(m, ["Title", "title"]);
	const description = pickText(m, ["Description", "description"]);
	if (!title && !description) return null;
	return {
		heading: { title, description },
	};
}

function normalizeStatusCounter(raw) {
	const m = flattenStrapiComponent(raw);
	if (!m) return null;
	const itemsRaw = Array.isArray(m.Items || m.items) ? m.Items || m.items : [];
	const stats = itemsRaw
		.map((row) => {
			const r = flattenStrapiComponent(row) || row;
			if (!r) return null;
			const label = pickText(r, ["label", "Label"]);
			const value = pickText(r, ["value", "Value"]);
			if (!label && !value) return null;
			return { label, value };
		})
		.filter(Boolean);
	if (!stats.length) return null;
	return { stats };
}

function normalizeOurStory(raw) {
	const m = flattenStrapiComponent(raw);
	if (!m) return null;
	const label = pickText(m, ["label", "Label"]);
	const heading = pickText(m, ["title", "Title"]);
	const intro = pickText(m, ["Description", "description"]);
	const storiesRaw = Array.isArray(m.Stories || m.stories)
		? m.Stories || m.stories
		: [];
	const firstStory = flattenStrapiComponent(storiesRaw[0]);
	let bottom = null;
	if (firstStory) {
		const src =
			resolveMediaUrl(firstStory.Image || firstStory.image) || "";
		const alt =
			pickText(firstStory, ["ImageAlt", "imageAlt"]) ||
			resolveMediaAlt(firstStory.Image || firstStory.image) ||
			"";
		const description = pickText(firstStory, [
			"Description",
			"description",
		]);
		const paragraphs = description
			? description.split(/\n\n+/).map((p) => p.trim()).filter(Boolean)
			: [];
		if (src || paragraphs.length) {
			bottom = {
				image: src ? { src, alt } : undefined,
				paragraphIds: paragraphs.map((_, i) => `story-p-${i}`),
				paragraphs,
			};
		}
	}
	if (!label && !heading && !intro && !bottom) return null;
	return {
		label,
		top: {
			heading,
			highlightText: m.highlightTitle,
			intro,
		},
		bottom,
	};
}

function normalizeStackedCards(raw) {
	const m = flattenStrapiComponent(raw);
	if (!m) return null;
	const title = pickText(m, ["Title", "title"]);
	const description = pickText(m, ["Description", "description"]);
	const cardsRaw = Array.isArray(m.Cards || m.cards) ? m.Cards || m.cards : [];
	const cards = cardsRaw
		.map((row, index) => {
			const r = flattenStrapiComponent(row) || row;
			if (!r) return null;
			const cardHeading = pickText(r, ["CardTitle", "cardTitle", "title"]);
			const body = pickText(r, [
				"CardDescription",
				"cardDescription",
				"description",
			]);
			const src =
				resolveMediaUrl(r.CardImage || r.cardImage || r.Image || r.image) ||
				"";
			const alt =
				pickText(r, ["CardImageAlt", "cardImageAlt", "imageAlt"]) ||
				resolveMediaAlt(r.CardImage || r.cardImage || r.Image || r.image) ||
				"";
			if (!cardHeading && !body && !src) return null;
			const id =
				slugify(cardHeading) || r.id || r.documentId || `card-${index}`;
			return {
				id: String(id),
				heading: cardHeading,
				body,
				image: { src, alt },
			};
		})
		.filter(Boolean);
	if (!cards.length && !title && !description) return null;
	return {
		headingBlock:
			title || description
				? {
						align: "left",
						items: [{ heading: title, desc: description }],
					}
				: null,
		cards,
	};
}

function normalizeThreeColumnGrid(raw) {
	const m = flattenStrapiComponent(raw);
	if (!m) return null;
	const title = pickText(m, ["Title", "title"]);
	const description = pickText(m, ["Description", "description"]);
	const gridRaw = Array.isArray(m.GridCards || m.gridCards)
		? m.GridCards || m.gridCards
		: [];
	const cards = gridRaw
		.map((row, index) => {
			const r = flattenStrapiComponent(row) || row;
			if (!r) return null;
			const largeTitle = pickText(r, ["CardTitle", "cardTitle", "title"]);
			const place = pickText(r, [
				"CardLocation",
				"cardLocation",
				"location",
			]);
			const cardDescription = pickText(r, [
				"CardDescription",
				"cardDescription",
				"description",
			]);
			const image =
				resolveMediaUrl(r.CardImage || r.cardImage || r.Image || r.image) ||
				"";
			if (!largeTitle && !place && !cardDescription && !image) return null;
			const id = r.id ?? r.documentId ?? `grid-${index}`;
			return {
				id,
				image,
				largeTitle,
				place,
				description: cardDescription,
				link: "#",
			};
		})
		.filter(Boolean);
	if (!cards.length && !title && !description) return null;
	return {
		headingBlock:
			title || description
				? {
						align: "center",
						items: [{ heading: title, desc: description }],
					}
				: null,
		cards,
	};
}

function normalizeBlock(block) {
	const type = block?.__component;
	if (!type) return null;
	switch (type) {
		case "about.global-presence":
			return { type, data: normalizeGlobalPresence(block) };
		case "about.status-counter":
			return { type, data: normalizeStatusCounter(block) };
		case "about.our-story":
			return { type, data: normalizeOurStory(block) };
		case "about.stacked-cards":
			return { type, data: normalizeStackedCards(block) };
		case "about.three-column-grid":
			return { type, data: normalizeThreeColumnGrid(block) };
		case "shared.content-html":
			return {
				type,
				data:
					typeof block.htmlData === "string" ? block.htmlData.trim() : "",
			};
		default:
			return null;
	}
}

/**
 * @param {Record<string, unknown>} doc
 */
export function normalizeAboutData(doc) {
	if (!doc || typeof doc !== "object") {
		return {
			slug: "",
			banner: EMPTY_BANNER,
			imageBanner: null,
			blocks: [],
			customCss: "",
			customComponents: "",
			seo: null,
		};
	}

	const findBlock = (componentName) =>
		doc.Blocks?.find((block) => block?.__component === componentName);

	const customComponents = findBlock("shared.content-html")?.htmlData || "";

	const blocksRaw = Array.isArray(doc.Blocks) ? doc.Blocks : [];
	const blocks = blocksRaw.map(normalizeBlock).filter((block) => block?.data);

	return {
		slug: pickText(doc, ["slug", "Slug"]),
		banner: normalizeBanner(doc),
		imageBanner: normalizeDocImageBanner(doc),
		blocks,
		customComponents,
		seo: doc.seo ?? null,
		...extractPageHeadFields(doc),
	};
}
