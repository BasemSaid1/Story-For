import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";
import type { AppConfig } from "../types";

interface SceneFinalProps {
  config: AppConfig;
}

interface ConfettiPiece {
  id: string;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  targetX: number;
  targetY: number;
  duration: number;
}

export default function SceneFinal({ config }: SceneFinalProps) {
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const colors = [
    "#fbb3c1",
    "#ffd9df",
    "#ffdee3",
    "#ffffff",
    "#9bcbf8",
    "#cde5ff",
  ];

  const triggerConfetti = () => {
    const pieces: ConfettiPiece[] = [];
    for (let i = 0; i < 80; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 250 + 100;
      pieces.push({
        id: `c_${Date.now()}_${i}_${Math.random()}`,
        x: 50, // center percentages
        y: 50,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 6,
        rotation: Math.random() * 360,
        targetX: 50 + Math.cos(angle) * (Math.random() * 45 + 5),
        targetY: 50 + Math.sin(angle) * (Math.random() * 45 + 5),
        duration: Math.random() * 2 + 1.5,
      });
    }
    setConfetti((prev) => [...prev, ...pieces]);
  };

  useEffect(() => {
    triggerConfetti();
    // Auto clear old confetti
    const timer = setTimeout(() => {
      setConfetti([]);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleReveal = () => {
    setRevealed(true);
    triggerConfetti();
    // Bonus Confetti wave!
    setTimeout(triggerConfetti, 300);
    setTimeout(triggerConfetti, 600);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 relative overflow-hidden w-full">
      {/* HTML/CSS Confetti Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <AnimatePresence>
          {confetti.map((c) => (
            <motion.div
              key={c.id}
              initial={{
                top: "50%",
                left: "50%",
                opacity: 1,
                rotate: 0,
                scale: 0.5,
              }}
              animate={{
                top: `${c.targetY}%`,
                left: `${c.targetX}%`,
                opacity: [1, 1, 0],
                rotate: c.rotation * 4,
                scale: [0.5, 1.2, 0.6],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: c.duration,
                ease: [0.1, 0.8, 0.3, 1], // Custom deceleration curves
              }}
              style={{
                width: c.size,
                height: c.size,
                backgroundColor: c.color,
                borderRadius: Math.random() > 0.5 ? "50%" : "20%",
                position: "absolute",
              }}
              className="z-0 pointer-events-none"
            />
          ))}
        </AnimatePresence>
      </div>

      <div className="z-10 flex flex-col items-center justify-center w-full">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.button
              key="reveal-button"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              onClick={handleReveal}
              className="group relative px-16 py-6 bg-primary-fixed text-on-primary font-serif text-3xl font-bold rounded-full shadow-[0_0_50px_rgba(251,179,193,0.45)] hover:scale-110 active:scale-95 duration-500 transition-all cursor-pointer border border-primary/20"
            >
              I Love You ❤️
              <span className="absolute -inset-1 rounded-full bg-primary/20 blur-lg group-hover:opacity-100 opacity-50 transition-opacity -z-10" />
            </motion.button>
          ) : (
            <motion.div
              key="final-heart-reveal"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 12 }}
              className="flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="relative">
                {/* Glowing shadow pulse */}
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl scale-125 animate-pulse" />
                <Heart className="w-[120px] h-[120px] text-primary fill-primary drop-shadow-[0_0_30px_#fbb3c1] animate-heart-pulse relative z-10" />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-serif text-3xl md:text-4xl text-primary-fixed font-semibold tracking-wide"
              >
                Forever & Always
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.2 }}
                className="text-xs uppercase tracking-[0.25em] text-white"
              >
                Made with love for {config.partnerName}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
