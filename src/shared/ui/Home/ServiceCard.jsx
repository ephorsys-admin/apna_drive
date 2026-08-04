import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ServiceCard = ({ Icon, title, desc }) => {
  const navigate = useNavigate();
  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      variants={{
        initial: { backgroundColor: "rgba(15, 23, 42, 0.9)", borderColor: "rgba(255, 255, 255, 0.1)" },
        hover: { backgroundColor: "rgba(30, 41, 59, 0.95)", borderColor: "rgba(14, 165, 233, 0.4)" },
      }}
      transition={{ duration: 0.3 }}
      className="
        relative rounded-2xl 
        p-6 sm:p-7 lg:p-8 
        overflow-hidden cursor-pointer 
        flex flex-col justify-between 
        min-h-[280px] sm:min-h-[300px] lg:min-h-[320px]
        w-full border shadow-brand-card
        hover:shadow-brand-glow transition-all duration-300
      "
      onClick={() => navigate("/services")}
    >
      {/* Ambient Glow */}
      <motion.div
        variants={{
          initial: { y: 60, opacity: 0.1 },
          hover: { y: -100, opacity: 0.35 },
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="
          absolute 
          w-[180px] h-[180px] 
          bg-brand-cyan/30 rounded-full blur-3xl 
          left-1/2 -translate-x-1/2 top-1/2 pointer-events-none
        "
      />

      {/* Icon */}
      <div className="z-10 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
        <Icon className="text-brand-cyan w-6 h-6 sm:w-7 sm:h-7" />
      </div>

      {/* Text */}
      <div className="z-10 flex-grow mt-auto">
        <h3 className="text-lg sm:text-xl font-bold mt-5 text-white leading-snug">
          {title}
        </h3>
        <p className="text-slate-300 mt-2 text-xs sm:text-sm leading-relaxed">
          {desc}
        </p>
      </div>

      {/* Arrow Button */}
      <motion.button
        className="relative w-10 h-10 rounded-xl flex items-center justify-center z-10 mt-5 bg-drive-gradient text-brand-dark shadow-sm font-bold"
      >
        <ArrowUpRight className="w-5 h-5 text-brand-dark" />
      </motion.button>
    </motion.div>
  );
};

export default ServiceCard;

