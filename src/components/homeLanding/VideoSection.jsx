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
      className="bg-ink py-20 sm:py-28 border-t border-bone/5"
      aria-labelledby="video-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="section-eyebrow block mb-3">◈ The Apna Drive Experience</span>
            <h2
              id="video-heading"
              className="text-bone leading-none"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              See What You're Renting
            </h2>
          </div>
          <p className="text-bone/30 text-sm max-w-xs" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Clean, well-maintained vehicles — every time. No surprises.
          </p>
        </div>

        {/* Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden bg-carbon border border-bone/5 cursor-pointer group"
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
            style={{ background: "rgba(10,10,10,0.5)" }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="w-16 h-16 border border-bone/30 flex items-center justify-center bg-ink/60 backdrop-blur-sm"
            >
              {isPlaying ? (
                <Pause size={20} className="text-bone" />
              ) : (
                <Play size={20} className="text-bone ml-1" />
              )}
            </motion.div>
          </div>

          {/* Bottom label */}
          {!isPlaying && (
            <div className="absolute bottom-4 left-4">
              <span className="section-eyebrow">◈ Watch — Apna Drive Fleet</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
