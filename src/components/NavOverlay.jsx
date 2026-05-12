import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function NavOverlay({
  isOpen,
  onClose,
  onOpenReserve,
  onOpenMenuAtSection,
}) {
  // --- ENHANCED SCROLL LOCK ---
  useEffect(() => {
    if (isOpen) {
      const scrollBarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isOpen]);

  const links = [
    { name: "Our Story", href: "#story", type: "scroll" },
    { name: "Best Sellers", href: "#best-sellers", type: "scroll" },
    { name: "View Full Menu", href: "full", type: "menu" },
    { name: "Order Online", href: "order", type: "menu-scroll" },
    { name: "Cafe Gallery", href: "#gallery", type: "scroll" },
    { name: "Reviews", href: "#reviews", type: "scroll" },
    { name: "Location", href: "#contact", type: "scroll" },
    { name: "FAQ", href: "#faq", type: "scroll" },
    { name: "Connect With Us", href: "#contact", type: "scroll" },
    { name: "Stay Connected", href: "#footer", type: "scroll" },
  ];

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (link.type === "scroll") {
      const el = document.querySelector(link.href);
      if (el) {
        // Close overlay first so the scroll isn't blocked
        onClose();
        // Small timeout ensures the body "overflow: hidden" is removed before scrolling
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    } else if (link.type === "menu") {
      onOpenMenuAtSection(null);
    } else if (link.type === "menu-scroll") {
      onOpenMenuAtSection("order-cta");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm touch-none"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-80 md:w-96 z-100 bg-[#3D2B1F] border-l border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/10">
              <span className="text-[#C7934E] text-[10px] uppercase tracking-[0.3em] font-bold">
                Navigation
              </span>
              <button
                onClick={onClose}
                className="text-[#F5F5DC]/50 hover:text-[#C7934E] transition-colors p-2"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Links List */}
            <nav className="flex-1 overflow-y-auto px-8 py-2 space-y-0 scrollbar-hide">
              {links.map((link, i) => (
                <button
                  key={i}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="group w-full flex items-center justify-between py-2 text-left border-b border-white/5 last:border-0"
                >
                  <span className="text-[#F5F5DC] text-[17px] md:text-lg font-serif italic group-hover:text-[#C7934E] transition-colors">
                    {link.name}
                  </span>
                  <div className="w-0 h-px bg-[#C7934E] group-hover:w-8 transition-all duration-300" />
                </button>
              ))}
            </nav>

            {/* Sticky Footer */}
            <div className="p-6 bg-black/30 border-t border-white/5">
              <button
                onClick={() => {
                  onOpenReserve();
                  onClose();
                }}
                className="w-full py-4 bg-[#C7934E] text-[#2C1B12] font-black uppercase text-[10px] tracking-[0.2em] rounded-xl hover:bg-[#F5F5DC] transition-all active:scale-95 shadow-lg"
              >
                Reserve a Table
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
