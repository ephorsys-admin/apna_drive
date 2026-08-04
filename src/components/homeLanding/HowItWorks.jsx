import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Browse & Choose",
    desc: "Explore our fleet of hatchbacks, sedans, SUVs and bikes. Filter by category, seats, or price.",
    action: "Browse Fleet →",
    href: "/cars",
  },
  {
    num: "02",
    title: "Message on WhatsApp",
    desc: "Tap 'Rent on WhatsApp' on any vehicle card. We respond within minutes to confirm availability.",
    action: null,
  },
  {
    num: "03",
    title: "Confirm & Pay",
    desc: "We confirm your booking, share the advance amount, and lock in your slot instantly.",
    action: null,
  },
  {
    num: "04",
    title: "Doorstep Delivery",
    desc: "We deliver the vehicle to your address at your chosen time. No depot visits needed.",
    action: null,
  },
];

const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-[#0A1F1C] py-20 sm:py-18 relative overflow-hidden pb-20"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="mb-14 border-b border-white/10 pb-8">
        <span className="section-eyebrow block mb-3">How It Works</span>
         
          <h2
            id="how-it-works-heading"
            className="text-white leading-none font-bold"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              letterSpacing: "0.01em",
            }}
          >
            Rent in <span className="text-drive-gradient">4 Simple Steps</span>
          </h2>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              className="bg-brand-card border border-white/10 p-7 rounded-2xl flex flex-col justify-between min-h-[220px] hover:border-brand-cyan/40 hover:shadow-brand-glow transition-all duration-300 group"
            >
              <div>
                {/* Step number */}
                <div
                  className="text-4xl sm:text-6xl lg:text-6xl leading-none mb-5 font-bold transition-colors duration-300 text-slate-600 group-hover:text-drive-gradient"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                  }}
                >
                  {step.num}
                </div>
                <h3
  className="text-black font-bold text-lg mb-2 transition-all duration-300
             group-hover:bg-gradient-to-r
             group-hover:from-[#F4C430]
             group-hover:via-[#A3C644]
             group-hover:to-[#2E8B57]
             group-hover:bg-clip-text
             group-hover:text-transparent"

                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-slate-400 text-xs lg:text-md leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {step.desc}
                </p>
              </div>

              {step.action && (
                <a
                  href={step.href}
                  className="text-brand-gold text-sm font-mono mt-5 hover:text-brand-lime font-semibold transition-colors duration-200"
                >
                  {step.action}
                </a>
              )}
            </motion.div>
          ))}
        </div>

     
      </div>
    </section>
  );
};

export default HowItWorks;

