import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import NavOverlay from "./components/NavOverlay"; // New Import
import Hero from "./components/Hero";
import Narrative from "./components/Narrative";
import InfiniteTicker from "./components/InfiniteTicker";
import CafeFeatures from "./components/Features";
import Menu from "./components/Menu";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import CafeFooter from "./components/CafeFooter";
import MenuModal from "./components/MenuModal";
import ReservationModal from "./components/ReservationModal";
import Chatbot from "./components/Chatbot";
import Reveal from "./components/Reveal";

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isReserveOpen, setIsReserveOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const hasScrolled = useRef(false);

  // --- Logic to handle specialized menu jumps (like Order Online) ---
  const openMenuAtSection = (targetId) => {
    setIsMenuOpen(true);
    setIsNavOpen(false);
    if (targetId) {
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 300); // Small delay to allow modal animation to finish
    }
  };

  // Global Audio Logic
  useEffect(() => {
    const handleFirstScroll = () => {
      if (!hasScrolled.current && audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            hasScrolled.current = true;
            window.removeEventListener("scroll", handleFirstScroll);
          })
          .catch(() => {
            hasScrolled.current = true;
            window.removeEventListener("scroll", handleFirstScroll);
          });
      }
    };
    window.addEventListener("scroll", handleFirstScroll);
    return () => window.removeEventListener("scroll", handleFirstScroll);
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    isPlaying
      ? audioRef.current.pause()
      : audioRef.current.play().catch(() => {});
    setIsPlaying(!isPlaying);
  };

  return (
    <SmoothScroll>
      <main className="bg-[#2C1B12] selection:bg-[#C7934E]/30 min-h-screen relative overflow-x-hidden">
        {/* Pass onOpenNav to the hamburger in Navbar */}
        <Navbar
          onOpenNav={() => setIsNavOpen(true)}
          onOpenReserve={() => setIsReserveOpen(true)}
        />

        {/* Sections with IDs for scrolling */}
        <section id="hero">
          <Hero
            onOpenMenu={() => setIsMenuOpen(true)}
            onOpenReserve={() => setIsReserveOpen(true)}
          />
        </section>

        <section id="story">
          <Reveal>
            <Narrative />
          </Reveal>
        </section>

        <InfiniteTicker />

        <section id="best-sellers">
          <Reveal>
            <CafeFeatures />
          </Reveal>
        </section>

        <section id="menu">
          <Reveal>
            <Menu onOpenMenu={() => setIsMenuOpen(true)} />
          </Reveal>
        </section>

        <section id="reviews">
          <Reveal>
            <Reviews />
          </Reveal>
        </section>

        <section id="gallery">
          <Reveal>
            <Gallery />
          </Reveal>
        </section>

        <section id="contact">
          <Reveal>
            <Contact />
          </Reveal>
        </section>

        <section id="faq">
          <Reveal>
            <FAQ />
          </Reveal>
        </section>

        <CafeFooter />

        {/* --- MODALS & OVERLAYS --- */}

        {/* The Hamburger Menu Navigation Overlay */}
        <NavOverlay
          isOpen={isNavOpen}
          onClose={() => setIsNavOpen(false)}
          onOpenReserve={() => {
            setIsNavOpen(false);
            setIsReserveOpen(true);
          }}
          onOpenMenuAtSection={openMenuAtSection}
        />

        <MenuModal isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

        <ReservationModal
          isOpen={isReserveOpen}
          onClose={() => setIsReserveOpen(false)}
        />

        <Chatbot />

        <audio ref={audioRef} loop src="/ambience.mp3" />

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={toggleMusic}
          className="fixed bottom-6 left-6 md:bottom-8 md:left-8 z-50 flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-white/10 backdrop-blur-2xl rounded-full border border-white/20 hover:bg-white/20 active:scale-95 transition-all shadow-2xl text-[#C7934E]"
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5 md:w-6 md:h-6" />
          ) : (
            <VolumeX className="w-5 h-5 md:w-6 md:h-6" />
          )}
        </motion.button>
      </main>
    </SmoothScroll>
  );
}

export default App;
