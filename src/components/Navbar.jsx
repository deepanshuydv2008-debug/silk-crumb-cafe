import { motion } from "framer-motion";

export default function Navbar({ onOpenNav }) {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center bg-[#2C1B12]/10 backdrop-blur-md border-b border-white/5"
    >
      <div className="text-[#F5F5DC] font-serif text-2xl tracking-tighter italic select-none">
        SilkCrumb
      </div>

      <div className="flex items-center">
        {/* HAMBURGER ONLY */}
        <button
          onClick={onOpenNav}
          className="group flex items-center gap-4 p-2 focus:outline-none"
        >
          <span className="hidden md:block text-[#C7934E] text-[10px] uppercase tracking-[0.4em] opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 font-bold">
            Explore
          </span>

          <div className="flex flex-col gap-1.5 items-end">
            <div className="w-6 h-px bg-[#C7934E] group-hover:w-8 transition-all duration-500" />
            <div className="w-8 h-px bg-[#C7934E]" />
            <div className="w-5 h-px bg-[#C7934E] group-hover:w-8 transition-all duration-500" />
          </div>
        </button>
      </div>
    </motion.nav>
  );
}
