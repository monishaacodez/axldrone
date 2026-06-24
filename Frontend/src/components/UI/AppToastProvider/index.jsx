"use client";

import { ToastContainer } from "react-toastify";
import "./_app-toast.scss";

export default function AppToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={6000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnFocusLoss
      draggable
      pauseOnHover
      limit={4}
      icon={false}
      className="axl-toast-container"
      toastClassName="axl-toast"
      bodyClassName="axl-toast-body"
      progressClassName="axl-toast-progress"
      closeButton={({ closeToast }) => (
        <button
          type="button"
          className="axl-toast-close"
          aria-label="Dismiss notification"
          onClick={closeToast}
        >
          ×
        </button>
      )}
    />
  );
}
