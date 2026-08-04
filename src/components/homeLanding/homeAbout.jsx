import React, { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import drive from "../../assets/About/drive.png";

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
      className="relative bg-brand-dark py-10 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-5">

          {/* LEFT BLOCK — Text + Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="bg-brand-card border border-black/10 p-8 sm:p-12 rounded-2xl shadow-brand-card flex flex-col justify-between min-h-[480px]"
          >
            <div>
              <motion.span variants={fadeUp} className="section-eyebrow block mb-5">
                ◈ About Apna Drive
              </motion.span>
              <motion.h2
                variants={fadeUp}
                id="about-heading"
                className="text-black leading-none mb-6 font-bold"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  letterSpacing: "0.01em",
                }}
              >
                Bhubaneswar's{" "}
                <span className="text-drive-gradient">Trusted</span>
                <br />
                Self-Drive Fleet
              </motion.h2>
<p className="mb-3">Every road has a story, and every journey creates a memory. At Apna Drive, we're proud to be a part of those moments. From spontaneous road trips to important family occasions, our goal is to provide reliable vehicles and a hassle-free experience so you can focus on what truly matters—making memories.</p>

              <motion.ul variants={containerVariants} className="space-y-3.5 mb-8">
                {REASONS.map((reason, i) => (
                  <motion.li
                    key={i}
                    variants={fadeUp}
                    className="flex items-start gap-3 text-sm text-slate-300 font-medium"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-cyan flex-shrink-0 shadow-brand-glow" />
                    {reason}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <motion.button
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/about")}
              className="btn-primary self-start flex items-center gap-2 text-sm rounded-xl py-3 px-6"
            >
              Our Story &amp; Fleet
              <ArrowRight size={15} className="text-white" />
            </motion.button>
          </motion.div>

          {/* RIGHT — Image + Stats Bento */}
          <div className="flex flex-col gap-5">
            {/* Image tile */}
            <div className="relative overflow-hidden bg-brand-card border border-black/10 rounded-2xl shadow-md" style={{ height: 250 }}>
              <img
                src={drive}
                alt="Apna Drive fleet in Bhubaneswar"
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.85)" }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="section-eyebrow">Serving KIIT &amp; Beyond</span>
              </div>
            </div>

            {/* Stats 2×2 bento */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="bg-brand-card/90 border border-black/10 rounded-2xl p-5 flex flex-col justify-between hover:border-brand-cyan/30 transition-all shadow-sm"
                >
                  <span className="stat-number text-4xl sm:text-5xl text-drive-gradient font-bold">
                    <AnimatedNumber value={stat.num} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs text-slate-400 font-mono uppercase tracking-widest mt-2 font-medium">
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
