"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ActionButtons from "@/components/UI/ActionButton";
import { submitSupportDownloadInquiry } from "@/lib/submitSupportDownloadInquiry";
import SupportDownloadModal from "../SupportDownloadModal";
import "./_support-card.scss";

export default function SupportCard({
  id,
  title,
  description,
  image,
  downloadHref = "#",
  downloadLabel = "",
  downloadModal = null,
}) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  const hasDownloadLabel = Boolean(downloadLabel?.trim());

  const handleDownloadClick = (event) => {
    if (!event.target.closest("a.primary-action-link")) return;
    event.preventDefault();
    setIsModalOpen(true);
  };

  const handleVerify = useCallback(
    async (payload) => {
      setSubmitState({ status: "submitting", message: "" });

      const result = await submitSupportDownloadInquiry({
        name: payload?.name || "",
        email: payload?.email || "",
        mobile: payload?.mobile || "",
        productTitle: payload?.productTitle || title || "",
      });

      if (!result.ok) {
        setSubmitState({
          status: "error",
          message: result.error || "Unable to verify your details. Please try again.",
        });
        return;
      }

      setSubmitState({ status: "redirecting", message: "" });
      if (id) {
        router.push(`/support/${id}`);
      }
    },
    [id, router, title],
  );

  const isBusy =
    submitState.status === "submitting" || submitState.status === "redirecting";

  const handleCloseModal = () => {
    if (isBusy) return;
    setIsModalOpen(false);
    setSubmitState({ status: "idle", message: "" });
  };

  return (
    <>
      <article className="support-card">
        <div className="support-card__image-wrap">
          {image ? (
            <Image
              src={image}
              alt={title || ""}
              fill
              className="support-card__image"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
          ) : null}
        </div>
        <div className="support-card__body">
          {title ? <h3 className="support-card__title">{title}</h3> : null}
          {description ? (
            <p className="support-card__description">{description}</p>
          ) : null}
          {hasDownloadLabel ? (
            <div onClick={handleDownloadClick} role="presentation">
              <ActionButtons
                className="support-card__actions"
                actions={[{ text: downloadLabel, link: "#" }]}
              />
            </div>
          ) : null}
        </div>
      </article>

      <SupportDownloadModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        productTitle={title}
        onVerify={handleVerify}
        isSubmitting={isBusy}
        submittingButtonText={
          submitState.status === "redirecting" ? "Redirecting…" : "Submitting…"
        }
        submitError={submitState.status === "error" ? submitState.message : ""}
        downloadModal={downloadModal}
      />
    </>
  );
}
