import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { 
  MessageCircle, 
  Send, 
  PhoneCall, 
  HeartHandshake, 
  Compass, 
  Anchor, 
  Sparkles, 
  Calendar,
  Lock
} from "lucide-react";
import { TimelineEvent } from "../types";
import { playLoveSparkle, playSweetChime } from "../utils/audio";

interface TimelineProps {
  triggerToast: (msg: string) => void;
}

const timelineData: TimelineEvent[] = [
  {
    id: 1,
    date: "Akhir Maret 2026",
    title: "Tawa Pertama di Ruang Virtual",
    content: "Semuanya bermula dari sebuah ketidaksengajaan yang manis. Aku bergabung di sebuah live TikTok, melempar candaan di antara keramaian. Suara tawa yang tercipta hari itu membuatku ingin terus kembali setiap harinya. Tanpa aku sadari, takdir sedang menyiapkan pertemuan kita.",
    iconName: "chat",
    badgeText: "Kunjungan Live TikTok 📱"
  },
  {
    id: 2,
    date: "Akhir Maret/Awal April 2026",
    title: "Pesan yang Mengubah Segalanya",
    content: "Sebuah pesan tiba-tiba muncul di DM-ku: 'Kak fekeey hibur aku dong aku lagi sedih'. Reaksi pertamaku hanya kebingungan dengan balasan singkat, 'Hah?'. Namun, siapa sangka dari sapaan canggung itu, obrolan kita mengalir tanpa henti hingga kamu mengajakku masuk ke duniaku yang baru, server Discord-mu.",
    iconName: "mail",
    badgeText: "DM Kejutan 💬"
  },
  {
    id: 3,
    date: "April 2026",
    title: "Malam-Malam Penuh Cerita",
    content: "Bulan ini menjadi saksi bagaimana dua orang asing perlahan saling menemukan. Di bawah langit malam, melalui panggilan suara, kita berbagi cerita hidup, saling mendukung, dan menasihati. Di sinilah kejujuran mengikat kita; kamu yang kukenal sebagai Ciwa ternyata adalah Aurel Octavia Chandra yang cantik, dan aku hadir sebagai Francisco Albedo Bonaparte seutuhnya untukmu.",
    iconName: "mic",
    badgeText: "Discord Night Calls 📞"
  },
  {
    id: 4,
    date: "3 Mei 2026",
    title: "Pengakuan dan Sebuah Janji Suci",
    content: "Sebuah pertanyaan iseng, 'Lu demen ya ama gw?' dijawab dengan keberanianmu yang menggemaskan, 'Kalo emang demen terus kenapa?'. Hari itu, aku pun mengakui bahwa perasaanku sama. Meski aku harus fokus mengejar mimpiku saat ini dan kita memilih untuk menjadi teman seperjuangan, kita mengikat satu janji besar: Di tahun 2030, lima tahun dari sekarang, aku akan datang ke Bogor. Kita akan merajut kisah ini menjadi sesuatu yang jauh lebih serius.",
    iconName: "heart",
    badgeText: "Janji Bogor 2030 💍"
  },
  {
    id: 5,
    date: "Pertengahan Mei 2026",
    title: "Jarak, Rindu, dan Panggilan Sayang",
    content: "Kepindahanku dari Jakarta Selatan ke Depok seolah menjadi ujian. Aku bilang aku tak akan bisa menghubungimu selama lima bulan karena rumah yang ramai dan waktu yang sempit. Tapi nyatanya? Rindu selalu menang. Kita tetap menghabiskan waktu bersama setidaknya tiga kali seminggu, mulai merangkai kata-kata romantis dan panggilan sayang yang menghangatkan hati.",
    iconName: "compass",
    badgeText: "Rindu Menulis Ulang Aturan 🗺️"
  },
  {
    id: 6,
    date: "Akhir Mei 2026",
    title: "Badai Kecil yang Menguatkan Jangkar",
    content: "Sebuah kesalahpahaman dan rasa tidak percayaku sempat membuat kita berada di ujung tanduk. Tangisanmu di layar, dinding yang kubangun dengan memblokir semua akses, hingga teman-teman yang turun tangan membujukku. Namun, di balik air mata dan permintaan maaf itu, kita menyadari satu hal: hubungan kita jauh lebih kuat dari badai apa pun. Dan hal yang paling ajaib? Sampai detik ini, kamu bahkan belum pernah melihat wujud asliku, meski wujud aslimu sudah terlukis indah di ingatanku.",
    iconName: "anchor",
    badgeText: "Melabuhkan Cinta Abadi ⚓"
  }
];

