import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import FallingPetals from "./components/FallingPetals";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import EasterEggs from "./components/EasterEggs";
import SoundtrackPlayer from "./components/SoundtrackPlayer";
import { playSweetChime } from "./utils/audio";

interface ToastType {
  id: number;
  message: string;
}

export default function App() {
  const [clickCount, setClickCount] = useState(0);
  const [toasts, setToasts] = useState<ToastType[]>([]);

  // Function to push interactive alerts/toasts
  const triggerToast = (message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    
    // Auto remove after 4.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const handleStartJourney = () => {
    // Smooth scroll down to timeline section
    const target = document.getElementById("kisah-kita-timeline");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      triggerToast("Menelusuri kenangan terindah kita... ✨📱");
    }
  };

  const incrementClick = () => {
    setClickCount((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen bg-[#fff0f3] text-gray-800 font-sans selection:bg-[#ff758f] selection:text-white">
      {/* Absolute floating petals running globally */}
      <FallingPetals />

      {/* Floating soundtrack audio lofi player in bottom-left */}
      <SoundtrackPlayer />

      {/* Floating top header bar/badge */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-40">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 backdrop-blur-md px-5 py-2 rounded-full border border-pink-200 shadow-sm flex items-center space-x-2 text-[#b03a54]"
        >
          <Heart className="w-4 h-4 fill-current pulse-heart" />
          <span className="text-[11px] md:text-xs font-serif font-bold uppercase tracking-widest">
            Kisah Kita: Francisco & Aurel
          </span>
          <Heart className="w-4 h-4 fill-current pulse-heart" />
        </motion.div>
      </div>

      {/* Actionable sections queue */}
      <main className="relative">
        {/* HERO SECTION */}
        <Hero onStartJourney={handleStartJourney} triggerToast={triggerToast} />

        {/* TIMELINE VIEW */}
        <Timeline triggerToast={triggerToast} />

        {/* EASTER EGGS BOX SECTION */}
        <EasterEggs clickCount={clickCount} incrementClick={incrementClick} triggerToast={triggerToast} />
      </main>

      {/* Beautiful loving footer card */}
      <footer className="bg-[#590d22] text-[#fff0f3] py-12 px-6 relative overflow-hidden text-center border-t border-pink-900/40">
        {/* Soft layout decor */}
        <div className="absolute inset-0 bg-[radial-gradient(#ff758f_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        
        <div className="max-w-xl mx-auto space-y-4 relative z-10">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="inline-block cursor-pointer"
            onClick={() => {
              playSweetChime();
              triggerToast("Aurel, terima kasih sudah menjadi duniaku yang paling berharga! ❤️👰‍♀️");
            }}
          >
            <span className="text-3xl">💖</span>
          </motion.div>

          <p className="font-serif italic text-lg text-pink-200">
            "Sampai jumpa di Bogor, tahun 2030."
          </p>
          
          <div className="text-xs text-pink-300/80 font-mono space-y-1">
            <p>© {new Date().getFullYear()} Kisah Kita - Dibuat penuh ketulusan oleh Francisco Albedo Bonaparte.</p>
            <p>Terkhusus untuk duniaku, Aurel Octavia Chandra. ✨</p>
          </div>
        </div>
      </footer>

      {/* REACTIVE TOAST LAYER (AnimatePresence manages smooth mounting/unmounting transitions) */}
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-3 max-w-sm w-[calc(100vw-3rem)] pointer-events-none" id="toasts-wrapper">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="pointer-events-auto bg-white/95 backdrop-blur-md border-l-4 border-[#ff758f] rounded-r-xl p-4 shadow-romantic-glow flex items-start space-x-3 text-left w-full border border-pink-100"
            >
              <div className="bg-pink-100 p-1.5 rounded-full text-[#b03a54]">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div className="flex-1">
                <p className="text-xs md:text-sm text-gray-800 font-serif leading-relaxed">
                  {toast.message}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
