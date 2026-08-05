import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";




const ComfortSafety = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
    }),
  };

  const fadeIn = {
    hidden: { opacity: 0, scale: 0.97 },
    visible: (i = 0) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section ref={ref} className="bg-white py-20 sm:py-28 relative overflow-hidden">
      {/* faint decorative ring, echoes brand mark */}
      <div className="hidden lg:block absolute -left-24 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full border-[24px] border-slate-100 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-stretch">

          {/* ── LEFT — copy ── */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <span className="section-eyebrow block mb-4">◈ About Us</span>
            <div className="w-6 h-6 rounded-full border-2 border-brand-gold/70 mb-4" />

            
            <h2
              className="text-black leading-[1.05] font-bold mb-6"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.25rem, 4.2vw, 3.25rem)",
                letterSpacing: "0.01em",
              }}
            >
              MORE THAN A CAR RENTAL — {" "}
              <span className="text-drive-gradient">WE'RE YOUR TRAVEL PARTNER</span>
            </h2>
            <p className="text-black text-sm sm:text:xs lg:text:xl leading-relaxed max-w-lg">
              At Apna Drive, we believe every journey should begin with confidence. From quick city errands to weekend escapes, we provide reliable self-drive cars that give you the freedom to travel on your own schedule. Our mission is to make renting simple, transparent, and stress-free.
            </p>
          </motion.div>

          {/* ── RIGHT — image collage: tall main image, matched by two stacked items ── */}
          <div className="grid grid-cols-[1.3fr_1fr] gap-4 sm:gap-5 items-stretch">

            {/* large image — tall, sets the row height */}
            <motion.div
              custom={1}
              variants={fadeIn}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="relative rounded-3xl overflow-hidden shadow-brand-card border border-slate-200 aspect-[3/4] lg:aspect-[4/5]"
            >
              <img
                src="/brand.webp"
                alt="Self-drive rental car available with Apna Drive"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </motion.div>

            {/* right column — stat card + smaller image, together match the main image's height */}
            <div className="flex flex-col gap-4 sm:gap-5 h-full">
              <motion.div
                custom={2}
                variants={fadeIn}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="relative rounded-3xl overflow-hidden flex-1 flex flex-col items-center justify-center text-center px-4"
                style={{ backgroundColor: "#0A1F1C" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/10 via-transparent to-brand-gold/10 pointer-events-none" />
                <p
                  className="text-white leading-none font-bold relative z-10"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(1.9rem, 3vw, 2.6rem)" }}
                >
                  100+
                </p>
                <p className="text-white/70 text-xs uppercase tracking-widest mt-2 relative z-10 font-mono">
                  Happy Riders
                </p>
              </motion.div>

              <motion.div
                custom={3}
                variants={fadeIn}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="relative rounded-3xl overflow-hidden shadow-brand-card border border-slate-200 flex-1"
              >
                <img
                  src="/Aboutpage/two.webp"
                  alt="Apna Drive fleet vehicle on the road"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ComfortSafety;