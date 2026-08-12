import React from "react";
import {
  Sparkles,
  Layers,
  ScrollText,
  Eye,
  Compass,
  Bot,
  Wind,
  Radio,
  ArrowRight,
  Volume2,
  CheckCircle2,
  Plus,
  Bookmark,
} from "lucide-react";
import { ActiveTab, Intention369 } from "../../types";
import { useLanguage } from "../../i18n/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { soundEngine } from "../../utils/audioSynthesizer";

interface MobileDashboardProps {
  setActiveTab: (tab: ActiveTab) => void;
  active369?: Intention369;
  morningCount: number;
  afternoonCount: number;
  nightCount: number;
  totalLogsToday: number;
  isAudioPlaying: boolean;
  activeFrequency: number;
  onToggleAudio: () => void;
  onOpenAudioPanel: () => void;
  onQuick369Log: () => void;
}

export const MobileDashboard: React.FC<MobileDashboardProps> = ({
  setActiveTab,
  active369,
  morningCount,
  afternoonCount,
  nightCount,
  totalLogsToday,
  onOpenAudioPanel,
}) => {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const coreTools = [
    {
      id: "369" as ActiveTab,
      name: t.nav["369"],
      icon: Layers,
      color: "bg-gradient-to-br from-[#E8B86D] to-[#CA8536] text-white",
    },
    {
      id: "55x5" as ActiveTab,
      name: t.nav["55x5"],
      icon: ScrollText,
      color: "bg-gradient-to-br from-[#B8A1E3] to-[#8C64C5] text-white",
    },
    {
      id: "oracle" as ActiveTab,
      name: t.nav.oracle,
      icon: Eye,
      color: "bg-gradient-to-br from-[#F4A6BD] to-[#D96B88] text-white",
    },
    {
      id: "vision" as ActiveTab,
      name: t.nav.vision,
      icon: Compass,
      color: "bg-gradient-to-br from-[#E8B86D] to-[#B8A1E3] text-white",
    },
    {
      id: "clips" as ActiveTab,
      name: t.nav.clips,
      icon: Bookmark,
      color: "bg-gradient-to-br from-[#F4A6BD] to-[#B8A1E3] text-white",
    },
    {
      id: "ai-mentor" as ActiveTab,
      name: t.nav["ai-mentor"],
      icon: Bot,
      color: "bg-gradient-to-br from-[#B8A1E3] to-[#70558F] text-white",
    },
    {
      id: "breathing" as ActiveTab,
      name: t.nav.breathing,
      icon: Wind,
      color: "bg-gradient-to-br from-[#E8B86D] to-[#F4A6BD] text-white",
    },
    {
      id: "oracle" as ActiveTab,
      name: language === "zh" ? "高频音频" : "Frequency",
      icon: Radio,
      color: "bg-gradient-to-br from-[#F4A6BD] to-[#CA8536] text-white",
      action: onOpenAudioPanel,
    },
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-200 pb-2 select-none max-w-md mx-auto">
      {/* 1. Daily Zen Affirmation Hero Card - Healing Aurora */}
      <div
        className={`relative overflow-hidden rounded-[26px] p-5 shadow-lg border ${
          isDark
            ? "liquid-glass-strong border-white/20 text-white"
            : "card-liquid text-[#4A3F5C]"
        }`}
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#E8B86D]/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#B8A1E3]/20 rounded-full blur-2xl -ml-8 -mb-8 pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-[#F5D9A0] text-[11px] font-medium tracking-wide border border-white/20 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-[#F5D9A0] animate-pulse" />
              <span>{language === "zh" ? "今日高频共振" : "Daily Frequency"}</span>
            </span>

            <button
              onClick={() => soundEngine.playSacredChime()}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F5D9A0] transition-all active:scale-90 cursor-pointer"
              title="Play Chime"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-xl font-heading font-bold tracking-tight leading-snug pt-1">
            {language === "en" ? (
              <>
                Feeling is the secret.{" "}
                <span className={isDark ? "text-cosmic-gold" : "text-gradient-gold"}>
                  What you seek is seeking you.
                </span>
              </>
            ) : (
              <>
                感觉即是秘密，
                <span className={isDark ? "text-cosmic-gold" : "text-gradient-gold"}>
                  你所渴望的正全速奔向你
                </span>
              </>
            )}
          </h2>

          <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs">
            <span className="text-[11px] opacity-75 font-light">
              {language === "zh" ? "三维意识已校准" : "Quantum Field In Sync"}
            </span>
            <button
              onClick={() => setActiveTab("369")}
              className="flex items-center space-x-1 text-[#E8B86D] font-bold hover:underline cursor-pointer text-xs"
            >
              <span>{language === "zh" ? "开启显化" : "Manifest Now"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Today's 3·6·9 Flow (Ultra-Clean Capsule Tracker) */}
      <div
        className={`rounded-[26px] p-4 sm:p-5 border shadow-xs space-y-3.5 ${
          isDark ? "liquid-glass border-white/15 text-white" : "card-liquid text-[#4A3F5C]"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#E8B86D] to-[#CA8536] text-white flex items-center justify-center shadow-2xs">
              <Layers className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold">
                {t.dashboard?.progress369Title || "3-6-9 显化日志"}
              </h3>
              <p className="text-[11px] opacity-75 line-clamp-1">
                {active369?.title || (language === "zh" ? "丰盛与理想生活愿景" : "Sovereign Abundance Intent")}
              </p>
            </div>
          </div>

          <div className="text-xs font-bold text-[#E8B86D] bg-[#E8B86D]/15 backdrop-blur-md px-3 py-1 rounded-full border border-[#E8B86D]/30">
            {totalLogsToday >= 18 ? (language === "zh" ? "今日圆满" : "Completed") : `${totalLogsToday}/18`}
          </div>
        </div>

        {/* 3 Interactive Progress Capsules */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div
            onClick={() => setActiveTab("369")}
            className={`p-2.5 rounded-2xl border transition-all cursor-pointer ${
              morningCount >= 3
                ? "bg-[#E8B86D]/20 border-[#E8B86D]/40 text-[#E8B86D] font-bold shadow-2xs"
                : isDark
                ? "liquid-glass border-white/10 opacity-70"
                : "bg-white/60 border-purple-100 opacity-80"
            }`}
          >
            <div className="text-[10px] opacity-75">
              {language === "zh" ? "早晨 3次" : "Morning (3x)"}
            </div>
            <div className="text-xs font-bold mt-0.5 flex items-center justify-center space-x-1">
              {morningCount >= 3 && <CheckCircle2 className="w-3 h-3 text-[#E8B86D]" />}
              <span>{morningCount}/3</span>
            </div>
          </div>

          <div
            onClick={() => setActiveTab("369")}
            className={`p-2.5 rounded-2xl border transition-all cursor-pointer ${
              afternoonCount >= 6
                ? "bg-[#F4A6BD]/20 border-[#F4A6BD]/40 text-[#F4A6BD] font-bold shadow-2xs"
                : isDark
                ? "liquid-glass border-white/10 opacity-70"
                : "bg-white/60 border-purple-100 opacity-80"
            }`}
          >
            <div className="text-[10px] opacity-75">
              {language === "zh" ? "午间 6次" : "Afternoon (6x)"}
            </div>
            <div className="text-xs font-bold mt-0.5 flex items-center justify-center space-x-1">
              {afternoonCount >= 6 && <CheckCircle2 className="w-3 h-3 text-[#F4A6BD]" />}
              <span>{afternoonCount}/6</span>
            </div>
          </div>

          <div
            onClick={() => setActiveTab("369")}
            className={`p-2.5 rounded-2xl border transition-all cursor-pointer ${
              nightCount >= 9
                ? "bg-[#B8A1E3]/20 border-[#B8A1E3]/40 text-[#B8A1E3] font-bold shadow-2xs"
                : isDark
                ? "liquid-glass border-white/10 opacity-70"
                : "bg-white/60 border-purple-100 opacity-80"
            }`}
          >
            <div className="text-[10px] opacity-75">
              {language === "zh" ? "晚间 9次" : "Night (9x)"}
            </div>
            <div className="text-xs font-bold mt-0.5 flex items-center justify-center space-x-1">
              {nightCount >= 9 && <CheckCircle2 className="w-3 h-3 text-[#B8A1E3]" />}
              <span>{nightCount}/9</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setActiveTab("369")}
          className="w-full py-2.5 px-4 rounded-full btn-liquid-gold text-white font-semibold text-xs flex items-center justify-center space-x-2 shadow-md transition-all active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-4 h-4 text-white" />
          <span>{language === "zh" ? "一键书写 3-6-9 显化语" : "Log 3-6-9 Affirmation"}</span>
        </button>
      </div>

      {/* 3. Streamlined Clean App Grid (Clean Squircle Icons, Liquid Glass Tiles) */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider opacity-75">
            {language === "zh" ? "核心实践" : "Practices"}
          </h3>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {coreTools.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  if (item.action) item.action();
                  else setActiveTab(item.id);
                }}
                className={`flex flex-col items-center justify-center p-3 rounded-[22px] border text-center transition-all cursor-pointer shadow-2xs hover:shadow-xs active:scale-95 group ${
                  isDark
                    ? "liquid-glass border-white/15 hover:bg-white/10 text-white"
                    : "card-liquid hover:bg-white text-[#4A3F5C]"
                }`}
              >
                <div className={`w-11 h-11 rounded-2xl ${item.color} flex items-center justify-center shadow-2xs mb-1.5 transition-transform group-hover:scale-105`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold tracking-tight truncate w-full">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};


