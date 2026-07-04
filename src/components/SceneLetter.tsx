import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";
import type { AppConfig } from "../types";

interface SceneLetterProps {
  config: AppConfig;
  onNext: () => void;
}

interface HeartParticle {
  id: string;
  left: number;
  size: number;
  delay: number;
  duration: number;
}

export default function SceneLetter({ config, onNext }: SceneLetterProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [hearts, setHearts] = useState<HeartParticle[]>([]);
  const textToType = config.letterContent;
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Character typing effect
  useEffect(() => {
    setDisplayedText("");
    setIsDone(false);
    let index = 0;
    const interval = setInterval(() => {
      if (index < textToType.length) {
        setDisplayedText((prev) => prev + textToType.charAt(index));
        index++;

        // Auto-scroll to bottom of letter during typing
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop =
            scrollContainerRef.current.scrollHeight;
        }
      } else {
        setIsDone(true);
        clearInterval(interval);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [textToType]);

  // Floating Hearts Particle Emitter
  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart: HeartParticle = {
        id: `heart_${Date.now()}_${Math.random()}`,
        left: Math.random() * 90 + 5, // percentage offset
        size: Math.random() * 16 + 12, // 12px to 28px
        delay: Math.random() * 0.5,
        duration: Math.random() * 3 + 3, // 3s to 6s
      };

      setHearts((prev) => [...prev.slice(-30), newHeart]); // Keep max 30 hearts to avoid lagging
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-[65vh] px-4 w-full relative overflow-hidden"
    >
      {/* Floating Hearts Background Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{
                y: "105vh",
                x: `${h.left}vw`,
                opacity: 0,
                scale: 0.5,
                rotate: 0,
              }}
              animate={{
                y: "-10vh",
                opacity: [0, 0.7, 0.7, 0],
                scale: [0.5, 1, 1, 0.8],
                x: [`${h.left}vw`, `${h.left + (Math.random() * 10 - 5)}vw`],
                rotate: [0, Math.random() * 45 - 22],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: h.duration,
                delay: h.delay,
                ease: "easeInOut",
              }}
              style={{ fontSize: h.size }}
              className="absolute text-primary-container/40 z-0 pointer-events-none"
            >
              ❤️
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="glass-card p-8 md:p-10 w-full max-w-lg min-h-[380px] flex flex-col justify-between z-10 relative">
        {/* Decorative corner glows */}
        <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-white/20 rounded-tl-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-white/20 rounded-br-2xl pointer-events-none" />

        {/* Scrollable Letter Area */}
        <div
          ref={scrollContainerRef}
          className="overflow-y-auto max-h-[280px] pr-2 space-y-4 text-left"
        >
          <p className="font-sans text-base md:text-lg leading-relaxed text-on-surface-variant font-light select-none whitespace-pre-wrap">
            {displayedText}
            {!isDone && (
              <span className="inline-block w-2 h-5 ml-1 bg-primary/70 animate-pulse" />
            )}
          </p>
        </div>

        {/* Done / Reveal Trigger */}
        <div className="pt-6 flex justify-center">
          <AnimatePresence>
            {isDone && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8 }}
                onClick={onNext}
                className="py-3 px-12 bg-primary text-on-primary font-bold tracking-wider uppercase text-xs rounded-full hover:shadow-[0_0_20px_rgba(251,179,193,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                Reveal
                <Heart className="w-4 h-4 fill-on-primary text-on-primary animate-heart-pulse" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
