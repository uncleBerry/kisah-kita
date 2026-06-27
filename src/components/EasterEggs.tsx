import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, X, Gift, Moon, Star, MailOpen } from "lucide-react";
import { playSweetChime, playLoveSparkle, playCuteSuccess } from "../utils/audio";

interface EasterEggsProps {
  clickCount: number;
  incrementClick: () => void;
  triggerToast: (msg: string) => void;
}

export default function EasterEggs({ clickCount, incrementClick, triggerToast }: EasterEggsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEggClick = () => {
    incrementClick();
    playLoveSparkle();

    const target = 10;
    const remaining = target - clickCount - 1;

    if (remaining > 0) {
      triggerToast(`Ketukan Kasih Sayang [${clickCount + 1}/${target}]! Ketuk lagi untuk membuka surat cinta rahasia... 💌`);
    } else if (remaining === 0) {
      playCuteSuccess();
      setIsOpen(true);
      triggerToast("✨ SURAT CINTA RAHASIA TELAH TERBUKA! ✨");
    } else {
      setIsOpen(true);
    }
  };

  const handleClose = () => {
    playSweetChime();
    setIsOpen(false);
  };

  return (
    <div className="relative py-16 px-4 bg-gradient-to-b from-[#fff0f3] to-[#ffe5ec] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Decorative stars / lanterns */}
      <div className="absolute top-10 left-10 text-pink-300 animate-bounce duration-3000"><Moon className="w-6 h-6 fill-pink-100" /></div>
      <div className="absolute bottom-10 right-10 text-pink-300 animate-ping duration-4000"><Star className="w-5 h-5 fill-pink-100" /></div>

      <div className="max-w-xl w-full text-center z-10 space-y-6">
        
        {/* Subtle romantic hint */}
        <div className="space-y-2">
          <span className="text-[10px] md:text-xs font-mono text-[#b03a54] uppercase tracking-widest bg-pink-100/60 px-3 py-1 rounded-full border border-pink-200">
            💝 INTERAKSI RAHASIA (EASTER EGG) 💝
          </span>
          <h3 className="text-2.5xl md:text-3xl font-serif text-[#590d22] font-semibold">
            Buka Surat Misteri Dari Francisco
          </h3>
          <p className="text-xs md:text-sm text-pink-900/70 max-w-sm mx-auto leading-relaxed">
            Aurel, ketuk Kotak Cinta di bawah ini sebanyak <span className="font-bold text-[#b03a54]">10 kali</span> untuk membuka pesan rahasia terdalam dari kekasihmu.
          </p>
        </div>

        {/* Floating animated box to click */}
        <div className="flex flex-col items-center space-y-4">
          <motion.button
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            whileTap={{ scale: 0.9 }}
            onClick={handleEggClick}
            className="cursor-pointer relative w-32 h-32 md:w-36 md:h-36 bg-white rounded-3xl shadow-romantic hover:shadow-romantic-glow flex flex-col items-center justify-center border border-pink-200 group transition-all"
            id="easter-egg-gift"
          >
            {/* Pulsing circular aura */}
            <div className="absolute inset-0 bg-pink-100 rounded-3xl opacity-0 group-hover:opacity-40 filter blur-md transition-opacity duration-300" />
            
            {/* Core icon */}
            <motion.div
              animate={{
                scale: clickCount >= 10 ? [1, 1.1, 1] : [1, 1.05, 1],
              }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-pink-500 z-10"
            >
              {clickCount >= 10 ? (
                <MailOpen className="w-14 h-14 text-[#b03a54] filter drop-shadow-xs" />
              ) : (
                <Gift className="w-14 h-14 text-[#ff758f] group-hover:text-[#b03a54] filter drop-shadow-xs" />
              )}
            </motion.div>

            {/* Tap count badge inside box */}
            <div className="absolute -bottom-2 bg-gradient-to-r from-[#b03a54] to-[#ff758f] text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-xs">
              {clickCount >= 10 ? "Sudah Terbuka ✨" : `${clickCount} / 10 Ketukan`}
            </div>
          </motion.button>

          {/* Quick status bar */}
          <div className="w-48 bg-pink-150/40 h-2 rounded-full overflow-hidden border border-pink-200/50">
            <div 
              className="bg-[#b03a54] h-full transition-all duration-300"
              style={{ width: `${Math.min((clickCount / 10) * 100, 100)}%` }}
            />
          </div>
        </div>

      </div>

      {/* Secret Love Letter Fullscreen Overlay Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.7 }}
              className="relative max-w-lg w-full bg-[#fff0f3] rounded-3xl p-6 md:p-8 shadow-romantic-glow border-2 border-[#ff758f] overflow-y-auto max-h-[85vh]"
              id="secret-letter-popup"
            >
              {/* Confetti Sparkles in dialog corners */}
              <div className="absolute top-4 left-4 text-pink-400 animate-pulse"><Sparkles className="w-5 h-5" /></div>
              <div className="absolute top-4 right-12 text-[#b03a54] animate-bounce"><Heart className="w-5 h-5 fill-current" /></div>

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-pink-500 hover:text-[#b03a54] hover:bg-pink-100 p-1.5 rounded-full cursor-pointer transition-colors"
                title="Tutup Surat"
                id="close-letter-button"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Love Letter Layout */}
              <div className="space-y-6 pt-4 text-center">
                <div className="inline-flex justify-center bg-white px-4 py-1.5 rounded-full border border-pink-200 shadow-xs">
                  <span className="text-[#b03a54] text-xs font-serif font-bold tracking-widest uppercase flex items-center space-x-1">
                    <span>💌</span>
                    <span>SURAT CINTA RAHASIA</span>
                    <span>💌</span>
                  </span>
                </div>

                {/* Main letter block styled with formal playfair font */}
                <div className="space-y-4 text-left font-serif text-[#590d22] bg-white p-6 rounded-2xl shadow-inner border border-pink-100 max-h-[50vh] overflow-y-auto leading-relaxed">
                  <p className="font-bold text-base md:text-lg italic border-b border-pink-100 pb-2">
                    Teruntuk Aurel Octavia Chandra yang teramat istimewa,
                  </p>
                  
                  <p className="text-xs md:text-sm text-gray-800 leading-relaxed font-sans font-serif italic text-justify">
                    Aurel, terima kasih sudah hadir di hidupku. Segalanya berawal dari candaan virtual yang tak sengaja di live TikTok, membawa kita ke sebuah sapaan canggung, hingga kamu melabuhkan hatimu dan mengajakku masuk ke server Discord-mu.
                  </p>
                  
                  <p className="text-xs md:text-sm text-gray-800 leading-relaxed font-sans font-serif italic text-justify">
                    Malam-malam penuh cerita sepanjang April sampai pertengahan Mei menjadi saksi bisu bagaimana kita saling menyembuhkan dan berbagi rindu. Kepindahanku ke Depok ataupun badai kesalahpahaman yang sempat memblokir jalan kemarin pun tidak memadamkan hangatnya jiwamu. Hubungan kita jauh lebih kuat dari badai apa pun di dunia ini.
                  </p>
                  
                  <p className="text-xs md:text-sm text-gray-800 leading-relaxed font-sans font-serif italic text-justify">
                    Ketahuilah, meskipun raga kita terpisah jarak Jakarta Selatan, Depok, dan Bogor, dan rupa asliku belum pernah kamu tatap langsung secara langsung, wujud anggunmu sudah terlukis indah dan abadi di ingatanku.
                  </p>
                  
                  <p className="text-xs md:text-sm text-pink-700 leading-relaxed font-semibold font-serif italic text-justify">
                    Aku memegang erat janji suci kita. Di tahun 2030 nanti — tepat lima tahun dari hari-hari indah ini, aku akan datang langsung ke Bogor untuk melamarmu, merajut kisah cinta ini menjadi sebuah kebersamaan halal dan abadi yang jauh lebih serius.
                  </p>

                  <div className="pt-4 border-t border-pink-100 flex flex-col items-end text-sm italic">
                    <p className="text-[11px] text-pink-400 font-mono">Dibuat khusus penuh ketulusan,</p>
                    <p className="font-bold text-[#b03a54] text-base font-serif">Francisco Albedo Bonaparte 🤵🖤</p>
                  </div>
                </div>

                {/* Interactive validation */}
                <div className="pt-2 flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClose}
                    className="cursor-pointer bg-gradient-to-r from-[#b03a54] to-[#ff758f] text-white px-8 py-3 rounded-full font-serif font-bold text-sm tracking-wide shadow-romantic hover:brightness-105 transition-all"
                    id="love-letter-heart-claim"
                  >
                    Aku Mencintaimu Juga, Francisco! ❤️
                  </motion.button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
