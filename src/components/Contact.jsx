import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";

export default function Contact() {
  const contactData = [
    {
      icon: <Phone size={24} />,
      label: "Call Us",
      value: "+91 9380589429",
      href: "tel:+919380589429",
      desc: "For quick inquiries",
    },
    {
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ),
      label: "Instagram",
      value: "@deepanshuydv2008",
      href: "https://instagram.com/deepanshuydv2008",
      desc: "Follow our journey",
    },
    {
      icon: <Mail size={24} />,
      label: "Email",
      value: "deepanshuydv2008@gmail.com",
      href: "mailto:deepanshuydv2008@gmail.com",
      desc: "For events & collaborations",
    },
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden bg-linear-to-b from-[#2C1B12] via-[#FDFBF7] to-[#EAD9C5]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-[#2C1B12] font-serif text-5xl md:text-6xl italic mb-4">
            Visit the Sanctuary
          </h2>
          <p className="text-[#8B5E3C] uppercase tracking-[0.3em] text-xs font-bold">
            Bengaluru's Finest Brews
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: INFO CARDS */}
          <div className="space-y-6">
            {contactData.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 p-6 bg-white/40 backdrop-blur-xl rounded-3xl border border-[#C7934E]/20 hover:border-[#C7934E] transition-all group"
              >
                <div className="w-14 h-14 bg-[#2C1B12] text-[#C7934E] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[#8B5E3C] text-[10px] uppercase font-bold tracking-widest">
                    {item.label}
                  </p>
                  <h3 className="text-[#2C1B12] font-serif text-lg md:text-xl">
                    {item.value}
                  </h3>
                  <p className="text-[#2C1B12]/50 text-xs mt-1">{item.desc}</p>
                </div>
              </motion.a>
            ))}

            {/* Google Maps Button */}
            <motion.a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-8 bg-[#2C1B12] text-[#F5F5DC] rounded-3xl group"
            >
              <div className="flex items-center gap-4">
                <MapPin className="text-[#C7934E]" />
                <span className="font-serif italic text-xl">
                  Find us on Maps
                </span>
              </div>
              <ExternalLink className="opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </motion.a>
          </div>

          {/* RIGHT: DECORATIVE VISUAL */}
          <div className="relative h-72 md:h-128 lg:h-160  rounded-[3rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white/50 order-1 lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop"
              className="w-full h-full object-cover"
              alt="SilkCrumb Location"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#2C1B12]/80 to-transparent flex items-end p-10">
              <p className="text-[#F5F5DC] font-serif text-2xl italic">
                “Where the aroma of freshly ground beans meets the warmth of
                home.”
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Abstract Gradient Blobs for Texture */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-125 h-125  bg-[#C7934E]/10 rounded-full blur-[120px] z-[-1]" />
    </section>
  );
}
