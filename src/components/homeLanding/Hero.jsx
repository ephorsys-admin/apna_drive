import { useEffect, useRef, useState } from "react";


import { motion, useMotionValue, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowDown, ChevronRight } from "lucide-react";

/* ─── WhatsApp Icon ─── */
const WAIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ─── Animated word reveal ─── */
const RevealWord = ({ word, delay = 0, color }) => (
  <motion.span
    initial={{ y: "110%", opacity: 0 }}
    animate={{ y: "0%", opacity: 1 }}
    transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    style={{ display: "inline-block", color: color || "inherit" }}
  >
    {word}
  </motion.span>
);

/* ─── Ticker tape items ─── */
const TICKER = [
  "SELF-DRIVE", "BHUBANESWAR", "KIIT", "HATCHBACKS",
  "SEDANS", "SUVs", "BIKES", "12H · 24H PLANS",
  "DOORSTEP PICKUP", "CLEAN & INSURED",
];

const STATS = [
  { value: "500+", label: "Happy Customers" },
  { value: "20+", label: "Verified Vehicles" },
  { value: "4.9★", label: "Avg. User Rating" },
  { value: "24/7", label: "Local Support" },
];

const Hero = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();
  const [videoReady, setVideoReady] = useState(false);
  const [startAnim, setStartAnim] = useState(false);

  /* Parallax — driven by Lenis's virtual scroll position */
  const rawY = useMotionValue(0);
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 28, mass: 0.4 });

  useEffect(() => {
    const handleLenisScroll = (e) => {
      const scroll = e.detail;
      const parallax = Math.min(scroll * 0.16, 100);
      rawY.set(parallax);
    };
    window.addEventListener("lenis-scroll", handleLenisScroll, { passive: true });
    return () => window.removeEventListener("lenis-scroll", handleLenisScroll);
  }, [rawY]);

  useEffect(() => {
    const t = setTimeout(() => setStartAnim(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-white min-h-[100svh] lg:min-h-screen pt-24 pb-14 sm:pt-28 sm:pb-20 md:pt-32 lg:pt-36 lg:pb-10 flex flex-col justify-center overflow-hidden"
      aria-label="Hero — Apna Drive"
    >
      {/* ═══ VIDEO + PARALLAX ═══ */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: smoothY }}
      >
        {/* Placeholder image that is visible until video loads */}
        <img
          src="/preload.png"
          alt="Hero Background Fallback"
          className="w-full h-full object-cover absolute inset-0"
          style={{
            opacity: videoReady ? 0 : 1,
            transition: "opacity 1.2s ease",
            filter: "brightness(0.35) saturate(1.2)",
            transform: "scale(1.06)",
            transformOrigin: "center center",
          }}
        />
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          className="w-full h-full object-cover absolute inset-0"
          style={{
            opacity: videoReady ? 1 : 0,
            transition: "opacity 1.2s ease",
            filter: "brightness(0.35) saturate(1.2)",
            transform: "scale(1.06)",
            transformOrigin: "center center",
          }}
        >
          <source src="/car1.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ═══ CINEMATIC VIGNETTE ═══ */}
      <div className="absolute inset-0 z-0 pointer-events-none" />

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-14 flex flex-col justify-center my-auto">

        {/* ─── Responsive Headline ─── */}
        <div
          className="mb-3 sm:mb-5 md:mb-6 max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-5xl mt-9"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.4rem, 11vw, 5rem)",
            lineHeight: 0.95,
            letterSpacing: "0.01em",
          }}
        >
          <div className="overflow-hidden flex flex-wrap gap-x-2 sm:gap-x-3 gap-y-1">
            <RevealWord word="ODISHA'S" delay={0.2} color="#ffffff" />
            <RevealWord word="BEST" delay={0.28} color="#ffffff" />
            <RevealWord word="SELF" delay={0.36} color="#ffffff" />
          </div>
          <div className="overflow-hidden flex flex-wrap gap-x-2 sm:gap-x-3 gap-y-1 my-0.5 sm:my-1">
            <RevealWord word="DRIVE" delay={0.44} color="var(--brand-gold)" />
            <RevealWord word="&amp;" delay={0.50} color="var(--brand-lime)" />
            <RevealWord word="CAR " delay={0.56} color="var(--brand-cyan)" />
          </div>
          <div className="overflow-hidden flex flex-wrap gap-x-2 sm:gap-x-3 gap-y-1">
            <RevealWord word="Rental" delay={0.64} color="#ffffff" />
          </div>
        </div>

        {/* ─── Sub-headline ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnim ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mb-6 sm:mb-8"
        >
          <p
            className="text-white text-lg sm:text-xs md:text-md lg:text-md font-medium leading-relaxed max-w-full sm:max-w-md md:max-w-xl"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Premium self-drive cars & bikes across Odisha.
            <br className="hidden sm:block" />
            Flexible 12h, 24h & monthly rentals with instant WhatsApp booking and doorstep delivery.
          </p>
        </motion.div>

        {/* ─── CTAs ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={startAnim ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full"
        >
          {/* Primary */}
          <button
            onClick={() => navigate("/cars")}
            className="btn-primary py-3.5 sm:py-4 px-6 sm:px-8 text-sm uppercase tracking-wider font-bold rounded-xl shadow-brand-gold-glow flex items-center justify-center gap-2 w-full sm:w-auto"
            id="hero-explore-cars"
          >
            <span>Explore Fleet</span>
            <ChevronRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>

          {/* WhatsApp */}
          <a
            href="https://wa.me/9827474611?text=Hi%2C%20I%27d%20like%20to%20rent%20a%20vehicle."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp py-3.5 sm:py-4 px-6 sm:px-8 text-sm uppercase tracking-wider font-bold rounded-xl shadow-lg inline-flex items-center justify-center gap-2 w-full sm:w-auto"
            id="hero-whatsapp-cta"
          >
            <WAIcon />
            <span>Book on WhatsApp</span>
          </a>
        </motion.div>

        {/* ─── Stats row ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnim ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 sm:gap-x-10 gap-y-4 sm:gap-y-4 pt-4 sm:pt-2 border-t border-black/10 max-w-full sm:max-w-3xl"
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col">
              <span
                className="text-drive-gradient font-bold leading-none text-2xl sm:text-3xl md:text-4xl"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {s.value}
              </span>
              <span className="text-white/70 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest mt-1 font-medium">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ═══ TICKER TAPE ═══ */}
      <div
        className="relative z-10 border-t border-black/10 mt-20 sm:mt-12"
        style={{ height: 36, overflow: "hidden",}}
        aria-hidden="true"
      >
        <div
          className="flex items-center h-full sm:h-[42px]"
          style={{ animation: "heroMarquee 32s linear infinite", whiteSpace: "nowrap" }}
        >
          {[...TICKER, ...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="text-[10px] sm:text-[11px] font-mono text-white uppercase tracking-[0.15em] sm:tracking-[0.2em] px-4 sm:px-6">
                {item}
              </span>
              <span className="text-brand-gold text-[10px]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;