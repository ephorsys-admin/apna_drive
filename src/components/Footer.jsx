import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  MapPin,
  MessageCircle,
  ChevronDown,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Linkedin,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logoImg from "../assets/logo.png";

/* SEO link data — kept from original for discoverability */
const kiitRentalCars = [
  {
    label: "Swift Dzire Self Drive Car Rental In KIIT Area",
    to: "/cars/Swift-Dzire",
  },
  {
    label: "Carens Self Drive Car Rental In KIIT Area",
    to: "/cars/Carens-Clavis",
  },
  { label: "Ciaz Self Drive Car Rental In KIIT Area", to: "/cars/Ciaz-Delta" },
  {
    label: "Exter Self Drive Car Rental In KIIT Area",
    to: "/cars/Hyundai-Exter",
  },
  {
    label: "5 Seater Self Drive Car Rental In KIIT Area",
    to: "/cars",
    state: { activeTab: "sedan" },
  },
  {
    label: "Tata Nexon Self Drive Car Rental In KIIT Area",
    to: "/cars/Tata-Nexon",
  },
  {
    label: "Compact SUV Self Drive Car Rental In KIIT Area",
    to: "/cars",
    state: { activeTab: "suv" },
  },
  {
    label: "SUV Self Drive Car Rental In KIIT Area",
    to: "/cars",
    state: { activeTab: "suv" },
  },
  {
    label: "Hatchback Self Drive Car Rental In KIIT Area",
    to: "/cars",
    state: { activeTab: "hatchback" },
  },
  {
    label: "Sedan Self Drive Car Rental In KIIT Area",
    to: "/cars",
    state: { activeTab: "sedan" },
  },
  {
    label: "7 Seater Self Drive Car Rental In KIIT Area",
    to: "/cars",
    state: { activeTab: "suv" },
  },
  {
    label: "XUV500 Self Drive Car Rental In KIIT Area",
    to: "/cars/Mahindra-XUV-500",
  },
  {
    label: "Thar Self Drive Car Rental In KIIT Area",
    to: "/cars/Mahindra-Thar",
  },
  {
    label: "Scorpio N Self Drive Car Rental In KIIT Area",
    to: "/cars/Mahindra-Scorpio-N",
  },
  {
    label: "Brezza Self Drive Car Rental In KIIT Area",
    to: "/cars/Maruti-Suzuki-Brezza",
  },
  {
    label: "Fronx Self Drive Car Rental In KIIT Area",
    to: "/cars/Maruti-Suzuki-Fronx",
  },
  {
    label: "Venue Self Drive Car Rental In KIIT Area",
    to: "/cars/Hyundai-Venue",
  },
  {
    label: "Swift VXi Self Drive Car Rental In KIIT Area",
    to: "/cars/Swift-VXi",
  },
  {
    label: "Baleno Self Drive Car Rental In KIIT Area",
    to: "/cars/Baleno-Zeta",
  },
  { label: "i20 Self Drive Car Rental In KIIT Area", to: "/cars/i20-Asta" },
  { label: "i10 Self Drive Car Rental In KIIT Area", to: "/cars/i10-Nios" },
  {
    label: "Tiago Self Drive Car Rental In KIIT Area",
    to: "/cars/Tiago-XT-Rhythm",
  },
];

const exploreMoreText = [
  "Best Self Drive Car Rental In KIIT",
  "Best Self Drive Car Rental In KIIT Square",
  "Best Self Drive Car Rental In KIIT Road",
  "Best Self Drive Car Rental In KIIT University",
  "Best Self Drive Car Rental In Patia",
  "Best Self Drive Car Rental In Chandrasekharpur",
  "Best Self Drive Car Rental In Bhubaneswar",
  "Best Self Drive Car Rental In Infocity",
  "Best Self Drive Car Rental In Infocity Road",
];

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Cars", to: "/cars" },
  { label: "Bikes", to: "/bike" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

const FLEET_LINKS = [
  { label: "Sedan Cars", to: "/cars", state: { activeTab: "sedan" } },
  { label: "Hatchback Cars", to: "/cars", state: { activeTab: "hatchback" } },
  { label: "SUV Cars", to: "/cars", state: { activeTab: "suv" } },
  { label: "Bikes & Scooters", to: "/bike" },
];

/* Fill in real profile URLs — set any you don't have to null and it'll be skipped */
const SOCIAL_LINKS = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/apnadrive",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/apnadrive",
    label: "Instagram",
  },
  { icon: Twitter, href: "https://x.com/apnadrive", label: "X" },
  { icon: Facebook, href: "https://facebook.com/apnadrive", label: "Facebook" },
  { icon: Youtube, href: "https://youtube.com/@apnadrive", label: "YouTube" },
];

