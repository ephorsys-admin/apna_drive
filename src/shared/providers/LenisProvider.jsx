import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function LenisProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.6,                         // was 1.0 — felt too laggy
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out: snappy start, smooth end
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    // Keep Framer Motion's useScroll in sync with Lenis virtual scroll position
    lenis.on("scroll", ({ scroll }) => {
      // Dispatch a synthetic scroll event so Framer Motion picks it up
      // This prevents useTransform jitter when Lenis overrides native scroll
      window.dispatchEvent(new CustomEvent("lenis-scroll", { detail: scroll }));
    });

    // Expose for debugging
    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  return <>{children}</>;
}

