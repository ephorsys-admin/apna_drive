import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const FEATURES = [
  {
    num: "01",
    title: "Doorstep Pickup & Drop",
    desc: "We deliver the vehicle to your location in KIIT, Patia, Infocity, or Chandrasekharpur — no travel required.",
  },
  {
    num: "02",
    title: "Transparent Pricing",
    desc: "No hidden fees. What you see is what you pay. Fuel is on you, everything else is included.",
  },
  {
    num: "03",
    title: "Fully Insured Fleet",
    desc: "Every vehicle in our fleet is comprehensively insured and regularly serviced for your safety.",
  },
  {
    num: "04",
    title: "Flexible Plans",
    desc: "Choose from 12-hour or 24-hour rental slots. Extend anytime — just send us a WhatsApp.",
  },
  {
    num: "05",
    title: "Instant WhatsApp Booking",
    desc: "No apps. No forms. Message us, confirm your slot, and we handle the rest.",
  },
  {
    num: "06",
    title: "24/7 Support",
    desc: "Something off? We're always reachable — day or night — to resolve any concern quickly.",
  },
];

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-ink py-20 sm:py-28"
      aria-labelledby="features-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-bone/5 pb-8 gap-4">
          <div>
            <span className="section-eyebrow block mb-3">◈ Why Apna Drive</span>
            <h2
              className="text-bone leading-none"
              id="features-heading"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              What Sets Us Apart
            </h2>
          </div>
          <p
            className="text-bone/40 text-sm max-w-xs leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Six reasons why hundreds of Bhubaneswar residents choose Apna Drive
            for every trip.
          </p>
        </div>

        {/* Editorial numbered list */}
        <div className="divide-y divide-bone/5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="group flex items-start gap-6 sm:gap-10 py-7 hover:bg-ash/40 transition-colors duration-300 px-2"
            >
              {/* Number */}
              <span
                className="text-5xl sm:text-6xl leading-none flex-shrink-0 transition-colors duration-300"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  color: "var(--gold-dim)",
                  letterSpacing: "0",
                }}
              >
                {f.num}
              </span>

              {/* Content */}
              <div className="flex-1 pt-1">
                <h3
                  className="text-bone font-semibold text-lg mb-1.5 group-hover:text-gold transition-colors duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-bone/40 text-sm leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {f.desc}
                </p>
              </div>

              {/* Arrow (appears on hover) */}
              <div className="flex-shrink-0 pt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-gold text-xl">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;