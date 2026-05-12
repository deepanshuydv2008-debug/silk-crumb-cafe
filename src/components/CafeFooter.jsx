import { motion } from "framer-motion";
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";

export default function CafeFooter() {
  const currentYear = new Date().getFullYear();

  const socialIcons = [
    {
      icon: <MapPin size={20} />,
      href: "https://maps.google.com",
      label: "Location",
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
          className="w-5 h-5"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ),
      href: "https://instagram.com/deepanshuydv2008",
      label: "Instagram",
    },
    {
      icon: <Mail size={20} />,
      href: "mailto:deepanshuydv2008@gmail.com",
      label: "Email",
    },
    { icon: <Phone size={20} />, href: "tel:+919380589429", label: "Call" },
  ];

  return (
    /* ADDED ID HERE */
    <footer
      id="footer"
      className="w-full bg-[#FDFBF7] border-t border-[#EAD9C5] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Brand & Hook Section */}
          <div className="lg:col-span-4 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h2 className="font-serif text-4xl text-[#2C1B12] tracking-tight">
              SilkCrumb
            </h2>
            <p className="text-[#8B5E3C] text-sm md:text-base leading-relaxed max-w-xs">
              Handcrafted patisserie, artisanal roasts, and a quiet corner for
              your thoughts. Bengaluru, since 2026.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialIcons.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -3, backgroundColor: "#EAD9C5" }}
                  className="w-10 h-10 rounded-full border border-[#EAD9C5] flex items-center justify-center text-[#2C1B12] transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-center lg:text-left">
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#C7934E]">
                Explore
              </h4>
              <ul className="space-y-2 text-sm text-[#2C1B12]/80 font-medium">
                <li className="hover:text-[#C7934E] cursor-pointer transition-colors">
                  Menu
                </li>
                <li className="hover:text-[#C7934E] cursor-pointer transition-colors">
                  Our Story
                </li>
                <li className="hover:text-[#C7934E] cursor-pointer transition-colors">
                  Reservations
                </li>
                <li className="hover:text-[#C7934E] cursor-pointer transition-colors">
                  Journal
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#C7934E]">
                Legal
              </h4>
              <ul className="space-y-2 text-sm text-[#2C1B12]/80 font-medium">
                <li className="hover:text-[#C7934E] cursor-pointer transition-colors">
                  Privacy Policy
                </li>
                <li className="hover:text-[#C7934E] cursor-pointer transition-colors">
                  Terms of Service
                </li>
                <li className="hover:text-[#C7934E] cursor-pointer transition-colors">
                  Press Kit
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="lg:col-span-4 space-y-6 text-center lg:text-left">
            <div className="space-y-2">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#C7934E]">
                The Weekly Crumb
              </h4>
              <p className="text-sm text-[#8B5E3C]">
                New bakes, slow recipes, and occasional invitations to something
                quiet.
              </p>
            </div>

            <div className="relative flex items-center max-w-sm mx-auto lg:mx-0">
              <input
                type="text"
                placeholder="email or phone..."
                className="w-full bg-white border border-[#EAD9C5] rounded-full py-4 px-6 text-sm outline-none focus:border-[#C7934E] transition-all shadow-sm"
              />
              <button className="absolute right-1 px-5 py-3 bg-[#2C1B12] text-[#FDFBF7] rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#3D2619] transition-all group">
                Join
                <ArrowRight
                  size={12}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-20 pt-8 border-t border-[#EAD9C5] flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-[11px] text-[#8B5E3C]/60 uppercase tracking-widest font-bold">
          <p>© {currentYear} SilkCrumb Café. All rights reserved.</p>
          <p className="hidden md:block">Designed with Care in Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
