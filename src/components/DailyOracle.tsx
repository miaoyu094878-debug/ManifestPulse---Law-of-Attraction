import React, { useState } from "react";
import {
  Eye,
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Send,
  Layers,
  ArrowRight,
  Compass,
  HelpCircle,
  Volume2,
} from "lucide-react";
import confetti from "canvas-confetti";
import { OracleCard, ManifestationCategory } from "../types";
import { soundEngine } from "../utils/audioSynthesizer";
import { ORACLE_CARDS, getOracleCard } from "../data/oracleCards";
import { useLanguage } from "../i18n/LanguageContext";

interface DailyOracleProps {
  onApplyTo369?: (title: string, affirmation: string, category: ManifestationCategory) => void;
}

export const DailyOracle: React.FC<DailyOracleProps> = ({ onApplyTo369 }) => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"draw" | "deck">("draw");

  const [currentCardId, setCurrentCardId] = useState<string>(() => {
    return localStorage.getItem("manifestpulse_today_oracle") || "oracle_01";
  });

  const [isFlipping, setIsFlipping] = useState(false);
  const [copied, setCopied] = useState(false);

  // Deep Oracle Question State
  const [userQuestion, setUserQuestion] = useState("");
  const [isReadingQuestion, setIsReadingQuestion] = useState(false);
  const [deepReading, setDeepReading] = useState<{
    interpretation: string;
    suggestion: string;
  } | null>(null);

  const currentCard = getOracleCard(currentCardId, language);

  const handleDrawCard = () => {
    setIsFlipping(true);
    soundEngine.playSacredChime();

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * ORACLE_CARDS.length);
      const chosen = ORACLE_CARDS[randomIndex];
      setCurrentCardId(chosen.id);
      localStorage.setItem("manifestpulse_today_oracle", chosen.id);
      setIsFlipping(false);
      setDeepReading(null);

      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    }, 600);
  };

  const handleCopyAffirmation = () => {
    navigator.clipboard.writeText(currentCard.affirmation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;

    setIsReadingQuestion(true);
    try {
      const res = await fetch("/api/manifest/oracle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardName: currentCard.name,
          cardTheme: currentCard.theme,
          userQuestion,
          language,
        }),
      });
      const data = await res.json();
      setDeepReading(data);
      soundEngine.playSacredChime();
    } catch (err) {
      console.error(err);
    } finally {
      setIsReadingQuestion(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-10 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F4F1F7] text-[#5E5170] border border-[#DFD9E6] text-xs font-semibold mb-3">
            <Eye className="w-3.5 h-3.5" />
            <span>{t.oracle.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C2723] tracking-tight">
            {t.oracle.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#70685F] mt-3 leading-relaxed">
            {t.oracle.subtitle}
          </p>

          <div className="flex items-center space-x-2 mt-6">
            <button
              onClick={() => setActiveTab("draw")}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeTab === "draw"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              {t.oracle.drawTab}
            </button>
            <button
              onClick={() => setActiveTab("deck")}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeTab === "deck"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              {t.oracle.deckTab}
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: DAILY DRAW */}
      {activeTab === "draw" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Card Visual (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
              <div
                onClick={handleDrawCard}
                className={`w-full max-w-sm aspect-[3/4.6] rounded-3xl p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-500 shadow-lg border border-[#EAE3D9] relative overflow-hidden bg-gradient-to-br ${currentCard.colorGradient} text-white ${
                  isFlipping ? "scale-95 rotate-y-90 opacity-60" : "scale-100 opacity-100"
                }`}
              >
                {/* Sacred Card Header */}
                <div className="flex items-center justify-between z-10">
                  <span className="text-xs font-mono tracking-widest text-[#E6D5B8]">
                    NO. {currentCard.number}
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20">
                    {currentCard.keyword}
                  </span>
                </div>

                {/* Central Symbol */}
                <div className="my-auto text-center space-y-4 z-10">
                  <div className="text-5xl sm:text-6xl drop-shadow-md">{currentCard.symbol}</div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF7F2]">
                    {currentCard.name}
                  </h3>
                  <p className="text-xs text-[#E6D5B8] uppercase tracking-widest font-medium">
                    {currentCard.theme}
                  </p>
                </div>

                {/* Bottom Frequency Anchor */}
                <div className="pt-4 border-t border-white/20 flex items-center justify-between text-xs text-white/80 z-10">
                  <span>{t.oracle.recommendedFreq}</span>
                  <span className="font-mono text-[#E6D5B8] font-bold">{currentCard.frequency}</span>
                </div>
              </div>

              <button
                onClick={handleDrawCard}
                disabled={isFlipping}
                className="flex items-center space-x-2 py-3 px-6 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 text-[#E6D5B8] ${isFlipping ? "animate-spin" : ""}`} />
                <span>{isFlipping ? t.oracle.shuffling : t.oracle.drawBtn}</span>
              </button>
            </div>

            {/* Right Card Oracle Breakdown (7 cols) */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#8C8276] mb-1">
                  <span>{t.oracle.cardTheme}</span>
                  <span>·</span>
                  <span className="font-bold text-[#5E5170]">{currentCard.theme}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#2C2723]">
                  {currentCard.name}
                </h3>
              </div>

              {/* Core Affirmation */}
              <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] space-y-2">
                <span className="text-[10px] font-bold text-[#8C8276] uppercase tracking-wider block">
                  {language === "zh" ? "今日神谕肯定句" : "Oracle Affirmation"}
                </span>
                <p className="font-serif text-base sm:text-lg text-[#2C2723] italic leading-relaxed">
                  “{currentCard.affirmation}”
                </p>
                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button
                    onClick={handleCopyAffirmation}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-white border border-[#EAE3D9] text-xs text-[#70685F] hover:text-[#2C2723] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#5B7B64]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied!" : t.oracle.copyAffirmation}</span>
                  </button>

                  {onApplyTo369 && (
                    <button
                      onClick={() =>
                        onApplyTo369(
                          currentCard.name,
                          currentCard.affirmation,
                          currentCard.category
                        )
                      }
                      className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white text-xs font-semibold cursor-pointer shadow-2xs"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>{t.oracle.apply369}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Higher Self Insight */}
              <div className="space-y-1.5">
                <h4 className="font-serif font-bold text-sm text-[#2C2723]">
                  {language === "zh" ? "更高自我能量解读" : "Higher Self Energetic Reading"}
                </h4>
                <p className="text-xs sm:text-sm text-[#70685F] leading-relaxed">
                  {currentCard.insight}
                </p>
              </div>

              {/* Micro-Action */}
              <div className="p-4 rounded-2xl bg-[#F2F5F2] border border-[#D8E2DA] space-y-1 text-xs">
                <span className="font-bold text-[#3B5448] block">
                  {t.oracle.actionGuidanceTitle}
                </span>
                <p className="text-[#4F6456] leading-relaxed">
                  {currentCard.actionGuidance}
                </p>
              </div>

              {/* Deep Reading Inquiry */}
              <div className="pt-4 border-t border-[#EAE3D9] space-y-3">
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#2C2723]">
                    {t.oracle.askQuestionTitle}
                  </h4>
                  <p className="text-[11px] text-[#8C8276]">
                    {t.oracle.askQuestionDesc}
                  </p>
                </div>

                <form onSubmit={handleAskQuestion} className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={userQuestion}
                      onChange={(e) => setUserQuestion(e.target.value)}
                      placeholder={t.oracle.questionPlaceholder}
                      className="flex-1 px-4 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] text-xs text-[#2C2723] outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isReadingQuestion}
                      className="py-2.5 px-5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer disabled:opacity-50 shrink-0"
                    >
                      {isReadingQuestion ? t.oracle.oracleReadingLoading : t.oracle.askBtn}
                    </button>
                  </div>
                </form>

                {deepReading && (
                  <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] space-y-2 animate-in fade-in">
                    <span className="font-bold text-xs text-[#2C2723] block">
                      {t.oracle.oracleInsightTitle}
                    </span>
                    <p className="text-xs text-[#70685F] leading-relaxed">
                      {deepReading.interpretation}
                    </p>
                    <div className="pt-2 border-t border-[#EAE3D9] text-xs text-[#3B5448]">
                      <span className="font-semibold">{t.oracle.actionGuidanceTitle}: </span>
                      {deepReading.suggestion}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: SACRED 12-CARD DECK SHOWCASE */}
      {activeTab === "deck" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {ORACLE_CARDS.map((cardItem) => {
            const isSelected = cardItem.id === currentCardId;
            const localizedCard = getOracleCard(cardItem.id, language);

            return (
              <div
                key={cardItem.id}
                onClick={() => {
                  setCurrentCardId(cardItem.id);
                  setActiveTab("draw");
                  soundEngine.playSacredChime();
                }}
                className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between h-72 shadow-xs group bg-gradient-to-br ${cardItem.colorGradient} text-white ${
                  isSelected ? "ring-2 ring-[#3B4D3F] scale-[1.02]" : "hover:scale-[1.02]"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#E6D5B8]">
                  <span className="font-mono">NO. {cardItem.number}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10">
                    {localizedCard.keyword}
                  </span>
                </div>

                <div className="text-center space-y-2">
                  <div className="text-4xl">{cardItem.symbol}</div>
                  <h4 className="font-serif font-bold text-lg text-white">
                    {localizedCard.name}
                  </h4>
                  <p className="text-[11px] text-[#E6D5B8] truncate">{localizedCard.theme}</p>
                </div>

                <div className="pt-3 border-t border-white/20 text-[10px] text-white/80 flex items-center justify-between">
                  <span>{cardItem.frequency}</span>
                  <span className="text-[#E6D5B8] group-hover:translate-x-1 transition-transform">
                    Select Card →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
