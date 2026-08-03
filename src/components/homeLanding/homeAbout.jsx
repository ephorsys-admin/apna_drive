import React, { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import aboutushero from "../../assets/aboutushero.png";

/* Animated stat counter */
function AnimatedNumber({ value, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) { setCount(value); return; }
    const duration = 1800;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {typeof count === "number" ? count.toLocaleString("en-IN") : count}
      {suffix}
    </span>
  );
}

const STATS = [
  { num: "500", suffix: "+", label: "Happy Customers" },
  { num: "20", suffix: "+", label: "Vehicles in Fleet" },
  { num: "3", suffix: "+", label: "Years of Service" },
  { num: "100", suffix: "%", label: "Verified & Insured" },
];

const REASONS = [
  "No hidden charges — transparent pricing on every rental.",
  "Wide range: hatchbacks, sedans, SUVs, and premium bikes.",
  "Easy WhatsApp booking — no apps, no hassle.",
  "Clean, maintained, and fully insured vehicles.",
  "24/7 customer support for a smooth experience.",
];

const HomeAbout = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      ref={ref}
      className="relative bg-ink py-20 sm:py-28 overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Ruled top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-bone/5" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-3">

          {/* LEFT BLOCK — Text + Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="bg-ash border border-bone/5 p-8 sm:p-12 flex flex-col justify-between min-h-[480px]"
          >
            <div>
              <motion.span variants={fadeUp} className="section-eyebrow block mb-5">
                ◈ About Apna Drive
              </motion.span>
              <motion.h2
                variants={fadeUp}
                id="about-heading"
                className="text-bone leading-none mb-6"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  letterSpacing: "0.01em",
                }}
              >
                Bhubaneswar's{" "}
                <span style={{ color: "var(--gold)" }}>Trusted</span>
                <br />
                Self-Drive Fleet
              </motion.h2>

              <motion.ul variants={containerVariants} className="space-y-3 mb-8">
                {REASONS.map((reason, i) => (
                  <motion.li
                    key={i}
                    variants={fadeUp}
                    className="flex items-start gap-3 text-sm text-bone/60"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <span className="mt-1.5 w-1 h-1 bg-gold flex-shrink-0" />
                    {reason}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <motion.button
              variants={fadeUp}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => navigate("/about")}
              className="btn-outline self-start flex items-center gap-2 text-sm"
            >
              Our Story
              <ArrowRight size={14} />
            </motion.button>
          </motion.div>

          {/* RIGHT — Image + Stats Bento */}
          <div className="flex flex-col gap-3">
            {/* Image tile */}
            <div className="relative overflow-hidden bg-carbon" style={{ height: 260 }}>
              <img
                src={aboutushero}
                alt="Apna Drive fleet in Bhubaneswar"
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.85)" }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="section-eyebrow text-gold">Serving KIIT &amp; Beyond</span>
              </div>
            </div>

            {/* Stats 2×2 bento */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="bg-slate border border-bone/5 p-5 flex flex-col justify-between"
                >
                  <span
                    className="stat-number text-4xl sm:text-5xl"
                    style={{ color: "var(--gold)" }}
                  >
                    <AnimatedNumber value={stat.num} suffix={stat.suffix} />
                  </span>
                  <span className="text-[11px] text-bone/40 font-mono uppercase tracking-widest mt-2">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;