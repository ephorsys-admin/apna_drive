import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, Phone } from "lucide-react";
import SEO from "../components/SEO";

const FAQ_CATEGORIES = [
  {
    category: "Booking & Reservation",
    items: [
      {
        q: "How do I book a vehicle?",
        a: "Browse our fleet, tap 'Rent on WhatsApp' on any vehicle card, and we'll confirm your booking within minutes. No app downloads required.",
      },
      {
        q: "Is advance booking required?",
        a: "We recommend booking at least 2–3 hours in advance for weekdays, and 24 hours for weekends or peak days. Last-minute bookings are accepted subject to availability.",
      },
      {
        q: "Can I cancel or modify my booking?",
        a: "Yes. Send us a WhatsApp message at least 4 hours before your rental start time for cancellations or changes. Advance deposits may be partially non-refundable.",
      },
    ],
  },
  {
    category: "Documents & Eligibility",
    items: [
      {
        q: "What documents are required?",
        a: "You need: (1) Valid Indian Driving Licence, (2) Aadhaar card or government-issued photo ID, and (3) Security deposit amount.",
      },
      {
        q: "Is there a minimum age requirement?",
        a: "Yes — minimum 18 years for bikes (with valid 2-wheeler DL), and 18 years for cars with a valid 4-wheeler DL.",
      },
      {
        q: "Can tourists or out-of-state visitors rent?",
        a: "Yes, we accept tourists with a valid DL from any Indian state. International DL holders should contact us before booking.",
      },
    ],
  },
  {
    category: "Pricing & Payments",
    items: [
      {
        q: "What is included in the rental price?",
        a: "The rental price covers the vehicle only. Fuel, tolls, and parking are your responsibility. There are no hidden charges.",
      },
      {
        q: "Is a security deposit required?",
        a: "Yes, a refundable security deposit is collected at pickup. The amount varies by vehicle. It is fully returned upon safe vehicle return with the same fuel level.",
      },
      {
        q: "What payment modes are accepted?",
        a: "We accept UPI (GPay, PhonePe, Paytm), bank transfer, and cash. Cards are not currently supported.",
      },
    ],
  },
  {
    category: "Vehicle & Rental",
    items: [
      {
        q: "Can I rent for outstation trips?",
        a: "Yes! Outstation trips are allowed. Additional per-km charges apply beyond the city limit. Contact us on WhatsApp for a custom quote.",
      },
      {
        q: "What if the vehicle breaks down?",
        a: "Unlikely — all our vehicles are regularly serviced. But if it happens, call us immediately. We'll arrange a replacement or assist within the hour.",
      },
      {
        q: "Can I extend my rental period?",
        a: "Yes, subject to vehicle availability. Message us before your rental ends to extend. Failure to return on time without notice may attract additional charges.",
      },
    ],
  },
];

/* =========================================================
   ACCORDION ITEM
========================================================= */