const SEO_ACCORDION = ({ title, items }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left transition-colors group"
      >
        <span className="text-xs font-mono text-white uppercase tracking-widest group-hover:text-brand-cyan transition-colors">
          {title}
        </span>
        <ChevronDown
          size={14}
          className={`text-slate-500 transition-transform duration-300 ${open ? "rotate-180 text-brand-lime" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <div className="pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {items}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Footer = () => {
  return (
    <footer
      className="relative overflow-hidden border-t border-white/10"
      style={{ backgroundColor: "#0A1F1C" }}
      aria-label="Site footer"
    >
      {/* Soft ambient glows — cyan (blue) + lime (green) to match theme */}
      <div className="absolute -top-20 left-1/4 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-lime/10 rounded-full blur-3xl pointer-events-none" />

      {/* ── MAIN FOOTER ── */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center">
              <img
                src={logoImg}
                alt="Apna Drive Logo"
                className="h-16 w-auto sm:h-20 md:h-24 object-contain transition-all duration-300 hover:scale-105"
              />
            </div>
            <p className="text-white text-sm leading-relaxed max-w-xs mb-6">
              Bhubaneswar's premier self-drive car &amp; bike rental platform.
              Seamless WhatsApp booking, doorstep delivery, 100% verified fleet,
              and zero hidden fees.
            </p>

            {/* Contact quick links */}
            <div className="space-y-3">
              <a
                href="https://wa.me/919658041110"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm group"
              >
                <div className="w-7 h-7 rounded-lg bg-wa/10 flex items-center justify-center ">
                  <MessageCircle size={14} className="text-wa flex-shrink-0" />
                </div>
                <span className="text-white group-hover:text-white transition-colors font-mono font-medium">
                  +91 9658041110
                </span>
              </a>
              <a
                href="tel:+918551004444"
                className="flex items-center gap-2.5 text-sm group"
              >
                <div className="w-7 h-7 rounded-lg bg-brand-cyan/10 flex items-center justify-center">
                  <Phone size={14} className="text-brand-cyan flex-shrink-0" />
                </div>
                <span className="text-white group-hover:text-white transition-colors font-mono font-medium">
                  855 100 4444
                </span>
              </a>
              <div className="flex items-start gap-2.5 text-sm">
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} className="text-white" />
                </div>
                <span className="text-white text-xs leading-relaxed">
                  KIIT Square, KIIT Rd, Patia,
                  <br />
                  Bhubaneswar, Odisha 751024
                </span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-mono text-brand-gold uppercase tracking-widest mb-5 font-semibold">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white hover:text-[#F59E0B]  transition-colors duration-200"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fleet */}
          <div>
            <h3 className="text-xs font-mono text-brand-gold  uppercase tracking-widest mb-5 font-semibold">
              Fleet
            </h3>
            <ul className="space-y-3">
              {FLEET_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    state={item.state}
                    className="text-sm text-white hover:text-[#F59E0B] transition-colors duration-200"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-xs font-mono text-brand-gold  uppercase tracking-widest mb-5 font-semibold">
              Quick Reserve
            </h3>
            <a
              href="https://wa.me/919658041110?text=Hi%2C%20I'd%20like%20to%20rent%20a%20vehicle."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-sm py-3 mb-3 rounded-xl shadow-lg"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Booking
            </a>
            <a
              href="tel:+919658041110"
              className="border w-full text-sm py-3 flex items-center justify-center gap-2 rounded-xl"
            >
              <Phone size={14} className="text-[#F59E0B]" />
              <span className="text-[#F59E0B]">Call 855 100 4444</span>
            </a>
          </div>
        </div>

        {/* ── SOCIAL ICON ROW ── */}
        <div className="flex items-center gap-3 mb-10">
          {SOCIAL_LINKS.filter((s) => s.href).map(
            ({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white hover:text-[#F59E0B] hover:bg-white hover:border-brand-lime transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ),
          )}
        </div>
      </div>

      {/* ── GIANT WATERMARK WORDMARK — bleeds off top/bottom, clipped by footer overflow ── */}
      <div
        className="pointer-events-none select-none absolute inset-x-0
             bottom-20 sm:bottom-8 md:bottom-6 lg:bottom-4
             px-4 text-center leading-none font-extrabold uppercase tracking-tight
             whitespace-nowrap overflow-hidden z-0 tracking-[0.15em]"
        style={{
          fontSize: "clamp(2.5rem, 10vw, 13rem)",
        }}
        aria-hidden="true"
      >
        <span className="text-white/5 ">APNA </span>

        <span className="bg-gradient-to-r from-[#F7D76B]/80 via-[#DDB63E]/90 to-[#4E9F4A]/80 bg-clip-text text-transparent">
          DRIVE
        </span>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-white/10 py-5  relative z-10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-mono text-white flex items-center gap-2 flex-wrap justify-center">
            © {new Date().getFullYear()}{" "}
            <span className="text-drive-gradient font-bold">Apna Drive</span>{" "}
            Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-white">
            <span className="text-white/20">•</span>

            <a
              href="https://ephorsys.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1 hover:text-brand-lime transition-colors"
            >
              <span className="text-white/60">Developed by</span>
              <span className="font-semibold bg-gradient-to-r from-brand-gold via-brand-lime to-brand-green bg-clip-text text-transparent">
                Ephorsys
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
