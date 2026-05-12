import { motion } from "framer-motion";
import { Coffee, Wind, Zap, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: <Coffee size={24} />,
    title: "Single Origin",
    desc: "Sourced from high-altitude estates in Ethiopia and Brazil.",
  },
  {
    icon: <Wind size={24} />,
    title: "72-Hour Dough",
    desc: "Our pastries are laminated for three days for maximum crunch.",
  },
  {
    icon: <Zap size={24} />,
    title: "Flash Brew",
    desc: "Precision temperature control for the cleanest cold extraction.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Artisan Trust",
    desc: "No artificial additives. Just flour, water, butter, and soul.",
  },
];

export default function CafeFeatures() {
  return (
    <section
      className="py-40"
      style={{
        /* THE BRIDGE GRADIENT:
           1. #1A100B - A shade darker than Espresso to anchor the top.
           2. #2C1B12 - The transition midpoint.
           3. #4A3528 - The exact starting color of your BestSellers section.
        */
        background:
          "linear-gradient(to bottom, #1A100B 0%, #2C1B12 50%, #4A3528 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {pillars.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group"
            >
              {/* Gold Icon - High contrast against the dark roast background */}
              <div className="text-[#C7934E] mb-8 transform group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
                {item.icon}
              </div>

              <h3 className="text-[#FDFBF7] text-xl font-serif mb-4 group-hover:text-[#C7934E] transition-colors">
                {item.title}
              </h3>

              <p className="text-[#FDFBF7]/60 text-sm leading-relaxed tracking-wide font-light">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
