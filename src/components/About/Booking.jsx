import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, CalendarClock, CarFront, CalendarCheck, ArrowUp } from "lucide-react";
import one from "../../assets/About/one.png";

const STEPS = [
  { icon: MapPin, title: "Choose\nLocation" },
  { icon: CalendarClock, title: "Pickup Date\n& Time" },
  { icon: CarFront, title: "Find Right\nCar" },
  { icon: CalendarCheck, title: "Book on\nWhatsApp" },
];

const BookingSteps = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-10 mt-5 "
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">

          {/* ── LEFT — copy + stepper ── */}
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={0}
              className="text-black leading-[1.05] font-bold mb-5"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
                letterSpacing: "0.01em",
              }}
            >
              Booking Your Ride{" "}
              <span className="text-drive-gradient">Takes Under 5 Minutes</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              custom={1}
              className="text-black text-sm sm:text-base leading-relaxed mb-14 max-w-md"
            >
              No apps, no long forms. Tell us where and when, pick your vehicle,
              and confirm — all over a single WhatsApp chat.
            </motion.p>

            {/* stepper */}
            <div className="flex items-start">
              {STEPS.map((step, i) => (
                <React.Fragment key={step.title}>
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    custom={i + 2}
                    className="flex flex-col items-center text-center flex-shrink-0"
                  >
                    <div className="w-14 h-14 rounded-full border border-white/25 flex items-center justify-center bg-white/[0.03]">
                      <step.icon size={20} className="text-b" strokeWidth={1.75} />
                    </div>
                    <p className="text-black/70 text-xs sm:text-sm mt-3 leading-snug whitespace-pre-line max-w-[6rem]">
                      {step.title}
                    </p>
                  </motion.div>
                  {i < STEPS.length - 1 && (
                    <div className="flex-1 h-px bg-black/15 mt-7 mx-1 sm:mx-2" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* ── RIGHT — image ── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={6}
            className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] lg:aspect-[5/4]"
          >
            <img
              src={one}
              alt="Customer getting into a self-drive rental car booked with Apna Drive"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            {/* scroll-to-top style accent button, echoes reference */}
            <a
              href="https://wa.me/919827474611"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book on WhatsApp"
              className="absolute bottom-5 right-5 w-11 h-11 rounded-full bg-brand-gold flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
            >
              <ArrowUp size={18} className="text-black" strokeWidth={2} />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BookingSteps;