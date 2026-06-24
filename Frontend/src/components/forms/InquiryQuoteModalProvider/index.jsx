"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import CommonForm from "@/components/forms/CommonForm";
import { getClientPageUrl } from "@/lib/getClientPageUrl";
import { INQUIRY_QUOTE_TRIGGER_CLASS } from "@/lib/inquiryQuoteModal";
import {
  submitRequestQuoteInquiry,
} from "@/lib/submitRequestQuoteInquiry";

const InquiryQuoteModalContext = createContext({
  openInquiryQuoteModal: () => {},
  closeInquiryQuoteModal: () => {},
});

export function useInquiryQuoteModal() {
  return useContext(InquiryQuoteModalContext);
}

const SUCCESS_MESSAGE =
  "Thank you! Our team will get back to you within 24 hours.";

export default function InquiryQuoteModalProvider() {
  const [isOpen, setIsOpen] = useState(false);
  const sourcePageUrlRef = useRef("");
  const [submitState, setSubmitState] = useState({
    status: "idle",
    message: "",
  });

  const closeInquiryQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openInquiryQuoteModal = useCallback((sourcePageUrl) => {
    sourcePageUrlRef.current =
      typeof sourcePageUrl === "string" && sourcePageUrl.trim()
        ? sourcePageUrl.trim()
        : getClientPageUrl();
    setSubmitState({ status: "idle", message: "" });
    setIsOpen(true);
  }, []);

  const handleSubmit = useCallback(async (formData) => {
    setSubmitState({ status: "submitting", message: "" });

    const result = await submitRequestQuoteInquiry({
      ...formData,
      sourcePageUrl: sourcePageUrlRef.current || getClientPageUrl(),
    });

    if (result.ok) {
      setSubmitState({ status: "success", message: SUCCESS_MESSAGE });
      return;
    }

    setSubmitState({
      status: "error",
      message: result.error || "Unable to submit your inquiry. Please try again.",
    });
  }, []);

  useEffect(() => {
    const handleClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const trigger = target.closest(`.${INQUIRY_QUOTE_TRIGGER_CLASS}`);
      if (!trigger) return;

      event.preventDefault();
      event.stopPropagation();
      openInquiryQuoteModal(getClientPageUrl());
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [openInquiryQuoteModal]);

  const value = useMemo(
    () => ({ openInquiryQuoteModal, closeInquiryQuoteModal }),
    [openInquiryQuoteModal, closeInquiryQuoteModal],
  );

  return (
    <InquiryQuoteModalContext.Provider value={value}>
      <CommonForm
        isOpen={isOpen}
        onClose={closeInquiryQuoteModal}
        variant="inquiry"
        title="Send an Enquiry"
        onSubmit={handleSubmit}
        isSubmitting={submitState.status === "submitting"}
        submitStatus={submitState.status}
        submitMessage={submitState.message}
      />
    </InquiryQuoteModalContext.Provider>
  );
}
