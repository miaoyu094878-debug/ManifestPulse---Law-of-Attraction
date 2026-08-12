import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Layers,
  ScrollText,
  Compass,
  Bot,
  Eye,
  BookHeart,
  Wind,
  ArrowRight,
  Play,
  Radio,
  Wand2,
  Tv,
} from "lucide-react";
import confetti from "canvas-confetti";

import { ActiveTab, Intention369, Contract55x5, VisionCard, OracleCard, ManifestationCategory } from "./types";
import { Navbar } from "./components/Navbar";
import { Method369 } from "./components/Method369";
import { Method55x5 } from "./components/Method55x5";
import { VisionBoard } from "./components/VisionBoard";
import { AIManifestMentor } from "./components/AIManifestMentor";
import { DailyOracle } from "./components/DailyOracle";
import { GratitudeJournal } from "./components/GratitudeJournal";
import { BreathingTuner } from "./components/BreathingTuner";
import { FrequencyPlayer } from "./components/FrequencyPlayer";
import { SocialClipCollector } from "./components/SocialClipCollector";
import { PwaInstallPrompt } from "./components/PwaInstallPrompt";

import { useDeviceMode } from "./hooks/useDeviceMode";
import { MobileAppHeader } from "./components/mobile/MobileAppHeader";
import { MobileBottomNav } from "./components/mobile/MobileBottomNav";
import { MobileMiniPlayer } from "./components/mobile/MobileMiniPlayer";
import { MobileHubSheet } from "./components/mobile/MobileHubSheet";
import { MobileDashboard } from "./components/mobile/MobileDashboard";
import { MobileViewHeader } from "./components/mobile/MobileViewHeader";

import { LandingDesktop } from "./components/LandingDesktop";
import { LandingMobile } from "./components/LandingMobile";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { ThemeSwitcher } from "./components/ThemeSwitcher";

import { storage } from "./utils/storage";
import { soundEngine } from "./utils/audioSynthesizer";
import { getOracleCard } from "./data/oracleCards";
import { getFrequencyPreset } from "./data/frequencyPresets";
import { getCategoryInfo } from "./data/categories";
import { useLanguage } from "./i18n/LanguageContext";

