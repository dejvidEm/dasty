/**
 * OpeningHours Component
 * 
 * Displays business opening hours information.
 * Features:
 * - Two-column layout: Image side (desktop) and Hours side
 * - Background image with overlay on hours side
 * - Logo z navigácie (new_logo2.png) nad fotkou
 * - Textový rozvrh otváracích hodín (SK)
 * - Responsive: Single column on mobile, two columns on desktop
 */

import Image from "next/image";
import Separator from "./Separator";

const OpeningHours = () => {
  return (
    <section id="hours" className="flex bg-primary h-[60vh] xl:h-[80vh]">
      {/* Left Side — fotka + logo ako v navbari (Hidden on mobile, visible on xl) */}
      <div className="hidden relative xl:flex flex-1 justify-center items-center">
        {/* Dark Overlay - 60% opacity for contrast */}
        <div className="w-full h-full absolute z-40 top-0 bg-black/60" />
        {/* Background Image */}
        <Image
          src="/assets/opening-hours/img.png"
          fill
          alt=""
          quality={100}
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 z-40 flex items-center justify-center px-6">
          <div className="relative h-20 w-[min(90%,380px)] xl:h-24 xl:w-[min(90%,440px)]">
            <Image
              src="/assets/new_logo2.png"
              fill
              alt="DASTY"
              className="object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
              sizes="(max-width: 1430px) 380px, 440px"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Opening Hours Content */}
      <div className="flex-1 bg-opening_hours bg-cover bg-no-repeat flex flex-col justify-center items-center relative">
        {/* Dark Overlay - 85% opacity for text readability */}
        <div className="w-full h-full absolute top-0 bg-black/[0.85] z-10" />
        
        {/* Content Container */}
        <div className="z-20 flex flex-col items-center justify-center">
          {/* Section Title */}
          <h2 className="h2 text-white mb-4">Otváracie hodiny</h2>
          
          {/* Decorative Separator */}
          <Separator bg="accent" />

          <div className="mt-10 xl:mt-12 w-full max-w-md space-y-6 px-4 font-secondary text-white">
            <div className="border-b border-white/15 pb-5 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Pondelok – piatok
              </p>
              <p className="text-xl md:text-2xl font-light">7:00 – 20:00</p>
            </div>
            <div className="border-b border-white/15 pb-5 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Sobota
              </p>
              <p className="text-xl md:text-2xl font-light">8:00 – 22:00</p>
            </div>
            <div className="text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Nedeľa
              </p>
              <p className="text-xl md:text-2xl font-light">9:00 – 18:00</p>
            </div>
            <p className="pt-2 text-center text-sm text-white/65">
              Pri sviatkoch sa môžeme riadiť osobitným rozvrhom — informácie nájdete na našich sociálnych sieťach.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpeningHours;
