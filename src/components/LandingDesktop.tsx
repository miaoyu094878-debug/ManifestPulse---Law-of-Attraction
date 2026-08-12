import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Play,
  Clock,
  Globe,
  Sparkles,
  CheckCircle2,
  Brain,
  Headphones,
  TrendingUp,
  Target,
  ShieldCheck,
  Star,
  Layers,
  Wand2,
} from "lucide-react";
import { FadingVideo } from "./FadingVideo";
import { BlurText } from "./BlurText";
import { Stardust } from "./Stardust";
import { useTheme } from "../context/ThemeContext";

interface LandingDesktopProps {
  onEnterSanctuary: () => void;
}

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4";
const CAPS_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4";

const fadeBlur = {
  hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
  visible: (delay: number) => ({
    filter: "blur(0px)",
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay },
  }),
};

export const LandingDesktop: React.FC<LandingDesktopProps> = ({ onEnterSanctuary }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`relative min-h-screen w-full transition-colors duration-500 overflow-x-hidden ${
        isDark ? "bg-[#070416] text-white" : "bg-[#FAF6FF] text-[#4A3F5C]"
      }`}
    >
      {/* Background Nebulae / Aurora Orbs */}
      {isDark ? (
        <>
          {/* Cosmic Dark Overlay */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[65vw] h-[65vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(184,161,227,0.25),_transparent_70%)] blur-[90px]" />
            <div className="absolute top-[30%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(244,166,189,0.20),_transparent_70%)] blur-[100px]" />
            <div className="absolute bottom-[-10%] left-[20%] w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(232,184,109,0.18),_transparent_70%)] blur-[110px]" />
            {/* Stars Scatter */}
            <div className="absolute inset-0 bg-[radial-gradient(1.5px_1.5px_at_10%_15%,_rgba(255,255,255,0.8),_transparent),radial-gradient(1.5px_1.5px_at_80%_25%,_rgba(255,255,255,0.7),_transparent),radial-gradient(2px_2px_at_25%_65%,_rgba(255,255,255,0.85),_transparent),radial-gradient(1.5px_1.5px_at_70%_75%,_rgba(255,255,255,0.6),_transparent),radial-gradient(2px_2px_at_40%_35%,_rgba(255,255,255,0.9),_transparent),radial-gradient(1.5px_1.5px_at_90%_90%,_rgba(255,255,255,0.7),_transparent)] opacity-55" />
          </div>
        </>
      ) : (
        <>
          {/* Light Dreamy Aurora Orbs & Stardust */}
          <Stardust />
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-[-10%] left-[-5%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(241,232,255,0.8),_transparent_70%)] blur-[80px]" />
            <div className="absolute top-[35%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(244,166,189,0.25),_transparent_70%)] blur-[90px]" />
            <div className="absolute bottom-[-10%] left-[15%] w-[65vw] h-[65vw] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,217,160,0.3),_transparent_70%)] blur-[100px]" />
          </div>
        </>
      )}

      {/* FIXED NAVBAR */}
      <header className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 flex items-center justify-between pointer-events-none">
        {/* Left Logo Circle */}
        <div className="pointer-events-auto">
          <button
            onClick={() => scrollToSection("hero")}
            className={`flex items-center justify-center w-12 h-12 rounded-full transition-transform hover:scale-105 cursor-pointer ${
              isDark ? "liquid-glass text-white" : "card-liquid text-[#4A3F5C]"
            }`}
          >
            <span className="font-heading text-2xl italic font-bold">a</span>
          </button>
        </div>

        {/* Center Navigation Pill */}
        <nav
          className={`pointer-events-auto hidden md:flex items-center space-x-1 px-2 py-1.5 rounded-full shadow-lg ${
            isDark ? "liquid-glass border border-white/20" : "nav-liquid"
          }`}
        >
          {[
            { id: "hero", label: "Home" },
            { id: "capabilities", label: "Voyages" },
            { id: "rituals", label: "Worlds" },
            { id: "pricing", label: "Plan Launch" },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeSection === link.id
                  ? isDark
                    ? "bg-white/20 text-white shadow-xs"
                    : "bg-white text-[#4A3F5C] shadow-xs font-semibold"
                  : isDark
                  ? "text-white/80 hover:text-white hover:bg-white/10"
                  : "text-[#7C6F8E] hover:text-[#4A3F5C] hover:bg-white/60"
              }`}
            >
              {link.label}
            </button>
          ))}

          <button
            onClick={onEnterSanctuary}
            className={`flex items-center space-x-1 px-4 py-2 rounded-full text-xs font-semibold transition-all shadow-md active:scale-95 cursor-pointer ml-2 ${
              isDark
                ? "bg-white text-black hover:bg-white/90"
                : "btn-liquid-gold"
            }`}
          >
            <span>Launch App</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </nav>

        {/* Right Action: Launch Practice */}
        <div className="pointer-events-auto flex items-center space-x-3">
          <button
            onClick={onEnterSanctuary}
            className={`hidden lg:flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-semibold shadow-md transition-all cursor-pointer hover:scale-105 ${
              isDark ? "liquid-glass text-white border border-white/30" : "card-liquid text-[#4A3F5C]"
            }`}
          >
            <Wand2 className="w-4 h-4 text-[#E8B86D]" />
            <span>3·6·9 Sanctuary</span>
          </button>
        </div>
      </header>

      {/* =========================================================
          SECTION 1: HERO (min-h-[100vh])
         ========================================================= */}
      <section
        id="hero"
        className="relative min-h-[100vh] flex flex-col justify-between pt-28 pb-12 px-6 lg:px-16 overflow-hidden z-10"
      >
        {/* Dark Video Background */}
        {isDark && (
          <div className="absolute inset-0 pointer-events-none z-0">
            <FadingVideo
              src={HERO_VIDEO}
              className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top opacity-70"
              style={{ width: "120%", height: "120%" }}
              fallbackBackground="radial-gradient(ellipse at 50% 30%, rgba(184,161,227,0.3) 0%, rgba(7,4,22,0.95) 75%)"
            />
            {/* Soft Radial Gradient Fade overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#070416]/40 to-[#070416]" />
          </div>
        )}

        {/* Hero Central Content */}
        <div className="relative z-10 max-w-4xl mx-auto flex-1 flex flex-col items-center justify-center text-center mt-6">
          {/* Badge */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeBlur}
            custom={0.4}
            className="mb-6"
          >
            {isDark ? (
              <div className="inline-flex items-center space-x-2.5 liquid-glass rounded-full py-1 pl-1 pr-4 shadow-lg border border-white/20">
                <span className="bg-white text-black px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                  New
                </span>
                <span className="text-xs sm:text-sm text-white/90 font-medium">
                  AI-Powered Manifestation Audio Arrives 2026
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center space-x-2.5 card-liquid rounded-full py-1.5 px-5 shadow-sm">
                <Sparkles className="w-4 h-4 text-[#E8B86D] animate-pulse" />
                <span className="text-xs sm:text-sm text-[#7C6F8E] font-medium">
                  Tired of generic affirmations your brain eventually ignores?
                </span>
              </div>
            )}
          </motion.div>

          {/* BlurText Headline */}
          <div className="mb-4">
            <BlurText
              text={
                isDark
                  ? "Venture Past Your Limits Into Abundance"
                  : "Stop Wishing. Start Rewiring."
              }
              className={`font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] italic leading-[0.9] tracking-[-3px] ${
                isDark ? "text-white" : "text-gradient-gold"
              }`}
            />
          </div>

          {/* Subheading */}
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeBlur}
            custom={0.8}
            className={`mt-3 text-sm md:text-base lg:text-lg font-light leading-relaxed max-w-2xl ${
              isDark ? "text-white/90" : "text-[#7C6F8E]"
            }`}
          >
            {isDark
              ? "Discover the universe within in ways once unimaginable. Our AI-powered manifestation rituals and breakthrough neuroscience bring real transformation within reach—secure and extraordinary."
              : "Combine the Reticular Activating System (RAS), WOOP framework, and 3·6·9 frequency audio to program your subconscious for instant cognitive alignment."}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeBlur}
            custom={1.1}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8"
          >
            <button
              onClick={onEnterSanctuary}
              className={`flex items-center space-x-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 cursor-pointer ${
                isDark
                  ? "liquid-glass-strong text-white border border-white/30"
                  : "btn-liquid-gold text-white"
              }`}
            >
              <span>Start Your Voyage</span>
              <ArrowUpRight className="w-5 h-5 text-[#F5D9A0]" />
            </button>

            <button
              onClick={() => scrollToSection("capabilities")}
              className={`flex items-center space-x-2 px-5 py-3.5 rounded-full text-sm font-medium transition-all hover:bg-white/10 cursor-pointer ${
                isDark ? "text-white/90" : "text-[#4A3F5C]"
              }`}
            >
              <Play className="w-4 h-4 fill-current text-[#E8B86D]" />
              <span>View Liftoff</span>
            </button>
          </motion.div>

          {/* Hero Stats */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeBlur}
            custom={1.3}
            className="flex flex-wrap items-center justify-center gap-4 mt-12"
          >
            <div
              className={`w-[210px] rounded-[1.25rem] p-5 text-left transition-all ${
                isDark ? "liquid-glass" : "card-liquid"
              }`}
            >
              <Clock className={`w-6 h-6 mb-2 ${isDark ? "text-white" : "text-[#E8B86D]"}`} />
              <div className="font-heading text-3xl italic tracking-[-1px] font-bold">
                8-Stage
              </div>
              <p className={`text-xs font-light ${isDark ? "text-white/80" : "text-[#7C6F8E]"}`}>
                Hypnotic meditation journey
              </p>
            </div>

            <div
              className={`w-[210px] rounded-[1.25rem] p-5 text-left transition-all ${
                isDark ? "liquid-glass" : "card-liquid"
              }`}
            >
              <Globe className={`w-6 h-6 mb-2 ${isDark ? "text-white" : "text-[#B8A1E3]"}`} />
              <div className="font-heading text-3xl italic tracking-[-1px] font-bold">
                12.4K+
              </div>
              <p className={`text-xs font-light ${isDark ? "text-white/80" : "text-[#7C6F8E]"}`}>
                Souls across the globe
              </p>
            </div>
          </motion.div>
        </div>

        {/* Partners Banner */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeBlur}
          custom={1.4}
          className="relative z-10 pt-12 pb-4 flex flex-col items-center gap-4"
        >
          <div
            className={`rounded-full px-4 py-1 text-xs font-medium ${
              isDark ? "liquid-glass text-white/80" : "card-liquid text-[#7C6F8E]"
            }`}
          >
            Loved by manifestators across top communities globally
          </div>

          <div
            className={`font-heading text-2xl md:text-3xl italic tracking-tight flex items-center justify-center gap-10 md:gap-16 opacity-80 ${
              isDark ? "text-white/90" : "text-[#4A3F5C]"
            }`}
          >
            <span>Aeon</span>
            <span>·</span>
            <span>Vela</span>
            <span>·</span>
            <span>Apex</span>
            <span>·</span>
            <span>Orbit</span>
            <span>·</span>
            <span>Zeno</span>
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          SECTION 2: CAPABILITIES (min-h-screen)
         ========================================================= */}
      <section
        id="capabilities"
        className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-20 py-24 z-10 overflow-hidden"
      >
        {/* Video Background for Capabilities */}
        {isDark && (
          <div className="absolute inset-0 pointer-events-none z-0">
            <FadingVideo
              src={CAPS_VIDEO}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              fallbackBackground="radial-gradient(ellipse at center, rgba(184,161,227,0.2) 0%, rgba(7,4,22,0.95) 80%)"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070416] via-transparent to-[#070416]" />
          </div>
        )}

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          {/* Header */}
          <div className="mb-12">
            <span
              className={`text-xs sm:text-sm uppercase tracking-widest font-semibold block mb-2 ${
                isDark ? "text-white/80" : "text-[#B8A1E3]"
              }`}
            >
              // Capabilities
            </span>
            <h2
              className={`font-heading text-5xl md:text-6xl lg:text-[5.5rem] italic leading-[0.9] tracking-[-3px] ${
                isDark ? "text-white" : "text-[#4A3F5C]"
              }`}
            >
              Manifestation
              <br />
              evolved.
            </h2>
          </div>

          {/* 3 Capabilities Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <motion.div
              whileInView="visible"
              initial="hidden"
              variants={fadeBlur}
              custom={0.1}
              viewport={{ once: true }}
              className={`rounded-[1.5rem] p-7 min-h-[360px] flex flex-col justify-between transition-all ${
                isDark ? "liquid-glass hover:bg-white/5" : "card-liquid"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isDark ? "liquid-glass text-white" : "bg-purple-100 text-[#B8A1E3]"
                    }`}
                  >
                    <Brain className="w-6 h-6" />
                  </div>
                  <div className="flex flex-wrap gap-1.5 justify-end">
                    {["Natural Voice", "WOOP", "Mood-Adaptive", "8-Stage"].map((tag, i) => (
                      <span
                        key={i}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] ${
                          isDark ? "liquid-glass text-white/90" : "bg-white/80 text-[#7C6F8E]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3
                  className={`font-heading text-3xl md:text-4xl italic tracking-[-1px] mb-2 ${
                    isDark ? "text-white" : "text-[#4A3F5C]"
                  }`}
                >
                  AI Scriptwriting
                </h3>
                <p
                  className={`text-sm font-light leading-relaxed ${
                    isDark ? "text-white/90" : "text-[#7C6F8E]"
                  }`}
                >
                  Generates personalized neural scripts calibrated to your state of consciousness and emotional goal.
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileInView="visible"
              initial="hidden"
              variants={fadeBlur}
              custom={0.2}
              viewport={{ once: true }}
              className={`rounded-[1.5rem] p-7 min-h-[360px] flex flex-col justify-between transition-all ${
                isDark ? "liquid-glass hover:bg-white/5" : "card-liquid"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isDark ? "liquid-glass text-white" : "bg-amber-100 text-[#E8B86D]"
                    }`}
                  >
                    <Headphones className="w-6 h-6" />
                  </div>
                  <div className="flex flex-wrap gap-1.5 justify-end">
                    {["Scale Fast", "3·6·9 Rhythm", "Time Saver", "Listen"].map((tag, i) => (
                      <span
                        key={i}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] ${
                          isDark ? "liquid-glass text-white/90" : "bg-white/80 text-[#7C6F8E]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3
                  className={`font-heading text-3xl md:text-4xl italic tracking-[-1px] mb-2 ${
                    isDark ? "text-white" : "text-[#4A3F5C]"
                  }`}
                >
                  Batch Rituals
                </h3>
                <p
                  className={`text-sm font-light leading-relaxed ${
                    isDark ? "text-white/90" : "text-[#7C6F8E]"
                  }`}
                >
                  Seamlessly organize morning, afternoon, and evening affirmation flows into effortless daily audio habits.
                </p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileInView="visible"
              initial="hidden"
              variants={fadeBlur}
              custom={0.3}
              viewport={{ once: true }}
              className={`rounded-[1.5rem] p-7 min-h-[360px] flex flex-col justify-between transition-all ${
                isDark ? "liquid-glass hover:bg-white/5" : "card-liquid"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isDark ? "liquid-glass text-white" : "bg-pink-100 text-[#F4A6BD]"
                    }`}
                  >
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div className="flex flex-wrap gap-1.5 justify-end">
                    {["Rain & Ocean", "Physical Depth", "Studio", "Solfeggio"].map((tag, i) => (
                      <span
                        key={i}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] ${
                          isDark ? "liquid-glass text-white/90" : "bg-white/80 text-[#7C6F8E]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3
                  className={`font-heading text-3xl md:text-4xl italic tracking-[-1px] mb-2 ${
                    isDark ? "text-white" : "text-[#4A3F5C]"
                  }`}
                >
                  Smart Ambience
                </h3>
                <p
                  className={`text-sm font-light leading-relaxed ${
                    isDark ? "text-white/90" : "text-[#7C6F8E]"
                  }`}
                >
                  Multi-layered 528Hz / 432Hz binaural frequencies paired with dynamic atmospheric soundscapes.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: RITUALS / HOW IT WORKS
         ========================================================= */}
      <section
        id="rituals"
        className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-20 py-24 z-10"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-16">
            <span
              className={`text-xs sm:text-sm uppercase tracking-widest font-semibold block mb-2 ${
                isDark ? "text-white/80" : "text-[#E8B86D]"
              }`}
            >
              // Your ritual
            </span>
            <h2
              className={`font-heading text-5xl md:text-6xl italic leading-[0.9] tracking-[-2px] ${
                isDark ? "text-white" : "text-[#4A3F5C]"
              }`}
            >
              4 quiet moves. Lasting change.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Define Intention",
                desc: "Write your core desire or let AI craft an emotionally aligned affirmation statement.",
              },
              {
                step: "02",
                title: "3·6·9 Amplification",
                desc: "Write 3 times morning, 6 times afternoon, and 9 times evening to lock focus.",
              },
              {
                step: "03",
                title: "Frequency Sync",
                desc: "Immerse in 528Hz Solfeggio soundscapes to stimulate neural receptivity.",
              },
              {
                step: "04",
                title: "Subconscious Anchor",
                desc: "Review your custom vision board before sleep to consolidate neuro-pathways.",
              },
            ].map((st, idx) => (
              <motion.div
                key={idx}
                whileInView="visible"
                initial="hidden"
                variants={fadeBlur}
                custom={idx * 0.15}
                viewport={{ once: true }}
                className={`rounded-[1.5rem] p-6 flex flex-col justify-between transition-all ${
                  isDark ? "liquid-glass" : "card-liquid"
                }`}
              >
                <div className="font-heading text-4xl italic font-bold opacity-40 mb-4">
                  {st.step}
                </div>
                <div>
                  <h3
                    className={`font-heading text-2xl italic tracking-tight mb-2 ${
                      isDark ? "text-white" : "text-[#4A3F5C]"
                    }`}
                  >
                    {st.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-light leading-relaxed ${
                      isDark ? "text-white/80" : "text-[#7C6F8E]"
                    }`}
                  >
                    {st.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: PRICING / PLAN LAUNCH
         ========================================================= */}
      <section
        id="pricing"
        className="relative min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-20 py-24 z-10"
      >
        {/* Glow halo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(232,184,109,0.12),_transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto w-full text-center">
          <div className="mb-12">
            <span
              className={`text-xs sm:text-sm uppercase tracking-widest font-semibold block mb-2 ${
                isDark ? "text-white/80" : "text-[#B8A1E3]"
              }`}
            >
              // Plans that honor your rhythm
            </span>
            <h2
              className={`font-heading text-5xl md:text-6xl italic leading-[0.9] tracking-[-2px] ${
                isDark ? "text-white" : "text-[#4A3F5C]"
              }`}
            >
              Start free. Upgrade when you feel the shift.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            {/* Free Plan */}
            <motion.div
              whileInView="visible"
              initial="hidden"
              variants={fadeBlur}
              custom={0.2}
              viewport={{ once: true }}
              className={`rounded-[1.5rem] p-8 flex flex-col justify-between ${
                isDark ? "liquid-glass" : "card-liquid"
              }`}
            >
              <div>
                <h3
                  className={`font-heading text-2xl italic mb-1 ${
                    isDark ? "text-white" : "text-[#4A3F5C]"
                  }`}
                >
                  Sacred Free
                </h3>
                <div className="font-heading text-5xl italic font-bold my-4">$0</div>
                <ul className="space-y-3 my-6 text-xs sm:text-sm font-light">
                  {[
                    "Daily 3·6·9 Affirmation Logger",
                    "Basic Oracle Card Draws",
                    "528Hz Solfeggio Audio Player",
                    "Standard Gratitude Journal",
                    "Community Access",
                  ].map((bullet, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E8B86D] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onEnterSanctuary}
                className={`w-full py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isDark ? "liquid-glass text-white border border-white/30" : "bg-white text-[#4A3F5C] shadow-sm"
                }`}
              >
                Start Free
              </button>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              whileInView="visible"
              initial="hidden"
              variants={fadeBlur}
              custom={0.4}
              viewport={{ once: true }}
              className={`rounded-[1.5rem] p-8 flex flex-col justify-between relative ${
                isDark ? "liquid-glass-strong" : "card-liquid border-amber-300"
              }`}
            >
              <div className="absolute top-4 right-4">
                <span className="bg-white text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                  Best Value
                </span>
              </div>

              <div>
                <h3
                  className={`font-heading text-2xl italic mb-1 ${
                    isDark ? "text-white" : "text-[#4A3F5C]"
                  }`}
                >
                  Quantum Alignment
                </h3>
                <div className="flex items-baseline space-x-1 my-4">
                  <span className="font-heading text-5xl italic font-bold text-cosmic-gold">
                    $4.99
                  </span>
                  <span className="text-xs opacity-75">/ month</span>
                </div>

                <ul className="space-y-3 my-6 text-xs sm:text-sm font-light">
                  {[
                    "Unlimited AI Scriptwriting & Mentor",
                    "Custom 8-Stage Audio Meditation Generation",
                    "55x5 Subconscious Contract Engine",
                    "Interactive Vision Board & Stardust Sync",
                    "Priority Quantum Soundscapes",
                  ].map((bullet, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F5D9A0] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  onClick={onEnterSanctuary}
                  className="w-full py-3 rounded-full text-sm font-semibold bg-white text-black hover:bg-white/90 transition-all shadow-lg active:scale-95 cursor-pointer"
                >
                  Try 3 Days Free
                </button>
                <p className="text-[11px] text-center opacity-60 mt-2">
                  Then $4.99/mo (annual) · Cancel anytime
                </p>
              </div>
            </motion.div>
          </div>

          {/* Trust Row */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs opacity-75">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-[#E8B86D]" />
              <span>Encrypted & Private</span>
            </span>
            <span>·</span>
            <span className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-[#F5D9A0] fill-current" />
              <span>4.8 Rating</span>
            </span>
            <span>·</span>
            <span>12,400+ Active Manifestators</span>
            <span>·</span>
            <span>Cancel Anytime</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className={`border-t py-10 px-8 text-center text-xs opacity-70 z-10 relative ${
          isDark ? "border-white/10" : "border-[#4A3F5C]/10"
        }`}
      >
        <p className="font-serif italic text-base mb-1">
          Manifest · Empowering your practice with AI
        </p>
        <p>© 2026 Manifest · All rights reserved.</p>
      </footer>
    </div>
  );
};
