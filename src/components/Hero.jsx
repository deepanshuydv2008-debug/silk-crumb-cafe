import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

export default function Hero({ onOpenMenu, onOpenReserve }) {
  const bgImage =
    "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop";

  return (
    <section className="relative h-screen w-full bg-[#2C1B12] flex items-center justify-center overflow-hidden px-4 md:px-6">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={bgImage}
            src={bgImage}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-[#2C1B12]/60 via-[#2C1B12]/30 to-[#2C1B12]/80" />
      </div>

      <div className="text-center z-10 w-full max-w-5xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#C7934E] text-[10px] md:text-xs uppercase tracking-[0.8em] mb-4 md:mb-6 block font-medium"
        >
          Bengaluru • Est. 2026
        </motion.span>

        <div className="inline-block">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-[#F5F5DC] text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif italic leading-none"
          >
            Silk <span className="text-[#C7934E]">&</span> Crumb
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[#F5F5DC] text-[10px] md:text-lg mt-2 md:mt-4 font-serif italic tracking-[0.15em] md:tracking-[0.25em] text-center w-full border-t border-white/10 pt-2"
          >
            The friction of fiction and the perfect brew
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-[#F5F5DC] text-[11px] md:text-lg mt-8 md:mt-12 font-light max-w-xs sm:max-w-md md:max-w-2xl mx-auto leading-relaxed tracking-wide px-4"
        >
          A sanctuary for the slow-pour ritual and the art of the 72-hour crumb.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onOpenMenu}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C7934E] text-[#1A110B] rounded-full transition-all hover:bg-[#D4A76A] active:scale-95 shadow-xl"
          >
            <span className="font-bold tracking-widest text-xs uppercase">
              Explore Menu
            </span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <button
            onClick={onOpenReserve}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-[#C7934E] text-[#C7934E] rounded-full transition-all hover:bg-[#C7934E]/10 active:scale-95"
          >
            <Calendar size={16} />
            <span className="font-bold tracking-widest text-xs uppercase">
              Reserve Table
            </span>
          </button>
        </motion.div>
      </div>

      <div className="hidden lg:block absolute inset-10 border border-white/10 pointer-events-none" />
    </section>
  );
}
