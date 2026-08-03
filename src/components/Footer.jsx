import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

/* SEO link data — kept from original for discoverability */
const kiitRentalCars = [
  { label: "Swift Dzire Self Drive Car Rental In KIIT Area", to: "/cars/Swift-Dzire" },
  { label: "Carens Self Drive Car Rental In KIIT Area", to: "/cars/Carens-Clavis" },
  { label: "Ciaz Self Drive Car Rental In KIIT Area", to: "/cars/Ciaz-Delta" },
  { label: "Exter Self Drive Car Rental In KIIT Area", to: "/cars/Hyundai-Exter" },
  { label: "5 Seater Self Drive Car Rental In KIIT Area", to: "/cars", state: { activeTab: "sedan" } },
  { label: "Tata Nexon Self Drive Car Rental In KIIT Area", to: "/cars/Tata-Nexon" },
  { label: "Compact SUV Self Drive Car Rental In KIIT Area", to: "/cars", state: { activeTab: "suv" } },
  { label: "SUV Self Drive Car Rental In KIIT Area", to: "/cars", state: { activeTab: "suv" } },
  { label: "Hatchback Self Drive Car Rental In KIIT Area", to: "/cars", state: { activeTab: "hatchback" } },
  { label: "Sedan Self Drive Car Rental In KIIT Area", to: "/cars", state: { activeTab: "sedan" } },
  { label: "7 Seater Self Drive Car Rental In KIIT Area", to: "/cars", state: { activeTab: "suv" } },
  { label: "XUV500 Self Drive Car Rental In KIIT Area", to: "/cars/Mahindra-XUV-500" },
  { label: "Thar Self Drive Car Rental In KIIT Area", to: "/cars/Mahindra-Thar" },
  { label: "Scorpio N Self Drive Car Rental In KIIT Area", to: "/cars/Mahindra-Scorpio-N" },
  { label: "Brezza Self Drive Car Rental In KIIT Area", to: "/cars/Maruti-Suzuki-Brezza" },
  { label: "Fronx Self Drive Car Rental In KIIT Area", to: "/cars/Maruti-Suzuki-Fronx" },
  { label: "Venue Self Drive Car Rental In KIIT Area", to: "/cars/Hyundai-Venue" },
  { label: "Swift VXi Self Drive Car Rental In KIIT Area", to: "/cars/Swift-VXi" },
  { label: "Baleno Self Drive Car Rental In KIIT Area", to: "/cars/Baleno-Zeta" },
  { label: "i20 Self Drive Car Rental In KIIT Area", to: "/cars/i20-Asta" },
  { label: "i10 Self Drive Car Rental In KIIT Area", to: "/cars/i10-Nios" },
  { label: "Tiago Self Drive Car Rental In KIIT Area", to: "/cars/Tiago-XT-Rhythm" },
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

const SEO_ACCORDION = ({ title, items }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-bone/5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left transition-colors group"
      >
        <span className="text-[11px] font-mono text-bone/25 uppercase tracking-widest group-hover:text-bone/50 transition-colors">
          {title}
        </span>
        <ChevronDown
          size={13}
          className={`text-bone/20 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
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
            <div className="pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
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
    <footer className="bg-carbon border-t border-bone/5" aria-label="Site footer">

      {/* ── MAIN FOOTER ── */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-14">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span
                className="text-3xl text-bone"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
              >
                APNA
              </span>
              <span
                className="text-3xl text-gold ml-1"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
              >
                DRIVE
              </span>
            </div>
            <p className="text-bone/40 text-sm leading-relaxed max-w-xs mb-6">
              Bhubaneswar's trusted self-drive car &amp; bike rental. WhatsApp
              booking, doorstep delivery, zero hidden charges.
            </p>

            {/* Contact quick links */}
            <div className="space-y-3">
              <a
                href="https://wa.me/919658041110"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm group"
              >
                <MessageCircle size={13} className="text-wa flex-shrink-0" />
                <span className="text-bone/40 group-hover:text-bone transition-colors font-mono">+91 9658041110</span>
              </a>
              <a href="tel:+918551004444" className="flex items-center gap-2 text-sm group">
                <Phone size={13} className="text-gold flex-shrink-0" />
                <span className="text-bone/40 group-hover:text-bone transition-colors font-mono">855 100 4444</span>
              </a>
              <div className="flex items-start gap-2 text-sm">
                <MapPin size={13} className="text-bone/20 flex-shrink-0 mt-0.5" />
                <span className="text-bone/30 text-xs leading-relaxed">
                  KIIT Square, KIIT Rd, Patia,
                  <br />Bhubaneswar, Odisha 751024
                </span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[10px] font-mono text-bone/25 uppercase tracking-widest mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-bone/40 hover:text-bone transition-colors duration-200"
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
            <h3 className="text-[10px] font-mono text-bone/25 uppercase tracking-widest mb-5">
              Fleet
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Sedan Cars", to: "/cars", state: { activeTab: "sedan" } },
                { label: "Hatchback Cars", to: "/cars", state: { activeTab: "hatchback" } },
                { label: "SUV Cars", to: "/cars", state: { activeTab: "suv" } },
                { label: "Bikes & Scooters", to: "/bike" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    state={item.state}
                    className="text-sm text-bone/40 hover:text-bone transition-colors duration-200"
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
            <h3 className="text-[10px] font-mono text-bone/25 uppercase tracking-widest mb-5">
              Book Now
            </h3>
            <a
              href="https://wa.me/919658041110?text=Hi%2C%20I'd%20like%20to%20rent%20a%20vehicle."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-sm py-3 mb-3"
              style={{ borderRadius: 0 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
            <a href="tel:+919658041110" className="btn-outline w-full text-sm py-3 flex items-center justify-center gap-2">
              <Phone size={12} />
              Call to Book
            </a>
          </div>
        </div>

        {/* ── SEO ACCORDIONS ── */}
        <div className="space-y-0">
          <SEO_ACCORDION
            title="Self Drive Car Rentals in KIIT — Browse by Model"
            items={kiitRentalCars.map((car, i) => (
              <Link
                key={i}
                to={car.to}
                state={car.state}
                className="text-xs text-bone/25 hover:text-bone/60 transition-colors duration-200 block leading-relaxed"
              >
                {car.label}
              </Link>
            ))}
          />
          <SEO_ACCORDION
            title="Explore Self Drive Rentals Across Bhubaneswar"
            items={exploreMoreText.map((text, i) => (
              <span key={i} className="text-xs text-bone/20 block leading-relaxed">
                {text}
              </span>
            ))}
          />
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-bone/5 py-5">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] font-mono text-bone/20">
            © {new Date().getFullYear()} Apna Drive. All rights reserved.
          </p>
          <p className="text-[11px] font-mono text-bone/15">
            Self-Drive Car Rental · Bhubaneswar, Odisha
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;