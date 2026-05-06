/**
 * Hero Component
 *
 * Full-screen video hero with centered logo (new_logo.png).
 */

"use client";

import Image from "next/image";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative text-white max-md:flex max-md:min-h-0 max-md:flex-1 max-md:flex-col md:h-[80vh] xl:h-screen"
    >
      {/* Tenší overlay — video je lepšie viditeľné, text ostáva na svetlom logu / bielom */}
      <div className="bg-hero_overlay absolute z-10 h-full w-full bg-primary/[0.58]" />

      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/assets/hero/video.mp4" type="video/mp4" />
        Váš prehliadač nepodporuje prehrávanie videa.
      </video>

      <div className="container relative z-30 mx-auto flex h-full max-md:min-h-0 max-md:flex-1 flex-col items-center xl:flex-row">
        <div
          data-scroll
          data-scroll-speed="0.4"
          className="flex h-full min-h-0 max-md:flex-1 max-md:justify-center max-md:gap-8 max-md:pb-8 max-md:pt-4 flex-1 flex-col items-center justify-center gap-10 px-6 text-center xl:pb-12"
        >
          <div className="relative h-[min(24vh,13.5rem)] w-[min(88vw,28rem)] shrink-0 md:h-[min(34vh,21rem)] md:w-[min(90vw,46rem)] xl:h-[min(40vh,26rem)] xl:w-[min(90vw,54rem)]">
            <Image
              src="/assets/new_logo.png"
              fill
              alt="DASTY — Coffee & Friends"
              className="object-contain drop-shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
              priority
              sizes="(max-width: 768px) 88vw, (max-width: 1280px) 46rem, 54rem"
            />
          </div>

          <div
            className="flex items-center gap-3 sm:gap-4 w-full max-w-[340px] md:max-w-[520px] xl:max-w-[680px]"
            aria-hidden
          >
            <span className="flex-1 min-w-0 h-px bg-white/50" />
            <span className="shrink-0 size-1.5 rounded-full bg-white" />
            <span className="flex-1 min-w-0 h-px bg-white/50" />
          </div>

          <p className="lead font-light max-w-[340px] md:max-w-[520px] xl:max-w-[680px] mb-4">
            Dobrá káva, poctivé pivo a chvíle s ľuďmi, na ktorých vám záleží.
          </p>

          <button className="btn">Naše menu</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
