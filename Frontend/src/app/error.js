"use client";

import CmsUnavailableStateClient from "@/components/shared/CmsUnavailableState/CmsUnavailableStateClient";
import { isCmsUnavailableError } from "@/lib/cmsUnavailable";

/**
 * Global CMS outage panel — replaces per-page home-state-wrap blocks.
 * @param {{ error: Error & { digest?: string }, reset: () => void }} props
 */
export default function Error({ error, reset }) {
  const message = isCmsUnavailableError(error) ? error.message : undefined;

  return (
    <CmsUnavailableStateClient
      title={
        isCmsUnavailableError(error)
          ? "We are syncing page content"
          : "Something went wrong"
      }
      message={
        message ||
        "We could not load content right now. Please refresh in a moment."
      }
      onRetry={reset}
    />
  );
}
