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
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={12} fill="var(--gold)" className="text-gold" />
    ))}
  </div>
);

const Feedback = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-ash py-20 sm:py-28 border-t border-bone/5"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-bone/5 pb-8 gap-4">
          <div>
            <span className="section-eyebrow block mb-3">◈ Customer Reviews</span>
            <h2
              id="reviews-heading"
              className="text-bone leading-none"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                letterSpacing: "0.01em",
              }}
            >
              What Renters Say
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-5xl sm:text-6xl text-gold leading-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              4.9
            </span>
            <div>
              <StarRating />
              <span className="text-[11px] text-bone/30 font-mono uppercase tracking-widest block mt-1">
                128+ reviews
              </span>
            </div>
          </div>
        </div>

        {/* Asymmetric bento: 1 large + 3 stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-3">
          {/* LARGE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="bg-carbon border border-bone/5 p-8 sm:p-10 flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <StarRating count={TESTIMONIALS[0].rating} />
              <blockquote
                className="mt-5 text-bone/80 text-xl sm:text-2xl leading-snug font-medium"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                "{TESTIMONIALS[0].text}"
              </blockquote>
            </div>
            <div className="flex items-center justify-between mt-8">
              <div>
                <p className="text-bone font-semibold text-sm">{TESTIMONIALS[0].name}</p>
                <p className="text-bone/30 text-xs font-mono">{TESTIMONIALS[0].role}</p>
              </div>
              <span className="text-bone/20 font-mono text-xs">{TESTIMONIALS[0].date}</span>
            </div>
          </motion.div>

          {/* RIGHT STACK */}
          <div className="flex flex-col gap-3">
            {TESTIMONIALS.slice(1).map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="bg-slate border border-bone/5 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <StarRating count={t.rating} />
                  <p
                    className="mt-3 text-bone/60 text-sm leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div>
                    <p className="text-bone font-semibold text-xs">{t.name}</p>
                    <p className="text-bone/30 text-[10px] font-mono">{t.role}</p>
                  </div>
                  <span className="text-bone/20 font-mono text-[10px]">{t.date}</span>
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
