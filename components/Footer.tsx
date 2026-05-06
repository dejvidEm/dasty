/**
 * Footer Component
 *
 * Site footer with navigation links, social media icons, and copyright.
 * Features:
 * - Background image with dark overlay
 * - Logo linking to home
 * - Navigation links
 * - Opening hours summary (same as #hours section)
 * - Social media icons (Instagram links to dastycoffee)
 * - Copyright notice
 */

// Social media icons from react-icons library
import Image from "next/image";
import Link from "next/link";
import { FaYoutube, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

// Footer navigation links
const links = [
  { href: "/#home", name: "Domov" },
  { href: "/#explore", name: "Objavovať" },
  { href: "/#about", name: "O nás" },
  { href: "/#menu", name: "Menu" },
  { href: "/#events", name: "Podujatia" },
  { href: "/#contact", name: "Kontakt" },
] as const;

// Social links — Instagram profil prevádzky
const socialLinks = [
  { href: "/", icon: <FaYoutube />, label: "YouTube" },
  { href: "/", icon: <FaFacebook />, label: "Facebook" },
  { href: "/", icon: <FaTwitter />, label: "Twitter" },
  {
    href: "https://www.instagram.com/dastycoffee/?hl=en",
    icon: <FaInstagram />,
    label: "Instagram",
  },
] as const;

const Footer = () => {
  return (
    // Footer with background image (bg-footer from tailwind config)
    <footer id="contact" className="bg-footer bg-cover bg-no-repeat pt-16 relative">
      {/* Dark Overlay - 90% opacity black overlay for text readability */}
      <div className="absolute w-full h-full bg-black/[0.90] z-10 top-0" />
      <div className="container mx-auto z-20 relative">
        <div className="flex flex-col items-center justify-center gap-14">
          {/* Footer Logo — rovnaké PNG ako v navigácii */}
          <Link
            href="/"
            className="relative mx-auto block h-12 w-[200px] md:h-14 md:w-[240px] xl:h-16 xl:w-[280px]"
          >
            <Image
              src="/assets/new_logo2.png"
              fill
              alt="DASTY"
              className="object-contain"
              sizes="(max-width: 768px) 200px, (max-width: 1280px) 240px, 280px"
            />
          </Link>

          {/* Footer Navigation — vedľa seba, na úzkom displeji sa zalamujú */}
          <nav className="flex max-w-[95vw] flex-row flex-wrap justify-center gap-x-4 gap-y-3 sm:gap-x-6 sm:gap-y-4 xl:gap-x-12">
            {links.map((link, index) => (
              <Link
                href={link.href}
                key={index}
                className="text-center text-[11px] uppercase tracking-widest text-white transition-all hover:text-accent sm:text-xs md:text-sm"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Otváracie hodiny (zhodné so sekciou #hours) */}
          <div className="w-full max-w-md text-center font-secondary text-white">
            <h3 className="mb-5 font-primary text-lg font-semibold uppercase tracking-[0.18em] text-accent md:text-xl">
              Otváracie hodiny
            </h3>
            <div className="space-y-4 text-[15px] leading-relaxed text-white/90 md:text-base">
              <div className="border-b border-white/10 pb-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Pondelok – piatok
                </p>
                <p>7:00 – 20:00</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Sobota
                </p>
                <p>8:00 – 22:00</p>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Nedeľa
                </p>
                <p>9:00 – 18:00</p>
              </div>
              <p className="pt-2 text-xs text-white/55">
                Pri sviatkoch sa môžeme riadiť osobitným rozvrhom — informácie nájdete na našich sociálnych sieťach.
              </p>
            </div>
          </div>

          {/* Social Media Icons - Circular buttons with border */}
          <ul className="flex text-white text-xl gap-4">
            {socialLinks.map((social, index) => (
              <li key={`social-${index}`}>
                <Link
                  href={social.href}
                  aria-label={social.label}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-white/[0.15] transition-all hover:text-accent"
                >
                  {social.icon}
                </Link>
              </li>
            ))}
          </ul>

          {/* Copyright Notice */}
          <div className="border-t border-white/10 text-[15px] text-white/70 font-light w-full flex items-center justify-center py-6">
            <p>&copy; {new Date().getFullYear()}. Všetky práva vyhradené.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
