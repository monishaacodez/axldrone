import AboutBanner from "./AboutBanner";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import ImageBanner from "@/components/component/ImageBanner";
import GlobalPresenceMap from "./GlobalPresenceMap";
import StatsCounterGrid from "./StatsCounterGrid";
import OurStory from "./OurStory";
import StackedCards from "./StackedCards";
import ThreeColumnGrid from "@/components/industry/ThreeColumnGrid";

export default function AboutPageView({ view }) {
	if (!view || typeof view !== "object") return null;

	const blocks = Array.isArray(view.blocks) ? view.blocks : [];

	return (
		<main className="about-page">
			<AboutBanner data={view.banner} ariaLabel="About page header" />
			{view.imageBanner?.image ? (
				<ImageBanner
					noContainer
					parallax
					data={{
						image: view.imageBanner.image,
						alt: view.imageBanner.alt || "",
					}}
				/>
			) : null}
			{blocks.map((block, index) => {
				switch (block.type) {
					case "about.global-presence":
						return block.data ? (
							<GlobalPresenceMap
								key={`${block.type}-${index}`}
								data={block.data}
							/>
						) : null;
					case "about.status-counter":
						return block.data?.stats?.length ? (
							<StatsCounterGrid
								key={`${block.type}-${index}`}
								stats={block.data.stats}
							/>
						) : null;
					case "about.our-story":
						return block.data ? (
							<OurStory
								key={`${block.type}-${index}`}
								data={block.data}
							/>
						) : null;
					case "about.stacked-cards":
						return block.data?.cards?.length ? (
							<StackedCards
								key={`${block.type}-${index}`}
								data={block.data}
							/>
						) : null;
					case "about.three-column-grid":
						return block.data?.cards?.length ? (
							<ThreeColumnGrid
								key={`${block.type}-${index}`}
								data={block.data}
							/>
						) : null;
					case "shared.content-html":
						return (
							<ContentHtmlSection
								key={`${block.type}-${index}`}
								content={block.data}
								ariaLabel="About page content"
							/>
						);
					default:
						return null;
				}
			})}
		</main>
	);
}
