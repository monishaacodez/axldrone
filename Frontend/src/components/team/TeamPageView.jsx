import CTABanner from "@/components/modules/CTABanner";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import TeamBanner from "./TeamBanner";
import TeamSection from "./TeamSection";
import TeamStrip from "./TeamStrip";

export default function TeamPageView({ view }) {
	if (!view || typeof view !== "object") return null;

	const blocks = Array.isArray(view.blocks) ? view.blocks : [];
	const banner = view.banner ?? {};

	return (
		<main>
			<TeamBanner
				title={banner.title}
				subtitle={banner.subtitle}
				image={banner.image}
				imageAlt={banner.imageAlt}
			/>
			{blocks.map((block, index) => {
				switch (block.type) {
					case "team.main-team-members":
					case "team.team-members":
						return block.data?.members?.length ? (
							<TeamSection
								key={`${block.type}-${index}`}
							    members={block.data.members}
                                isMainTeam={block.type === "team.main-team-members" }
			
							/>
						) : null;
					case "team.team-strip":
						return block.data?.logo || block.data?.text ? (
							<TeamStrip
								key={`${block.type}-${index}`}
								logo={block.data.logo}
								text={block.data.text}
							/>
						) : null;
					case "product.cta-banner-block":
						return block.data ? (
							<CTABanner
								key={`${block.type}-${index}`}
								titleLine1={block.data.titleLine1}
								titleLine2={block.data.titleLine2}
								description={block.data.description}
								action={block.data.button}
							/>
						) : null;
					case "shared.content-html":
						return (
							<ContentHtmlSection
								key={`${block.type}-${index}`}
								content={block.data}
								ariaLabel="Team page content"
							/>
						);
					default:
						return null;
				}
			})}
		</main>
	);
}
