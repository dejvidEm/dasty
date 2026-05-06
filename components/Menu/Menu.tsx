/**
 * Menu — záložky kategórií s animovaným prepínačom panelov.
 */

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Modal from "../Modal";
import Separator from "../Separator";
import MenuItem from "./MenuItem";

type MenuItemData = {
  imgSrc: `/assets/menu/${string}.png`;
  name: string;
  description: string;
  price: number;
};

type TabId = "coffee" | "brunch" | "lemonades" | "beer";

const tabs: { id: TabId; label: string }[] = [
  { id: "coffee", label: "Káva" },
  { id: "brunch", label: "Brunch" },
  { id: "lemonades", label: "Limonády" },
  { id: "beer", label: "Pivo a alkohol" },
];

const menuItemsByTab: Record<TabId, MenuItemData[]> = {
  coffee: [
    {
      imgSrc: "/assets/menu/coffee-1.png",
      name: "Espresso",
      description: "Hlboká, intenzívna jedna dávka kávy",
      price: 3.3,
    },
    {
      imgSrc: "/assets/menu/coffee-2.png",
      name: "Cappuccino",
      description: "Espresso so speneným mliekom a penou",
      price: 4.5,
    },
    {
      imgSrc: "/assets/menu/coffee-3.png",
      name: "Latte",
      description: "Espresso s veľkým množstvom speneného mlieka",
      price: 4.2,
    },
    {
      imgSrc: "/assets/menu/coffee-4.png",
      name: "Americano",
      description: "Espresso zriedené horúcou vodou",
      price: 3.5,
    },
    {
      imgSrc: "/assets/menu/coffee-5.png",
      name: "Mocha",
      description: "Espresso s čokoládou a mliekom",
      price: 5.4,
    },
    {
      imgSrc: "/assets/menu/coffee-1.png",
      name: "Macchiato",
      description: "Espresso s lyžičkou mliečnej peny",
      price: 3.75,
    },
    {
      imgSrc: "/assets/menu/coffee-2.png",
      name: "Flat White",
      description: "Espresso s jemným mikropénovým mliekom",
      price: 4.25,
    },
    {
      imgSrc: "/assets/menu/coffee-3.png",
      name: "Ľadová káva",
      description: "Osviežujúca káva s ľadom",
      price: 3.75,
    },
  ],
  brunch: [
    {
      imgSrc: "/assets/menu/coffee-4.png",
      name: "Vajcia Benedict",
      description: "Pochované vajcia, holandská omáčka, kysnutý chlieb",
      price: 12.9,
    },
    {
      imgSrc: "/assets/menu/coffee-5.png",
      name: "Avokádový toast",
      description: "Pomazané avokádo, feta, cherry paradajky, chilli",
      price: 10.5,
    },
    {
      imgSrc: "/assets/menu/coffee-1.png",
      name: "Šakšuka",
      description: "Pečené vajcia v omáčke z papriky s bylinkami a chlebom",
      price: 11.5,
    },
    {
      imgSrc: "/assets/menu/coffee-2.png",
      name: "Francúzsky toast",
      description: "Brioška, javorový sirup, lesné ovocie, šľahačka",
      price: 10.9,
    },
    {
      imgSrc: "/assets/menu/coffee-3.png",
      name: "Bowl s granolou",
      description: "Grécky jogurt, med, ovocie podľa sezóny",
      price: 8.9,
    },
    {
      imgSrc: "/assets/menu/coffee-4.png",
      name: "Tanier DASTY",
      description: "Vajcia, slanina, klobása, šampiňóny, toast",
      price: 14.5,
    },
  ],
  lemonades: [
    {
      imgSrc: "/assets/menu/coffee-5.png",
      name: "Klasická limonáda",
      description: "Čerstvá citrónová šťava, trstinový cukor, perlivá voda",
      price: 4.5,
    },
    {
      imgSrc: "/assets/menu/coffee-1.png",
      name: "Bazalka a citrus",
      description: "Citrón, limetka, bazalka, jemné perlenie",
      price: 5.2,
    },
    {
      imgSrc: "/assets/menu/coffee-2.png",
      name: "Levanduľa a med",
      description: "Kvetinová limonáda, med z lokálnej farmy",
      price: 5.5,
    },
    {
      imgSrc: "/assets/menu/coffee-3.png",
      name: "Bobule a ibištek",
      description: "Nápoj z ibišteka, mix bobúľ, citrón",
      price: 5.4,
    },
    {
      imgSrc: "/assets/menu/coffee-4.png",
      name: "Zázvor a mäta",
      description: "Ostrý zázvor, mäta, ľadový záver",
      price: 5.0,
    },
    {
      imgSrc: "/assets/menu/coffee-5.png",
      name: "Ananás z grilu",
      description: "Grilovaný ananás, limetka, jemný tonik twist",
      price: 5.8,
    },
  ],
  beer: [
    {
      imgSrc: "/assets/menu/coffee-1.png",
      name: "Čapovaný ležiak 12°",
      description: "Svetlé pivo, lokálny minipivovar, perlivý záver",
      price: 2.8,
    },
    {
      imgSrc: "/assets/menu/coffee-2.png",
      name: "IPA",
      description: "Chmeľové tóny, tropické ovocie, slabšia horkosť",
      price: 3.9,
    },
    {
      imgSrc: "/assets/menu/coffee-3.png",
      name: "Tmavý špeciál",
      description: "Karamel, kávové tóny, lahodné telo",
      price: 4.2,
    },
    {
      imgSrc: "/assets/menu/coffee-4.png",
      name: "Pohár vína",
      description: "Biele alebo červené podľa denného výberu (0,15 l)",
      price: 4.5,
    },
    {
      imgSrc: "/assets/menu/coffee-5.png",
      name: "Prosecco",
      description: "Perlivé víno, svieže, ideálne na prípitok",
      price: 5.5,
    },
    {
      imgSrc: "/assets/menu/coffee-1.png",
      name: "Gin & tonic",
      description: "Gin, tonik, plátky uhorky a citrusu",
      price: 6.9,
    },
    {
      imgSrc: "/assets/menu/coffee-2.png",
      name: "Whisky single malt",
      description: "40 ml, pripravíme s ľadom alebo sólo",
      price: 8.5,
    },
  ],
};

