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
      className="bg-[#0A1F1C] py-20 sm:py-18 relative overflow-hidden"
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
                  className="text-6xl sm:text-7xl leading-none mb-5 font-bold transition-colors duration-300 text-slate-600 group-hover:text-drive-gradient"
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
                  className="text-slate-400 text-sm leading-relaxed"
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

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://wa.me/919658041110?text=Hi%2C%20I%27d%20like%20to%20book%20a%20rental."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp max-w-xs text-sm py-4 rounded-xl shadow-lg"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Start Your Booking Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;

