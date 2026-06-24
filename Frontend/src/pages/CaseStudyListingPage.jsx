import ContentListing from "@/components/content-listing";
import { CASE_STUDY_DATA } from "@/constants/caseStudyListing.content";

export default function CaseStudyListingPage() {
  return (
    <main className="case-study-page">
      <ContentListing
        data={CASE_STUDY_DATA}
        detailBasePath="/case-studies"
        sliderNavId="case-study"
        bannerAriaLabel="Case studies listing header"
        sliderAriaLabel="Latest case studies"
        gridAriaLabel="Case study industry insights"
        readMoreLabel="Read Case Study"
        sliderDefaults={CASE_STUDY_DATA}
      />
    </main>
  );
}
