import { motion } from "framer-motion";
import { useRef } from "react";

const bentoImages = [
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1500",
    size: "md:col-span-4 md:row-span-4",
    alt: "Workspace Sanctuary",
  },
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1500",
    size: "md:col-span-4 md:row-span-2",
    alt: "Cozy Corner",
  },
  {
    src: "/img1.jpg",
    size: "md:col-span-4 md:row-span-5",
    alt: "Personal Workspace",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1500",
    size: "md:col-span-4 md:row-span-4",
    alt: "Event Spaces",
  },
  {
    isBranding: true,
    size: "md:col-span-4 md:row-span-4", // Perfect Square for Circle
  },
  // --- BRANDING LOGO: NOW 1:1 CIRCLE & CENTERED ---

  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1500",
    size: "md:col-span-4 md:row-span-4",
    alt: "Quiet Nooks",
  },
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1500",
    size: "md:col-span-8 md:row-span-4",
    alt: "Collaborative Energy",
  },

  {
    src: "/imaggroup.jpg",
    size: "md:col-span-5 md:row-span-3",
    alt: "Sharing Joyful Moments",
  },
  {
    src: "/img5.jpg",
    size: "md:col-span-7 md:row-span-3",
    alt: "Cozy Cafe Vibes",
  },
  {
    src: "/img3.jpg",
    size: "md:col-span-4 md:row-span-5",
    alt: "Chilling & Laughing",
  },
  {
    src: "/img6.jpg",
    size: "md:col-span-4 md:row-span-5",
    alt: "The Craft Station",
  },
  {
    src: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=1500",
    size: "md:col-span-4 md:row-span-5",
    alt: "Collaborative Energy",
  },
];

const DecorativeStrings = () => (
  <div className="absolute inset-0 pointer-events-none opacity-25">
    {[...Array(6)].map((_, i) => (
      <motion.svg
        key={i}
        viewBox="0 0 100 100"
        className="absolute w-full h-full"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, delay: i * 0.2 }}
      >
        <motion.path
          d={`M ${-10 + i * 25} 0 Q ${50 + i} ${50 - i} ${110 - i * 15} 100`}
          fill="transparent"
          stroke="#1A100B"
          strokeWidth="0.05"
          animate={{
            d: [
              `M ${-10 + i * 25} 0 Q ${50 + i} ${50 - i} ${110 - i * 15} 100`,
              `M ${0 + i * 25} 0 Q ${60} ${40} ${100 - i * 15} 100`,
              `M ${-10 + i * 25} 0 Q ${50 + i} ${50 - i} ${110 - i * 15} 100`,
            ],
          }}
          transition={{ repeat: Infinity, duration: 15 + i, ease: "easeInOut" }}
        />
      </motion.svg>
    ))}
  </div>
);

export default function Gallery() {
  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
      className="relative selection:bg-[#C7934E]/20 overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, #2C1B12 0%, #2C1B12 10%, #8B5E3C 30%, #F9F7F2 48%, #F9F7F2 52%, #8B5E3C 70%, #2C1B12 90%, #2C1B12 100%)",
      }}
    >
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <DecorativeStrings />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1, ease: "circOut" }}
          className="max-w-3xl text-center relative z-10 p-10 md:p-16 rounded-[4rem] border border-[#2C1B12]/20 bg-white/10 backdrop-blur-xl shadow-2xl"
        >
          <h2 className="text-[#1A100B] text-4xl md:text-7xl font-serif italic mb-8 leading-tight tracking-tight">
            A Sanctuary Built <br /> For Your Rhythm
          </h2>
          <p className="text-[#1A100B] text-lg md:text-2xl font-medium leading-relaxed opacity-90">
            Step into a space where time slows down. Whether you’re seeking a
            quiet corner for deep focus, a warm nook for intimate conversations,
            or a vibrant hall for your milestones—our interior breathes with
            you.
          </p>
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="mt-12 flex justify-center"
          >
            <div className="w-px h-24 bg-linear-to-b from-[#1A100B] to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-24 md:py-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:auto-rows-[130px]">
          <div className="md:col-span-12 lg:col-span-4 md:row-span-4 flex items-center justify-center order-first lg:order-none">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-center lg:text-left p-8"
            >
              <span className="text-[#C7934E] uppercase tracking-widest text-[10px] font-bold mb-4 block">
                The Experience
              </span>
              <h3 className="text-[#1A100B] text-4xl font-serif italic mb-6">
                Space for Every Soul
              </h3>
              <p className="text-[#1A100B]/70 leading-relaxed font-medium text-lg">
                From sun-drenched windows for early morning deep work to
                amber-lit evenings for celebrations, our space is an open canvas
                for your daily life.
              </p>
            </motion.div>
          </div>

          {bentoImages.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
              className={`${item.size} relative overflow-hidden ${item.isBranding ? "rounded-full" : "rounded-[3rem]"} shadow-2xl group border border-[#2C1B12]/10 bg-[#F5F2ED]/50 backdrop-blur-sm`}
            >
              {item.isBranding ? (
                /* --- CIRCULAR BRANDING CONTENT --- */
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center group bg-white/10">
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <h4 className="text-[#1A100B] text-4xl md:text-5xl font-serif italic tracking-tighter leading-none">
                      Silk
                    </h4>
                    <div className="w-8 h-px bg-[#C7934E] my-3 mx-auto opacity-40" />
                    <h4 className="text-[#1A100B] text-4xl md:text-5xl font-serif italic tracking-tighter leading-none">
                      Crumb
                    </h4>
                  </motion.div>
                  <span className="mt-4 text-[#C7934E] uppercase tracking-[0.4em] text-[7px] font-bold opacity-50 italic">
                    Est. 2026
                  </span>
                </div>
              ) : (
                /* --- IMAGE CONTENT --- */
                <>
                  <motion.img
                    src={item.src}
                    alt={item.alt}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="w-full h-full object-cover saturate-[0.7] group-hover:saturate-100 transition-all"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.src =
                        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000";
                    }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#1A100B]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                    <p className="text-white font-serif italic text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {item.alt}
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      <div className="h-32 w-full bg-transparent" />
    </div>
  );
}
