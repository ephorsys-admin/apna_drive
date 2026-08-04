import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Pause } from "lucide-react";

const VideoSection = () => {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section
      ref={ref}
      className="bg-brand-dark py-20 sm:py-28 border-t border-white/10 relative overflow-hidden"
      aria-labelledby="video-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="section-eyebrow block mb-3">◈ The Apna Drive Experience</span>
            <h2
              id="video-heading"
              className="text-white leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              See What You're <span className="text-drive-gradient">Renting</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-xs" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Clean, well-maintained vehicles — every time. Guaranteed quality.
          </p>
        </div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden bg-brand-card border border-white/10 rounded-2xl cursor-pointer group shadow-brand-card"
          style={{ aspectRatio: "16/7" }}
          onClick={togglePlay}
        >
          <video
            ref={videoRef}
            src="/car1.mp4"
            className="w-full h-full object-cover"
            loop
            muted
            playsInline
            preload="metadata"
          />

          {/* Overlay */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
              isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
            }`}
            style={{ background: "rgba(7, 15, 30, 0.55)" }}
          >
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 rounded-full border border-brand-cyan/40 flex items-center justify-center bg-brand-dark/80 backdrop-blur-md shadow-brand-glow text-brand-cyan hover:border-brand-cyan"
            >
              {isPlaying ? (
                <Pause size={20} className="text-brand-cyan" />
              ) : (
                <Play size={20} className="text-brand-cyan ml-1" />
              )}
            </motion.div>
          </div>

          {/* Bottom label */}
          {!isPlaying && (
            <div className="absolute bottom-6 left-6">
              <span className="section-eyebrow">◈ Watch — Apna Drive Fleet</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;

