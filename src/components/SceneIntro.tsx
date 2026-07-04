import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { AppConfig } from "../types";

interface SceneIntroProps {
  config: AppConfig;
  onNext: () => void;
}

export default function SceneIntro({ config, onNext }: SceneIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
    >
      <div className="glass-card p-8 md:p-12 rounded-3xl max-w-md w-full space-y-8 animate-float">
        <div className="w-16 h-16 bg-primary-container/10 border border-primary/20 rounded-full flex items-center justify-center mx-auto text-primary animate-pulse">
          <Sparkles className="w-8 h-8" />
        </div>

        <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold leading-tight">
          Hey {config.partnerName} 👋 <br />
          <span className="text-white/80 text-xl md:text-2xl font-light block mt-3">
            Someone prepared something special for you...
          </span>
        </h1>

        <button
          onClick={onNext}
          className="w-full py-3 px-6 bg-primary-container/20 text-primary-fixed font-semibold tracking-wider uppercase text-xs rounded-full border border-primary/30 hover:bg-primary-container/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(251,179,193,0.4)] hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
        >
          Start
          <span className="inline-block transition-transform group-hover:translate-x-1">
            ✨
          </span>
        </button>
      </div>
    </motion.div>
  );
}
