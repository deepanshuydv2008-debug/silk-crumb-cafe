import { motion } from "framer-motion";

export default function InfiniteTicker() {
  const news = [
    "Speciality Micro-Brews",
    "Live Jazz: Friday 8 PM",
    "72-Hour Sourdough Fresh Daily",
    "New: Pistachio Silk Croissant",
    "Buy 1 Get 1 Coffee (Weekdays 4-6 PM)",
    "Boulangerie Workshops Open",
  ];

  // We duplicate the array to ensure a seamless infinite loop
  const duplicatedNews = [...news, ...news];

  return (
    <div className="bg-[#F5F5DC] border-y border-[#2C1B12]/10 py-4 md:py-6 overflow-hidden flex whitespace-nowrap">
      <motion.div
        animate={{ x: [0, -1000] }} // Adjust -1000 based on text length if needed
        transition={{
          duration: 30, // Increase for slower, decrease for faster
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-12 md:gap-24 items-center"
      >
        {duplicatedNews.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 md:gap-8">
            <span className="text-[#2C1B12] text-xs md:text-sm font-serif italic uppercase tracking-[0.2em]">
              {item}
            </span>
            {/* The separator dot */}
            <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-[#C7934E] rounded-full" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
