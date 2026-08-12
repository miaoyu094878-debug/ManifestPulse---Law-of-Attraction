import React, { useState, useEffect } from "react";
import {
  Layers,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  Calendar,
  Wand2,
  Flame,
  Clock,
  Sun,
  SunMedium,
  Moon,
  X,
  Volume2,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Intention369, ManifestationCategory } from "../types";
import { storage } from "../utils/storage";
import { soundEngine } from "../utils/audioSynthesizer";
import { CATEGORIES, getCategoryInfo } from "../data/categories";
import { useLanguage } from "../i18n/LanguageContext";

interface Method369Props {
  onOpenAIRefiner: (rawText: string) => void;
}

export const Method369: React.FC<Method369Props> = ({ onOpenAIRefiner }) => {
  const { language, t } = useLanguage();
  const [intentions, setIntentions] = useState<Intention369[]>(() => storage.get369Intentions());
  const [activeId, setActiveId] = useState<string>(() => intentions[0]?.id || "");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState("");
  const [newAffirmation, setNewAffirmation] = useState("");
  const [newCategory, setNewCategory] = useState<ManifestationCategory>("wealth");
  const [newDuration, setNewDuration] = useState(21);

  // Current date
  const todayKey = new Date().toISOString().split("T")[0];

  const currentIntention = intentions.find((i) => i.id === activeId) || intentions[0];

  // Current Day's log
  const currentLogs = currentIntention?.logs?.[todayKey] || {
    morning: [],
    afternoon: [],
    night: [],
  };

  const morningLines = currentLogs.morning || [];
  const afternoonLines = currentLogs.afternoon || [];
  const nightLines = currentLogs.night || [];

  const isMorningComplete = morningLines.filter((l) => l && l.trim()).length >= 3;
  const isAfternoonComplete = afternoonLines.filter((l) => l && l.trim()).length >= 6;
  const isNightComplete = nightLines.filter((l) => l && l.trim()).length >= 9;
  const isDayFullyComplete = isMorningComplete && isAfternoonComplete && isNightComplete;

  const totalLinesWrittenToday =
    morningLines.filter((l) => l && l.trim()).length +
    afternoonLines.filter((l) => l && l.trim()).length +
    nightLines.filter((l) => l && l.trim()).length;

  const handleCreateIntention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAffirmation.trim()) return;

    const newInt: Intention369 = {
      id: `369_${Date.now()}`,
      title: newTitle.trim(),
      affirmation: newAffirmation.trim(),
      category: newCategory,
      createdAt: todayKey,
      targetDays: newDuration,
      logs: {
        [todayKey]: {
          morning: [],
          afternoon: [],
          night: [],
        },
      },
    };

    const updated = [newInt, ...intentions];
    setIntentions(updated);
    storage.save369Intentions(updated);
    setActiveId(newInt.id);
    setShowCreateModal(false);
    setNewTitle("");
    setNewAffirmation("");

    soundEngine.playSacredChime();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handleDeleteIntention = (id: string) => {
    if (window.confirm(t.method369.deleteConfirm)) {
      const updated = intentions.filter((i) => i.id !== id);
      setIntentions(updated);
      storage.save369Intentions(updated);
      if (activeId === id && updated.length > 0) {
        setActiveId(updated[0].id);
      }
    }
  };

  const handleUpdateLine = (
    phase: "morning" | "afternoon" | "night",
    index: number,
    value: string
  ) => {
    if (!currentIntention) return;

    const existingLogs = currentIntention.logs || {};
    const todayLog = existingLogs[todayKey] || { morning: [], afternoon: [], night: [] };

    const phaseArr = [...(todayLog[phase] || [])];
    phaseArr[index] = value;

    const updatedLog = {
      ...todayLog,
      [phase]: phaseArr,
    };

    const updatedIntention: Intention369 = {
      ...currentIntention,
      logs: {
        ...existingLogs,
        [todayKey]: updatedLog,
      },
    };

    const updatedList = intentions.map((i) =>
      i.id === currentIntention.id ? updatedIntention : i
    );

    setIntentions(updatedList);
    storage.save369Intentions(updatedList);
  };

  const handleQuickFill = (phase: "morning" | "afternoon" | "night", index: number) => {
    if (!currentIntention) return;
    handleUpdateLine(phase, index, currentIntention.affirmation);
    soundEngine.playSacredChime();
  };

  const handleTriggerCelebration = () => {
    soundEngine.playSacredChime();
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
  };

  const categoryInfo = currentIntention
    ? getCategoryInfo(currentIntention.category, language)
    : getCategoryInfo("wealth", language);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-10 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F8EFE4] text-[#A66E2E] border border-[#ECD9C3] text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>{t.method369.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C2723] tracking-tight">
            {t.method369.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#70685F] mt-3 leading-relaxed">
            {t.method369.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2 py-2.5 px-5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.method369.newIntentionBtn}</span>
            </button>

            <button
              onClick={() => onOpenAIRefiner(currentIntention?.affirmation || "")}
              className="flex items-center space-x-2 py-2.5 px-4 rounded-2xl bg-[#F7F4EF] hover:bg-[#EFE9E0] border border-[#E2DBD0] text-[#4A433C] text-xs sm:text-sm font-medium transition-all cursor-pointer"
            >
              <Wand2 className="w-4 h-4 text-[#A66E2E]" />
              <span>{t.method369.aiRefineBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Intention Selector Tabs if multiple */}
      {intentions.length > 1 && (
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {intentions.map((item) => {
            const isSelected = item.id === activeId;
            const cat = getCategoryInfo(item.category, language);
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs font-medium transition-all shrink-0 cursor-pointer border ${
                  isSelected
                    ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                    : "bg-white text-[#70685F] border-[#EAE3D9] hover:bg-[#F5F0E8]"
                }`}
              >
                <span>{item.title}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? "bg-white/20 text-white" : "bg-[#F0EBE1] text-[#70685F]"}`}>
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {currentIntention ? (
        <div className="space-y-6">
          {/* Active Intention Card */}
          <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EAE3D9]">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A66E2E]">
                    {categoryInfo.name}
                  </span>
                  <span className="text-xs text-[#8C8276]">·</span>
                  <span className="text-xs text-[#8C8276]">
                    {t.method369.targetDays}: {currentIntention.targetDays} {t.method369.days}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2C2723] mt-1">
                  {currentIntention.title}
                </h3>
              </div>

              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-xs text-[#8C8276]">{t.method369.todayProgress}</div>
                  <div className="text-sm font-bold text-[#3B4D3F]">
                    {totalLinesWrittenToday} / 18 {language === "zh" ? "遍" : "lines"}
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteIntention(currentIntention.id)}
                  className="p-2 rounded-xl text-[#AFA497] hover:text-[#9C5340] hover:bg-[#FDF2F0] transition-colors cursor-pointer"
                  title="Archive"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Core Present-Tense Affirmation Banner */}
            <div className="mt-6 p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] relative group">
              <div className="text-[11px] font-semibold text-[#8C8276] uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>{t.method369.affirmationLabel}</span>
                <button
                  onClick={() => soundEngine.playSacredChime()}
                  className="text-[#A66E2E] hover:text-[#80511D] flex items-center space-x-1 text-xs cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>528Hz Chime</span>
                </button>
              </div>
              <p className="font-serif text-base sm:text-lg text-[#2C2723] italic leading-relaxed">
                “{currentIntention.affirmation}”
              </p>
            </div>
          </div>

          {/* 3-6-9 Writing Resonance Engine (Morning 3x, Afternoon 6x, Night 9x) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Morning Phase 3x */}
            <div className={`rounded-3xl border p-6 transition-all duration-200 shadow-xs ${isMorningComplete ? "bg-[#FDFBF7] border-[#ECD9C3]" : "bg-white border-[#EAE3D9]"}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-xl bg-[#F8EFE4] text-[#A66E2E] border border-[#ECD9C3]">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#2C2723]">
                      {t.method369.morningStep}
                    </h4>
                    <span className="text-[10px] text-[#8C8276]">
                      {morningLines.filter((l) => l && l.trim()).length}/3
                    </span>
                  </div>
                </div>
                {isMorningComplete && (
                  <CheckCircle2 className="w-5 h-5 text-[#5B7B64]" />
                )}
              </div>
              <p className="text-[11px] text-[#70685F] mb-4 leading-relaxed">
                {t.method369.morningDesc}
              </p>

              <div className="space-y-3">
                {[0, 1, 2].map((idx) => {
                  const val = morningLines[idx] || "";
                  return (
                    <div key={idx} className="relative">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono text-[#AFA497] w-4">{idx + 1}</span>
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => handleUpdateLine("morning", idx, e.target.value)}
                          placeholder={t.method369.writePlaceholder}
                          className="flex-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs text-[#2C2723] transition-all outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleQuickFill("morning", idx)}
                          className="p-1.5 rounded-lg bg-white border border-[#EAE3D9] text-[#8C8276] hover:text-[#3B4D3F] text-[10px] shrink-0 cursor-pointer"
                          title={t.method369.autoFillPrompt}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Afternoon Phase 6x */}
            <div className={`rounded-3xl border p-6 transition-all duration-200 shadow-xs ${isAfternoonComplete ? "bg-[#FDFBF7] border-[#EBCFC7]" : "bg-white border-[#EAE3D9]"}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-xl bg-[#F8ECE8] text-[#9C5340] border border-[#EBCFC7]">
                    <SunMedium className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#2C2723]">
                      {t.method369.afternoonStep}
                    </h4>
                    <span className="text-[10px] text-[#8C8276]">
                      {afternoonLines.filter((l) => l && l.trim()).length}/6
                    </span>
                  </div>
                </div>
                {isAfternoonComplete && (
                  <CheckCircle2 className="w-5 h-5 text-[#5B7B64]" />
                )}
              </div>
              <p className="text-[11px] text-[#70685F] mb-4 leading-relaxed">
                {t.method369.afternoonDesc}
              </p>

              <div className="space-y-3">
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const val = afternoonLines[idx] || "";
                  return (
                    <div key={idx} className="relative">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono text-[#AFA497] w-4">{idx + 1}</span>
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => handleUpdateLine("afternoon", idx, e.target.value)}
                          placeholder={t.method369.writePlaceholder}
                          className="flex-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs text-[#2C2723] transition-all outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleQuickFill("afternoon", idx)}
                          className="p-1.5 rounded-lg bg-white border border-[#EAE3D9] text-[#8C8276] hover:text-[#3B4D3F] text-[10px] shrink-0 cursor-pointer"
                          title={t.method369.autoFillPrompt}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Night Phase 9x */}
            <div className={`rounded-3xl border p-6 transition-all duration-200 shadow-xs ${isNightComplete ? "bg-[#FDFBF7] border-[#D2DFD5]" : "bg-white border-[#EAE3D9]"}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-xl bg-[#EDF2EE] text-[#4F6456] border border-[#D2DFD5]">
                    <Moon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#2C2723]">
                      {t.method369.nightStep}
                    </h4>
                    <span className="text-[10px] text-[#8C8276]">
                      {nightLines.filter((l) => l && l.trim()).length}/9
                    </span>
                  </div>
                </div>
                {isNightComplete && (
                  <CheckCircle2 className="w-5 h-5 text-[#5B7B64]" />
                )}
              </div>
              <p className="text-[11px] text-[#70685F] mb-4 leading-relaxed">
                {t.method369.nightDesc}
              </p>

              <div className="space-y-3">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
                  const val = nightLines[idx] || "";
                  return (
                    <div key={idx} className="relative">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono text-[#AFA497] w-4">{idx + 1}</span>
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => handleUpdateLine("night", idx, e.target.value)}
                          placeholder={t.method369.writePlaceholder}
                          className="flex-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs text-[#2C2723] transition-all outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleQuickFill("night", idx)}
                          className="p-1.5 rounded-lg bg-white border border-[#EAE3D9] text-[#8C8276] hover:text-[#3B4D3F] text-[10px] shrink-0 cursor-pointer"
                          title={t.method369.autoFillPrompt}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Completion Celebration Ribbon */}
          {isDayFullyComplete && (
            <div className="p-6 rounded-3xl bg-[#EAF0EB] border border-[#BED1C1] text-center space-y-3 shadow-xs">
              <div className="inline-flex p-3 rounded-full bg-[#5B7B64] text-white">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-[#2A442E]">
                {t.method369.completedBadge}
              </h4>
              <p className="text-xs text-[#4F6456] max-w-md mx-auto">
                {t.method369.congratsCelebration}
              </p>
              <button
                onClick={handleTriggerCelebration}
                className="py-2 px-6 rounded-xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                ✨ Amplify Energy Wave
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-3xl border border-[#EAE3D9] space-y-4">
          <p className="text-sm text-[#70685F]">{t.dashboard.no369Set}</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="py-2.5 px-6 rounded-2xl bg-[#3B4D3F] text-white text-sm font-semibold cursor-pointer"
          >
            {t.method369.newIntentionBtn}
          </button>
        </div>
      )}

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2723]/30 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#FAF7F2] border border-[#E5DDD2] rounded-3xl p-6 sm:p-8 shadow-xl text-[#2C2723] relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EAE3D9]">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#2C2723]">
                  {t.method369.modalTitle}
                </h3>
                <p className="text-xs text-[#8C8276] mt-0.5">{t.method369.modalSubtitle}</p>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-[#9E9387] hover:text-[#2C2723] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateIntention} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.method369.intentionTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={t.method369.intentionTitlePlaceholder}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E5DDD2] focus:border-[#3B4D3F] text-xs sm:text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.method369.affirmationLabel}
                </label>
                <textarea
                  required
                  rows={3}
                  value={newAffirmation}
                  onChange={(e) => setNewAffirmation(e.target.value)}
                  placeholder={t.method369.affirmationPlaceholder}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E5DDD2] focus:border-[#3B4D3F] text-xs sm:text-sm outline-none resize-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                    {t.method369.categoryLabel}
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ManifestationCategory)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-white border border-[#E5DDD2] text-xs text-[#4A433C] outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {language === "zh" ? c.name : c.enName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                    {t.method369.durationLabel}
                  </label>
                  <select
                    value={newDuration}
                    onChange={(e) => setNewDuration(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-2xl bg-white border border-[#E5DDD2] text-xs text-[#4A433C] outline-none"
                  >
                    <option value={7}>7 {t.method369.days}</option>
                    <option value={21}>21 {t.method369.days} (Neural Rewiring)</option>
                    <option value={33}>33 {t.method369.days} (Master Frequency)</option>
                    <option value={45}>45 {t.method369.days} (Total Quantum Shift)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-2xl text-xs font-medium text-[#70685F] hover:bg-[#EFE9E0] transition-colors cursor-pointer"
                >
                  {t.method369.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
                >
                  {t.method369.createBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
