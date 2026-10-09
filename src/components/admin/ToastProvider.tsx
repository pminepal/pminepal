"use client";

import { Toaster as SonnerToaster } from "sonner";

export function ToastProvider() {
  return (
    <SonnerToaster
      position="top-center"
      toastOptions={{
        className: "bg-white border shadow-lg font-semibold",
        classNames: {
          success: "!border-green-200 !bg-green-50 !text-green-800",
          error: "!border-red-200 !bg-red-50 !text-red-800",
        },
        duration: 4000,
        style: {
          background: "white",
          color: "#111111",
        },
      }}
    />
  );
}
