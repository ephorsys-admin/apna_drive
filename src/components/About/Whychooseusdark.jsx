import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BadgeDollarSign, Car, ShieldCheck, UserRound, Zap, Headset } from "lucide-react";
import XUV from "../../assets/SUVCars/XUV.avif"

const FEATURES = [
  { icon: BadgeDollarSign, title: "Best Price\nGuarantee" },
  { icon: Car, title: "Wide Vehicle\nCollection" },
  { icon: ShieldCheck, title: "Clean & Safe\nFleet" },
  { icon: UserRound, title: "Verified\nRenters Only" },
  { icon: Zap, title: "Fastest\nDoorstep Delivery" },
  { icon: Headset, title: "24/7 Customer\nSupport" },
];

const WhyChooseUsDark = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.06, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <section
      ref={ref}
      className="relative flex items-center py-14 sm:py-16 lg:min-h-screen"
      style={{ backgroundColor: "#0A1F1C" }}
    >
      {/* decorative background, clipped strictly to the section bounds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* modern dot-grid texture, very low opacity */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="whyChooseDotGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#ffffff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#whyChooseDotGrid)" />
        </svg>
        {/* ambient brand glows */}
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">

          {/* ── LEFT — image, bleeds below the section into the next one ── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0}
            className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/5] lg:aspect-[3/4] z-20 lg:-mb-24"
          >
            <img
              src={XUV}
              alt="Renter picking up a self-drive rental car from Apna Drive"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </motion.div>

          {/* ── RIGHT — copy + feature grid ── */}
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              className="text-white leading-[1.05] font-bold mb-5"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
                letterSpacing: "0.01em",
              }}
            >
              Unforgettable Self-Drive{" "}
              <span className="text-drive-gradient">Experiences Await You</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={2}
              className="text-white/60 text-sm sm:text-base leading-relaxed mb-8 max-w-lg"
            >
              Renting a vehicle should feel effortless. From the moment you message
              us on WhatsApp to the moment you hand back the keys, we handle the
              details so you can just drive.
            </motion.p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {FEATURES.map(({ icon: Icon, title }, i) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                  custom={i + 3}
                  className="border border-white/10 rounded-2xl p-4 sm:p-5 hover:border-brand-gold/40 hover:bg-white/[0.03] transition-all duration-300"
                >
                  <Icon size={24} className="text-brand-gold mb-3" strokeWidth={1.5} />
                  <p className="text-white text-sm sm:text-[15px] font-medium leading-snug whitespace-pre-line">
                    {title}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsDark;