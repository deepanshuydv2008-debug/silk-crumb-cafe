import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ShoppingBag } from "lucide-react";

export default function MenuModal({ isOpen, onClose }) {
  // --- 1. STRICT SCROLL LOCK LOGIC ---
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflowY = "scroll";
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
      window.scrollTo(0, parseInt(scrollY || "0") * -1);
    }
    return () => {
      document.body.style.position = "";
      document.body.style.overflowY = "";
    };
  }, [isOpen]);

  const menuSections = [
    {
      title: "The Coffee Lab",
      items: [
        {
          name: "Silk Velvet Latte",
          price: "₹350",
          desc: "Double shot espresso with micro-foam silk.",
        },
        {
          name: "Gold Dust Cortado",
          price: "₹280",
          desc: "Equal parts espresso and warm textured milk.",
        },
        {
          name: "Ethiopian Cold Drip",
          price: "₹320",
          desc: "12-hour extraction with floral notes.",
        },
        {
          name: "Saffron Infused Brew",
          price: "₹420",
          desc: "Rare Kashmiri saffron with medium roast.",
        },
        {
          name: "Charcoal Mocha",
          price: "₹390",
          desc: "Activated charcoal with 70% dark cocoa.",
        },
        {
          name: "Nitro Silk Cold",
          price: "₹360",
          desc: "Nitrogen infused for a creamy, stout-like head.",
        },
      ],
    },
    {
      title: "Boulangerie (72h)",
      items: [
        {
          name: "Classic Butter Silk",
          price: "₹220",
          desc: "Honeycomb interior, 48 layers of French butter.",
        },
        {
          name: "Pistachio Rose",
          price: "₹310",
          desc: "Iranian pistachios and organic rose petals.",
        },
        {
          name: "Sourdough Crumb",
          price: "₹180",
          desc: "Local grains, wild yeast, hand-laminated.",
        },
        {
          name: "Dark Chocolate Salt",
          price: "₹290",
          desc: "70% Valrhona chocolate with Maldon salt.",
        },
        {
          name: "Almond Frangipane",
          price: "₹340",
          desc: "Double baked with house-made nut butter.",
        },
        {
          name: "Blueberry Ricotta",
          price: "₹320",
          desc: "Fresh berries with a creamy citrus finish.",
        },
      ],
    },
    {
      title: "Artisan Kitchen",
      items: [
        {
          name: "Truffle Mushroom",
          price: "₹450",
          desc: "Wild mushrooms on thick-cut silk sourdough.",
        },
        {
          name: "Avocado Mousse",
          price: "₹480",
          desc: "Whipped avocado, chili oil, and micro-greens.",
        },
        {
          name: "Burrata & Heirloom",
          price: "₹520",
          desc: "Creamy burrata with aged balsamic pearls.",
        },
        {
          name: "Whipped Ricotta",
          price: "₹390",
          desc: "Infused with honey and seasonal fruit.",
        },
        {
          name: "Smoked Salmon Toast",
          price: "₹580",
          desc: "Capers, dill, and lemon-infused cream cheese.",
        },
        {
          name: "Spiced Shakshuka",
          price: "₹490",
          desc: "Slow cooked tomatoes with farm fresh eggs.",
        },
      ],
    },
    {
      title: "Botanical Brews",
      items: [
        {
          name: "Matcha Silk Cloud",
          price: "₹380",
          desc: "Ceremonial grade Uji matcha with oat foam.",
        },
        {
          name: "Iced Hibiscus Rose",
          price: "₹270",
          desc: "Organic petals steeped with citrus zest.",
        },
        {
          name: "Cascara Sparkling",
          price: "₹290",
          desc: "Coffee cherry tea with tonic and orange.",
        },
        {
          name: "Vanilla Bean Brew",
          price: "₹340",
          desc: "Steeped for 24 hours with Madagascar vanilla.",
        },
      ],
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4 md:p-8"
          style={{ zIndex: 9999 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A110B]/80 backdrop-blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onWheel={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl bg-[#2C1B12] border border-white/10 rounded-3xl flex flex-col h-[90vh] shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* --- HEADER --- */}
            <div className="p-6 md:p-12 border-b border-white/5 flex justify-between items-center shrink-0">
              <div>
                <h2 className="text-[#F5F5DC] text-3xl md:text-6xl font-serif italic">
                  The Menu
                </h2>
                <p className="text-[#C7934E] text-[10px] uppercase tracking-[0.4em] mt-4 font-bold opacity-80">
                  Bengaluru • Artisan Collective
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-4 rounded-full bg-white/5 text-white/40 hover:text-[#C7934E] hover:bg-white/10 transition-all active:scale-90"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* --- SCROLLABLE CONTENT --- */}
            <div className="overflow-y-auto p-6 md:px-20 md:py-16 scrollbar-hide overscroll-contain flex-1">
              <div className="space-y-16 md:space-y-24">
                {menuSections.map((section, idx) => (
                  <div key={idx} className="space-y-10 md:space-y-14">
                    <div className="flex items-center gap-6">
                      <h3 className="text-[#C7934E] text-xs uppercase tracking-[0.5em] font-black whitespace-nowrap">
                        {section.title}
                      </h3>
                      <div className="h-px w-full bg-white/10"></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-10 md:gap-y-14">
                      {section.items.map((item, i) => (
                        <div
                          key={i}
                          className="group flex justify-between items-start border-b border-white/5 pb-8 transition-all"
                        >
                          <div className="space-y-2">
                            <h4 className="text-[#F5F5DC] text-xl md:text-2xl font-serif group-hover:text-[#C7934E] transition-colors tracking-wide">
                              {item.name}
                            </h4>
                            <p className="text-[#F5F5DC]/40 text-xs italic leading-relaxed max-w-72">
                              {item.desc}
                            </p>
                          </div>
                          <span className="text-[#C7934E] font-medium text-sm md:text-base font-mono pt-1">
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* --- UPDATED ORDER ONLINE CTA SECTION --- */}
              <div className="mt-24 mb-10 p-10 md:p-16 bg-[#f1e6dd] rounded-[3rem] border border-[#C7934E]/30 text-center relative overflow-hidden shadow-2xl">
                <div className="relative z-10">
                  {/* Changed text to Dark Brown for readability on light background */}
                  <h3 className="font-serif text-3xl md:text-5xl text-[#2C1B12] italic mb-3">
                    Craving SilkCrumb at home?
                  </h3>
                  <p className="text-[#8B5E3C] text-[11px] uppercase tracking-[0.4em] font-black mb-10 opacity-90">
                    Direct Delivery from our Bengaluru Lab
                  </p>

                  <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                    {/* ZOMATO */}
                    <motion.a
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://www.zomato.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-72 py-5 bg-[#E23744] text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-[0_15px_30px_rgba(226,55,68,0.3)] transition-all"
                    >
                      <ShoppingBag size={20} />
                      Order on Zomato
                    </motion.a>

                    {/* SWIGGY */}
                    <motion.a
                      whileHover={{ scale: 1.05, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://www.swiggy.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-72 py-5 bg-[#FC8019] text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-[0_15px_30px_rgba(252,128,25,0.3)] transition-all"
                    >
                      <ExternalLink size={20} />
                      Order on Swiggy
                    </motion.a>
                  </div>
                </div>

                {/* Subtle Artistic Accents */}
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                  <div className="absolute top-[-10%] left-[-5%] w-64 h-64 border border-[#2C1B12] rounded-full" />
                  <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 border border-[#2C1B12] rounded-full" />
                </div>
              </div>

              <div className="py-20 flex flex-col items-center gap-8 opacity-20">
                <div className="w-px h-24 bg-linear-to-b from-[#c0965f] to-transparent"></div>
                <p className="text-[10px] uppercase tracking-[1em] text-[#dba257]">
                  SilkCrumb
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
