import { motion } from "motion/react";
import { Heart, Sparkles, ChevronDown, MessageCircle } from "lucide-react";
import { playSweetChime, playLoveSparkle } from "../utils/audio";

const weddingCoupleImg = "/src/assets/images/anime_wedding_couple_1780723434367.png";

interface HeroProps {
  onStartJourney: () => void;
  triggerToast: (msg: string) => void;
}

export default function Hero({ onStartJourney, triggerToast }: HeroProps) {
  const handleHeartClick = () => {
    playSweetChime();
    triggerToast("Francisco: Aku mencintaimu selamanya, Aurel! ❤️");
  };

  const handleFlowerClick = (flowerName: string) => {
    playLoveSparkle();
    triggerToast(`Kamu memetik bunga ${flowerName}! Membawa pesan: "I love you!" 🌸`);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff0f3] via-[#ffe5ec] to-[#ffcad4] py-16 px-4">
      {/* Aesthetic cloud elements */}
      <div className="absolute top-10 left-[-10%] w-[40%] h-24 bg-white/40 blur-2xl rounded-full pointer-events-none animate-pulse duration-[8000s]" />
      <div className="absolute bottom-20 right-[-10%] w-[50%] h-32 bg-white/30 blur-3xl rounded-full pointer-events-none animate-pulse duration-[12000s]" />

      {/* Embedded Sparkle elements on the sides (Easter Eggs users can click) */}
      <button
        onClick={() => handleFlowerClick("Mawar Merah")}
        className="absolute top-16 left-8 md:left-24 z-20 cursor-pointer group focus:outline-none"
        aria-label="Secret Rose"
        id="secret-rose-left"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.05, 0.95, 1] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="flex items-center space-x-1 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-pink-200/50 shadow-xs hover:shadow-romantic-glow hover:bg-white"
        >
          <span className="text-xl">🌹</span>
          <span className="text-xs font-serif font-semibold text-[#b03a54] group-hover:scale-105 transition-transform">Ketuk Aku</span>
        </motion.div>
      </button>

      <button
        onClick={() => handleFlowerClick("Sakura Pastel")}
        className="absolute top-24 right-6 md:right-28 z-20 cursor-pointer group focus:outline-none"
        aria-label="Secret Sakura"
        id="secret-rose-right"
      >
        <motion.div
          animate={{ rotate: [0, -12, 12, 0], scale: [1, 1.08, 0.92, 1] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
          className="flex items-center space-x-1 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-pink-200/50 shadow-xs hover:shadow-romantic-glow hover:bg-white"
        >
          <span className="text-xl">🌸</span>
          <span className="text-xs font-serif font-semibold text-[#b03a54] group-hover:scale-105 transition-transform font-bold">Ambil Cinta</span>
        </motion.div>
      </button>

      {/* Main Content Card Container */}
      <div className="max-w-4xl w-full flex flex-col items-center text-center z-10 space-y-8">
        
        {/* Wedding / Couple Title Headings block */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center space-x-2 bg-pink-100/70 border border-pink-200/50 text-[#b03a54] px-4 py-1.5 rounded-full text-xs font-serif italic tracking-wide">
            <Heart className="w-3.5 h-3.5 fill-[#b03a54] text-[#b03a54] pulse-heart" />
            <span>Kisah Cinta Masa Depan: 2026 - 2030</span>
            <Heart className="w-3.5 h-3.5 fill-[#b03a54] text-[#b03a54] pulse-heart" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#590d22] font-semibold leading-tight tracking-tight">
            Kisah Kita: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b03a54] via-[#ff758f] to-[#590d22] font-bold">
              Dari Candaan Menjadi Masa Depan
            </span>
          </h1>

          <p className="text-sm md:text-base text-pink-900/80 font-sans tracking-wide max-w-xl mx-auto leading-relaxed">
            Teruntuk <span className="font-bold text-[#b03a54] relative inline-block group">
              Aurel Octavia Chandra
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ff758f] rounded-full scale-x-100 origin-left transition-transform duration-300"></span>
            </span>, dari kekasihmu{" "}
            <span className="font-semibold text-gray-850">Francisco Albedo Bonaparte</span>
          </p>
        </motion.div>

        {/* Polaroid frame showcasing the generated romantic anime illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, type: "spring" }}
          className="relative max-w-sm md:max-w-md w-full bg-white p-4 pb-12 rounded-lg shadow-romantic hover:shadow-romantic-glow transition-all duration-500 hover:rotate-2 border border-pink-100"
        >
          {/* Ornate wedding rose arch background effect */}
          <div className="absolute inset-x-0 -top-6 flex justify-center -space-x-1 text-2xl filter drop-shadow-md">
            <span>🌹</span>
            <span>🌸</span>
            <motion.span 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="cursor-pointer"
              onClick={handleHeartClick}
            >
              💖
            </motion.span>
            <span>🌸</span>
            <span>🌹</span>
          </div>

          {/* Actual generated romantic couple illustration image */}
          <div className="relative overflow-hidden rounded bg-pink-50 h-[220px] md:h-[280px]">
            <img
              src={weddingCoupleImg}
              alt="Francisco & Aurel Wedding Dream"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Cute watermark tag overlay */}
            <div className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-xs text-white/90 text-[10px] uppercase tracking-widest px-2 py-1 rounded font-mono">
              Bogor 2030 ✨
            </div>
          </div>

          {/* Polaroid handwritten caption caption text */}
          <div className="mt-5 text-center space-y-1">
            <p className="font-serif italic text-lg text-[#590d22] font-semibold">
              "Kisah Terindah Kita Berdua"
            </p>
            <p className="font-mono text-[11px] text-pink-400">
              Francisco 🤵🖤 & Aurel 👰🤍
            </p>
          </div>

          {/* Hover pulse heart button on portrait */}
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleHeartClick}
            className="absolute -bottom-5 right-6 bg-[#ff758f] hover:bg-[#b03a54] text-white p-3 rounded-full cursor-pointer shadow-md transition-colors"
            title="Klik Cinta!"
            id="click-heart-button"
          >
            <Heart className="w-5 h-5 fill-current" />
          </motion.button>
        </motion.div>

        {/* CTA "Mulai Perjalanan Kita" button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="pt-6 flex flex-col items-center space-y-3"
        >
          <motion.button
            whileHover={{ scale: 1.05, shadow: "0px 0px 15px rgb(255,117,143)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              playSweetChime();
              onStartJourney();
            }}
            className="cursor-pointer relative overflow-hidden group bg-gradient-to-r from-[#b03a54] via-[#ff758f] to-[#b03a54] text-white px-8 py-4 rounded-full font-serif font-bold text-lg tracking-wide shadow-romantic-glow transition-all duration-300"
            id="start-journey-cta"
          >
            {/* Shimmer reflection */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
            <span className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span>Mulai Perjalanan Kita</span>
            </span>
          </motion.button>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="text-pink-500 flex flex-col items-center text-[11px] tracking-widest uppercase font-mono cursor-pointer pt-3"
            onClick={onStartJourney}
          >
            <span>Scroll Kebawah</span>
            <ChevronDown className="w-4 h-4 mt-1" />
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
