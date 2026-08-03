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

  /* Parallax — driven by Lenis's virtual scroll position, not native scrollY */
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
      className="relative bg-ink"
      style={{ height: "100svh", overflow: "hidden" }}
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
            filter: "brightness(0.42) saturate(1.1)",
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
            "linear-gradient(to right,  rgba(10,10,10,0.97) 0%,  rgba(10,10,10,0.72) 52%, rgba(10,10,10,0.12) 100%)",
            "linear-gradient(to top,    rgba(10,10,10,0.98) 0%,  transparent 32%)",
            "linear-gradient(to bottom, rgba(10,10,10,0.65) 0%,  transparent 22%)",
          ].join(", "),
        }}
      />

      {/* ═══ THIN GOLD RULE — left edge ═══ */}
      <div
        className="absolute left-0 top-0 bottom-0 z-10 w-px pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, var(--gold), transparent)" }}
      />

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14">

        {/* ─── Top eyebrow ─── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={startAnim ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-3 mb-7"
        >
          <span className="w-8 h-px bg-gold" />
          <span
            className="text-gold text-[11px] font-mono uppercase tracking-[0.3em]"
          >
            Apna Drive · Est. 2022 · Bhubaneswar
          </span>
        </motion.div>

        {/* ─── Giant headline ─── */}
        <div
          className="overflow-hidden mb-2"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(4rem, 11.5vw, 11rem)",
            lineHeight: 0.88,
            letterSpacing: "0.01em",
          }}
        >
          <div className="overflow-hidden">
            <RevealWord word="Best" delay={0.2} />
            {" "}
            <RevealWord word="Self" delay={0.28} />
            {" "}
            <RevealWord word="Drive" delay={0.36} />
          </div>
          <div className="overflow-hidden">
            <RevealWord word="Car" delay={0.44} color="var(--gold)" />
            {" "}
            <RevealWord word="&" delay={0.50} color="var(--gold-dim)" />
            {" "}
            <RevealWord word="Bike" delay={0.56} color="var(--gold)" />
          </div>
          <div className="overflow-hidden">
            <RevealWord word="Rental" delay={0.64} />
          </div>
        </div>

        {/* ─── Sub-headline ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnim ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mb-10 pl-1"
        >
          <span
            className="text-bone/50 text-base sm:text-lg font-light leading-relaxed max-w-lg block"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Premium fleet near KIIT. 12h &amp; 24h plans.
            <br className="hidden sm:block" />
            WhatsApp booking in under 5 minutes.
          </span>
        </motion.div>

        {/* ─── CTAs ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={startAnim ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="flex flex-wrap items-center gap-4 mb-12"
        >
          {/* Primary */}
          <button
            onClick={() => navigate("/cars")}
            className="group relative flex items-center gap-3 bg-bone text-ink font-bold text-sm uppercase tracking-widest px-8 py-4 overflow-hidden transition-all duration-300 hover:bg-gold"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            id="hero-explore-cars"
          >
            <span className="relative z-10">Explore Fleet</span>
            <ChevronRight
              size={15}
              className="relative z-10 group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>

          {/* WhatsApp */}
          <a
            href="https://wa.me/919658041110?text=Hi%2C%20I%27d%20like%20to%20rent%20a%20vehicle."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-wa/50 text-wa font-bold text-sm uppercase tracking-widest px-8 py-4 hover:bg-wa hover:text-white transition-all duration-300"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            id="hero-whatsapp-cta"
          >
            <WAIcon />
            Book on WhatsApp
          </a>
        </motion.div>

        {/* ─── Stats row ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={startAnim ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 1.25 }}
          className="flex flex-wrap gap-x-10 gap-y-4"
        >
          {[
            { value: "500+", label: "Happy Customers" },
            { value: "20+",  label: "Vehicles" },
            { value: "4.9★", label: "Avg. Rating" },
            { value: "24/7", label: "Support" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col">
              <span
                className="text-gold leading-none text-3xl sm:text-4xl"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {s.value}
              </span>
              <span className="text-bone/30 text-[10px] font-mono uppercase tracking-widest mt-1">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ═══ SCROLL INDICATOR (bottom centre) ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={startAnim ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-bone/20 text-[10px] font-mono uppercase tracking-[0.25em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-bone/20" />
        </motion.div>
      </motion.div>

      {/* ═══ TICKER TAPE ═══ */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 border-t"
        style={{ borderColor: "rgba(232,226,213,0.05)", height: 40, overflow: "hidden", background: "rgba(10,10,10,0.85)" }}
        aria-hidden="true"
      >
        <div
          className="flex items-center h-full"
          style={{ animation: "heroMarquee 32s linear infinite", whiteSpace: "nowrap" }}
        >
          {[...TICKER, ...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="text-[10px] font-mono text-bone/25 uppercase tracking-[0.25em] px-6">
                {item}
              </span>
              <span className="text-gold/20 text-[8px]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
