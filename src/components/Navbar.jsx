import React, { memo, useEffect, useMemo, useState } from "react";
import { Menu, X, Phone, ChevronRight } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────── NAV DATA ─────────────────── */
const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Cars", href: "/cars" },
  { name: "Bikes", href: "/bike" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

/* ─────────────────── VARIANTS ─────────────────── */
const drawerVariants = {
  hidden: { x: "-100%" },
  visible: { x: 0, transition: { duration: 0.45, ease: [0.32, 0, 0.67, 0] } },
  exit: { x: "-100%", transition: { duration: 0.35, ease: [0.32, 0, 0.67, 0] } },
};

const drawerItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.06 + 0.15, duration: 0.4, ease: "easeOut" },
  }),
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

/* ─────────────────── DESKTOP NAV ITEM ─────────────────── */
const DesktopNavItem = memo(({ item }) => (
  <NavLink to={item.href} end={item.href === "/"}>
    {({ isActive }) => (
      <span
        className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
          isActive ? "text-bone" : "text-bone/50 hover:text-bone"
        }`}
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {item.name}
        {isActive && (
          <motion.span
            layoutId="nav-active"
            className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </span>
    )}
  </NavLink>
));

/* ─────────────────── MOBILE NAV ITEM ─────────────────── */
const MobileNavItem = memo(({ item, i, onClick }) => (
  <NavLink to={item.href} end={item.href === "/"} onClick={onClick}>
    {({ isActive }) => (
      <motion.div
        custom={i}
        variants={drawerItemVariants}
        initial="hidden"
        animate="visible"
        className={`flex items-center justify-between px-6 py-5 border-b border-bone/5 group transition-colors duration-200 ${
          isActive ? "bg-ash" : "hover:bg-ash"
        }`}
      >
        <span
          className={`text-lg font-display tracking-wider ${
            isActive ? "text-gold" : "text-bone"
          }`}
          style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
        >
          {item.name}
        </span>
        <ChevronRight
          size={16}
          className={`transition-transform duration-200 group-hover:translate-x-1 ${
            isActive ? "text-gold" : "text-bone/30"
          }`}
        />
      </motion.div>
    )}
  </NavLink>
));

/* ─────────────────── NAVBAR ─────────────────── */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const navItems = useMemo(() => NAV_ITEMS, []);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* ─── NAVBAR ─── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        } ${
          isScrolled
            ? "bg-ink/95 backdrop-blur-xl border-b border-bone/5"
            : "bg-transparent"
        }`}
        style={{ height: "var(--nav-height, 72px)" }}
      >
        <div className="h-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center gap-1 select-none"
            aria-label="Apna Drive Home"
          >
            <span
              className="text-2xl sm:text-3xl text-bone"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
            >
              APNA
            </span>
            <span
              className="text-2xl sm:text-3xl text-gold ml-1"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
            >
              DRIVE
            </span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <DesktopNavItem key={item.name} item={item} />
            ))}
          </div>

          {/* RIGHT — PHONE + MENU */}
          <div className="flex items-center gap-4 lg:gap-6">
            {/* Phone */}
            <a
              href="tel:8551004444"
              className="hidden lg:flex items-center gap-3 group"
              aria-label="Call us: 855 100 4444"
            >
              <div className="w-9 h-9 flex items-center justify-center border border-bone/10 group-hover:border-gold/40 transition-colors duration-300">
                <Phone size={15} className="text-gold" />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[10px] text-bone/40 font-mono uppercase tracking-widest">
                  Need help?
                </span>
                <span className="text-sm font-semibold text-bone group-hover:text-gold transition-colors duration-300">
                  855 100 4444
                </span>
              </div>
            </a>

            {/* Admin link (desktop only, subtle) */}
          

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden flex items-center justify-center w-10 h-10 border border-bone/10 hover:border-bone/30 transition-colors duration-200"
              aria-label="Open navigation menu"
            >
              <Menu size={18} className="text-bone" />
            </button>
          </div>
        </div>
      </nav>

      {/* ─── MOBILE OVERLAY ─── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-ink/80 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* ─── MOBILE DRAWER ─── */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 left-0 h-full w-[85vw] max-w-xs bg-carbon z-50 lg:hidden flex flex-col"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-bone/5">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-1"
              >
                <span
                  className="text-2xl text-bone"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
                >
                  APNA
                </span>
                <span
                  className="text-2xl text-gold ml-1"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
                >
                  DRIVE
                </span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 flex items-center justify-center border border-bone/10"
                aria-label="Close menu"
              >
                <X size={16} className="text-bone" />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 overflow-y-auto">
              {navItems.map((item, i) => (
                <MobileNavItem
                  key={item.name}
                  item={item}
                  i={i}
                  onClick={() => setIsOpen(false)}
                />
              ))}
            </nav>

            {/* Drawer Footer */}
            <div className="px-6 py-6 border-t border-bone/5">
              <a
                href="tel:8551004444"
                className="flex items-center gap-3 mb-4"
              >
                <Phone size={14} className="text-gold" />
                <span className="text-sm font-semibold text-bone">855 100 4444</span>
              </a>
              <a
                href="https://wa.me/919658041110"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm py-3"
                style={{ borderRadius: 0 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="block mt-3 text-center text-[10px] font-mono text-bone/20 uppercase tracking-widest"
              >
                Admin Panel
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
