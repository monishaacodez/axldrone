"use client";

import Link from "next/link";
import "./_open-positions.scss";
import { motion } from "framer-motion";
import { careerJobHref } from "@/constants/careerRoutes";

export default function OpenPositions({
  jobs = [],
  heading = "",
  description = "",
}) {
  const list = Array.isArray(jobs) ? jobs : [];
  const hasHeader = Boolean(heading || description);
  const hasJobs = list.length > 0;

  if (!hasHeader && !hasJobs) {
    return null;
  }

  return (
    // gave the id to render the button from banner
    <section className="open-positions" id="open-positions">
      <div className="container">
        {hasHeader ? (
          <motion.div
            className="section-header"
            variants={{
              hidden: { y: 40, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
          >
            {heading ? <h2>{heading}</h2> : null}
            {description ? <p>{description}</p> : null}
          </motion.div>
        ) : null}
        {hasJobs ? (
          <div className="jobs-grid">
            {list.map((job) => {
              const href = job.link || careerJobHref(job.slug);
              const key = job.id || job.slug || job.title;
              if (!href || !job.title) return null;

              return (
                <Link
                  key={key}
                  href={href}
                  className="job-card"
                  aria-labelledby={`job-${key}-title`}
                >
                  <div className="job-inner">
                    <h3 id={`job-${key}-title`} className="job-title">
                      {job.title}
                    </h3>
                    <div className="job-meta">
                      {job.location ? (
                        <span className="job-loc">{job.location}</span>
                      ) : null}
                      <span className="primary-action-link">Know more</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
