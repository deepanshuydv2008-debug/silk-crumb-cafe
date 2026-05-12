import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Users, Heart, MessageSquare } from "lucide-react";

export default function ReservationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50  flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#1A110B]/80 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#FDFBF7] rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#C7934E]/20"
        >
          {/* Header */}
          <div className="bg-[#2C1B12] p-6 text-center relative">
            <h2 className="text-[#F5F5DC] font-serif text-2xl tracking-tight">
              Reserve Your Sanctuary
            </h2>
            <p className="text-[#C7934E] text-[10px] uppercase tracking-[0.2em] mt-1">
              SilkCrumb Bengaluru
            </p>
            <button
              onClick={onClose}
              className="absolute right-6 top-7 text-[#F5F5DC]/50 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <form className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto">
            {/* Guest Count */}
            <div className="space-y-2">
              <label className="text-[#2C1B12] text-xs font-bold flex items-center gap-2">
                <Users size={14} /> Guests
              </label>
              <input
                type="number"
                placeholder="How many people?"
                className="w-full bg-[#EAD9C5]/30 border border-[#C7934E]/20 rounded-xl p-3 text-xs outline-none focus:border-[#C7934E] text-[#2C1B12]"
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label className="text-[#2C1B12] text-xs font-bold flex items-center gap-2">
                <Calendar size={14} /> Date
              </label>
              <input
                type="date"
                className="w-full bg-[#EAD9C5]/30 border border-[#C7934E]/20 rounded-xl p-3 text-xs outline-none focus:border-[#C7934E] text-[#2C1B12]"
              />
            </div>

            {/* Purpose */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-[#2C1B12] text-xs font-bold flex items-center gap-2">
                <Heart size={14} /> Occasion
              </label>
              <select className="w-full bg-[#EAD9C5]/30 border border-[#C7934E]/20 rounded-xl p-3 text-xs outline-none focus:border-[#C7934E] text-[#2C1B12] appearance-none">
                <option>General Dining</option>
                <option>Anniversary</option>
                <option>Birthday Party</option>
                <option>Business Meeting</option>
              </select>
            </div>

            {/* Special Requests */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-[#2C1B12] text-xs font-bold flex items-center gap-2">
                <MessageSquare size={14} /> Special Requirements & Decor
              </label>
              <textarea
                rows="3"
                placeholder="Flowers, specific table, or allergies..."
                className="w-full bg-[#EAD9C5]/30 border border-[#C7934E]/20 rounded-xl p-3 text-xs outline-none focus:border-[#C7934E] text-[#2C1B12] resize-none"
              />
            </div>

            {/* Contact */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-[#2C1B12] text-xs font-bold">
                Contact Number
              </label>
              <input
                type="tel"
                placeholder="+91 00000 00000"
                className="w-full bg-[#EAD9C5]/30 border border-[#C7934E]/20 rounded-xl p-3 text-xs outline-none focus:border-[#C7934E] text-[#2C1B12]"
              />
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                className="w-full bg-[#2C1B12] text-[#C7934E] py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#1A110B] transition-all shadow-lg active:scale-[0.98]"
              >
                Confirm Reservation
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
