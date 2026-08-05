import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "What documents do I need to rent a car?",
    a: "You need a valid Indian driving licence (DL), an Aadhaar card or any government-issued photo ID, and a security deposit. That's it.",
  },
  {
    q: "Is fuel included in the rental price?",
    a: "No — fuel is on you. We provide the vehicle with a set fuel level and expect it returned the same way. This keeps your pricing fair and transparent.",
  },
  {
    q: "Can I extend my rental duration?",
    a: "Absolutely. Just send us a WhatsApp message before your rental ends. Extensions are subject to vehicle availability.",
  },
  {
    q: "What is the minimum rental duration?",
    a: "Our minimum rental slot is 12 hours. We also offer 24-hour plans for full-day flexibility.",
  },
  {
    q: "Is there a security deposit?",
    a: "Yes. A refundable security deposit is required at the time of booking. It is fully returned upon safe return of the vehicle.",
  },
  {
    q: "Do you offer outstation trips?",
    a: "Yes! We support outstation trips. Additional kilometre charges may apply depending on the destination. Contact us on WhatsApp for a custom quote.",
  },
];

const AccordionItem = ({ item, index, isOpen, onToggle }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
      className="accordion-item"
    >
      <button
        className="accordion-trigger group text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
        id={`faq-btn-${index}`}
        aria-controls={`faq-panel-${index}`}
      >
        <span className={`pr-6 font-bold transition-colors ${isOpen ? "text-brand-gold" : "text-black group-hover:text-[#F59E0B]"}`}>
          {item.q}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-lg border border-black/10 flex items-center justify-center transition-all duration-200 ${
            isOpen ? "bg-brand-gold/10 border-brand-gold text-brand-gold" : "bg-brand-card text-slate-400 group-hover:border-[#F59E0B] group-hover:text-[#F59E0B]"
          }`}
        >
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${index}`}
            role="region"
            aria-labelledby={`faq-btn-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="pb-6 text-sm text-slate-300 leading-relaxed max-w-2xl font-normal"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      className="bg-brand-dark py-10 sm:py-10 mb-3 border-t border-black/10 relative overflow-hidden"
      aria-labelledby="faq-section-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="mb-12 border-b border-black/10 pb-8">
          <span className="section-eyebrow block mb-3">Frequently Asked Questions</span>
          <h2
            id="faq-section-heading"
            className="text-black leading-none font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              letterSpacing: "0.01em",
            }}
          >
            Common <span className="text-drive-gradient">Questions</span>
          </h2>
        </div>

        <div className="max-w-3xl text-sm">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <p className="text-slate-400 text-sm font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Still have questions about your rental?
          </p>
          <a
            href="https://wa.me/9827474611"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm py-3 px-6 max-w-fit rounded-xl shadow-lg"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

