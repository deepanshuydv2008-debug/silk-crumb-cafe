import { motion } from "framer-motion";

export default function Narrative() {
  return (
    <section className="relative py-24 md:py-40 bg-[#2C1B12] overflow-hidden">
      {/* Background Subtle Image */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 grayscale hover:grayscale-0 transition-all duration-1000">
        <img
          src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=800&q=80"
          alt="Coffee Culture"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Updated Grid for responsive stacking */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Side: Scaled heading and responsive image height */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="order-1" // Stays on top for mobile
          >
            <span className="text-[#C7934E] text-[10px] uppercase tracking-[0.8em] mb-8 block font-bold">
              Our Philosophy
            </span>
            {/* Responsive font size: 4xl on phone, 7xl on desktop */}
            <h2 className="text-[#F5F5DC] text-4xl md:text-7xl font-serif italic leading-[1.1] mb-12">
              Where silence meets <br className="hidden md:block" />
              <span className="text-[#C7934E]">the perfect crumb.</span>
            </h2>

            <div className="relative h-64 sm:h-80 md:h-96 w-full rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80"
                alt="Cafe Interior"
                className="h-full w-full object-cover brightness-75 hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </motion.div>

          {/* Right Side: Centered text for mobile, left-aligned for desktop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-8 order-2 lg:text-left text-center"
          >
            <div className="space-y-6">
              <p className="text-[#F5F5DC] text-lg md:text-xl font-light leading-relaxed opacity-90 max-w-xl mx-auto lg:mx-0">
                While the world races toward convenience, SilkCrumb was born
                from a rebellion against the "fast." We believe a single cup of
                coffee should be a ritual, not a transaction.
              </p>

              <p className="text-[#F5F5DC]/60 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Most cafes focus on the volume of people; we focus on the volume
                of flavor. From our signature 72-hour fermented dough to beans
                sourced exclusively from high-altitude micro-estates, we bring a
                level of precision usually reserved for fine dining into your
                daily morning routine.
              </p>

              <p className="text-[#F5F5DC]/60 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Others might offer a seat; we offer a sanctuary. SilkCrumb is
                designed for those who appreciate the quiet friction of a page
                turning and the complex notes of a flash-brew extraction. No
                shortcuts. No compromises. Just the art of the craft.
              </p>
            </div>

            <div className="pt-10 flex flex-col items-center lg:items-start">
              {/* v4 Compatible Line: Linear-to-r */}
              <div className="h-px w-24 bg-linear-to-r from-[#C7934E]/50 to-transparent mb-6" />
              <p className="text-[#C7934E] font-serif italic text-xl md:text-2xl">
                Founded on Patience.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
