import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Arjun Pattnaik",
    role: "KIIT Student",
    rating: 5,
    text: "Absolute game changer. Booked a Swift Dzire on WhatsApp in under 5 minutes. Clean car, fair price. Will use every month.",
    date: "Jan 2025",
  },
  {
    name: "Priya Sharma",
    role: "Software Engineer, Infocity",
    rating: 5,
    text: "Rented the Thar for a weekend road trip. Process was seamless — they dropped it right at my apartment gate.",
    date: "Mar 2025",
  },
  {
    name: "Rahul Das",
    role: "Business Traveller",
    rating: 5,
    text: "Needed a Ciaz for a client meeting on short notice. Got it delivered in 2 hours. Professional and reliable.",
    date: "Feb 2025",
  },
  {
    name: "Sneha Mishra",
    role: "KIIT University",
    rating: 5,
    text: "The Royal Enfield Meteor was in perfect condition. Pricing is the best I've found in Bhubaneswar.",
    date: "Apr 2025",
  },
];

const StarRating = ({ count = 5 }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={14} fill="#F59E0B" className="text-brand-gold" />
    ))}
  </div>
);

const Feedback = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-slate-50 py-20 sm:py-28 border-t border-slate-200 relative overflow-hidden text-slate-900"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-slate-200 pb-8 gap-4">
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-brand-navy/10 text-brand-navy border border-brand-navy/20 shadow-sm mb-3">
              ◈ Verified Customer Reviews
            </span>
            <h2
              id="reviews-heading"
              className="text-slate-900 leading-none font-bold"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              What Renters <span className="text-drive-gradient">Say</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-white border border-slate-200 px-5 py-3 rounded-2xl shadow-sm">
            <span
              className="text-5xl sm:text-6xl text-drive-gradient font-bold leading-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              4.9
            </span>
            <div>
              <StarRating />
              <span className="text-xs text-slate-500 font-mono uppercase tracking-widest block mt-1 font-bold">
                128+ Verified Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Asymmetric bento: 1 large + 3 stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
          {/* LARGE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 flex flex-col justify-between min-h-[300px] shadow-md hover:border-brand-navy/30 transition-all duration-300"
          >
            <div>
              <StarRating count={TESTIMONIALS[0].rating} />
              <blockquote
                className="mt-6 text-slate-800 text-xl sm:text-2xl leading-relaxed font-semibold"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                "{TESTIMONIALS[0].text}"
              </blockquote>
            </div>
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
              <div>
                <p className="text-slate-900 font-extrabold text-base">{TESTIMONIALS[0].name}</p>
                <p className="text-brand-navy text-xs font-mono font-bold">{TESTIMONIALS[0].role}</p>
              </div>
              <span className="text-slate-500 font-mono text-xs font-medium">{TESTIMONIALS[0].date}</span>
            </div>
          </motion.div>

          {/* RIGHT STACK */}
          <div className="flex flex-col gap-4">
            {TESTIMONIALS.slice(1).map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.5, ease: "easeOut" }}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between hover:border-brand-navy/30 transition-all duration-300 shadow-sm"
              >
                <div>
                  <StarRating count={t.rating} />
                  <p
                    className="mt-3 text-slate-700 text-sm leading-relaxed font-medium"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-200">
                  <div>
                    <p className="text-slate-900 font-bold text-xs">{t.name}</p>
                    <p className="text-brand-navy text-[10px] font-mono font-bold">{t.role}</p>
                  </div>
                  <span className="text-slate-500 font-mono text-[10px] font-medium">{t.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feedback;


