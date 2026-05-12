import { motion } from "framer-motion";
import { useState } from "react";

const reviews = [
  {
    name: "Aria M.",
    text: "The 72-hour dough is a game changer. The crunch is heavenly.",
    rating: "5.0",
  },
  {
    name: "Julian R.",
    text: "Best pour-over in Bengaluru. The aesthetic is unmatched.",
    rating: "4.9",
  },
  {
    name: "Sarah K.",
    text: "A sanctuary for deep work and even deeper flavors.",
    rating: "5.0",
  },
  {
    name: "Vikram S.",
    text: "SilkCrumb is not a cafe; it's a sensory experience.",
    rating: "4.8",
  },
  {
    name: "Elena W.",
    text: "The attention to detail in every crumb is visible.",
    rating: "5.0",
  },
  {
    name: "Marcus L.",
    text: "Minimalist perfection. Try the signature flash brew.",
    rating: "4.9",
  },
  {
    name: "Rohan D.",
    text: "Finally, a place that understands the science of a perfect roast.",
    rating: "5.0",
  },
];

export default function Reviews() {
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];
  const [isPaused, setIsPaused] = useState(false);

  return (
    /* GRADIENT UPDATE: Moves from Warm Beige (#F5F2ED) to Deep Roasted Espresso (#2C1B12) */
    <section className="py-24 md:py-40 bg-linear-to-b from-[#FDFBF7] via-[#D4A76A]/20 to-[#2C1B12] overflow-hidden border-y border-[#2C1B12]/5">
      <div className="mb-12 md:mb-20 text-center px-6">
        <span
          className="text-[#8B5E3C] text-[10px] uppercase tracking-[0.8em] block mb-4 font-bold"
          style={{ letterSpacing: "0.8em" }}
        >
          Guest Journals
        </span>
        <h2 className="text-[#2C1B12] text-3xl md:text-4xl font-serif italic">
          Voices of SilkCrumb
        </h2>
      </div>

      {/* Interactive Wrapper */}
      <div
        className="flex w-full cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <motion.div
          className="flex gap-6 md:gap-10 px-6"
          drag="x"
          dragConstraints={{ left: -3500, right: 0 }}
          dragElastic={0.05}
          animate={{ x: isPaused ? undefined : "-50%" }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 45,
              ease: "linear",
            },
          }}
        >
          {duplicatedReviews.map((review, idx) => (
            <motion.div
              key={idx}
              whileHover={{
                scale: 1.02,
                y: -5,
                transition: { duration: 0.4, ease: "easeOut" },
              }}
              /* CARD UPDATE: Using a light glassmorphism so it pops against the dark roast background */
              className="w-[85vw] sm:w-80 md:w-96 shrink-0 bg-white/40 backdrop-blur-md p-8 md:p-10 rounded-[2.5rem] border border-white/20 select-none flex flex-col justify-between shadow-xl shadow-[#2C1B12]/10"
              style={{ minHeight: "280px" }}
            >
              <div>
                <div className="flex justify-between items-center mb-6 md:mb-8">
                  <span className="text-[#8B5E3C] text-xs font-bold tracking-tighter">
                    ★ {review.rating}
                  </span>
                  <div className="h-px w-8 bg-[#2C1B12]/10" />
                </div>

                <p className="text-[#2C1B12] text-lg md:text-xl font-serif italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              <div className="mt-6 md:mt-8">
                <h4
                  className="text-[#2C1B12] text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-bold opacity-60"
                  style={{ letterSpacing: "0.4em" }}
                >
                  — {review.name}
                </h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
