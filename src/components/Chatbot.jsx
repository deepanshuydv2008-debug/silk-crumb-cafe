import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      content: "Welcome to SilkCrumb. How may I assist your experience today?",
    },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    const newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setInput("");

    const cafeKeywords = [
      "menu",
      "coffee",
      "silk",
      "crumb",
      "bengaluru",
      "hours",
      "location",
      "food",
      "cafe",
      "book",
      "price",
      "latte",
      "sourdough",
    ];
    const isCafeRelated = cafeKeywords.some((keyword) =>
      userMessage.toLowerCase().includes(keyword),
    );

    setTimeout(() => {
      if (!isCafeRelated) {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            content:
              "I am the SilkCrumb concierge. I can only assist with questions regarding our cafe, menu, or your experience here. How can I help you with our brews today?",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            content:
              "That sounds like a wonderful choice. Our artisans are currently perfecting our seasonal brews. Would you like to see the full menu?",
          },
        ]);
      }
    }, 600);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[320px] md:w-96 bg-white rounded-4xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.2)] border border-[#C7934E]/20"
          >
            {/* Header - Deep Espresso */}
            <div className="bg-[#1A110B] p-5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#C7934E] rounded-full animate-pulse"></div>
                <span className="text-[#F5F5DC] text-[10px] font-black uppercase tracking-[0.2em]">
                  Silk Assistant
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#F5F5DC]/40 hover:text-[#C7934E] transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body - Pure White for high contrast */}
            <div
              ref={scrollRef}
              className="h-80 p-5 overflow-y-auto space-y-5 scroll-smooth bg-white"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-4 text-xs leading-relaxed shadow-sm transition-colors ${
                      msg.role === "user"
                        ? "bg-[#C7934E] text-[#1A110B] font-semibold rounded-2xl rounded-tr-none"
                        : "bg-[#EAD9C5] text-[#2C1B12] rounded-2xl rounded-tl-none border border-[#C7934E]/10"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area - Subtle Contrast */}
            <div className="p-4 bg-[#F9F7F5] border-t border-[#C7934E]/10 flex gap-2 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about SilkCrumb..."
                className="flex-1 bg-white border border-[#C7934E]/20 text-[#2C1B12] text-xs py-3 px-4 rounded-full outline-none focus:ring-1 focus:ring-[#C7934E] transition-all"
              />
              <button
                onClick={handleSend}
                className="bg-[#1A110B] text-[#C7934E] p-3 rounded-full hover:bg-[#2C1B12] hover:scale-105 active:scale-95 transition-all shadow-md"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#C7934E] w-14 h-14 md:w-16 md:h-16 rounded-full text-[#1A110B] shadow-2xl flex items-center justify-center hover:bg-[#D4A76A] transition-colors"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
}
