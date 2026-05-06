/**
 * PromoBanner — úzka lišta pod hero na novinky / akcie (celá šírka obrazovky).
 */

const promo = {
  label: "Novinka",
  message:
    "Víkendová akcia: pri káve získate druhý nápoj so zľavou — platí v sobotu a nedeľu u nás v DASTY.",
};

const PromoBanner = () => {
  return (
    <section
      aria-label="Novinky a akcie"
      className="w-full shrink-0 border-y border-white/10 bg-primary text-white"
    >
      <div className="container mx-auto px-4 py-5 md:py-6 lg:py-7">
        <div className="flex flex-col items-center justify-center gap-2.5 text-center sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-1.5 md:gap-x-8">
          <span className="shrink-0 font-secondary text-xs font-semibold uppercase tracking-[0.22em] text-accent md:text-sm">
            {promo.label}
          </span>
          <p className="max-w-5xl font-secondary text-base leading-snug text-white/90 md:text-lg md:leading-relaxed">
            {promo.message}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
