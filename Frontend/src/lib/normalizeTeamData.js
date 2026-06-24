import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { normalizeCtaBanner } from "./normalizeProduct";
import { flattenStrapiComponent } from "./strapiDocument";

const DEFAULT_LINKEDIN_URL = "https://in.linkedin.com/company/axldrone";

function pickText(obj, keys) {
	if (!obj || typeof obj !== "object") return "";
	for (const key of keys) {
		const v = obj?.[key];
		if (typeof v === "string" && v.trim()) return v.trim();
	}
	return "";
}

function resolveLinkedInUrl(raw) {
	const value = typeof raw === "string" ? raw.trim() : "";
	if (/^https?:\/\//i.test(value)) return value;
	return value ? value : DEFAULT_LINKEDIN_URL;
}

const EMPTY_BANNER = {
	title: "",
	subtitle: "",
	image: "",
	imageAlt: "",
};

function normalizeBanner(doc) {
	if (!doc || typeof doc !== "object") return EMPTY_BANNER;
	const title = pickText(doc, [
		"BannerTitle",
		"bannerTitle",
		"title",
		"Title",
	]);
	const subtitle = pickText(doc, [
		"BannerDescription",
		"bannerDescription",
		"description",
		"Description",
	]);
	const bannerImage = doc.BannerImage || doc.bannerImage;
	const image = resolveMediaUrl(bannerImage) || "";
	const imageAlt =
		pickText(doc, [
			"BannerImageAlt",
			"bannerImageAlt",
			"imageAlt",
			"ImageAlt",
		]) ||
		resolveMediaAlt(bannerImage) ||
		"";
	return { title, subtitle, image, imageAlt };
}

function normalizeMember(row) {
	const r = flattenStrapiComponent(row) || row;
	if (!r) return null;
	const name = pickText(r, ["name", "Name"]);
	const role = pickText(r, ["position", "Position", "role", "Role"]);
	const image = resolveMediaUrl(r.image || r.Image) || "";
	const linkedinUrl = resolveLinkedInUrl(r.LinkedInUrl);
	if (!name && !role && !image) return null;
	return { name, role, image, linkedinUrl };
}

function normalizeMembersBlock(raw) {
	const m = flattenStrapiComponent(raw);
	if (!m) return null;
	const membersRaw = Array.isArray(m.Members || m.members)
		? m.Members || m.members
		: [];
	const members = membersRaw.map(normalizeMember).filter(Boolean);
	if (!members.length) return null;
	return { members };
}

function normalizeTeamStrip(raw) {
	const m = flattenStrapiComponent(raw);
	if (!m) return null;
	const text = pickText(m, [
		"ImageDescription",
		"imageDescription",
		"description",
		"Description",
	]);
	const logo = resolveMediaUrl(m.Image || m.image) || "";
	if (!text && !logo) return null;
	return { logo, text };
}

function normalizeBlock(block) {
	const type = block?.__component;
	if (!type) return null;
	switch (type) {
		case "team.main-team-members":
		case "team.team-members":
			return { type, data: normalizeMembersBlock(block) };
		case "team.team-strip":
			return { type, data: normalizeTeamStrip(block) };
		case "product.cta-banner-block":
			return { type, data: normalizeCtaBanner(block) };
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
export function normalizeTeamData(doc) {
	if (!doc || typeof doc !== "object") {
		return {
			banner: EMPTY_BANNER,
			blocks: [],
			customCss: "",
			customComponents: "",
		};
	}

	const findBlock = (componentName) =>
		doc.Blocks?.find((block) => block?.__component === componentName);

	const customComponents = findBlock("shared.content-html")?.htmlData || "";

	const blocksRaw = Array.isArray(doc.Blocks) ? doc.Blocks : [];
	const blocks = blocksRaw.map(normalizeBlock).filter((block) => block?.data);

	return {
		banner: normalizeBanner(doc),
		blocks,
		customComponents,
		seo: doc.seo ?? null,
		...extractPageHeadFields(doc),
	};
}
