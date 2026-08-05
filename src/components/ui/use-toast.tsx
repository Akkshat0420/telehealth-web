"use client";

import { toast as sonnerToast } from "sonner";

export type ToastVariant =
  | "default"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "loading"
  | "destructive";

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

export function useToast() {
  const toast = ({
    title,
    description,
    variant = "default",
    duration = 4000,
  }: ToastOptions) => {
    switch (variant) {
      case "success":
        return sonnerToast.success(title, {
          description,
          duration,
        });

      case "error":
      case "destructive":
        return sonnerToast.error(title, {
          description,
          duration,
        });

      case "warning":
        return sonnerToast.warning(title, {
          description,
          duration,
        });

      case "info":
        return sonnerToast.info(title, {
          description,
          duration,
        });

      case "loading":
        return sonnerToast.loading(title, {
          description,
        });

      default:
        return sonnerToast(title, {
          description,
          duration,
        });
    }
  };

  const dismiss = (id?: string | number) => {
    sonnerToast.dismiss(id);
  };

  const promise = <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    }
  ) => {
    return sonnerToast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
    });
  };

  return {
    toast,
    dismiss,
    promise,
  };
}