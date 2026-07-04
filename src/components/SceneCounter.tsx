import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";
import type { AppConfig } from "../types";

interface SceneCounterProps {
  config: AppConfig;
  onNext: () => void;
}

interface TimePassed {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function SceneCounter({ config, onNext }: SceneCounterProps) {
  const [time, setTime] = useState<TimePassed>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTime = () => {
      const startDate = new Date(config.relationshipStartDate);
      const now = new Date();
      let diff = now.getTime() - startDate.getTime();

      if (diff < 0) diff = 0; // Handle future dates gracefully

      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

      // Approximate Years, Months, Days calculation
      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      const years = Math.floor(totalDays / 365);
      const remainingDays = totalDays % 365;
      const months = Math.floor(remainingDays / 30.44);
      const days = Math.floor(remainingDays % 30.44);

      setTime({ years, months, days, hours, minutes, seconds });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [config.relationshipStartDate]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <div className="glass-card p-8 md:p-12 rounded-3xl max-w-md w-full text-center relative overflow-hidden animate-float">
        {/* Soft floating glow */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-container/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />

        <div className="flex items-center justify-center gap-2 mb-6">
          <Heart className="w-5 h-5 text-primary fill-primary animate-heart-pulse" />
          <h3 className="text-xs font-semibold tracking-[0.25em] text-primary-fixed uppercase">
            Together Since
          </h3>
        </div>

        <h2 className="font-serif text-2xl md:text-3xl text-white font-medium mb-8">
          We've been together for
        </h2>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 rounded-2xl bg-white/3 border border-white/5 space-y-1">
            <span className="text-3xl md:text-4xl font-serif font-bold text-primary block">
              {time.years}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/50 block">
              Years
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-white/3 border border-white/5 space-y-1">
            <span className="text-3xl md:text-4xl font-serif font-bold text-primary block">
              {time.months}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/50 block">
              Months
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-white/3 border border-white/5 space-y-1">
            <span className="text-3xl md:text-4xl font-serif font-bold text-primary block">
              {time.days}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/50 block">
              Days
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-white/3 border border-white/5 space-y-1">
            <span className="text-2xl md:text-3xl font-serif font-bold text-primary/90 block">
              {String(time.hours).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/40 block">
              Hours
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-white/3 border border-white/5 space-y-1">
            <span className="text-2xl md:text-3xl font-serif font-bold text-primary/90 block">
              {String(time.minutes).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/40 block">
              Mins
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-white/3 border border-white/5 space-y-1">
            <span className="text-2xl md:text-3xl font-serif font-bold text-primary/90 block">
              {String(time.seconds).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/40 block">
              Secs
            </span>
          </div>
        </div>

        <button
          onClick={onNext}
          className="mt-10 py-3 px-10 bg-primary-container/20 text-primary-fixed font-semibold tracking-wider uppercase text-xs rounded-full border border-primary/30 hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(251,179,193,0.2)]"
        >
          Next
        </button>
      </div>
    </motion.div>
  );
}
