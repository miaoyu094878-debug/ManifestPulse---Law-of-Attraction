import React, { useState } from "react";
import {
  Bot,
  Sparkles,
  Wand2,
  BookOpen,
  ShieldAlert,
  ArrowRight,
  Copy,
  Check,
  Send,
  Radio,
  Layers,
  HeartHandshake,
} from "lucide-react";
import confetti from "canvas-confetti";
import { ManifestationCategory } from "../types";
import { soundEngine } from "../utils/audioSynthesizer";
import { CATEGORIES } from "../data/categories";
import { useLanguage } from "../i18n/LanguageContext";

interface AIManifestMentorProps {
  initialRawIntention?: string;
  onApplyTo369?: (title: string, affirmation: string, category: ManifestationCategory) => void;
}

export const AIManifestMentor: React.FC<AIManifestMentorProps> = ({
  initialRawIntention = "",
  onApplyTo369,
}) => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"refine" | "script" | "reframe">("refine");

  // Refine Tab State
  const [rawIntention, setRawIntention] = useState(initialRawIntention);
  const [refineCategory, setRefineCategory] = useState<ManifestationCategory>("wealth");
  const [isRefining, setIsRefining] = useState(false);
  const [refineResult, setRefineResult] = useState<{
    affirmations: Array<{ text: string; theme: string; frequency: string }>;
    analysis: string;
  } | null>(null);

  // Scripting Tab State
  const [dreamTopic, setDreamTopic] = useState("");
  const [scriptTimeframe, setScriptTimeframe] = useState("one year from today");
  const [isScripting, setIsScripting] = useState(false);
  const [scriptResult, setScriptResult] = useState<{
    title: string;
    scriptContent: string;
    sensoryAnchors: { visual: string; auditory: string; tactile: string; emotion: string };
  } | null>(null);

  // Reframe Tab State
  const [limitingThought, setLimitingThought] = useState("");
  const [isReframing, setIsReframing] = useState(false);
  const [reframeResult, setReframeResult] = useState<{
    empoweringTruth: string;
    insights: string;
  } | null>(null);

  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // 1. Refine API Handler
  const handleRefine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawIntention.trim()) return;

    setIsRefining(true);
    setRefineResult(null);

    try {
      const res = await fetch("/api/manifest/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawIntention,
          category: refineCategory,
          language,
        }),
      });
      const data = await res.json();
      setRefineResult(data);
      soundEngine.playSacredChime();
    } catch (err) {
      console.error(err);
    } finally {
      setIsRefining(false);
    }
  };

  // 2. Scripting API Handler
  const handleScript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamTopic.trim()) return;

    setIsScripting(true);
    setScriptResult(null);

    try {
      const res = await fetch("/api/manifest/script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dreamTopic,
          timeframe: scriptTimeframe,
          language,
        }),
      });
      const data = await res.json();
      setScriptResult(data);
      soundEngine.playSacredChime();
    } catch (err) {
      console.error(err);
    } finally {
      setIsScripting(false);
    }
  };

  // 3. Reframe API Handler
  const handleReframe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!limitingThought.trim()) return;

    setIsReframing(true);
    setReframeResult(null);

    try {
      const res = await fetch("/api/manifest/reframe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          limitingThought,
          language,
        }),
      });
      const data = await res.json();
      setReframeResult(data);
      soundEngine.playSacredChime();
    } catch (err) {
      console.error(err);
    } finally {
      setIsReframing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-10 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF0E6] text-[#A66E2E] border border-[#ECD9C3] text-xs font-semibold mb-3">
            <Bot className="w-3.5 h-3.5" />
            <span>{t.aiMentor.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C2723] tracking-tight">
            {t.aiMentor.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#70685F] mt-3 leading-relaxed">
            {t.aiMentor.subtitle}
          </p>

          {/* Sub Tabs */}
          <div className="flex items-center space-x-2 mt-6 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setActiveTab("refine")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeTab === "refine"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              <Wand2 className="w-4 h-4 text-[#E6D5B8]" />
              <span>{t.aiMentor.tabRefine}</span>
            </button>

            <button
              onClick={() => setActiveTab("script")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeTab === "script"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              <BookOpen className="w-4 h-4 text-[#E6D5B8]" />
              <span>{t.aiMentor.tabScript}</span>
            </button>

            <button
              onClick={() => setActiveTab("reframe")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeTab === "reframe"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-[#E6D5B8]" />
              <span>{t.aiMentor.tabReframe}</span>
            </button>
          </div>
        </div>
      </div>

      {/* MODULE 1: INTENTION PURIFIER */}
      {activeTab === "refine" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Form (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h3 className="font-serif font-bold text-lg text-[#2C2723]">
                {t.aiMentor.refinePromptTitle}
              </h3>
              <p className="text-xs text-[#8C8276] mt-1 leading-relaxed">
                {t.aiMentor.refinePromptDesc}
              </p>
            </div>

            <form onSubmit={handleRefine} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.aiMentor.rawInputLabel}
                </label>
                <textarea
                  required
                  rows={4}
                  value={rawIntention}
                  onChange={(e) => setRawIntention(e.target.value)}
                  placeholder={t.aiMentor.rawInputPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs sm:text-sm text-[#2C2723] outline-none resize-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.method369.categoryLabel}
                </label>
                <select
                  value={refineCategory}
                  onChange={(e) => setRefineCategory(e.target.value as ManifestationCategory)}
                  className="w-full px-3 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] text-xs text-[#4A433C] outline-none cursor-pointer"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {language === "zh" ? c.name : c.enName}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={isRefining}
                className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-[#E6D5B8]" />
                <span>{isRefining ? t.aiMentor.refiningLoading : t.aiMentor.refineBtn}</span>
              </button>
            </form>
          </div>

          {/* Transmuted Results (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6 min-h-[400px]">
            {refineResult ? (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#2C2723] flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-[#A66E2E]" />
                    <span>{t.aiMentor.refineResultsTitle}</span>
                  </h3>
                </div>

                <div className="space-y-4">
                  {refineResult.affirmations.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] hover:border-[#BED1C1] transition-all space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#A66E2E] bg-[#F8EFE4] px-2.5 py-0.5 rounded-full border border-[#ECD9C3]">
                          {item.theme}
                        </span>
                        <span className="text-[10px] text-[#8C8276]">{item.frequency}</span>
                      </div>

                      <p className="font-serif text-sm sm:text-base text-[#2C2723] leading-relaxed">
                        “{item.text}”
                      </p>

                      <div className="flex items-center justify-end space-x-2 pt-2 border-t border-[#EAE3D9]">
                        <button
                          type="button"
                          onClick={() => handleCopy(item.text)}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-white hover:bg-[#F2ECE3] border border-[#EAE3D9] text-xs text-[#70685F] cursor-pointer"
                        >
                          {copiedText === item.text ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#5B7B64]" />
                              <span>{t.aiMentor.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{t.aiMentor.copyBtn}</span>
                            </>
                          )}
                        </button>

                        {onApplyTo369 && (
                          <button
                            type="button"
                            onClick={() =>
                              onApplyTo369(
                                rawIntention.slice(0, 30),
                                item.text,
                                refineCategory
                              )
                            }
                            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white text-xs font-semibold cursor-pointer shadow-2xs"
                          >
                            <Layers className="w-3.5 h-3.5" />
                            <span>{t.aiMentor.applyTo369Btn}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subconscious Frequency Analysis */}
                <div className="p-4 rounded-2xl bg-[#F4F0E8] border border-[#E5DDD2] text-xs text-[#70685F] leading-relaxed">
                  <span className="font-bold text-[#2C2723] block mb-1">
                    {t.aiMentor.frequencyAnalysisTitle}
                  </span>
                  {refineResult.analysis}
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-3 py-12">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] flex items-center justify-center mx-auto text-[#AFA497]">
                  <Wand2 className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-base text-[#2C2723]">
                  {language === "zh" ? "等待输入原始意图" : "Awaiting Intention Input"}
                </h4>
                <p className="text-xs text-[#8C8276] max-w-sm mx-auto">
                  {language === "zh"
                    ? "输入并提交后，AI 导师将为你重塑为 3 条不同维度的顶频肯定句并提供潜意识调频建议。"
                    : "Enter your desire on the left. The AI mentor will channel 3 sovereign affirmations and provide alignment diagnosis."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODULE 2: FUTURE SENSORY SCRIPTING */}
      {activeTab === "script" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h3 className="font-serif font-bold text-lg text-[#2C2723]">
                {t.aiMentor.scriptPromptTitle}
              </h3>
              <p className="text-xs text-[#8C8276] mt-1 leading-relaxed">
                {t.aiMentor.scriptPromptDesc}
              </p>
            </div>

            <form onSubmit={handleScript} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.aiMentor.dreamTopicLabel}
                </label>
                <textarea
                  required
                  rows={3}
                  value={dreamTopic}
                  onChange={(e) => setDreamTopic(e.target.value)}
                  placeholder={t.aiMentor.dreamTopicPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs sm:text-sm text-[#2C2723] outline-none resize-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.aiMentor.timeframeLabel}
                </label>
                <select
                  value={scriptTimeframe}
                  onChange={(e) => setScriptTimeframe(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] text-xs text-[#4A433C] outline-none cursor-pointer"
                >
                  <option value={language === "zh" ? "一年后的今天" : "One year from today"}>
                    {t.aiMentor.timeframe1Year}
                  </option>
                  <option value={language === "zh" ? "半年后的今天" : "6 months from today"}>
                    {t.aiMentor.timeframe6Months}
                  </option>
                  <option value={language === "zh" ? "三年后的今天" : "3 years from today"}>
                    {t.aiMentor.timeframe3Years}
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isScripting}
                className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-[#E6D5B8]" />
                <span>{isScripting ? t.aiMentor.generatingScript : t.aiMentor.generateScriptBtn}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6 min-h-[400px]">
            {scriptResult ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#EAE3D9]">
                  <h3 className="font-serif font-bold text-xl text-[#2C2723]">
                    {scriptResult.title}
                  </h3>
                  <button
                    onClick={() => handleCopy(scriptResult.scriptContent)}
                    className="p-2 rounded-xl bg-[#FAF7F2] border border-[#EAE3D9] text-xs text-[#70685F] hover:text-[#2C2723] flex items-center space-x-1 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.aiMentor.copyBtn}</span>
                  </button>
                </div>

                <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] text-xs sm:text-sm text-[#2C2723] leading-relaxed whitespace-pre-line font-serif">
                  {scriptResult.scriptContent}
                </div>

                {/* 5-Sense Anchors */}
                <div className="p-4 rounded-2xl bg-[#F4F0E8] border border-[#E5DDD2] space-y-2">
                  <span className="font-bold text-xs text-[#2C2723] block">
                    {t.aiMentor.sensoryAnchorsTitle}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#70685F]">
                    <div>
                      <span className="font-semibold text-[#4A433C]">{t.aiMentor.visualAnchor}: </span>
                      {scriptResult.sensoryAnchors?.visual}
                    </div>
                    <div>
                      <span className="font-semibold text-[#4A433C]">{t.aiMentor.auditoryAnchor}: </span>
                      {scriptResult.sensoryAnchors?.auditory}
                    </div>
                    <div>
                      <span className="font-semibold text-[#4A433C]">{t.aiMentor.tactileAnchor}: </span>
                      {scriptResult.sensoryAnchors?.tactile}
                    </div>
                    <div>
                      <span className="font-semibold text-[#4A433C]">{t.aiMentor.emotionAnchor}: </span>
                      {scriptResult.sensoryAnchors?.emotion}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-3 py-12">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] flex items-center justify-center mx-auto text-[#AFA497]">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-base text-[#2C2723]">
                  {language === "zh" ? "等待生成未来剧本" : "Awaiting Script Generation"}
                </h4>
                <p className="text-xs text-[#8C8276] max-w-sm mx-auto">
                  {language === "zh"
                    ? "输入梦想主题，AI 将为你撰写第一人称未来感恩日记，让潜意识浸润在终局体验中。"
                    : "Enter your dream scenario. The mentor will generate a vivid 1st-person sensory journal to saturate your subconscious."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODULE 3: LIMITING BELIEF REFRAME */}
      {activeTab === "reframe" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h3 className="font-serif font-bold text-lg text-[#2C2723]">
                {t.aiMentor.reframePromptTitle}
              </h3>
              <p className="text-xs text-[#8C8276] mt-1 leading-relaxed">
                {t.aiMentor.reframePromptDesc}
              </p>
            </div>

            <form onSubmit={handleReframe} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.aiMentor.limitingLabel}
                </label>
                <textarea
                  required
                  rows={4}
                  value={limitingThought}
                  onChange={(e) => setLimitingThought(e.target.value)}
                  placeholder={t.aiMentor.limitingPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs sm:text-sm text-[#2C2723] outline-none resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isReframing}
                className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-[#E6D5B8]" />
                <span>{isReframing ? t.aiMentor.reframeLoading : t.aiMentor.reframeBtn}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6 min-h-[400px]">
            {reframeResult ? (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#2C2723] flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-[#5B7B64]" />
                    <span>{t.aiMentor.empoweringTruthTitle}</span>
                  </h3>
                </div>

                <div className="p-6 rounded-2xl bg-[#EAF0EB] border border-[#BED1C1] text-sm sm:text-base text-[#2A442E] leading-relaxed font-serif">
                  “{reframeResult.empoweringTruth}”
                </div>

                <div className="p-5 rounded-2xl bg-[#F4F0E8] border border-[#E5DDD2] text-xs text-[#70685F] leading-relaxed">
                  <span className="font-bold text-[#2C2723] block mb-1">
                    {t.aiMentor.insightsTitle}
                  </span>
                  {reframeResult.insights}
                </div>

                <div className="flex items-center justify-end">
                  <button
                    onClick={() => handleCopy(reframeResult.empoweringTruth)}
                    className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-white border border-[#EAE3D9] hover:bg-[#FAF7F2] text-xs font-semibold text-[#3B4D3F] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.aiMentor.copyBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="my-auto text-center space-y-3 py-12">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] flex items-center justify-center mx-auto text-[#AFA497]">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-base text-[#2C2723]">
                  {language === "zh" ? "等待输入消极念头" : "Awaiting Limiting Thought"}
                </h4>
                <p className="text-xs text-[#8C8276] max-w-sm mx-auto">
                  {language === "zh"
                    ? "输入阻碍你的内在评判，AI 将从宇宙真理角度为你解构并注入赋能力量。"
                    : "Enter any self-doubt or scarcity belief. The AI mentor will transmute it into sovereign universal truth."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
