import { motion } from "framer-motion";

const bestSellers = [
  {
    id: 1,
    name: "Silk Macchiato",
    price: "$6",
    span: "md:col-span-2 md:row-span-2",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
  },
  {
    id: 2,
    name: "Almond Flake",
    price: "$5",
    span: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800",
  },
  {
    id: 14,
    name: "Mocha Fusion",
    price: "$7",
    span: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=800",
  },
  {
    id: 4,
    name: "Crumb Tart",
    price: "$8",
    span: "md:col-span-1 md:row-span-2",
    img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800",
  },
  {
    id: 5,
    name: "Cloud Croissant",
    price: "$6",
    span: "md:col-span-2 md:row-span-1",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
  },
  {
    id: 6,
    name: "Lavender Latte",
    price: "$7",
    span: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?w=800",
  },
  {
    id: 7,
    name: "Dark Roast",
    price: "$4",
    span: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800",
  },
  {
    id: 8,
    name: "Pistachio Twist",
    price: "$9",
    span: "md:col-span-1 md:row-span-2",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800",
  },
  {
    id: 9,
    name: "Golden Chai",
    price: "$5",
    span: "md:col-span-2 md:row-span-1",
    img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800",
  },
  {
    id: 10,
    name: "Matcha Silk",
    price: "$7",
    span: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800",
  },
  {
    id: 11,
    name: "Truffle Bun",
    price: "$12",
    span: "md:col-span-1 md:row-span-2",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
  },
  {
    id: 12,
    name: "Espresso Tonic",
    price: "$6",
    span: "md:col-span-2 md:row-span-1",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800",
  },
  {
    id: 13,
    name: "Berry Danish",
    price: "$8",
    span: "md:col-span-1 md:row-span-1",
    img: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800",
  },
];

export default function Menu() {
  return (
    <section
      id="bestsellers"
      /* THE TRANSITION GRADIENT:
         1. #4A3528 - Starts from the Mocha color of CafeFeatures.
         2. #8B5E3C - Transitions into a Roasted Coffee mid-tone.
         3. #D4A76A - Touches a Dark Beige/Caramel.
         4. #FDFBF7 - Ends at your signature Silk Cream.
      */
      className="py-32 px-6 bg-linear-to-b from-[#4A3528] via-[#8B5E3C]/40 via-[#D4A76A]/20 to-[#FDFBF7]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[#C7934E] text-[10px] uppercase tracking-[0.8em] mb-6 font-bold"
          >
            The Collection
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            /* Text color shift: Using Espresso (#2C1B12) for legibility against the lightening background */
            className="text-[#2C1B12] text-6xl md:text-8xl font-serif italic leading-none"
          >
            Best Sellers
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[220px]">
          {bestSellers.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 0.98 }}
              className={`${item.span} relative rounded-[2.5rem] overflow-hidden group border border-[#2C1B12]/5 bg-[#FDFBF7] shadow-2xl shadow-black/10`}
            >
              <img
                src={item.img}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-[1.2s] ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100 brightness-[0.85] group-hover:brightness-100"
                alt={item.name}
              />

              {/* Gradient Vignette: Adjusted to blend into the item box naturally */}
              <div className="absolute inset-0 bg-linear-to-t from-[#2C1B12]/80 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>

              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="z-10">
                  <h3 className="text-[#FDFBF7] text-2xl font-serif mb-1 group-hover:text-[#C7934E] transition-colors duration-500">
                    {item.name}
                  </h3>
                  <div className="h-px w-8 bg-[#C7934E]/50 group-hover:w-full transition-all duration-700"></div>
                </div>
                <span className="text-[#C7934E] font-serif italic text-lg z-10">
                  {item.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
