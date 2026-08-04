import React, { useState, useCallback, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ShieldCheck } from "lucide-react";

// Simple cn helper
const cn = (...classes) => classes.filter(Boolean).join(" ");

const colors = [
  "#4F46E5",
  "#7C3AED",
  "#2563EB",
  "#EC4899",
  "#F97316",
  "#06B6D4",
  "#10B981",
  "#DC2626",
];

// Helper to deterministically pick a color based on user name
const getAvatarColor = (name) => {
  if (!name) return colors[0];
  let sum = 0;
  for (let i = 0; i < name.length; i++) {
    sum += name.charCodeAt(i);
  }
  return colors[sum % colors.length];
};

// Clean role strings to form Category Badges
const getCategoryBadge = (role) => {
  if (!role) return "Customer";
  if (role.toLowerCase().includes("customer")) return "Customer";
  if (role.toLowerCase().includes("explorer")) return "Explorer";
  if (role.toLowerCase().includes("traveler")) return "Traveler";
  if (role.toLowerCase().includes("renter")) return "Renter";
  if (role.toLowerCase().includes("member")) return "Premium";
  return role;
};

// ⭐ Star Rating
const StarRating = ({ rating, className }) => (
  <div className={cn("flex items-center gap-1", className)}>
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={cn(
          "h-4.5 w-4.5",
          i < rating ? "text-brand-gold fill-brand-gold" : "text-slate-600"
        )}
      />
    ))}
  </div>
);

// 🎬 Slide Transition Animations
const slideVariants = {
  hidden: (direction) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
  }),
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
  exit: (direction) => ({
    x: direction < 0 ? 120 : -120,
    opacity: 0,
    transition: { duration: 0.35, ease: "easeIn" },
  }),
};

const TestimonialSlider = ({ testimonials, className }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchStartY, setTouchStartY] = useState(0);

  const currentTestimonial = useMemo(
    () => testimonials[currentIndex],
    [currentIndex, testimonials]
  );

  const handleNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(1);
    setCurrentIndex((p) => (p + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 450);
  }, [isAnimating, testimonials.length]);

  const handlePrevious = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(-1);
    setCurrentIndex((p) => (p - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 450);
  }, [isAnimating, testimonials.length]);

  // Autoplay effect (transitioning every 5 seconds)
  useEffect(() => {
    if (isHovered || isAnimating) return;

    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isHovered, isAnimating, handleNext]);

  // Touch Swipe Handlers
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e) => {
    const diffX = touchStartX - e.changedTouches[0].clientX;
    const diffY = touchStartY - e.changedTouches[0].clientY;

    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrevious();
      }
    }
  };

  const initials = useMemo(() => {
    if (!currentTestimonial?.name) return "R";
    const parts = currentTestimonial.name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  }, [currentTestimonial]);

  return (
    <div className={cn("relative w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-12 mt-6 sm:mt-8 select-none", className)}>
      <div className="relative w-full overflow-visible">
        
        {/* Ghost Card */}
        <div className="w-full opacity-0 pointer-events-none select-none">
          <div className="w-full max-w-2xl mx-auto bg-brand-card/80 rounded-2xl p-5 xs:p-6 sm:p-8 md:p-10 flex flex-col justify-between border border-transparent">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
              <div className="w-14 h-14 rounded-full flex-shrink-0" />
              <div className="flex flex-col justify-center">
                <h4 className="font-bold text-xl sm:text-[22px] leading-tight mb-0">
                  {currentTestimonial.name}
                </h4>
                <p className="text-sm mt-1 font-normal">
                  {currentTestimonial.role}
                </p>
              </div>
            </div>

            <StarRating rating={currentTestimonial.rating} className="my-3 sm:my-4 justify-center sm:justify-start" />

            <blockquote className="text-base sm:text-lg mb-5 sm:mb-6 leading-relaxed font-normal text-center sm:text-left max-w-full tracking-wide">
              "{currentTestimonial.quote}"
            </blockquote>

            <div className="border-t border-transparent pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-auto">
              <span className="text-xs px-3 py-1.5 rounded-full">
                {getCategoryBadge(currentTestimonial.role)}
              </span>
              <span className="text-xs">
                Verified Review
              </span>
            </div>
          </div>
        </div>

        {/* Active Animated Card */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <div className="w-full h-full flex flex-col items-center justify-center">
              <div 
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="
                  relative w-full h-full max-w-2xl mx-auto
                  bg-brand-card/90 backdrop-blur-md
                  border border-black/10
                  shadow-brand-card
                  rounded-2xl p-5 xs:p-6 sm:p-8 md:p-10
                  flex flex-col justify-between
                  hover:scale-[1.01] hover:border-brand-cyan/40 hover:shadow-brand-glow
                  transition-all duration-300 ease-out
                "
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
                  <div 
                    className="w-14 h-14 rounded-full flex items-center justify-center text-black font-bold text-xl flex-shrink-0 shadow-md border border-black/10"
                    style={{ backgroundColor: getAvatarColor(currentTestimonial.name) }}
                  >
                    {initials}
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-bold text-xl sm:text-[22px] leading-tight text-black mb-0">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-sm text-slate-400 mt-1 font-normal">
                      {currentTestimonial.role}
                    </p>
                  </div>
                </div>

                <StarRating rating={currentTestimonial.rating} className="my-3 sm:my-4 justify-center sm:justify-start" />

                <blockquote className="text-base sm:text-lg text-slate-200 mb-5 sm:mb-6 leading-relaxed font-normal text-center sm:text-left max-w-full tracking-wide">
                  "{currentTestimonial.quote}"
                </blockquote>

                <div className="border-t border-black/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mt-auto">
                  <span className="text-xs px-3.5 py-1.5 rounded-lg bg-white/5 border border-black/10 text-slate-200 font-mono font-medium uppercase tracking-wider">
                    {getCategoryBadge(currentTestimonial.role)}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <ShieldCheck className="h-4 w-4 text-brand-emerald" />
                    Verified Review
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:-left-3 sm:-right-3 md:-left-6 md:-right-6 z-20 justify-center sm:justify-between items-center gap-6 sm:gap-0 mt-6 sm:mt-0 pointer-events-none px-0">
        <button
          disabled={isAnimating}
          onClick={handlePrevious}
          className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-brand-card border border-black/10 text-black hover:bg-brand-card/90 hover:border-brand-cyan hover:text-brand-cyan transition-all flex items-center justify-center disabled:opacity-50 pointer-events-auto shadow-md backdrop-blur-md cursor-pointer"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          disabled={isAnimating}
          onClick={handleNext}
          className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-brand-card border border-black/10 text-black hover:bg-brand-card/90 hover:border-brand-cyan hover:text-brand-cyan transition-all flex items-center justify-center disabled:opacity-50 pointer-events-auto shadow-md backdrop-blur-md cursor-pointer"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
};

export default TestimonialSlider;

