import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronUp, ChevronDown, MapPin, ArrowRight } from "lucide-react";

const LOCATION_LINKS = [
  { text: "Self Drive Car Rental In Airport", slug: "airport" },
  { text: "Self Drive Car Rental In Barmunda", slug: "barmunda" },
  { text: "Self Drive Car Rental In Rasulgarh", slug: "rasulgarh" },
  { text: "Self Drive Car Rental In Jayadev Vihar", slug: "jayadev-vihar" },
  { text: "Self Drive Car Rental In Railway Station", slug: "railway-station" },
  { text: "Self Drive Car Rental In Kalpana", slug: "kalpana" },
  { text: "Self Drive Car Rental In Rupali", slug: "rupali" },
  { text: "Self Drive Car Rental In Raghunathpur", slug: "raghunathpur" },
  { text: "Self Drive Car Rental In Pahal", slug: "pahal" },
  { text: "Self Drive Car Rental In Rama Mandir", slug: "rama-mandir" },
  { text: "Self Drive Car Rental In Press Chhaka", slug: "press-chhaka" },
  { text: "Self Drive Car Rental In Sum Hospital", slug: "sum-hospital" },
  { text: "Self Drive Car Rental In Patia", slug: "patia" },
  { text: "Self Drive Car Rental In Infocity", slug: "infocity" },
];

const ExploreLocations = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="bg-brand-dark py-8 mb-8 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-white border-2 border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-xl transition-all duration-300">
          
          {/* Header */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between sm:justify-center gap-3 group cursor-pointer py-1 text-left sm:text-center transition-colors focus:outline-none"
            aria-expanded={isOpen}
          >
            <div className="flex items-center gap-2">
              {/* <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse"></span> */}
              <h2
                className="text-slate-900 font-bold tracking-tight text-xl sm:text-2xl group-hover:text-[#F59E0B] transition-all duration-200"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.15em" }}
              >
                Explore More with <span className="text-drive-gradient">Apna Drive</span>
              </h2>
            </div>
            
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 group-hover:bg-slate-900 group-hover:text-[#F59E0B] transition-all duration-200">
              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </span>
          </button>

          {/* Grid Content */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-6 border-t border-slate-200/80 mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {LOCATION_LINKS.map((link, index) => {
                    const bestText = `Best ${link.text}`;
                    return (
                      <Link
                        key={`best-${index}`}
                        to={`/best-car-rental/${link.slug}`}
                        className="group flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-slate-900 hover:border-slate-900 transition-all duration-200 shadow-sm h-full"
                        title={bestText}
                      >
                        <span className="text-xs font-bold leading-snug text-slate-800 group-hover:text-brand-gold transition-colors duration-200">
                          {bestText}
                        </span>
                        <ArrowRight size={14} className="text-slate-400 group-hover:text-brand-gold transition-colors duration-200 flex-shrink-0 group-hover:translate-x-0.5" />
                      </Link>
                    );
                  })}
                  {LOCATION_LINKS.map((link, index) => (
                    <Link
                      key={`self-${index}`}
                      to={`/car-rental/${link.slug}`}
                      className="group flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-slate-900 hover:border-slate-900 transition-all duration-200 shadow-sm h-full"
                      title={link.text}
                    >
                      <span className="text-xs font-bold leading-snug text-slate-800 group-hover:text-brand-gold transition-colors duration-200">
                        {link.text}
                      </span>
                      <ArrowRight size={14} className="text-slate-400 group-hover:text-brand-gold transition-colors duration-200 flex-shrink-0 group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ExploreLocations;


