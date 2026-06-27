import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX, Music, Heart, Disc } from "lucide-react";
import { playSweetChime } from "../utils/audio";

export default function SoundtrackPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Beautiful, calm lofi piano track for background ambiance
    const audio = new Audio("https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3");
    audio.loop = true;
    audio.volume = 0.35; // friendly, gentle volume
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleSoundtrack = () => {
    if (!audioRef.current) return;
    
    playSweetChime();
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.warn("Autoplay blocked by browser. User interaction needed first.", err);
        });
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40" id="soundtrack-floating-player">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleSoundtrack}
        className={`cursor-pointer flex items-center space-x-2 px-4 py-2.5 rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 ${
          isPlaying 
            ? "bg-pink-100 text-[#b03a54] border-pink-300 shadow-romantic-glow" 
            : "bg-white/80 text-gray-500 border-gray-200"
        }`}
        title={isPlaying ? "Matikan Musik Latar" : "Putar Musik Latar 🎷"}
        id="soundtrack-toggle"
      >
        <div className="relative flex items-center justify-center">
          {isPlaying ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="text-[#b03a54]"
            >
              <Disc className="w-4 h-4" />
            </motion.div>
          ) : (
            <Music className="w-4 h-4" />
          )}

          {isPlaying && (
            <span className="absolute -top-1.5 -right-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
            </span>
          )}
        </div>

        <span className="text-[10px] md:text-xs font-serif font-bold uppercase tracking-wider hidden sm:inline">
          {isPlaying ? "Lagu Romantis Aktif" : "Ambiance Musik"}
        </span>

        {isPlaying ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
      </motion.button>
    </div>
  );
}
