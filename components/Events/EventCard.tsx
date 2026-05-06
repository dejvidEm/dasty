/**
 * Single upcoming event row: image, date/time, title, description.
 * Uses alternating layout on large screens for visual rhythm.
 */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ReservationModal from "./ReservationModal";

export type EventCardProps = {
  isoDate: string;
  timeLabel: string;
  title: string;
  description: string;
  imgSrc: `/${string}`;
  index: number;
};

const cardMotion = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.6, 0, 0.2, 1],
    },
  },
};

const EventCard = ({
  isoDate,
  timeLabel,
  title,
  description,
  imgSrc,
  index,
}: EventCardProps) => {
  const [reservationOpen, setReservationOpen] = useState(false);
  const date = new Date(isoDate);
  const dateFormatted = date.toLocaleDateString("sk-SK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const reverseRow = index % 2 === 1;

  return (
    <motion.article
      variants={cardMotion}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px", amount: 0.2 }}
      className={`flex flex-col gap-8 xl:gap-12 xl:flex-row xl:items-center ${
        reverseRow ? "xl:flex-row-reverse" : ""
      }`}
    >
      <div className="relative w-full xl:flex-1 aspect-[16/10] xl:aspect-[5/4] overflow-hidden rounded-sm">
        <Image
          src={imgSrc}
          fill
          alt=""
          className="object-cover"
          quality={100}
          sizes="(max-width: 1280px) 100vw, 50vw"
          data-scroll
          data-scroll-speed="0.06"
        />
      </div>
      <div className="flex flex-col justify-center xl:flex-1 gap-4 text-center xl:text-left">
        <p className="text-sm uppercase tracking-[0.2em] text-accent font-semibold">
          {dateFormatted}
          <span className="text-secondary font-normal"> · </span>
          <span className="text-primary">{timeLabel}</span>
        </p>
        <h3 className="text-3xl xl:text-4xl font-primary font-bold text-primary">
          {title}
        </h3>
        <p className="max-w-[520px] mx-auto xl:mx-0 leading-relaxed text-secondary">
          {description}
        </p>
        <div className="pt-2">
          <button
            type="button"
            className="btn"
            onClick={() => setReservationOpen(true)}
          >
            Rezervovať miesto
          </button>
        </div>
      </div>
      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
        eventTitle={title}
        eventDateLabel={dateFormatted}
        timeLabel={timeLabel}
      />
    </motion.article>
  );
};

export default EventCard;
