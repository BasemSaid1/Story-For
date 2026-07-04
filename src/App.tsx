import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Sparkles,
  BookOpen,
  Clock,
  Heart,
  Music,
  Settings,
  Volume2,
  VolumeX,
} from "lucide-react";
import { DEFAULT_CONFIG, type AppConfig } from "./types";
// Components
import ShaderBackground from "./components/ShaderBackground";
import SceneIntro from "./components/SceneIntro";
import SceneBeginning from "./components/SceneBeginning";
import ScenePhotos from "./components/ScenePhotos";
import SceneCounter from "./components/SceneCounter";
import SceneTimeline from "./components/SceneTimeline";
import SceneLetter from "./components/SceneLetter";
import SceneFinal from "./components/SceneFinal";

const LOCAL_STORAGE_KEY = "nocturne_love_story_config";

export default function App() {
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentScene, setCurrentScene] = useState<number>(0);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load configuration from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setConfig(parsed);
      }
    } catch (e) {
      console.error("Failed to load local storage configuration", e);
    }
  }, []);

  // Update audio source when music URL changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = config.musicUrl;
      if (musicPlaying) {
        audioRef.current.play().catch((err) => {
          console.warn("Audio autoplay blocked or failed:", err);
          setMusicPlaying(false);
        });
      }
    }
  }, [config.musicUrl]);

  const handleSaveConfig = (newConfig: AppConfig) => {
    setConfig(newConfig);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newConfig));
  };

  const handleToggleMusic = () => {
    if (!audioRef.current) return;

    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setMusicPlaying(true))
        .catch((err) => {
          console.error("Audio playback error:", err);
          alert(
            "Click anywhere on the page first, then toggle the music to allow browser audio playback!",
          );
        });
    }
  };

  const nextScene = () => {
    setCurrentScene((prev) => Math.min(prev + 1, 6));
  };

  // Helper to decide which tab is highlighted based on the current scene index
  const getActiveTab = () => {
    if (currentScene <= 1) return "begin";
    if (currentScene === 2) return "journey";
    if (currentScene === 3 || currentScene === 4) return "memories";
    return "pulse";
  };

  const handleTabClick = (tab: "begin" | "journey" | "memories" | "pulse") => {
    if (tab === "begin") setCurrentScene(0);
    else if (tab === "journey") setCurrentScene(2);
    else if (tab === "memories") setCurrentScene(3);
    else if (tab === "pulse") setCurrentScene(5);
  };

  // Calculate progress percent
  const progressPercent = (currentScene / 6) * 100;

  return (
    <div className="min-h-screen text-white relative font-sans overflow-x-hidden flex flex-col justify-between pb-28 pt-20">
      {/* Background stars (WebGL Shader Canvas) */}
      <ShaderBackground />

      {/* Hidden background music player */}
      <audio ref={audioRef} src={config.musicUrl} loop preload="auto" />

      {/* Dynamic Top Progress Bar */}
      {currentScene > 0 && (
        <div className="fixed top-0 left-0 w-full h-[3px] bg-white/5 z-50">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-primary shadow-[0_0_10px_#fbb3c1]"
          />
        </div>
      )}

      {/* Sticky App Header */}
      <header className="fixed top-0 w-full z-40 bg-background/20 backdrop-blur-md border-b border-white/5">
        <div className="max-w-2xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-serif text-xl md:text-2xl text-primary-fixed font-bold tracking-tight drop-shadow-[0_0_8px_rgba(251,179,193,0.3)] cursor-pointer select-none"
            onClick={() => setCurrentScene(0)}
          >
            {config.headerTitle}
          </motion.div>

          <div className="flex gap-4 items-center">
            {/* Music Player Control */}
            <button
              onClick={handleToggleMusic}
              title={musicPlaying ? "Pause Soundtrack" : "Play Soundtrack"}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-primary-fixed hover:scale-105 active:scale-95"
            >
              {musicPlaying ? (
                <Volume2 className="w-4 h-4 text-primary" />
              ) : (
                <VolumeX className="w-4 h-4 text-white/50" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-2xl mx-auto w-full px-4 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {currentScene === 0 && (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <SceneIntro config={config} onNext={nextScene} />
            </motion.div>
          )}
          {currentScene === 1 && (
            <motion.div
              key="beginning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <SceneBeginning config={config} onNext={nextScene} />
            </motion.div>
          )}
          {currentScene === 2 && (
            <motion.div
              key="photos"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <ScenePhotos config={config} onNext={nextScene} />
            </motion.div>
          )}
          {currentScene === 3 && (
            <motion.div
              key="counter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <SceneCounter config={config} onNext={nextScene} />
            </motion.div>
          )}
          {currentScene === 4 && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <SceneTimeline config={config} onNext={nextScene} />
            </motion.div>
          )}
          {currentScene === 5 && (
            <motion.div
              key="letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <SceneLetter config={config} onNext={nextScene} />
            </motion.div>
          )}
          {currentScene === 6 && (
            <motion.div
              key="final"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <SceneFinal config={config} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Custom navigation tab bar bottom */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl z-40 px-4 pb-6 pt-2 bg-gradient-to-t from-background via-background/95 to-transparent">
        <div className="bg-surface-container/30 backdrop-blur-xl border border-white/10 rounded-2xl p-2 flex justify-around items-center shadow-2xl">
          {/* Begin Tab */}
          <button
            onClick={() => handleTabClick("begin")}
            className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl transition-all duration-300 relative ${
              getActiveTab() === "begin"
                ? "text-primary drop-shadow-[0_0_8px_#fbb3c1]"
                : "text-on-surface-variant/40 hover:text-white/80"
            }`}
          >
            <Sparkles
              className={`w-5 h-5 ${getActiveTab() === "begin" ? "animate-pulse" : ""}`}
            />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-wider mt-1">
              Begin
            </span>
            {getActiveTab() === "begin" && (
              <motion.div
                layoutId="activeTabDot"
                className="absolute bottom-0 w-1 h-1 bg-primary rounded-full"
              />
            )}
          </button>

          {/* Journey Tab */}
          <button
            onClick={() => handleTabClick("journey")}
            className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl transition-all duration-300 relative ${
              getActiveTab() === "journey"
                ? "text-primary drop-shadow-[0_0_8px_#fbb3c1]"
                : "text-on-surface-variant/40 hover:text-white/80"
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-wider mt-1">
              Journey
            </span>
            {getActiveTab() === "journey" && (
              <motion.div
                layoutId="activeTabDot"
                className="absolute bottom-0 w-1 h-1 bg-primary rounded-full"
              />
            )}
          </button>

          {/* Memories Tab */}
          <button
            onClick={() => handleTabClick("memories")}
            className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl transition-all duration-300 relative ${
              getActiveTab() === "memories"
                ? "text-primary drop-shadow-[0_0_8px_#fbb3c1]"
                : "text-on-surface-variant/40 hover:text-white/80"
            }`}
          >
            <Clock className="w-5 h-5" />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-wider mt-1">
              Memories
            </span>
            {getActiveTab() === "memories" && (
              <motion.div
                layoutId="activeTabDot"
                className="absolute bottom-0 w-1 h-1 bg-primary rounded-full"
              />
            )}
          </button>

          {/* Pulse Tab */}
          <button
            onClick={() => handleTabClick("pulse")}
            className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl transition-all duration-300 relative ${
              getActiveTab() === "pulse"
                ? "text-primary drop-shadow-[0_0_8px_#fbb3c1]"
                : "text-on-surface-variant/40 hover:text-white/80"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${getActiveTab() === "pulse" ? "fill-primary animate-heart-pulse" : ""}`}
            />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-wider mt-1">
              Pulse
            </span>
            {getActiveTab() === "pulse" && (
              <motion.div
                layoutId="activeTabDot"
                className="absolute bottom-0 w-1 h-1 bg-primary rounded-full"
              />
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}
