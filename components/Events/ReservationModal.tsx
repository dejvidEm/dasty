"use client";

import { FormEvent, useEffect, useState } from "react";
import Modal from "../Modal";

type ReservationModalProps = {
  open: boolean;
  onClose: () => void;
  eventTitle: string;
  eventDateLabel: string;
  timeLabel: string;
};

const ReservationModal = ({
  open,
  onClose,
  eventTitle,
  eventDateLabel,
  timeLabel,
}: ReservationModalProps) => {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) setSent(false);
  }, [open]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Rezervácia miesta" size="lg">
      {sent ? (
        <div className="space-y-4 py-2 text-center font-secondary text-secondary">
          <p className="text-primary">
            Ďakujeme. Vašu žiadosť sme zaznamenali — ozveme sa čoskoro na uvedený kontakt.
          </p>
          <button type="button" className="btn mx-auto" onClick={handleClose}>
            Zavrieť
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 font-secondary">
          <p className="text-sm text-secondary leading-relaxed">
            <span className="font-semibold text-primary">{eventTitle}</span>
            <br />
            <span className="text-primary/90">
              {eventDateLabel} · {timeLabel}
            </span>
          </p>

          <div>
            <label htmlFor="res-name" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">
              Meno a priezvisko
            </label>
            <input
              id="res-name"
              name="name"
              required
              autoComplete="name"
              className="w-full border border-primary/15 bg-white px-3 py-2.5 text-primary outline-none transition-shadow focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div>
            <label htmlFor="res-email" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">
              E-mail
            </label>
            <input
              id="res-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full border border-primary/15 bg-white px-3 py-2.5 text-primary outline-none transition-shadow focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div>
            <label htmlFor="res-phone" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">
              Telefón
            </label>
            <input
              id="res-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              className="w-full border border-primary/15 bg-white px-3 py-2.5 text-primary outline-none transition-shadow focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div>
            <label htmlFor="res-count" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">
              Počet osôb
            </label>
            <input
              id="res-count"
              name="guests"
              type="number"
              min={1}
              max={50}
              required
              defaultValue={2}
              className="w-full border border-primary/15 bg-white px-3 py-2.5 text-primary outline-none transition-shadow focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div>
            <label htmlFor="res-note" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-primary">
              Poznámka (nepovinné)
            </label>
            <textarea
              id="res-note"
              name="note"
              rows={3}
              className="w-full resize-y border border-primary/15 bg-white px-3 py-2.5 text-primary outline-none transition-shadow focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button type="button" className="min-h-[54px] px-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-secondary transition-colors hover:text-primary" onClick={handleClose}>
              Zrušiť
            </button>
            <button type="submit" className="btn">
              Odoslať rezerváciu
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default ReservationModal;
