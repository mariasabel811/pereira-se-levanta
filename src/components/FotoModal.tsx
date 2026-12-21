"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

type FotoModalProps = {
  src?: string;
  alt: string;
  onClose: () => void;
  children?: ReactNode;
};

export function FotoModal({ src, alt, onClose, children }: FotoModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.75rem] bg-papel shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex justify-end px-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 min-w-11 rounded-full bg-papel-hondo px-4 py-2 text-sm font-medium text-tinta transition hover:bg-miel-suave"
          >
            Cerrar
          </button>
        </div>
        {children != null
          ? children
          : src
            ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={src}
                  alt={alt}
                  className="max-h-[calc(90vh-4.5rem)] w-full bg-papel-hondo object-contain"
                />
              )
            : null}
      </div>
    </div>,
    document.body,
  );
}
