import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function CarCard({ title, image }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-full h-[340px] xs:h-[380px] sm:h-[420px] md:h-[440px] lg:h-[460px] rounded-2xl xs:rounded-3xl border border-white/10 overflow-hidden cursor-pointer shadow-brand-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Wrapper */}
      <div className="absolute inset-0 overflow-hidden bg-brand-dark">
        <img
          loading="lazy"
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out"
          style={{
            transform: isHovered ? "scale(1.1)" : "scale(1)",
          }}
        />

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-7">
        <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-extrabold drop-shadow-lg leading-tight">
          {title}
        </h3>

        <button
          className={`
            w-11 h-11 sm:w-12 sm:h-12
            rounded-2xl
            flex items-center justify-center
            transition-all duration-300 ease-in-out
            shadow-lg
            ${isHovered ? "bg-wheel-gradient text-white shadow-brand-glow" : "bg-drive-gradient text-brand-dark shadow-brand-gold-glow"}
          `}
        >
          <ArrowUpRight
            className={`
              w-5 h-5
              transition-transform duration-300 ease-in-out
              ${isHovered ? "rotate-45 text-white" : "rotate-0 text-brand-dark"}
            `}
          />
        </button>
      </div>
    </div>
  );
}
 