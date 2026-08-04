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
      className="bg-[#0A1F1C] py-10 sm:py-10 relative overflow-hidden border-y border-slate-200 text-slate-900"
      aria-labelledby="features-heading"
    >
      {/* Background subtle decoration */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-slate-200 pb-8 gap-4">
          <div>
          
            <span className="section-eyebrow block mb-3">Why Choose Apna Drive</span>
            <h2
              className="text-white leading-none font-bold"
              id="features-heading"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              What Sets <span className="text-drive-gradient">Us Apart</span>
            </h2>
          </div>
          <p
            className="text-white text-sm max-w-xs leading-relaxed font-medium"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Six key reasons why students, tourists, and locals across Bhubaneswar trust Apna Drive.
          </p>
        </div>

        {/* Feature list */}
        <div className="divide-y divide-slate-200">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
              className="group flex items-start gap-6 sm:gap-10 py-7 rounded-2xl hover:bg-green-500 border border-transparent hover:border-slate-200 hover:shadow-lg transition-all duration-300 px-6"
            >
              {/* Number */}
              <span
                className="text-5xl sm:text-4 xl leading-none flex-shrink-0 transition-colors duration-300 font-extrabold text-drive-gradient group-hover:text-brand-navy "
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  letterSpacing: "0",
                }}
              >
                {f.num}
              </span>

              {/* Content */}
              <div className="flex-1 pt-1">
                <h3
                  className="text-white font-extrabold text-xl mb-1.5 group-hover:text-drive-gradient transition-colors duration-200"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-white text-xs lg:text-sm leading-relaxed font-medium"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {f.desc}
                </p>
              </div>

            
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

