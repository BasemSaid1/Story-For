import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { AppConfig } from "../types";

interface SceneBeginningProps {
  config: AppConfig;
  onNext: () => void;
}

export default function SceneBeginning({
  config,
  onNext,
}: SceneBeginningProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const textToType = config.arabicLine;

  useEffect(() => {
    setDisplayedText("");
    setIsDone(false);
    let index = 0;
    const interval = setInterval(() => {
      if (index < textToType.length) {
        setDisplayedText((prev) => prev + textToType.charAt(index));
        index++;
      } else {
        setIsDone(true);
        clearInterval(interval);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [textToType]);

  // Simple regex check to apply RTL class if text has Arabic chars
  const isArabic = /[\u0600-\u06FF]/.test(textToType);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <div className="glass-card p-10 md:p-12 rounded-3xl max-w-md w-full text-center space-y-8 min-h-[220px] flex flex-col justify-between">
        <div className="flex-1 flex items-center justify-center">
          <h2
            dir={isArabic ? "rtl" : "ltr"}
            className={`font-serif text-3xl md:text-4xl text-primary font-medium leading-relaxed tracking-wide ${
              isArabic ? "font-serif" : ""
            }`}
          >
            {displayedText}
            {!isDone && (
              <span className="inline-block w-1.5 h-8 ml-1 bg-primary/80 animate-pulse" />
            )}
          </h2>
        </div>

        {isDone && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            onClick={onNext}
            className="py-3 px-10 bg-primary-container/20 text-primary-fixed font-semibold tracking-wider uppercase text-xs rounded-full border border-primary/30 hover:scale-105 active:scale-95 transition-all mx-auto shadow-[0_0_15px_rgba(251,179,193,0.2)]"
          >
            Next
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
