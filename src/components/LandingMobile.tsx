import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  ArrowUpRight,
  Clock,
  Globe,
  Brain,
  Headphones,
  TrendingUp,
  CheckCircle2,
  Wand2,
  Home as HomeIcon,
  Layers,
  Compass,
  Zap,
} from "lucide-react";
import { FadingVideo } from "./FadingVideo";
import { BlurText } from "./BlurText";
import { Stardust } from "./Stardust";
import { useTheme } from "../context/ThemeContext";

interface LandingMobileProps {
  onEnterSanctuary: () => void;
}

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4";

export const LandingMobile: React.FC<LandingMobileProps> = ({ onEnterSanctuary }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeTab, setActiveTab] = useState<"home" | "features" | "how" | "start">("home");

  return (
    <div
      className={`min-h-screen w-full relative pb-24 select-none ${
        isDark ? "bg-[#070416] text-white" : "bg-[#FAF6FF] text-[#4A3F5C]"
      }`}
    >
      {/* Background Orbs */}
      {isDark ? (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-20%] w-[100vw] h-[100vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(184,161,227,0.22),_transparent_70%)] blur-[70px]" />
          <div className="absolute top-[40%] right-[-20%] w-[90vw] h-[90vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(244,166,189,0.18),_transparent_70%)] blur-[80px]" />
        </div>
      ) : (
        <>
          <Stardust />
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[90vw] h-[90vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(241,232,255,0.7),_transparent_70%)] blur-[60px]" />
          </div>
        </>
      )}

      {/* TOP COMPACT HEADER */}
      <header className="sticky top-0 z-40 px-4 py-3 flex items-center justify-between backdrop-blur-xl bg-white/5 border-b border-white/10">
        <div className="flex items-center space-x-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold italic text-lg ${
              isDark ? "liquid-glass text-white" : "card-liquid text-[#4A3F5C]"
            }`}
          >
            a
          </div>
          <span className="font-heading text-lg italic font-bold">Manifest</span>
        </div>

        <button
          onClick={onEnterSanctuary}
          className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold shadow-md cursor-pointer ${
            isDark ? "liquid-glass-strong text-white" : "btn-liquid-gold text-white"
          }`}
        >
          <Wand2 className="w-3.5 h-3.5 text-[#F5D9A0]" />
          <span>Launch App</span>
        </button>
      </header>

      {/* MAIN TAB CONTENT */}
      <div className="px-5 pt-6 relative z-10 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 text-center"
            >
              {/* Hero Video Box */}
              <div className="relative rounded-[1.875rem] overflow-hidden min-h-[320px] flex flex-col justify-end p-6 border border-white/20 shadow-2xl">
                {isDark && (
                  <FadingVideo
                    src={HERO_VIDEO}
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                    fallbackBackground="radial-gradient(circle at center, rgba(184,161,227,0.3) 0%, #070416 80%)"
                  />
                )}
                <div className="absolute inset-0 bg-black/30 pointer-events-none" />

                <div className="relative z-10 text-left space-y-3">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full liquid-glass text-[11px] font-semibold text-white">
                    <Sparkles className="w-3 h-3 text-[#F5D9A0] animate-pulse" />
                    <span>AI-Powered Manifestation</span>
                  </div>

                  <BlurText
                    text="Venture Past Your Limits"
                    className="font-heading text-3xl italic text-left leading-tight text-white tracking-tight"
                  />

                  <p className="text-xs text-white/80 font-light leading-relaxed">
                    Personalized meditation, 3·6·9 frequency audio, and neuroplasticity rituals in your pocket.
                  </p>

                  <button
                    onClick={onEnterSanctuary}
                    className="w-full py-3 rounded-full text-xs font-bold bg-white text-black shadow-lg flex items-center justify-center space-x-2 active:scale-95 transition-transform"
                  >
                    <span>Start Practice Free</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Stat Cards Row */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className={`p-4 rounded-[1.25rem] text-left ${isDark ? "liquid-glass" : "card-liquid"}`}>
                  <Clock className="w-5 h-5 mb-1.5 text-[#E8B86D]" />
                  <div className="font-heading text-2xl italic font-bold">8-Stage</div>
                  <p className="text-[11px] opacity-75">Hypnotic journey</p>
                </div>

                <div className={`p-4 rounded-[1.25rem] text-left ${isDark ? "liquid-glass" : "card-liquid"}`}>
                  <Globe className="w-5 h-5 mb-1.5 text-[#B8A1E3]" />
                  <div className="font-heading text-2xl italic font-bold">12.4K+</div>
                  <p className="text-[11px] opacity-75">Global practice</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "features" && (
            <motion.div
              key="features"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="text-center mb-4">
                <span className="text-[11px] uppercase tracking-widest text-[#B8A1E3] font-bold">
                  // Capabilities
                </span>
                <h2 className="font-heading text-3xl italic font-bold">Manifestation evolved.</h2>
              </div>

              {[
                {
                  icon: Brain,
                  title: "AI Scriptwriting",
                  desc: "Neural scripts tailored to your emotional state & goal.",
                  color: "text-[#B8A1E3]",
                },
                {
                  icon: Headphones,
                  title: "Batch Rituals",
                  desc: "3·6·9 morning, afternoon, and evening structured audio flows.",
                  color: "text-[#E8B86D]",
                },
                {
                  icon: TrendingUp,
                  title: "Smart Ambience",
                  desc: "528Hz & 432Hz Solfeggio soundscapes with rain & ocean layering.",
                  color: "text-[#F4A6BD]",
                },
              ].map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className={`p-5 rounded-[1.25rem] flex items-start space-x-3.5 ${
                      isDark ? "liquid-glass" : "card-liquid"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isDark ? "liquid-glass" : "bg-white/80"
                      } ${feat.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl italic font-bold mb-1">{feat.title}</h3>
                      <p className="text-xs font-light leading-relaxed opacity-80">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "how" && (
            <motion.div
              key="how"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="text-center mb-4">
                <span className="text-[11px] uppercase tracking-widest text-[#E8B86D] font-bold">
                  // Your ritual
                </span>
                <h2 className="font-heading text-3xl italic font-bold">4 quiet moves.</h2>
              </div>

              {[
                { step: "01", title: "Intention", desc: "Define or AI-generate your statement." },
                { step: "02", title: "3·6·9 Rhythm", desc: "Write morning, afternoon, and night." },
                { step: "03", title: "Frequency Sync", desc: "Immerse in 528Hz Solfeggio sound." },
                { step: "04", title: "Vision Anchor", desc: "Consolidate neural pathways before sleep." },
              ].map((st, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-[1.25rem] flex items-center space-x-4 ${
                    isDark ? "liquid-glass" : "card-liquid"
                  }`}
                >
                  <div className="font-heading text-3xl italic font-bold opacity-40 shrink-0">
                    {st.step}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg italic font-bold">{st.title}</h3>
                    <p className="text-xs font-light opacity-80">{st.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "start" && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="text-center mb-4">
                <span className="text-[11px] uppercase tracking-widest text-[#F4A6BD] font-bold">
                  // Plans
                </span>
                <h2 className="font-heading text-3xl italic font-bold">Start free.</h2>
              </div>

              {/* Free Card */}
              <div className={`p-5 rounded-[1.25rem] space-y-3 ${isDark ? "liquid-glass" : "card-liquid"}`}>
                <div className="flex justify-between items-center">
                  <h3 className="font-heading text-xl italic font-bold">Sacred Free</h3>
                  <span className="font-heading text-2xl italic font-bold">$0</span>
                </div>
                <ul className="text-xs space-y-2 opacity-80 font-light">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E8B86D]" />
                    <span>3·6·9 Affirmation Logger</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E8B86D]" />
                    <span>Basic Oracle Card Draws</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E8B86D]" />
                    <span>528Hz Solfeggio Player</span>
                  </li>
                </ul>
                <button
                  onClick={onEnterSanctuary}
                  className="w-full py-2.5 rounded-full text-xs font-semibold bg-white/20 border border-white/30 text-current"
                >
                  Start Free
                </button>
              </div>

              {/* Pro Card */}
              <div
                className={`p-5 rounded-[1.25rem] space-y-3 relative ${
                  isDark ? "liquid-glass-strong" : "card-liquid border-amber-300"
                }`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-heading text-xl italic font-bold">Quantum Pro</h3>
                  <span className="font-heading text-2xl italic font-bold text-cosmic-gold">
                    $4.99/mo
                  </span>
                </div>
                <ul className="text-xs space-y-2 opacity-80 font-light">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F5D9A0]" />
                    <span>Unlimited AI Scripting & Mentor</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F5D9A0]" />
                    <span>Custom 8-Stage Audio Meditations</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F5D9A0]" />
                    <span>55x5 Engine & Vision Board</span>
                  </li>
                </ul>
                <button
                  onClick={onEnterSanctuary}
                  className="w-full py-2.5 rounded-full text-xs font-bold bg-white text-black shadow-md active:scale-95"
                >
                  Try 3 Days Free
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MOBILE BOTTOM SWITCHER (4 Tabs) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 py-2 bg-black/60 backdrop-blur-2xl border-t border-white/10 shadow-2xl max-w-md mx-auto">
        <div className="grid grid-cols-4 gap-1">
          {[
            { id: "home", label: "Home", icon: HomeIcon },
            { id: "features", label: "Features", icon: Layers },
            { id: "how", label: "How", icon: Compass },
            { id: "start", label: "Start", icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-medium transition-all ${
                  isActive
                    ? "bg-white/20 text-white font-bold scale-105"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