const allergensSk = [
  "Obilniny obsahujúce lepok (t. j. pšenica, raž, jačmeň, ovos, špalda, kamut alebo ich hybridné odrody) a výrobky z nich",
  "Kôrovce a výrobky z nich",
  "Vajcia a výrobky z nich",
  "Ryby a výrobky z nich",
  "Arašidy a výrobky z nich",
  "Sójové zrná a výrobky z nich",
  "Mlieko a výrobky z neho (vrátane laktózy)",
  "Orechy (mandľa, lieska vlašská, vlašský orech, kešu, pekanový orech, para orech, píniové orechy, pistácia, makadamové orechy) a výrobky z nich",
  "Zeler a výrobky z neho",
  "Horčica a výrobky z nej",
  "Sezamové semená a výrobky z nich",
  "Oxid siričitý a siričitany v koncentráciách vyšších ako 10 mg/kg alebo 10 mg/l",
  "Vlčí bôb a výrobky z neho",
  "Mäkkýše a výrobky z nich",
] as const;

const easing = [0.6, 0, 0.2, 1] as const;

const gridVariants = {
  initial: {
    opacity: 0,
    y: 14,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: easing,
      staggerChildren: 0.038,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.2,
      ease: easing,
    },
  },
};

const rowVariants = {
  initial: { opacity: 0, x: -10 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.26, ease: easing },
  },
};

const Menu = () => {
  const [activeTab, setActiveTab] = useState<TabId>("coffee");
  const [allergensOpen, setAllergensOpen] = useState(false);

  return (
    <section id="menu" className="pt-12 pb-16 xl:pt-16 xl:pb-36">
      <div className="container mx-auto">
        <div className="flex flex-col gap-4 mb-10 xl:mb-16">
          <h2 className="h2 text-center">Naše menu</h2>
          <div className="mb-4">
            <Separator bg="accent" />
          </div>
          <p className="text-center max-w-[620px] mx-auto">
            Od ranného espressa cez brunch po limonády až po pivo alebo pohár vína — vyberte záložku
            a pozrite, čo vám dnes pripravíme na objednávku.
          </p>
        </div>

        <div className="flex flex-col items-center gap-10 xl:gap-16">
          <div
            className="flex flex-wrap justify-center gap-1 sm:gap-2 p-1 border border-primary/10 rounded-sm"
            role="tablist"
            aria-label="Kategórie menu"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`menu-tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`menu-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  className="relative px-6 sm:px-10 py-3 min-w-[100px] sm:min-w-[120px] font-primary uppercase text-[13px] font-semibold tracking-[0.14em] transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <span className={`relative z-10 ${isActive ? "text-primary" : "text-secondary hover:text-primary"}`}>
                    {tab.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="menuTabHighlight"
                      className="absolute inset-0 bg-accent/20 ring-1 ring-accent/40 rounded-sm"
                      transition={{
                        type: "spring",
                        stiffness: 480,
                        damping: 38,
                        mass: 0.9,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="w-full relative min-h-[200px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                role="tabpanel"
                id={`menu-panel-${activeTab}`}
                aria-labelledby={`menu-tab-${activeTab}`}
                variants={gridVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full grid grid-cols-1 xl:grid-cols-2 gap-y-8 gap-x-16 place-content-center"
              >
                {menuItemsByTab[activeTab].map((item, index) => (
                  <motion.div key={`${activeTab}-${item.name}-${index}`} variants={rowVariants}>
                    <MenuItem
                      name={item.name}
                      description={item.description}
                      price={item.price}
                      imgSrc={item.imgSrc}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="btn"
            onClick={() => setAllergensOpen(true)}
          >
            Zobraziť alergény
          </button>
        </div>
      </div>

      <Modal open={allergensOpen} onClose={() => setAllergensOpen(false)} title="Alergény" size="lg">
        <div className="space-y-4 font-secondary text-secondary text-sm leading-relaxed">
          <p className="text-primary">
            Podľa nariadenia (EÚ) č. 1169/2011 označujeme alergény v ponuke. Nižšie je zoznam
            látok a výrobkov spôsobujúcich alergie alebo neznášanlivosť podľa prílohy II:
          </p>
          <ol className="list-decimal space-y-2 pl-5 marker:text-accent marker:font-semibold">
            {allergensSk.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
          <p className="text-xs text-secondary/90 pt-2 border-t border-primary/10">
            Pri alergiách alebo diétnych obmedzeniach sa pred objednaním informujte u obsluhy –
            radi vám odporúčame vhodné položky podľa aktuálnej prípravy v prevádzke.
          </p>
        </div>
      </Modal>
    </section>
  );
};

export default Menu;