function MainAppContent() {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { isMobile, deviceMode, setDeviceMode } = useDeviceMode();

  // Mode: "landing" (Manifest Showcase) or "sanctuary" (Interactive Practice App)
  const [viewMode, setViewMode] = useState<"landing" | "sanctuary">("landing");
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [isAudioPanelOpen, setIsAudioPanelOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeFrequency, setActiveFrequency] = useState(528);
  const [isMobileHubOpen, setIsMobileHubOpen] = useState(false);

  // State shared across tools
  const [aiMentorInitial, setAiMentorInitial] = useState("");

  // Data for dashboard live view
  const [intentions369, setIntentions369] = useState<Intention369[]>(() => storage.get369Intentions());
  const [contracts55, setContracts55] = useState<Contract55x5[]>(() => storage.get55x5Contracts());
  const [visionCards, setVisionCards] = useState<VisionCard[]>(() => storage.getVisionCards());
  const [todayOracle, setTodayOracle] = useState<OracleCard>(() => {
    const saved = localStorage.getItem("manifestpulse_today_oracle");
    return getOracleCard(saved || "oracle_01", language);
  });

  // Today key
  const todayKey = new Date().toISOString().split("T")[0];
  const active369 = intentions369[0];
  const todayLog369 = active369?.logs?.[todayKey] || { morning: [], afternoon: [], night: [] };

  const morningCount = (todayLog369.morning || []).filter((l) => l && l.trim()).length;
  const afternoonCount = (todayLog369.afternoon || []).filter((l) => l && l.trim()).length;
  const nightCount = (todayLog369.night || []).filter((l) => l && l.trim()).length;

  const totalLogsToday = morningCount + afternoonCount + nightCount;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIntentions369(storage.get369Intentions());
    setContracts55(storage.get55x5Contracts());
    setVisionCards(storage.getVisionCards());
    const saved = localStorage.getItem("manifestpulse_today_oracle");
    setTodayOracle(getOracleCard(saved || "oracle_01", language));
  }, [activeTab, language, viewMode]);

  const handleOpenAIRefiner = (rawText: string) => {
    setAiMentorInitial(rawText);
    setActiveTab("ai-mentor");
  };

  const handleApplyTo369 = (
    title: string,
    affirmation: string,
    category: ManifestationCategory
  ) => {
    const newIntention: Intention369 = {
      id: `369_${Date.now()}`,
      title,
      affirmation,
      category,
      createdAt: todayKey,
      targetDays: 21,
      logs: {
        [todayKey]: {
          morning: [],
          afternoon: [],
          night: [],
        },
      },
    };

    const current = storage.get369Intentions();
    const updated = [newIntention, ...current];
    storage.save369Intentions(updated);
    setIntentions369(updated);
    setActiveTab("369");

    soundEngine.playSacredChime();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handlePlayQuickFrequency = (hz: number) => {
    setActiveFrequency(hz);
    if (isAudioPlaying && activeFrequency === hz) {
      soundEngine.stopTone();
      setIsAudioPlaying(false);
    } else {
      soundEngine.playTone(hz, 6.0);
      setIsAudioPlaying(true);
    }
  };

  // 1. SHOWCASE LANDING VIEW MODE
  if (viewMode === "landing") {
    return (
      <div className="relative min-h-screen">
        {isMobile ? (
          <LandingMobile onEnterSanctuary={() => setViewMode("sanctuary")} />
        ) : (
          <LandingDesktop onEnterSanctuary={() => setViewMode("sanctuary")} />
        )}
        <ThemeSwitcher />
      </div>
    );
  }

  // 2. INTERACTIVE SANCTUARY PRACTICE APP MODE
  return (
    <div
      className={`min-h-screen flex flex-col selection:bg-[#E8B86D]/20 relative overflow-x-hidden transition-colors duration-500 ${
        isDark ? "bg-[#070416] text-white" : "bg-[#FAF6FF] text-[#4A3F5C]"
      }`}
    >
      {/* Background Ambient Liquid Glow Orbs */}
      {isDark ? (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-10 left-[-10%] w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,_rgba(184,161,227,0.2),_transparent_70%)] blur-[90px]" />
          <div className="absolute top-[40%] right-[-10%] w-[550px] h-[550px] bg-[radial-gradient(ellipse_at_center,_rgba(244,166,189,0.18),_transparent_70%)] blur-[100px]" />
        </div>
      ) : (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-10 left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-purple-200/40 via-pink-100/30 to-transparent rounded-full blur-[100px]" />
          <div className="absolute top-[40%] right-[-10%] w-[550px] h-[550px] bg-gradient-to-bl from-amber-200/30 via-purple-100/20 to-transparent rounded-full blur-[120px]" />
        </div>
      )}

      {/* Floating Toggle to Return to Landing Showcase */}
      <div className="fixed top-20 right-6 z-40 hidden md:block">
        <button
          onClick={() => setViewMode("landing")}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg transition-all hover:scale-105 cursor-pointer ${
            isDark ? "liquid-glass text-white" : "card-liquid text-[#4A3F5C]"
          }`}
          title="Return to Manifest Showcase"
        >
          <Tv className="w-3.5 h-3.5 text-[#E8B86D]" />
          <span>Showcase View</span>
        </button>
      </div>

      {/* Header */}
      {isMobile ? (
        <MobileAppHeader
          onOpenHub={() => setIsMobileHubOpen(true)}
          onOpenAudio={() => setIsAudioPanelOpen(true)}
          onOpenBackup={() => {
            const btn = document.getElementById("btn-open-backup-modal");
            if (btn) btn.click();
            else setIsMobileHubOpen(true);
          }}
          isAudioPlaying={isAudioPlaying}
          activeFrequency={activeFrequency}
          deviceMode={deviceMode}
          onToggleDeviceMode={() =>
            setDeviceMode(
              deviceMode === "auto"
                ? "mobile"
                : deviceMode === "mobile"
                ? "desktop"
                : "auto"
            )
          }
          onToggleViewMode={() => setViewMode("landing")}
        />
      ) : (
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isAudioPlaying={isAudioPlaying}
          activeFrequency={activeFrequency}
          onToggleAudioPanel={() => setIsAudioPanelOpen(!isAudioPanelOpen)}
          deviceMode={deviceMode}
          onToggleDeviceMode={() =>
            setDeviceMode(
              deviceMode === "auto"
                ? "mobile"
                : deviceMode === "mobile"
                ? "desktop"
                : "auto"
            )
          }
        />
      )}

      {/* Main Content Viewport */}
      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-10 ${isMobile ? "pb-32" : ""}`}>
        {/* TAB 1: DASHBOARD */}
        {activeTab === "dashboard" &&
          (isMobile ? (
            <MobileDashboard
              setActiveTab={setActiveTab}
              active369={active369}
              morningCount={morningCount}
              afternoonCount={afternoonCount}
              nightCount={nightCount}
              totalLogsToday={totalLogsToday}
              isAudioPlaying={isAudioPlaying}
              activeFrequency={activeFrequency}
              onToggleAudio={() => {
                if (isAudioPlaying) {
                  soundEngine.stopTone();
                  setIsAudioPlaying(false);
                } else {
                  soundEngine.playTone(activeFrequency, 6.0);
                  setIsAudioPlaying(true);
                }
              }}
              onOpenAudioPanel={() => setIsAudioPanelOpen(true)}
              onQuick369Log={() => setActiveTab("369")}
            />
          ) : (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Top Cosmic Alignment Banner */}
              <div
                className={`relative overflow-hidden rounded-3xl p-6 sm:p-10 shadow-lg border ${
                  isDark
                    ? "liquid-glass-strong border-white/20 text-white"
                    : "card-liquid text-[#4A3F5C]"
                }`}
              >
                <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-white/30 backdrop-blur-md">
                      <Sparkles className="w-3.5 h-3.5 text-[#E8B86D]" />
                      <span>{t.dashboard.alignmentBadge}</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-tight">
                      {language === "en" ? (
                        <>
                          Feeling is the secret.{" "}
                          <span className={isDark ? "text-cosmic-gold" : "text-gradient-gold"}>
                            What you seek is seeking you.
                          </span>
                        </>
                      ) : (
                        <>
                          感觉即秘密，
                          <span className={isDark ? "text-cosmic-gold" : "text-gradient-gold"}>
                            你所渴望的正全速奔向你
                          </span>
                        </>
                      )}
                    </h1>
                    <p className="opacity-80 text-sm sm:text-base mt-3 leading-relaxed font-normal">
                      {t.dashboard.heroSubtitle}
                    </p>
                  </div>

                  <div className="flex flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
                    <button
                      id="dash-quick-369-btn"
                      onClick={() => setActiveTab("369")}
                      className="flex-1 sm:flex-none flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-[#E8B86D] to-[#F4A6BD] text-white font-semibold text-sm shadow-md hover:scale-105 transition-all cursor-pointer"
                    >
                      <Layers className="w-4 h-4 text-white" />
                      <span>{t.dashboard.quick369Btn}</span>
                    </button>

                    <button
                      id="dash-quick-audio-btn"
                      onClick={() => setIsAudioPanelOpen(true)}
                      className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 py-3 px-5 rounded-2xl text-sm font-medium transition-all cursor-pointer ${
                        isDark ? "liquid-glass hover:bg-white/10" : "bg-white/80 border border-[#E3EDE7]"
                      }`}
                    >
                      <Radio className="w-4 h-4 text-[#E8B86D]" />
                      <span>{t.dashboard.quickAudioBtn}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Metrics & Alignment Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* 369 Today Progress Card */}
                <div
                  id="dash-card-369"
                  onClick={() => setActiveTab("369")}
                  className={`group relative overflow-hidden rounded-3xl p-6 transition-all duration-200 cursor-pointer shadow-xs border ${
                    isDark ? "liquid-glass border-white/15 hover:bg-white/5" : "card-liquid"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-xl bg-[#E8B86D]/20 text-[#E8B86D] border border-[#E8B86D]/30">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base">
                          {t.dashboard.progress369Title}
                        </h3>
                        <p className="text-[11px] opacity-70">
                          {t.dashboard.progress369Subtitle} {totalLogsToday}/18 {t.dashboard.times}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>

                  {active369 ? (
                    <div className="space-y-3">
                      <p className="text-xs font-medium line-clamp-1">
                        {active369.title}
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className={`p-2.5 rounded-2xl border ${morningCount >= 3 ? "bg-[#E8B86D]/20 border-[#E8B86D]/40 text-[#E8B86D] font-semibold" : "opacity-60"}`}>
                          <div className="text-[10px] opacity-70">{t.dashboard.morning}</div>
                          <div>{morningCount}/3</div>
                        </div>
                        <div className={`p-2.5 rounded-2xl border ${afternoonCount >= 6 ? "bg-[#F4A6BD]/20 border-[#F4A6BD]/40 text-[#F4A6BD] font-semibold" : "opacity-60"}`}>
                          <div className="text-[10px] opacity-70">{t.dashboard.afternoon}</div>
                          <div>{afternoonCount}/6</div>
                        </div>
                        <div className={`p-2.5 rounded-2xl border ${nightCount >= 9 ? "bg-[#B8A1E3]/20 border-[#B8A1E3]/40 text-[#B8A1E3] font-semibold" : "opacity-60"}`}>
                          <div className="text-[10px] opacity-70">{t.dashboard.night}</div>
                          <div>{nightCount}/9</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs opacity-60">{t.dashboard.no369Set}</p>
                  )}
                </div>

                {/* 55x5 Contract Card */}
                <div
                  id="dash-card-55x5"
                  onClick={() => setActiveTab("55x5")}
                  className={`group relative overflow-hidden rounded-3xl p-6 transition-all duration-200 cursor-pointer shadow-xs border ${
                    isDark ? "liquid-glass border-white/15 hover:bg-white/5" : "card-liquid"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-xl bg-[#B8A1E3]/20 text-[#B8A1E3] border border-[#B8A1E3]/30">
                        <ScrollText className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base">
                          {t.dashboard.contract55Title}
                        </h3>
                        <p className="text-[11px] opacity-70">
                          {t.dashboard.contract55Subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>

                  {contracts55[0] ? (
                    <div className="space-y-2">
                      <p className="text-xs font-medium line-clamp-2 leading-relaxed opacity-90">
                        “{contracts55[0].affirmation}”
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[11px] opacity-70">
                        <span>{t.dashboard.inProgress}</span>
                        <span className="font-semibold text-[#B8A1E3]">
                          {t.dashboard.dayProgress} 1/5
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs opacity-60">{t.dashboard.no55Set}</p>
                  )}
                </div>

                {/* Today Oracle Card */}
                <div
                  id="dash-card-oracle"
                  onClick={() => setActiveTab("oracle")}
                  className={`group relative overflow-hidden rounded-3xl p-6 transition-all duration-200 cursor-pointer shadow-xs border ${
                    isDark ? "liquid-glass border-white/15 hover:bg-white/5" : "card-liquid"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-xl bg-[#F4A6BD]/20 text-[#F4A6BD] border border-[#F4A6BD]/30">
                        <Eye className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base">
                          {t.dashboard.oracleTitle}
                        </h3>
                        <p className="text-[11px] opacity-70">
                          {t.dashboard.oracleSubtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>

                  <div className={`flex items-center space-x-3 p-3 rounded-2xl ${isDark ? "liquid-glass" : "bg-white/60"}`}>
                    <div className="w-10 h-14 rounded-lg bg-gradient-to-br from-[#E8B86D] to-[#B8A1E3] text-white flex items-center justify-center text-xl shadow-xs">
                      {todayOracle.symbol}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold truncate">{todayOracle.name}</div>
                      <div className="text-[10px] text-[#F4A6BD] font-medium">{todayOracle.theme}</div>
                      <p className="text-[11px] opacity-80 truncate mt-0.5">{todayOracle.affirmation}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solfeggio & Vision Board Showcase Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Vision Board Highlights (8 cols) */}
                <div className={`lg:col-span-8 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs ${isDark ? "liquid-glass" : "card-liquid"}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 rounded-xl bg-[#E8B86D]/20 text-[#E8B86D]">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-serif font-bold">
                          {t.dashboard.visionSectionTitle}
                        </h3>
                        <p className="text-xs opacity-70">
                          {t.dashboard.visionSectionSubtitle}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab("vision")}
                      className="text-xs font-medium flex items-center space-x-1 cursor-pointer hover:underline"
                    >
                      <span>{t.dashboard.exploreVision}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {visionCards.slice(0, 3).map((v) => {
                      const cat = getCategoryInfo(v.category, language);
                      return (
                        <div
                          key={v.id}
                          onClick={() => setActiveTab("vision")}
                          className="group relative h-48 rounded-2xl overflow-hidden border border-white/20 hover:border-[#E8B86D]/60 transition-all cursor-pointer shadow-xs"
                        >
                          <img
                            src={v.imageUrl}
                            alt={v.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end">
                            <span className="text-[10px] uppercase font-semibold text-[#F5D9A0] mb-1">
                              {cat.name}
                            </span>
                            <h4 className="text-xs font-bold text-white line-clamp-1">{v.title}</h4>
                            <p className="text-[10px] text-white/90 line-clamp-1 mt-0.5">{v.affirmation}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Solfeggio Tuner Quick Launch (4 cols) */}
                <div className={`lg:col-span-4 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5 shadow-xs ${isDark ? "liquid-glass" : "card-liquid"}`}>
                  <div>
                    <div className="flex items-center space-x-2.5 mb-4">
                      <div className="p-2 rounded-xl bg-[#B8A1E3]/20 text-[#B8A1E3]">
                        <Radio className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-serif font-bold">
                          {t.dashboard.solfeggioSectionTitle}
                        </h3>
                        <p className="text-xs opacity-70">
                          {t.dashboard.solfeggioSectionSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {[528, 432, 852, 963].map((hz) => {
                        const preset = getFrequencyPreset(hz, language);
                        return (
                          <button
                            key={hz}
                            onClick={() => handlePlayQuickFrequency(hz)}
                            className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-medium border transition-all cursor-pointer ${
                              isAudioPlaying && activeFrequency === hz
                                ? "bg-[#E8B86D]/20 border-[#E8B86D]/40 text-[#E8B86D]"
                                : isDark
                                ? "liquid-glass hover:bg-white/10"
                                : "bg-white/60 border-white/80"
                            }`}
                          >
                            <div className="flex items-center space-x-2.5 min-w-0 pr-2">
                              <Play className={`w-3.5 h-3.5 shrink-0 ${isAudioPlaying && activeFrequency === hz ? "text-[#E8B86D] fill-[#E8B86D] animate-pulse" : "text-[#E8B86D]"}`} />
                              <span className="truncate">{preset.name}</span>
                            </div>
                            <span className="text-[10px] opacity-60 font-mono shrink-0">{hz}Hz</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setActiveTab("breathing")}
                      className="flex items-center space-x-1.5 text-xs font-medium cursor-pointer hover:underline"
                    >
                      <Wind className="w-3.5 h-3.5" />
                      <span>{t.dashboard.breathingRoom}</span>
                    </button>
                    <button
                      onClick={() => setIsAudioPanelOpen(true)}
                      className="text-xs text-[#E8B86D] font-medium cursor-pointer hover:underline"
                    >
                      {t.dashboard.openAudioConsole}
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Actions & AI Mentor Banner */}
              <div className={`rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs ${isDark ? "liquid-glass-strong" : "card-liquid"}`}>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E8B86D] to-[#B8A1E3] flex items-center justify-center text-white shrink-0 shadow-xs">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg">
                      {t.dashboard.aiBannerTitle}
                    </h3>
                    <p className="text-xs opacity-75 mt-1 max-w-xl">
                      {t.dashboard.aiBannerDesc}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab("ai-mentor")}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-white text-black font-semibold text-sm shadow-md transition-all cursor-pointer shrink-0 hover:scale-105 active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-[#E8B86D]" />
                  <span>{t.dashboard.aiBannerBtn}</span>
                </button>
              </div>
            </div>
          ))}

        {/* TAB 2: 369 METHOD */}
        {activeTab === "369" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav["369"]}
                subtitle="3x Morning, 6x Afternoon, 9x Night Quantum Log"
                activeTab="369"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <Method369 onOpenAIRefiner={handleOpenAIRefiner} />
          </div>
        )}

        {/* TAB 3: 55x5 CONTRACT */}
        {activeTab === "55x5" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav["55x5"]}
                subtitle="55 repetitions for 5 consecutive days"
                activeTab="55x5"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <Method55x5 />
          </div>
        )}

        {/* TAB 4: VISION BOARD */}
        {activeTab === "vision" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav.vision}
                subtitle="Quantum visual board & focus mode"
                activeTab="vision"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <VisionBoard />
          </div>
        )}

        {/* TAB 4.5: SOCIAL MEDIA CLIPPER */}
        {activeTab === "clips" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav.clips}
                subtitle="Social Media 1-Click Clipper & Inspiration Hub"
                activeTab="clips"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <SocialClipCollector
              onImportTo369={(affirmation, title, category) => {
                setActiveTab("369");
              }}
              onImportToVision={(title, img, aff, cat) => {
                setActiveTab("vision");
              }}
              onImportToSync={(title, desc, cat) => {
                setActiveTab("journal");
              }}
            />
          </div>
        )}

        {/* TAB 5: AI MANIFEST MENTOR */}
        {activeTab === "ai-mentor" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav["ai-mentor"]}
                subtitle="Neville Goddard & Abraham-Hicks Guidance"
                activeTab="ai-mentor"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <AIManifestMentor
              initialRawIntention={aiMentorInitial}
              onApplyTo369={handleApplyTo369}
            />
          </div>
        )}

        {/* TAB 6: DAILY ORACLE */}
        {activeTab === "oracle" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav.oracle}
                subtitle="Daily High Frequency Guidance & Cards"
                activeTab="oracle"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <DailyOracle onApplyTo369={handleApplyTo369} />
          </div>
        )}

        {/* TAB 7: GRATITUDE & SYNCHRONICITY JOURNAL */}
        {activeTab === "journal" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav.journal}
                subtitle="High vibrational gratitude & evidence log"
                activeTab="journal"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <GratitudeJournal />
          </div>
        )}

        {/* TAB 8: BREATHING TUNER */}
        {activeTab === "breathing" && (
          <div className="animate-in fade-in duration-300">
            {isMobile && (
              <MobileViewHeader
                title={t.nav.breathing}
                subtitle="4-7-8 & Coherence vagus nerve tuning"
                activeTab="breathing"
                onBackToHome={() => setActiveTab("dashboard")}
              />
            )}
            <BreathingTuner />
          </div>
        )}
      </main>

      {/* Floating Solfeggio Frequency Panel */}
      <FrequencyPlayer
        isOpen={isAudioPanelOpen}
        onClose={() => setIsAudioPanelOpen(false)}
        onStateChange={(playing, hz) => {
          setIsAudioPlaying(playing);
          setActiveFrequency(hz);
        }}
      />

      {/* Floating Theme Switcher Button */}
      <ThemeSwitcher />

      {/* Subtle Cosmic Footer */}
      <footer className="w-full border-t border-white/10 py-6 text-center text-xs opacity-70">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-3.5 h-3.5 text-[#E8B86D]" />
            <span className="font-medium">
              {t.footer.title}
            </span>
          </div>
          <p className="text-[11px]">
            {t.footer.tagline}
          </p>
        </div>
      </footer>

      {/* Mobile-Only App UI Overlays */}
      {isMobile && (
        <>
          {/* Floating Audio Mini-Player Bar */}
          <MobileMiniPlayer
            isPlaying={isAudioPlaying}
            activeFrequency={activeFrequency}
            onTogglePlay={() => {
              if (isAudioPlaying) {
                soundEngine.stopTone();
                setIsAudioPlaying(false);
              } else {
                soundEngine.playTone(activeFrequency, 6.0);
                setIsAudioPlaying(true);
              }
            }}
            onOpenFullPlayer={() => setIsAudioPanelOpen(true)}
          />

          {/* Fixed Mobile Bottom Navigation */}
          <MobileBottomNav
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setIsMobileHubOpen(false);
            }}
            onOpenHub={() => setIsMobileHubOpen(true)}
            isHubOpen={isMobileHubOpen}
          />

          {/* Mobile Hub Drawer Sheet */}
          <MobileHubSheet
            isOpen={isMobileHubOpen}
            onClose={() => setIsMobileHubOpen(false)}
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setIsMobileHubOpen(false);
            }}
            deviceMode={deviceMode}
            setDeviceMode={setDeviceMode}
            onOpenAudio={() => setIsAudioPanelOpen(true)}
            onOpenBackup={() => {
              const btn = document.getElementById("btn-open-backup-modal");
              if (btn) btn.click();
            }}
          />
        </>
      )}

      {/* Global PWA Installation Prompt & Offline Handler */}
      <PwaInstallPrompt />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainAppContent />
    </ThemeProvider>
  );
}
