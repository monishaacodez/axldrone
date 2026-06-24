"use client";

import { useCallback, useState } from "react";
import CommonForm from "../../forms/CommonForm";
import { submitCareerApplication } from "@/lib/submitCareerApplication";
import "./_job-detail-card.scss";

export default function JobDetailCard({ job, jobSlug = "" }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  if (!job) {
    return null;
  }

  const detailSections = Array.isArray(job.detailSections)
    ? job.detailSections
    : [];
  const hasDetailSections = detailSections.some(
    (section) => section?.title || (section?.lines?.length ?? 0) > 0,
  );

  const hasMeta = job.location || job.reportsTo || job.experience;
  const showApply = Boolean(job.applyLink);

  const handleSubmit = useCallback(
    async (formData) => {
      setSubmitState({ status: "submitting", message: "" });

      const result = await submitCareerApplication({
        jobTitle: job?.title || "",
        jobSlug: jobSlug || "",
        fullName: formData.fullName || "",
        qualification: formData.qualification || "",
        experience: formData.experience || "",
        email: formData.email || "",
        mobile: formData.mobile || "",
        currentCity: formData.currentCity || "",
        currentCTC: formData.currentCTC || "",
        resumeFile: formData.resumeFile || null,
        resumeFileName: formData.resume || "",
        consent: Boolean(formData.consent),
      });

      if (result.ok) {
        setSubmitState({
          status: "success",
          message: "Thank you! Your application has been submitted.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message: result.error || "Unable to submit your application. Please try again.",
      });
    },
    [job?.title, jobSlug],
  );

  if (
    !job.title &&
    !showApply &&
    !hasMeta &&
    !job.objectives &&
    !hasDetailSections
  ) {
    return null;
  }

  return (
    <div className="job-detail-card">
      {job.title || showApply ? (
        <div className="card-head">
          {job.title ? <h2>{job.title}</h2> : null}
          {showApply ? (
            <button
              type="button"
              className="primary-border-btn orange-border"
              onClick={() => setIsFormOpen(true)}
            >
              <span>Apply now</span>
            </button>
          ) : null}
        </div>
      ) : null}

      {hasMeta ? (
        <div className="meta-grid">
          {job.location ? (
            <div className="meta-item">
              <div className="bar" />
              <div className="label">Location:</div>
              <div className="value">{job.location}</div>
            </div>
          ) : null}
          {job.reportsTo ? (
            <div className="meta-item">
              <div className="bar" />
              <div className="label">Reports to:</div>
              <div className="value">{job.reportsTo}</div>
            </div>
          ) : null}
          {job.experience ? (
            <div className="meta-item">
              <div className="bar" />
              <div className="label">Experience:</div>
              <div className="value">{job.experience}</div>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="details-wrapper">
        {job.objectives ? (
          <div className="details">
            <h3>Role Objective:</h3>
            <p>{job.objectives}</p>
          </div>
        ) : null}
        {detailSections.map((section, sectionIndex) => {
          const sectionTitle =
            typeof section?.title === "string" ? section.title.trim() : "";
          const lines = Array.isArray(section?.lines) ? section.lines : [];
          if (!sectionTitle && !lines.length) return null;

          return (
            <div
              className="details"
              key={`detail-section-${sectionIndex}`}
            >
              {sectionTitle ? <h3>{sectionTitle}</h3> : null}
              {lines.length > 0 ? (
                <ul>
                  {lines.map((line, lineIndex) => (
                    <li key={`detail-section-${sectionIndex}-line-${lineIndex}`}>
                      {line}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </div>
      <CommonForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSubmitState({ status: "idle", message: "" });
        }}
        variant="job"
        jobTitle={job.title}
        onSubmit={handleSubmit}
        isSubmitting={submitState.status === "submitting"}
        submitStatus={submitState.status}
        submitMessage={submitState.message}
      />
    </div>
  );
}
