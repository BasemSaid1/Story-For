import { motion, type Variants } from "motion/react";
import type { AppConfig } from "../types";

interface ScenePhotosProps {
  config: AppConfig;
  onNext: () => void;
}

export default function ScenePhotos({ config, onNext }: ScenePhotosProps) {
  const images = config.memoryImages;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="flex flex-col items-center justify-center min-h-[75vh] py-8 px-4 w-full"
    >
      {/* 2-Column Responsive Bento Grid */}
      <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-lg mb-10">
        {/* Left Column */}
        <div className="space-y-4 md:space-y-6">
          {images[0] && (
            <motion.div
              variants={itemVariants}
              className="glass-card p-2 md:p-3 rounded-2xl overflow-hidden hover:scale-105 hover:rotate-1 transition-all duration-300 group cursor-pointer shadow-lg"
            >
              <div className="aspect-square bg-slate-900 rounded-xl overflow-hidden mb-2 relative">
                <img
                  src={images[0].url}
                  alt={images[0].caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="font-sans text-xs md:text-sm italic opacity-80 text-primary-fixed pl-1">
                {images[0].caption}
              </p>
            </motion.div>
          )}

          {images[1] && (
            <motion.div
              variants={itemVariants}
              className="glass-card p-2 md:p-3 rounded-2xl overflow-hidden hover:scale-105 hover:-rotate-1 transition-all duration-300 group cursor-pointer md:translate-y-8 shadow-lg"
            >
              <div className="aspect-[3/4] bg-slate-900 rounded-xl overflow-hidden mb-2 relative">
                <img
                  src={images[1].url}
                  alt={images[1].caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="font-sans text-xs md:text-sm italic opacity-80 text-primary-fixed pl-1">
                {images[1].caption}
              </p>
            </motion.div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-4 md:space-y-6 pt-8 md:pt-12">
          {images[2] && (
            <motion.div
              variants={itemVariants}
              className="glass-card p-2 md:p-3 rounded-2xl overflow-hidden hover:scale-105 hover:rotate-1 transition-all duration-300 group cursor-pointer shadow-lg"
            >
              <div className="aspect-video bg-slate-900 rounded-xl overflow-hidden mb-2 relative">
                <img
                  src={images[2].url}
                  alt={images[2].caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="font-sans text-xs md:text-sm italic opacity-80 text-primary-fixed pl-1">
                {images[2].caption}
              </p>
            </motion.div>
          )}

          {images[3] && (
            <motion.div
              variants={itemVariants}
              className="glass-card p-2 md:p-3 rounded-2xl overflow-hidden hover:scale-105 hover:-rotate-1 transition-all duration-300 group cursor-pointer shadow-lg animate-float"
            >
              <div className="aspect-square bg-slate-900 rounded-xl overflow-hidden mb-2 relative">
                <img
                  src={images[3].url}
                  alt={images[3].caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="font-sans text-xs md:text-sm italic opacity-80 text-primary-fixed pl-1">
                {images[3].caption}
              </p>
            </motion.div>
          )}
        </div>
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
