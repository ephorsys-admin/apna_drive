import { useEffect, useRef, useState } from "react";
import carVideo from "../../assets/car1.mp4";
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
  "SELF-DRIVE",  "BHUBANESWAR",  "KIIT",  "HATCHBACKS",
  "SEDANS",  "SUVs",  "BIKES",  "12H · 24H PLANS",
  "DOORSTEP PICKUP",  "CLEAN & INSURED",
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
      className="relative bg-brand-dark min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-24 flex flex-col justify-center overflow-hidden"
      aria-label="Hero — Apna Drive"
    >
      {/* ═══ VIDEO + PARALLAX ═══ */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: smoothY }}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          className="w-full h-full object-cover"
          style={{
            opacity: videoReady ? 1 : 0,
            transition: "opacity 1.2s ease",
            filter: "brightness(0.35) saturate(1.2)",
            transform: "scale(1.06)",
            transformOrigin: "center center",
          }}
        >
          <source src={carVideo} type="video/mp4" />
        </video>
      </motion.div>

      {/* ═══ CINEMATIC VIGNETTE ═══ */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: [
            "linear-gradient(to right,  rgba(7,15,30,0.96) 0%,  rgba(7,15,30,0.75) 55%, rgba(7,15,30,0.3) 100%)",
            "linear-gradient(to top,    rgba(7,15,30,0.98) 0%,  transparent 40%)",
            "linear-gradient(to bottom, rgba(7,15,30,0.8) 0%,  transparent 30%)",
          ].join(", "),
        }}
      />

      {/* ═══ SPECTRUM RULE — left edge ═══ */}
      <div
        className="absolute left-0 top-0 bottom-0 z-10 w-1 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, var(--brand-gold), var(--brand-lime), var(--brand-cyan), var(--brand-blue))" }}
      />

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-center my-auto">

        {/* ─── Top eyebrow ─── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={startAnim ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-3 mb-4 sm:mb-6"
        >
          <span className="section-eyebrow">
            Apna Drive · Bhubaneswar · KIIT Square
          </span>
        </motion.div>

        {/* ─── Responsive Headline ─── */}
        <div
          className="mb-4 sm:mb-6 max-w-5xl"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
            lineHeight: 0.95,
            letterSpacing: "0.01em",
          }}
        >
          <div className="overflow-hidden flex flex-wrap gap-x-3 gap-y-1">
            <RevealWord word="Best" delay={0.2} color="#ffffff" />
            <RevealWord word="Self" delay={0.28} color="#ffffff" />
            <RevealWord word="Drive" delay={0.36} color="#ffffff" />
          </div>
          <div className="overflow-hidden flex flex-wrap gap-x-3 gap-y-1 my-1">
            <RevealWord word="Car" delay={0.44} color="var(--brand-gold)" />
            <RevealWord word="&amp;" delay={0.50} color="var(--brand-lime)" />
            <RevealWord word="Bike" delay={0.56} color="var(--brand-cyan)" />
          </div>
          <div className="overflow-hidden flex flex-wrap gap-x-3 gap-y-1">
            <RevealWord word="Rental" delay={0.64} color="#ffffff" />
          </div>
        </div>

        {/* ─── Sub-headline ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnim ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mb-8"
        >
          <p
            className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed max-w-xl"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Premium verified fleet near KIIT. Flexible 12h &amp; 24h plans.
            <br className="hidden sm:block" />
            Instant WhatsApp booking with doorstep vehicle delivery.
          </p>
        </motion.div>

        {/* ─── CTAs ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={startAnim ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="flex flex-wrap items-center gap-4 mb-10"
        >
          {/* Primary */}
          <button
            onClick={() => navigate("/cars")}
            className="btn-primary py-4 px-8 text-sm uppercase tracking-wider font-bold rounded-xl shadow-brand-gold-glow flex items-center gap-2"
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
            href="https://wa.me/919658041110?text=Hi%2C%20I%27d%20like%20to%20rent%20a%20vehicle."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp py-4 px-8 text-sm uppercase tracking-wider font-bold rounded-xl shadow-lg w-auto inline-flex items-center gap-2"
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
          className="flex flex-wrap gap-x-10 gap-y-4 pt-2 border-t border-white/10 max-w-3xl"
        >
          {[
            { value: "500+", label: "Happy Customers" },
            { value: "20+",  label: "Verified Vehicles" },
            { value: "4.9★", label: "Avg. User Rating" },
            { value: "24/7", label: "Local Support" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col">
              <span
                className="text-drive-gradient font-bold leading-none text-3xl sm:text-4xl"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {s.value}
              </span>
              <span className="text-slate-400 text-[11px] font-mono uppercase tracking-widest mt-1 font-medium">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ═══ TICKER TAPE ═══ */}
      <div
        className="relative z-10 border-t border-white/10 mt-12"
        style={{ height: 42, overflow: "hidden", background: "rgba(15, 23, 42, 0.95)" }}
        aria-hidden="true"
      >
        <div
          className="flex items-center h-full"
          style={{ animation: "heroMarquee 32s linear infinite", whiteSpace: "nowrap" }}
        >
          {[...TICKER, ...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="text-[11px] font-mono text-slate-300 uppercase tracking-[0.2em] px-6">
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


