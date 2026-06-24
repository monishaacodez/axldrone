import CareerBanner from "@/components/career/CareerBanner";
import JobDetailCard from "@/components/career/JobDetailCard";

export default function CareerDetail({ job = null, slug = "" }) {
  if (!job) {
    return null;
  }

  const showBannerButton =
    Boolean(job.showBannerButton) && Boolean(job.bannerButtonText?.trim());
  const hasBanner =
    Boolean(job.title) ||
    Boolean(job.bannerDescription?.trim()) ||
    showBannerButton;

  return (
    <main>
      {hasBanner ? (
        <CareerBanner
          title={job.title}
          desc={job.bannerDescription || ""}
          imageEnabled={false}
          ctaText={showBannerButton ? job.bannerButtonText : ""}
          ctaLink={showBannerButton ? job.bannerBackLink : ""}
          ctaClass="back-link"
        />
      ) : null}
      <div className="container">
        <JobDetailCard job={job} jobSlug={slug} />
      </div>
    </main>
  );
}
