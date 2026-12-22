"use client";

import { ToastContainer } from "react-toastify";

/** One toast container for the whole site, so messages survive page changes. */
export function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={3500}
      newestOnTop
      closeOnClick
      pauseOnFocusLoss={false}
      theme="colored"
    />
  );
}
