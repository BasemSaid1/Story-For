import { motion, type Variants } from "motion/react";
import type { AppConfig } from "../types";

interface SceneTimelineProps {
  config: AppConfig;
  onNext: () => void;
}

export default function SceneTimeline({ config, onNext }: SceneTimelineProps) {
  const milestones = config.milestones;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="flex flex-col items-center justify-center min-h-[65vh] py-6 px-4 w-full"
    >
      <div className="w-full max-w-sm flex flex-col items-start gap-8 relative pl-8 mb-10">
        {/* Continuous timeline vertical line */}
        <div className="absolute left-[3px] top-2 bottom-2 w-[1px] bg-primary/20" />

        {milestones.map((item, index) => {
          const isLatest = index === milestones.length - 1;
          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="relative w-full text-left space-y-1 group"
            >
              {/* Milestone Indicator Dot */}
              <div
                className={`absolute -left-[32px] top-1.5 w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  isLatest
                    ? "bg-primary-fixed shadow-[0_0_15px_#ffd9df] scale-125 animate-pulse"
                    : "bg-primary/50 group-hover:bg-primary group-hover:scale-110"
                }`}
              />

              {/* Milestone Content */}
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-sans text-xs font-semibold text-primary tracking-widest uppercase">
                  {item.title}
                </h4>
                {item.date && (
                  <span className="text-[10px] text-white/30 font-medium">
                    {item.date}
                  </span>
                )}
              </div>
              <p className="font-sans text-xs md:text-sm text-white/70 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={onNext}
        className="py-3 px-10 bg-primary-container/20 text-primary-fixed font-semibold tracking-wider uppercase text-xs rounded-full border border-primary/30 hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(251,179,193,0.2)]"
      >
        Next
      </motion.button>
    </motion.div>
  );
}
