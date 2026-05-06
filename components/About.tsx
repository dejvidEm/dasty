/**
 * About Component
 * 
 * Displays company information in a horizontal scrolling section.
 * Features:
 * - GSAP ScrollTrigger for smooth horizontal scroll animation
 * - Three panels: "Our Journey", "Our Promise", "Our Team"
 * - Pinned section during scroll for immersive experience
 * - Responsive layout: text-only on mobile, text+image on desktop
 * - Uses useLayoutEffect to ensure animations run before paint
 */

"use client"; // Required for hooks and GSAP
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap"; // GreenSock Animation Platform
import ScrollTrigger from "gsap/ScrollTrigger"; // GSAP plugin for scroll-based animations
import Separator from "./Separator";
import Image from "next/image";

// About section content data - each object represents one scroll panel
const data = [
  {
    imgSrc: "/assets/about/photo-1.jpg",
    title: "Naša cesta",
    description:
      "Od roku 2000 je DASTY malou kaviarňou s veľkou víziou – podávať výnimočnú kávu. Dnes sme miestom, kam sa ľudia radi vracajú; spájame kvalitu s udržateľnosťou. S vášňou pretaviame zrná v nezabudnuteľné zážitky. Pridajte sa k nám a objavujte kávu po jednej šálke.",
  },
  {
    imgSrc: "/assets/about/photo-2.jpg",
    title: "Náš záväzok",
    description:
      "V DASTY sľubujeme skvelú kávu a pozitívny dopad. Zrná berieme z udržateľných fariem s rešpektom k ľuďom aj planéte. Pečenie ladíme do posledného detailu, aby každý dúšok bol plný a uspokojivý. Držíme sa kvality, udržateľnosti a komunity.",
  },
  {
    imgSrc: "/assets/about/photo-3.jpg",
    title: "Náš tím",
    description:
      "Za každou skvelou šálkou stojí náš tím. Skúsení baristi a pražiči pracujú s presnosťou a elánom, aby bol každý moment pri káve výnimočný. Spoznajte ľudí, ktorí do každého šálky vkladajú kreativitu a starostlivosť, a ich príbehy.",
  },
];

