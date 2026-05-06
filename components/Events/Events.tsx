/**
 * Upcoming events section — mirrors Menu typography (h2, Separator)
 * and uses Framer Motion reveal animations consistent with Nav easing.
 */

"use client";

import { motion } from "framer-motion";
import Separator from "../Separator";
import EventCard from "./EventCard";

const events = [
  {
    isoDate: "2026-06-14",
    timeLabel: "19:00",
    title: "Akustický večer v DASTY",
    description:
      "Nenásilné sólové sety, mäkké svetlá a váš obľúbený pour-over. Odporúčame rezerváciu pri okne.",
    imgSrc: "/assets/about/photo-1.jpg" as const,
  },
  {
    isoDate: "2026-06-21",
    timeLabel: "10:00",
    title: "Workshop latte art",
    description:
      "Naučte sa prácu s mliekom, prelievanie a rozety s naším hlavným baristom. Súčasťou sú pomôcky a zrná — len malé skupiny.",
    imgSrc: "/assets/about/photo-2.jpg" as const,
  },
  {
    isoDate: "2026-06-28",
    timeLabel: "17:30",
    title: "Cupping a príbehy pôvodu",
    description:
      "Ochutnajte sezónne mikroloty a počujte od nášho tímu nákupu, ako hľadáme chuť aj férové podmienky pri každej úrode.",
    imgSrc: "/assets/about/photo-3.jpg" as const,
  },
] as const;

const headerMotion = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.6, 0, 0.2, 1] },
  },
};

const Events = () => {
  return (
    <section id="events" className="pt-12 pb-16 xl:pt-20 xl:pb-28 bg-primary/[0.02]">
      <div className="container mx-auto">
        <motion.div
          className="flex flex-col gap-4 mb-14 xl:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px", amount: 0.35 }}
          variants={headerMotion}
        >
          <h2 className="h2 text-center text-primary max-md:px-2">
            <span className="block md:inline md:mr-3">Nadchádzajúce</span>
            <span className="block text-accent md:inline">podujatia</span>
          </h2>
          <div className="mb-2">
            <Separator bg="accent" />
          </div>
          <p className="text-center max-w-[620px] mx-auto text-secondary">
            Príďte na degustácie, workshopy alebo pohodové večery v kaviarni. Kapacity sú
            obmedzené — miesto si rezervujte včas.
          </p>
        </motion.div>

        <div className="flex flex-col gap-14 xl:gap-20">
          {events.map((event, index) => (
            <EventCard key={event.isoDate + event.title} {...event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
