/**
 * Explore Component
 * 
 * Showcases different coffee types and varieties.
 * Features:
 * - Three-column layout: Left items, Center image, Right items
 * - Parallax effect on center image using Locomotive Scroll
 * - Responsive: Stacks vertically on mobile, horizontal on desktop
 * - Each side displays 2 coffee type items
 */

import Image from "next/image";
import ExploreItem from "./ExploreItem";

const Explore = () => {
  return (
    <section id="explore" className="py-12 xl:py-0 xl:h-[90vh] xl:w-screen">
      <div className="container mx-auto xl:w-full xl:h-full flex xl:justify-center xl:items-center">
        {/* Three-column layout: Left | Center | Right */}
        <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-20">
          {/* Left Column - First 2 items, right-aligned on desktop */}
          <div className="flex-1 flex flex-col justify-around items-end text-center xl:text-left gap-12 xl:gap-0 max-w-[400px] mx-auto xl:max-w-none xl:mx-0">
            {/* Item 1: Rich Espresso Blends */}
            <ExploreItem
              itemCSS="xl:text-right xl:items-end"
              icon="coffee-1.svg"
              text={{
                title: "Bohaté espressové zmesi",
                description:
                  "Vychutnajte si hlbokú, plnú chuť našich espress vyrobených s dôrazom na detail. Ideálne na rýchle povzbudenie aj na pokojné popoludnie.",
              }}
            />
            <ExploreItem
              itemCSS="xl:text-right xl:items-end"
              icon="coffee-2.svg"
              text={{
                title: "Prekvapkávaná káva",
                description:
                  "Upokojujúca chuť klasickej filtrovej kávy, ktorú pripravíme tak, aby vynikla čistota tónov. Jednoduchosť pre tých, čo majú radi nefalšovaný pôvod aromatu.",
              }}
            />
          </div>
          
          {/* Center Column - Coffee cup image with parallax effect (desktop only) */}
          <div className="hidden xl:flex justify-center">
            <div className="relative w-[322px] h-[580px]">
              {/* Jemná eliptická tienená plocha za šálkou — väčšia hĺbka */}
              <div
                className="pointer-events-none absolute left-1/2 bottom-[7%] z-0 w-[115%] max-w-[420px] -translate-x-1/2 h-[22%] rounded-[100%] bg-primary/[0.12] blur-[40px]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute left-1/2 bottom-[5%] z-0 w-[62%] -translate-x-1/2 h-[11%] rounded-[100%] bg-primary/28 blur-md"
                aria-hidden
              />
              <Image
                src="/assets/explore/cup.png"
                fill
                alt=""
                className="z-[1] object-cover drop-shadow-[0_22px_42px_rgba(16,14,14,0.28)]"
                quality={100}
                priority // Priority loading for above-the-fold image
                data-scroll         // Locomotive Scroll: enables parallax
                data-scroll-speed="0.1" // Very slow parallax (0.1x scroll speed)
              />
            </div>
          </div>
          {/* Right Column - Last 2 items, left-aligned on desktop */}
          <div className="flex-1  flex flex-col justify-around text-center xl:text-left gap-12 xl:gap-0 max-w-[400px] mx-auto xl:max-w-none xl:mx-0">
            {/* Item 3: Smooth Cold Brews */}
            <ExploreItem
              itemCSS="xl:text-left items-start"
              icon="coffee-3.svg"
              text={{
                title: "Hladké cold brew",
                description:
                  "Osviežte sa jemným, energickým cold brew — ideálne v teplých dňoch, keď chcete povzbudiť bez horúceho nápoja.",
              }}
            />
            <ExploreItem
              itemCSS="xl:text-left items-start"
              icon="coffee-4.svg"
              text={{
                title: "Ovocné a krémové latte",
                description:
                  "Objavte bohaté, krémové latte od vanilky po karamel. U nás si vyberie každý, kto má rád jemnú sladkosť v šálke.",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Explore;
