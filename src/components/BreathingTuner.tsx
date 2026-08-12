import React, { useState, useEffect } from "react";
import {
  Wind,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Heart,
} from "lucide-react";
import { soundEngine } from "../utils/audioSynthesizer";
import { useLanguage } from "../i18n/LanguageContext";

type BreathingPattern = "4-7-8" | "4-4-4-4" | "5-2-5";

export const BreathingTuner: React.FC = () => {
  const { language, t } = useLanguage();
  const [pattern, setPattern] = useState<BreathingPattern>("4-7-8");
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "holdIn" | "exhale" | "holdOut">("inhale");
  const [countdown, setCountdown] = useState(4);
  const [cycles, setCycles] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Pattern configuration in seconds
  const PATTERN_CONFIG: Record<
    BreathingPattern,
    { inhale: number; holdIn: number; exhale: number; holdOut: number; label: string }
  > = {
    "4-7-8": {
      inhale: 4,
      holdIn: 7,
      exhale: 8,
      holdOut: 0,
      label: t.breathing.pattern478,
    },
    "4-4-4-4": {
      inhale: 4,
      holdIn: 4,
      exhale: 4,
      holdOut: 4,
      label: t.breathing.patternBox,
    },
    "5-2-5": {
      inhale: 5,
      holdIn: 2,
      exhale: 5,
      holdOut: 0,
      label: t.breathing.patternTheta,
    },
  };

  const currentConfig = PATTERN_CONFIG[pattern];

  useEffect(() => {
    let timer: any;
    if (isActive) {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            // Advance phase
            if (phase === "inhale") {
              if (currentConfig.holdIn > 0) {
                setPhase("holdIn");
                return currentConfig.holdIn;
              } else {
                setPhase("exhale");
                return currentConfig.exhale;
              }
            } else if (phase === "holdIn") {
              setPhase("exhale");
              return currentConfig.exhale;
            } else if (phase === "exhale") {
              if (currentConfig.holdOut > 0) {
                setPhase("holdOut");
                return currentConfig.holdOut;
              } else {
                setPhase("inhale");
                setCycles((c) => c + 1);
                if (soundEnabled) soundEngine.playSacredChime();
                return currentConfig.inhale;
              }
            } else {
              setPhase("inhale");
              setCycles((c) => c + 1);
              if (soundEnabled) soundEngine.playSacredChime();
              return currentConfig.inhale;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isActive, phase, currentConfig, soundEnabled]);

  const handleStart = () => {
    setIsActive(true);
    setPhase("inhale");
    setCountdown(currentConfig.inhale);
    if (soundEnabled) soundEngine.playSacredChime();
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase("inhale");
    setCountdown(currentConfig.inhale);
    setCycles(0);
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case "inhale":
        return t.breathing.inhale;
      case "holdIn":
        return t.breathing.holdIn;
      case "exhale":
        return t.breathing.exhale;
      case "holdOut":
        return t.breathing.holdOut;
    }
  };

  const getPhaseShortLabel = () => {
    switch (phase) {
      case "inhale":
        return t.breathing.inhaleShort;
      case "holdIn":
        return t.breathing.holdInShort;
      case "exhale":
        return t.breathing.exhaleShort;
      case "holdOut":
        return t.breathing.holdOutShort;
    }
  };

  const getScaleClass = () => {
    if (!isActive) return "scale-100";
    if (phase === "inhale") return "scale-125 duration-[4000ms]";
    if (phase === "holdIn") return "scale-125";
    if (phase === "exhale") return "scale-90 duration-[8000ms]";
    return "scale-90";
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-10 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EDF2EE] text-[#4F6456] border border-[#D2DFD5] text-xs font-semibold mb-3">
            <Wind className="w-3.5 h-3.5" />
            <span>{t.breathing.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C2723] tracking-tight">
            {t.breathing.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#70685F] mt-3 leading-relaxed">
            {t.breathing.subtitle}
          </p>
        </div>
      </div>

      {/* Main Breathing Stage Card */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-12 shadow-xs flex flex-col items-center justify-center space-y-10 min-h-[500px]">
        {/* Pattern Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl">
          {(["4-7-8", "4-4-4-4", "5-2-5"] as BreathingPattern[]).map((pat) => (
            <button
              key={pat}
              onClick={() => {
                setPattern(pat);
                setIsActive(false);
                setPhase("inhale");
                setCountdown(PATTERN_CONFIG[pat].inhale);
              }}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all cursor-pointer border ${
                pattern === pat
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              {PATTERN_CONFIG[pat].label}
            </button>
          ))}
        </div>

        {/* Dynamic Animated Pulse Sphere */}
        <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
          {/* Outer Ripple Wave */}
          <div
            className={`absolute inset-0 rounded-full border border-[#BED1C1] transition-transform ease-out ${getScaleClass()} ${
              isActive ? "opacity-60" : "opacity-30"
            }`}
          />
          <div
            className={`absolute inset-6 rounded-full bg-[#EAF0EB]/50 backdrop-blur-xs transition-transform ease-out ${getScaleClass()} ${
              isActive ? "opacity-80" : "opacity-40"
            }`}
          />

          {/* Central Glowing Core */}
          <div className="relative z-10 text-center space-y-2 select-none">
            <div className="text-xs font-bold tracking-widest text-[#3B5448] uppercase">
              {getPhaseShortLabel()}
            </div>
            <div className="font-serif text-5xl sm:text-6xl font-bold text-[#2C2723] tracking-tighter">
              {countdown}s
            </div>
            <div className="text-[11px] text-[#8C8276] font-medium">
              {t.breathing.cyclesCompleted}: {cycles}
            </div>
          </div>
        </div>

        {/* Instruction Guidance */}
        <div className="text-center max-w-md space-y-2">
          <p className="font-serif text-sm sm:text-base font-medium text-[#2C2723] transition-all">
            {getPhaseInstruction()}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-3 rounded-2xl bg-[#FAF7F2] hover:bg-[#F2ECE3] border border-[#EAE3D9] text-[#70685F] cursor-pointer"
            title="Toggle Chime"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {!isActive ? (
            <button
              onClick={handleStart}
              className="flex items-center space-x-2 py-3 px-8 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-sm shadow-xs transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#E6D5B8] fill-[#E6D5B8]" />
              <span>{t.breathing.startBtn}</span>
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex items-center space-x-2 py-3 px-8 rounded-2xl bg-[#A66E2E] hover:bg-[#80511D] text-white font-semibold text-sm shadow-xs transition-all cursor-pointer"
            >
              <Pause className="w-4 h-4" />
              <span>{t.breathing.pauseBtn}</span>
            </button>
          )}

          <button
            onClick={handleReset}
            className="p-3 rounded-2xl bg-[#FAF7F2] hover:bg-[#F2ECE3] border border-[#EAE3D9] text-[#70685F] cursor-pointer"
            title={t.breathing.resetBtn}
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
