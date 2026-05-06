"use client";

import { useEffect, useId } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  /** Wider panel for forms */
  size?: "md" | "lg";
};

const Modal = ({ open, onClose, title, children, size = "md" }: ModalProps) => {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Zavrieť dialógové okno"
        className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative z-10 mb-0 max-h-[92vh] w-full overflow-y-auto rounded-t-lg bg-white px-5 py-6 shadow-2xl sm:mb-auto sm:rounded-sm sm:px-8 sm:py-8 ${
          size === "lg" ? "max-w-xl" : "max-w-lg"
        }`}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-primary/10 pb-4">
          <h2 id={titleId} className="font-primary text-2xl font-bold text-primary sm:text-3xl">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-sm p-2 text-2xl leading-none text-secondary transition-colors hover:bg-primary/[0.06] hover:text-primary"
            aria-label="Zavrieť"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
