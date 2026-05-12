import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do you have high-speed Wi-Fi for work?",
    answer:
      "Absolutely. We offer dedicated high-speed fiber internet for our guests. Our space is designed specifically to be workspace-friendly with power outlets accessible at almost every table.",
  },
  {
    question: "Can I book a private area for events or meetings?",
    answer:
      "Yes! We have a spacious mezzanine and several corner zones that can be reserved for private gatherings, workshops, or birthday parties. Our team can help customize the layout for your needs.",
  },
  {
    question: "Are there vegan or gluten-free options on the menu?",
    answer:
      "We pride ourselves on inclusivity. Our menu features a wide range of vegan-friendly pastries and gluten-free brunch options. Just ask our baristas for the daily specials!",
  },
  {
    question: "Is there parking available at the cafe?",
    answer:
      "Yes, we have dedicated parking right in front of the cafe for both two-wheelers and four-wheelers, ensuring your visit is stress-free.",
  },
  {
    question: "Do you allow pets inside?",
    answer:
      "We love our furry friends! Our outdoor patio is fully pet-friendly, and we always keep fresh water bowls ready for them.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    /* Changed bg-[#1A110B] to bg-[#2C1B12] for a lighter, richer coffee tone */
    <section className="py-20 md:py-32 px-4 md:px-10 bg-[#583723] text-[#F5F5DC] overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#C7934E] text-[10px] md:text-xs uppercase tracking-[0.5em] block mb-4"
          >
            Inquiries
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif italic"
          >
            Frequently Asked
          </motion.h2>
        </div>

        {/* Accordion List */}
        <div className="border-t border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div key={index} className="border-b border-white/10">
                <button
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="w-full py-7 md:py-9 flex items-center justify-between text-left group transition-all"
                >
                  <span
                    className={`text-lg md:text-2xl font-light pr-8 transition-colors duration-300 ${
                      isOpen ? "text-[#C7934E]" : "text-[#F5F5DC] group-hover:text-[#C7934E]"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="text-[#C7934E] shrink-0"
                  >
                    <ChevronDown size={24} strokeWidth={1.5} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.04, 0.62, 0.23, 0.98],
                      }}
                    >
                      <div className="pb-8 md:pb-12 pr-6 md:pr-20 text-sm md:text-lg text-[#F5F5DC]/60 leading-relaxed font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}