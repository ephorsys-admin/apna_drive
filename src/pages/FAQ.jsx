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

const AccordionItem = ({ q, a, isOpen, onToggle, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="accordion-item"
    >
      <button
        className="accordion-trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="pr-6 text-left text-base">{q}</span>
        <span
          className="flex-shrink-0 w-5 h-5 border border-bone/10 flex items-center justify-center"
          style={{ color: isOpen ? "var(--gold)" : "var(--bone-dim)" }}
        >
          {isOpen ? <Minus size={11} /> : <Plus size={11} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.04, 0.62, 0.23, 0.98] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-6 text-sm text-bone/50 leading-relaxed max-w-2xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQPage = () => {
  const [openKey, setOpenKey] = useState(null);

  const toggle = (key) => setOpenKey(openKey === key ? null : key);

  return (
    <>
      <SEO
        title="FAQ — Apna Drive Self-Drive Rentals Bhubaneswar"
        description="Frequently asked questions about Apna Drive car and bike rentals in Bhubaneswar. Documents required, pricing, booking process, and more."
        url="https://rentridecar.com/faq"
        canonical="https://rentridecar.com/faq"
        keywords="car rental faq bhubaneswar, self drive rental questions, apna drive help"
      />

      <div className="bg-ink min-h-screen pt-[var(--nav-height,72px)]">
        {/* ── HERO ── */}
        <div className="border-b border-bone/5 py-16 sm:py-24">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <span className="section-eyebrow block mb-4">◈ Help Center</span>
            <h1
              className="text-bone leading-none mb-4"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3rem, 7vw, 6rem)",
                letterSpacing: "0.01em",
              }}
            >
              Frequently Asked
              <br />
              <span style={{ color: "var(--gold)" }}>Questions</span>
            </h1>
            <p className="text-bone/40 text-base max-w-xl leading-relaxed">
              Everything you need to know before renting a car or bike with
              Apna Drive in Bhubaneswar.
            </p>
          </div>
        </div>

        {/* ── MAIN — Two Column ── */}
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-16">

          {/* Left — Accordion categories */}
          <div className="space-y-12">
            {FAQ_CATEGORIES.map((cat, catIdx) => (
              <div key={catIdx}>
                <h2
                  className="text-[11px] font-mono text-gold uppercase tracking-widest mb-6"
                >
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

          {/* Right — Sticky contact card */}
          <div className="lg:sticky lg:top-24 self-start space-y-4">
            <div className="bg-ash border border-bone/5 p-6">
              <h3
                className="text-bone text-xl mb-1"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
              >
                Still Have Questions?
              </h3>
              <p className="text-bone/40 text-sm mb-6 leading-relaxed">
                Our team responds on WhatsApp within minutes.
              </p>

              <a
                href="https://wa.me/919658041110"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm py-3.5 mb-3"
                style={{ borderRadius: 0 }}
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>

              <a href="tel:+919658041110" className="w-full block">
                <button className="w-full btn-outline text-sm py-3 flex items-center justify-center gap-2">
                  <Phone size={13} />
                  +91 9658 041110
                </button>
              </a>
            </div>

            {/* Quick facts */}
            <div className="bg-ash border border-bone/5 p-5">
              <p className="text-[10px] font-mono text-bone/25 uppercase tracking-widest mb-4">
                Quick Facts
              </p>
              {[
                ["Minimum rental", "12 hours"],
                ["Fuel policy", "Not included"],
                ["Deposit", "Refundable"],
                ["Support", "24/7 WhatsApp"],
                ["Age limit", "18+ years"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5 border-b border-bone/5 last:border-0">
                  <span className="text-xs text-bone/30 font-mono">{k}</span>
                  <span className="text-xs text-bone/60 font-semibold">{v}</span>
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