const About = () => {
  const scrollableSectionRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [activePanel, setActivePanel] = useState(0);

  /**
   * useLayoutEffect vs useEffect:
   * - Runs synchronously after DOM mutations but before paint
   * - Better for animations that affect layout
   * - Prevents visual flicker by running before browser paints
   */
  useLayoutEffect(() => {
    // Register ScrollTrigger plugin with GSAP
    gsap.registerPlugin(ScrollTrigger);

    /**
     * Horizontal Scroll Animation
     * 
     * Creates a horizontal scrolling effect by translating the scrollable section.
     * As user scrolls vertically, the section moves horizontally from right to left.
     * 
     * fromTo: Animates from initial state to end state
     * - translateX: 0 -> -200vw (moves 2 viewport widths to the left)
     * - ease: "none" - Linear animation, directly tied to scroll position
     * - scrub: 0.6 - Smooths the animation (higher = smoother but more lag)
     * - pin: true - Pins the trigger element in place during scroll
     */
    let lastPanel = -1;

    const triggerEl = scrollTriggerRef.current;
    const scrollEl = scrollableSectionRef.current;
    if (!triggerEl || !scrollEl) {
      return undefined;
    }

    const syncFromProgress = (p: number) => {
      const safe = Math.min(1, Math.max(0, p));
      const bar = progressFillRef.current;
      if (bar) {
        bar.style.transform = `scaleX(${safe})`;
      }
      const idx = Math.min(
        data.length - 1,
        Math.floor(safe * data.length + 1e-6)
      );
      if (idx !== lastPanel) {
        lastPanel = idx;
        setActivePanel(idx);
      }
    };

    const animation = gsap.fromTo(
      scrollEl,
      { translateX: 0 }, // Start position: no horizontal translation
      {
        translateX: "-200vw", // End position: move 200% viewport width left (3 panels = 300vw width, but only scroll 200vw)
        ease: "none", // Linear easing for scroll-linked animation
        duration: 1, // Animation duration (relative, as it's controlled by scroll)
        scrollTrigger: {
          trigger: triggerEl, // Element that triggers the animation
          start: "top top", // Animation starts when trigger top hits viewport top
          end: "1800vw top", // Animation ends after scrolling 1800vw (allows slow scroll through panels)
          scrub: 0.6, // Smooth scrubbing: animation follows scroll with slight delay (0.6s)
          pin: true, // Pin the trigger element during scroll (creates immersive effect)
          invalidateOnRefresh: true,
        },
        onUpdate() {
          syncFromProgress(this.progress());
        },
      }
    );

    const pullProgress = () => {
      syncFromProgress(animation.progress());
    };

    pullProgress();

    ScrollTrigger.refresh();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      pullProgress();
    });

    gsap.ticker.add(pullProgress);

    const resizeHandler = () => {
      ScrollTrigger.refresh();
      pullProgress();
    };
    window.addEventListener("resize", resizeHandler);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      pullProgress();
    }, 400);

    // Cleanup: Kill animation on unmount to prevent memory leaks
    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(pullProgress);
      window.removeEventListener("resize", resizeHandler);
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []); // Empty dependency array: runs once on mount

  return (
    <section id="about" className="overflow-hidden bg-primary">
      {/* Scroll Trigger Container - This element gets pinned during scroll */}
      <div ref={scrollTriggerRef} className="relative">
        {/* Scrollable Section - Width 300vw (3 viewport widths) for 3 panels */}
        {/* This div moves horizontally as user scrolls vertically */}
        <div ref={scrollableSectionRef} className="h-screen w-[300vw] flex relative">
          {data.map((item, index) => (
            // Each panel takes full viewport width and height
            <div
              key={index}
              className="w-screen h-screen flex flex-col justify-center items-center relative"
            >
              <div className="container mx-auto">
                <div className="flex gap-[30px] relative">
                  {/* Text Content - Left side on desktop, centered on mobile */}
                  <div className="flex min-w-0 flex-1 flex-col justify-center items-center">
                    {index === 0 && (
                      <div className="relative mx-auto mb-6 h-32 w-full max-w-[560px] shrink-0 md:h-40 xl:h-48">
                        <Image
                          src="/assets/new_logo.png"
                          fill
                          alt="DASTY — Coffee & Friends"
                          className="object-contain drop-shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                          sizes="(max-width: 1280px) 560px, 560px"
                        />
                      </div>
                    )}
                    <div className="max-w-[560px] text-center">
                      {/* Title - First word in white, second word in accent color */}
                      <h2 className="h2 text-white mb-4">
                        <span className="mr-4">{item.title.split(" ")[0]}</span>
                        <span className="text-accent">{item.title.split(" ")[1]}</span>
                      </h2>
                      {/* Decorative Separator */}
                      <div className="mb-8">
                        <Separator />
                      </div>
                      {/* Description Text */}
                      <p className="leading-relaxed mb-16 px-8 xl:px-0">
                        {item.description}
                      </p>
                      {/* Call-to-Action Button */}
                      <button className="btn">Zistiť viac</button>
                    </div>
                  </div>
                  {/* Side Image - Hidden on mobile, shown on xl screens */}
                  <div className="relative hidden h-[70vh] min-w-0 flex-1 xl:flex">
                    <Image
                      src={item.imgSrc}
                      fill // Next.js fill prop: image fills parent container
                      className="object-cover" // Covers container while maintaining aspect ratio
                      quality={100} // Maximum image quality
                      priority // Prioritizes loading for above-the-fold content
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Minimalistický indikátor — jedna lišta podľa priebehu horizontal scrollu */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-7 z-[70] flex justify-center md:bottom-12"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round((activePanel / Math.max(1, data.length - 1)) * 100)}
          aria-label={`O nás, časť ${activePanel + 1} z ${data.length}`}
        >
          <div className="flex max-w-[calc(100vw-2.5rem)] flex-col items-center gap-2">
            <div className="h-1 w-44 rounded-full bg-white/[0.14] shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)] md:w-52">
              <div
                ref={progressFillRef}
                className="h-full w-full origin-left scale-x-0 rounded-full bg-accent shadow-[0_0_16px_rgba(199,161,122,0.35)] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
