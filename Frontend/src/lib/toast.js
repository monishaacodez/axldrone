import { toast } from "react-toastify";

const DEFAULT_ERROR = "Something went wrong. Please try again.";
const DEFAULT_SUCCESS = "Submitted successfully.";

/**
 * @param {string} message
 */
export function showErrorToast(message) {
  const text = typeof message === "string" && message.trim() ? message.trim() : DEFAULT_ERROR;
  toast.error(text, { toastId: `error:${text}` });
}

/**
 * @param {string} message
 */
export function showSuccessToast(message) {
  const text = typeof message === "string" && message.trim() ? message.trim() : DEFAULT_SUCCESS;
  toast.success(text, { toastId: `success:${text}` });
}

/**
 * @param {string} message
 */
export function showInfoToast(message) {
  const text = typeof message === "string" && message.trim() ? message.trim() : "";
  if (!text) return;
  toast.info(text, { toastId: `info:${text}` });
}