export default function Timeline({ triggerToast }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCardId, setActiveCardId] = useState<number>(1);
  const [characterTopY, setCharacterTopY] = useState<number>(0);

  // Hook scroll tracking over the timeline component
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Soft elastic glide effect for couple walking sprite
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const spriteYPercent = useTransform(smoothProgress, [0, 1], ["0%", "98%"]);

  // Set active card based on scroll progress mapping
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const idx = Math.min(
        Math.floor(latest * timelineData.length),
        timelineData.length - 1
      );
      if (idx >= 0) {
        setActiveCardId(timelineData[idx].id);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  const getEventIcon = (name: string) => {
    switch (name) {
      case "chat":
        return <MessageCircle className="w-5 h-5 text-white" />;
      case "mail":
        return <Send className="w-5 h-5 text-white" />;
      case "mic":
        return <PhoneCall className="w-5 h-5 text-white" />;
      case "heart":
        return <Sparkles className="w-5 h-5 text-white" />;
      case "compass":
        return <Compass className="w-5 h-5 text-white" />;
      case "anchor":
        return <Anchor className="w-5 h-5 text-white" />;
      default:
        return <Calendar className="w-5 h-5 text-white" />;
    }
  };

  const handleCardClick = (id: number, title: string) => {
    playLoveSparkle();
    triggerToast(`Momen Utama #${id}: "${title}" 💖`);
  };

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen bg-gradient-to-b from-[#ffcad4] via-[#f7cad0] to-[#fff0f3] py-24 px-4 overflow-hidden"
      id="kisah-kita-timeline"
    >
      {/* Absolute decorative backdrops */}
      <div className="absolute top-[30%] left-4 text-pink-300/30 text-7xl select-none font-serif font-bold italic rotate-12 pointer-events-none hidden md:block">
        "Aurel & Francisco"
      </div>
      <div className="absolute bottom-[20%] right-10 text-pink-350/30 text-7xl select-none font-serif font-bold italic -rotate-6 pointer-events-none hidden md:block">
        "Forever 2030"
      </div>

      <div className="max-w-5xl mx-auto">
        
        {/* Component Header text block */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-block bg-white/70 backdrop-blur-xs px-4 py-1.5 rounded-full border border-pink-200 shadow-xs">
            <span className="text-[#b03a54] text-xs font-serif font-bold tracking-widest uppercase">
              ✨ GARIS WAKTU HUBUNGAN KITA ✨
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-[#590d22] font-semibold">
            Lembaran Indah Perjalanan Kita
          </h2>
          <p className="max-w-md mx-auto text-xs md:text-sm text-pink-900/75 font-sans leading-relaxed">
            Perjalanan takdir yang manis, rindu yang menang atas jarak, dan janji suci di masa depan yang tertulis indah.
          </p>
        </div>

        {/* Timeline main container layout */}
        <div className="relative mt-12">
          
          {/* Main vertical line */}
          {/* Centered on Desktop (md:left-1/2), Left-aligned on Mobile (left-6) */}
          <div className="absolute top-0 bottom-0 left-6 md:left-1/2 w-[4px] bg-white/60 -translate-x-1/2 rounded-full shadow-inner shadow-pink-100">
            {/* Animated glowing colored fill line coordinating scroll */}
            <motion.div 
              style={{ height: spriteYPercent }}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#ff758f] via-[#b03a54] to-red-500 rounded-full"
            />

            {/* Adorable walking character couple sprite riding down the timeline on SCROLL! */}
            {/* (Satisfies Dinamika Karakter) */}
            <motion.div
              style={{ top: spriteYPercent }}
              className="absolute left-1/2 -translate-x-1/2 -mt-3.5 z-30 flex flex-col items-center justify-center p-0.5"
            >
              {/* Couple visual circle bubble */}
              <motion.div 
                animate={{ scale: [1, 1.15, 1], rotate: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                className="w-10 h-10 md:w-12 md:h-12 bg-white border-2 border-pink-400 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                onClick={() => {
                  playSweetChime();
                  triggerToast("Aurel & Francisco: Sedang menikmati perjalanan cinta... ❤️");
                }}
                id="couple-avatar-walking"
              >
                <span className="text-lg md:text-xl filter drop-shadow-xs" role="img" aria-label="Couple emoji">
                  🤵🖤👰‍♀️
                </span>
              </motion.div>
              {/* Little label tail */}
              <div className="bg-[#b03a54] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full mt-1 border border-white/60 shadow-xs whitespace-nowrap">
                Kita
              </div>
            </motion.div>
          </div>

          {/* Cards collection */}
          <div className="space-y-16 md:space-y-24 relative z-10">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={item.id}
                  className={`flex flex-col md:flex-row items-stretch md:items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } relative`}
                >
                  
                  {/* Space filler / timeline connector cell on Desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Bullet indicator sphere directly on top of timeline track */}
                  {/* Absolute left-6 on mobile, absolute center-1/2 on desktop */}
                  <div 
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-white flex items-center justify-center z-20 cursor-pointer shadow-sm transition-transform duration-300"
                    style={{
                      backgroundColor: activeCardId === item.id ? "#ff758f" : "#b03a54"
                    }}
                    onClick={() => handleCardClick(item.id, item.title)}
                  >
                    {getEventIcon(item.iconName)}
                  </div>

                  {/* Envelope card body container */}
                  {/* Styled with beautiful colors, Playfair titles, details, and badges */}
                  <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12">
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                      whileHover={{ scale: 1.02 }}
                      className={`relative bg-white rounded-2xl p-6 shadow-romantic border border-pink-100 hover:border-pink-300 transition-all duration-300 cursor-pointer ${
                        activeCardId === item.id 
                          ? "ring-2 ring-pink-300 shadow-romantic-glow" 
                          : ""
                      }`}
                      onClick={() => handleCardClick(item.id, item.title)}
                      id={`timeline-card-${item.id}`}
                    >
                      {/* Romantic Date label / badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center space-x-1 text-[11px] md:text-xs font-mono font-bold text-pink-500 uppercase tracking-widest bg-pink-50 px-2.5 py-1 rounded-full border border-pink-100/50">
                          <Calendar className="w-3 h-3" />
                          <span>{item.date}</span>
                        </span>
                        
                        {item.badgeText && (
                          <span className="text-[10px] md:text-[11px] bg-red-55/60 text-[#b03a54] font-medium px-2 py-0.5 rounded-full border border-red-100 italic">
                            {item.badgeText}
                          </span>
                        )}
                      </div>

                      {/* Header Title */}
                      <h3 className="text-xl md:text-2xl font-serif text-[#590d22] font-semibold leading-snug hover:text-[#ff758f] transition-colors">
                        {item.title}
                      </h3>

                      {/* Horizontal heart divider */}
                      <div className="flex items-center my-3 text-pink-200">
                        <div className="flex-1 h-[1px] bg-pink-100" />
                        <span className="px-2 text-xs">💝</span>
                        <div className="flex-1 h-[1px] bg-pink-100" />
                      </div>

                      {/* Main Paragraph narrative description text */}
                      <p className="text-xs md:text-sm text-gray-700 font-sans leading-relaxed tracking-normal whitespace-pre-line">
                        {item.content}
                      </p>

                      {/* Mini visual indicators inside card */}
                      <div className="mt-4 pt-3 border-t border-pink-50 flex items-center justify-between text-xs text-pink-400 font-mono">
                        <span>#MomenKita</span>
                        <span className="flex items-center space-x-1 hover:text-[#b03a54] transition-colors">
                          <span>Aurel & Francisco</span>
                          <span className="text-[#ff758f] animate-pulse">❤️</span>
                        </span>
                      </div>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Future Promethian Promise Card Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-28 bg-gradient-to-r from-[#590d22] to-[#b03a54] text-white rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-romantic-glow border border-red-950/20"
          id="future-promise-banner"
        >
          {/* Subtle background overlay circles */}
          <div className="absolute top-[-50%] left-[-20%] w-[60%] h-[200px] bg-pink-400/10 blur-3xl rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[150px] bg-red-400/10 blur-3xl rounded-full" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-1 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20 text-xs tracking-wider uppercase font-mono">
              <Lock className="w-3.5 h-3.5 text-pink-300" />
              <span>Gerbang Menuju 2030</span>
            </div>

            <h3 className="text-2xl md:text-4xl font-serif font-bold text-pink-100">
              "Di Tahun 2030, Aku Akan Datang ke Bogor..."
            </h3>
            
            <p className="text-xs md:text-sm text-pink-200/90 leading-relaxed font-sans max-w-xl mx-auto">
              Meski saat ini rintangan mimpi, jarak Jakarta Selatan-Depok-Bogor menguji kita, janji kita tetap terpatri kuat. Kita melangkah beriringan sebagai teman perjuangan yang menatap langit yang sama.
            </p>

            <div className="flex justify-center items-center space-x-4 pt-4">
              <div className="flex flex-col items-center">
                <span className="text-2xl md:text-3xl font-bold font-serif text-white">4</span>
                <span className="text-[10px] text-pink-300 uppercase font-mono">Tahun</span>
              </div>
              <div className="text-pink-300">:</div>
              <div className="flex flex-col items-center">
                <span className="text-2xl md:text-3xl font-bold font-serif text-white">10</span>
                <span className="text-[10px] text-pink-300 uppercase font-mono">Bulan</span>
              </div>
              <div className="text-pink-300">:</div>
              <div className="flex flex-col items-center">
                <span className="text-2xl md:text-3xl font-bold font-serif text-white">Mundur</span>
                <span className="text-[10px] text-pink-300 uppercase font-mono">Menghitung</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                playSweetChime();
                triggerToast("Di tahun 2030, kita akan menikah dan mewujudkan segalanya nyata! 🤵👰💍");
              }}
              className="cursor-pointer bg-white text-[#590d22] font-serif font-bold px-8 py-3 rounded-full shadow-lg hover:bg-[#fff0f3] hover:text-[#b03a54] transition-colors"
              id="future-promise-cta"
            >
              Kunci Janji Suci 🤵🖤👰‍♀️
            </motion.button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