const AccordionItem = ({
  q,
  a,
  isOpen,
  onToggle,
  index,
}) => {
  const ref = useRef(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-40px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.05,
        duration: 0.4,
      }}
      className="accordion-item"
    >
      <button
        type="button"
        className="accordion-trigger group text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className={`pr-6 font-bold text-base transition-colors ${
            isOpen
              ? "text-brand-gold"
              : "text-black group-hover:text-drive-gradient"
          }`}
        >
          {q}
        </span>

        <span
          className={`flex-shrink-0 w-7 h-7 rounded-lg border border-black/10 flex items-center justify-center transition-all duration-200 ${
            isOpen
              ? "bg-brand-gold/10 border-brand-gold text-brand-gold"
              : "bg-brand-card text-slate-400 group-hover:border-drive-gradient group-hover:text-drive-gradient"
          }`}
        >
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.3,
              ease: [0.04, 0.62, 0.23, 0.98],
            }}
            style={{
              overflow: "hidden",
            }}
          >
            <p className="pb-6 text-sm text-gray-700 leading-relaxed max-w-2xl font-normal">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* =========================================================
   FAQ PAGE
========================================================= */

const FAQPage = () => {
  const [openKey, setOpenKey] = useState(null);

  const toggle = (key) => {
    setOpenKey((currentKey) =>
      currentKey === key ? null : key
    );
  };

  return (
    <>
      {/* =====================================================
          SEO
      ===================================================== */}

      <SEO
        title="FAQ — Apna Drive Self-Drive Rentals Bhubaneswar"
        description="Frequently asked questions about Apna Drive car and bike rentals in Bhubaneswar. Documents required, pricing, booking process, and more."
        url="https://rentridecar.com/faq"
        canonical="https://rentridecar.com/faq"
        keywords="car rental faq bhubaneswar, self drive rental questions, apna drive help"
      />

      <div className="bg-white min-h-screen pt-[var(--nav-height,72px)] text-slate-900">

        {/* =====================================================
            HERO
        ===================================================== */}

        <div className="border-b border-black/10 py-16 sm:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">

            <span className="section-eyebrow block mb-4">
              ◈ Help Center
            </span>

            <h1
              className="text-black leading-none mb-4 font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3rem, 7vw, 6rem)",
                letterSpacing: "0.01em",
              }}
            >
              Frequently Asked
              <br />

              <span className="text-drive-gradient">
                Questions
              </span>
            </h1>

           <p className="text-black/80 text-sm sm:text-base max-w-lg font-medium">
              Everything you need to know before renting a car or bike with
              Apna Drive in Bhubaneswar.
            </p>

          </div>
        </div>

        {/* =====================================================
            MAIN — TWO COLUMN
        ===================================================== */}
{/* =====================================================
    MAIN — TWO COLUMN
===================================================== */}

<div
  className="
    max-w-[1400px]
    mx-auto
    px-5
    sm:px-8
    lg:px-12
    py-16

    grid
    grid-cols-1
    lg:grid-cols-[1fr_340px]

    items-start

    gap-10
    lg:gap-16
  "
>

  {/* LEFT — ACCORDION CATEGORIES */}
  <div className="space-y-12">
    {FAQ_CATEGORIES.map((cat, catIdx) => (
      <div key={catIdx}>
        <h2 className="text-xs font-mono text-drive-gradient uppercase tracking-widest mb-6 font-semibold">
          {cat.category}
        </h2>
        <div>
          {cat.items.map((item, itemIdx) => {
            const key = `${catIdx}-${itemIdx}`;
            return (
              <AccordionItem
                key={key}
                q={item.q}
                a={item.a}
                isOpen={openKey === key}
                onToggle={() => toggle(key)}
                index={itemIdx}
              />
            );
          })}
        </div>
      </div>
    ))}
  </div>

  {/* RIGHT — STICKY CONTACT CARD */}
  <div
    className="
      lg:sticky
      lg:top-24
      space-y-5
    "
    style={{ alignSelf: "start" }}
  >
    {/* CONTACT CARD */}
    <div className="bg-[#f8fafc] border border-slate-200 p-6 rounded-2xl shadow-brand-card">
      <h3
        className="text-black text-2xl mb-1 font-bold"
        style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
      >
        Still Have Questions?
      </h3>
      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
        Our team responds on WhatsApp within minutes.
      </p>
      <a
        href="https://wa.me/919827474611"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp text-sm py-3.5 mb-3 rounded-xl font-bold shadow-md"
      >
        <MessageCircle size={16} />
        Chat on WhatsApp
      </a>
      <a href="tel:+919827474611" className="w-full block group">
        <button
          type="button"
          className="w-full text-black hover:border-drive-gradient border border-black transition-colors text-sm py-3 rounded-xl flex items-center justify-center gap-2 font-semibold group"
        >
          <Phone size={14} className="text-black hover:text-drive-gradient transition-colors" />
          <span className="text-black group-hover:text-drive-gradient">+91 9827474611
</span>
        </button>
      </a>
    </div>

    {/* QUICK FACTS */}
    <div className="bg-[#f8fafc] border border-slate-200 p-5 rounded-2xl shadow-brand-card">
      <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4 font-semibold">
        Quick Facts
      </p>
      {[
        ["Minimum rental", "12 hours"],
        ["Fuel policy", "Not included"],
        ["Deposit", "Refundable"],
        ["Support", "24/7 WhatsApp"],
        ["Age limit", "18+ years"],
      ].map(([k, v]) => (
        <div key={k} className="flex justify-between py-2.5 border-b border-slate-200 last:border-0">
          <span className="text-xs text-slate-500 font-mono font-medium">{k}</span>
          <span className="text-xs text-black font-bold">{v}</span>
        </div>
      ))}
    </div>
  </div>
</div>
      </div>
    </>
  );
};

export default FAQPage;