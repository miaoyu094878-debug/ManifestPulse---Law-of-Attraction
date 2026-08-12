import React, { useState } from "react";
import {
  ScrollText,
  Sparkles,
  Plus,
  CheckCircle2,
  Calendar,
  Award,
  Stamp,
  X,
  Volume2,
  HelpCircle,
  FileCheck,
} from "lucide-react";
import confetti from "canvas-confetti";
import { Contract55x5, ManifestationCategory } from "../types";
import { storage } from "../utils/storage";
import { soundEngine } from "../utils/audioSynthesizer";
import { CATEGORIES } from "../data/categories";
import { useLanguage } from "../i18n/LanguageContext";

export const Method55x5: React.FC = () => {
  const { language, t } = useLanguage();
  const [contracts, setContracts] = useState<Contract55x5[]>(() => storage.get55x5Contracts());
  const [activeContractId, setActiveContractId] = useState<string>(() => contracts[0]?.id || "");
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [showNewModal, setShowNewModal] = useState(false);

  // Form State
  const [newAffirmation, setNewAffirmation] = useState("");
  const [newCategory, setNewCategory] = useState<ManifestationCategory>("wealth");

  const todayKey = new Date().toISOString().split("T")[0];
  const activeContract = contracts.find((c) => c.id === activeContractId) || contracts[0];

  const currentDayLog = activeContract?.dailyLogs?.[selectedDay] || {
    date: todayKey,
    lines: [],
    completed: false,
    reflection: "",
  };

  const linesWritten = (currentDayLog.lines || []).filter((l) => l && l.trim()).length;
  const isDayCompleted = linesWritten >= 55;

  const handleCreateContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAffirmation.trim()) return;

    const newContract: Contract55x5 = {
      id: `55x5_${Date.now()}`,
      affirmation: newAffirmation.trim(),
      category: newCategory,
      startDate: todayKey,
      targetDays: 5,
      dailyLogs: {
        1: {
          date: todayKey,
          lines: [],
          completed: false,
          reflection: "",
        },
      },
    };

    const updated = [newContract, ...contracts];
    setContracts(updated);
    storage.save55x5Contracts(updated);
    setActiveContractId(newContract.id);
    setSelectedDay(1);
    setShowNewModal(false);
    setNewAffirmation("");

    soundEngine.playSacredChime();
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
  };

  const handleUpdateLine = (index: number, val: string) => {
    if (!activeContract) return;

    const currentLogs = activeContract.dailyLogs || {};
    const dayData = currentLogs[selectedDay] || {
      date: todayKey,
      lines: [],
      completed: false,
      reflection: "",
    };

    const newLines = [...(dayData.lines || [])];
    newLines[index] = val;

    const updatedDay = {
      ...dayData,
      lines: newLines,
      completed: newLines.filter((l) => l && l.trim()).length >= 55,
    };

    const updatedContract = {
      ...activeContract,
      dailyLogs: {
        ...currentLogs,
        [selectedDay]: updatedDay,
      },
    };

    const updatedList = contracts.map((c) =>
      c.id === activeContract.id ? updatedContract : c
    );

    setContracts(updatedList);
    storage.save55x5Contracts(updatedList);
  };

  const handleWriteNextLine = () => {
    if (!activeContract) return;
    const currentLogs = activeContract.dailyLogs || {};
    const dayData = currentLogs[selectedDay] || {
      date: todayKey,
      lines: [],
      completed: false,
      reflection: "",
    };

    const currentLen = (dayData.lines || []).filter((l) => l && l.trim()).length;
    if (currentLen >= 55) return;

    handleUpdateLine(currentLen, activeContract.affirmation);
    soundEngine.playSacredChime();

    if (currentLen + 1 === 55) {
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleSaveReflection = (reflection: string) => {
    if (!activeContract) return;
    const currentLogs = activeContract.dailyLogs || {};
    const dayData = currentLogs[selectedDay] || {
      date: todayKey,
      lines: [],
      completed: false,
      reflection: "",
    };

    const updatedContract = {
      ...activeContract,
      dailyLogs: {
        ...currentLogs,
        [selectedDay]: {
          ...dayData,
          reflection,
        },
      },
    };

    const updatedList = contracts.map((c) =>
      c.id === activeContract.id ? updatedContract : c
    );

    setContracts(updatedList);
    storage.save55x5Contracts(updatedList);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-10 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2F5F2] text-[#3B5448] border border-[#D8E2DA] text-xs font-semibold mb-3">
            <ScrollText className="w-3.5 h-3.5" />
            <span>{t.method55x5.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C2723] tracking-tight">
            {t.method55x5.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#70685F] mt-3 leading-relaxed">
            {t.method55x5.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setShowNewModal(true)}
              className="flex items-center space-x-2 py-2.5 px-5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.method55x5.newContractBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {activeContract ? (
        <div className="space-y-6">
          {/* Active Contract Declaration */}
          <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#EAE3D9]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#3B5448]">
                  {language === "zh" ? "55×5 潜意识契约" : "55×5 Subconscious Quantum Contract"}
                </span>
                <p className="font-serif text-lg sm:text-xl font-bold text-[#2C2723] mt-1 leading-relaxed">
                  “{activeContract.affirmation}”
                </p>
              </div>

              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-2xl bg-[#F4F0E8] border border-[#E5DDD2] text-xs text-[#70685F] shrink-0">
                <Stamp className="w-4 h-4 text-[#A66E2E]" />
                <span>{t.method55x5.sealBadge}</span>
              </div>
            </div>

            {/* Day 1 to 5 Navigation Tabs */}
            <div className="grid grid-cols-5 gap-2 sm:gap-3 mt-6">
              {[1, 2, 3, 4, 5].map((dayNum) => {
                const dayLog = activeContract.dailyLogs?.[dayNum];
                const count = (dayLog?.lines || []).filter((l) => l && l.trim()).length;
                const isSelected = selectedDay === dayNum;
                const isComplete = count >= 55;

                return (
                  <button
                    key={dayNum}
                    onClick={() => setSelectedDay(dayNum)}
                    className={`p-3 sm:p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                        : isComplete
                        ? "bg-[#EDF2EE] text-[#4F6456] border-[#D2DFD5]"
                        : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
                    }`}
                  >
                    <div className="text-[10px] sm:text-xs opacity-75">
                      {t.method55x5.dayTab} {dayNum}
                    </div>
                    <div className="text-xs sm:text-sm font-bold mt-0.5">
                      {count}/55
                    </div>
                    {isComplete && (
                      <CheckCircle2 className={`w-3.5 h-3.5 mx-auto mt-1 ${isSelected ? "text-white" : "text-[#5B7B64]"}`} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 55-Line Concentrated Kinetic Writing Section */}
          <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#EAE3D9]">
              <div>
                <h3 className="font-serif font-bold text-lg text-[#2C2723]">
                  {t.method55x5.dayTab} {selectedDay} {language === "zh" ? "天 · 55遍专注书写" : "· 55 Consecutive Affirmations"}
                </h3>
                <p className="text-xs text-[#8C8276]">
                  {t.method55x5.progressText}: {linesWritten} / 55 {t.method55x5.linesWritten}
                </p>
              </div>

              <button
                type="button"
                onClick={handleWriteNextLine}
                disabled={linesWritten >= 55}
                className={`flex items-center space-x-2 py-2 px-5 rounded-2xl text-xs font-semibold shadow-xs transition-all cursor-pointer ${
                  linesWritten >= 55
                    ? "bg-[#EDF2EE] text-[#4F6456] border border-[#D2DFD5] cursor-not-allowed"
                    : "bg-[#3B4D3F] hover:bg-[#2D3B30] text-white"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E6D5B8]" />
                <span>{linesWritten >= 55 ? "Day 55 Lines Completed" : t.method55x5.batchFillBtn}</span>
              </button>
            </div>

            {/* 55 Lines Grid Display */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
              {Array.from({ length: 55 }).map((_, idx) => {
                const val = currentDayLog.lines?.[idx] || "";
                return (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="text-[11px] font-mono text-[#AFA497] w-6 text-right shrink-0">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => handleUpdateLine(idx, e.target.value)}
                      placeholder={`${idx + 1}. Write with unwavering conviction...`}
                      className={`flex-1 px-3 py-1.5 rounded-xl border text-xs text-[#2C2723] outline-none transition-all ${
                        val.trim()
                          ? "bg-[#FAF7F2] border-[#EAE3D9] focus:border-[#3B4D3F]"
                          : "bg-white border-[#EAE3D9] focus:border-[#3B4D3F]"
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Daily Reflection */}
            <div className="pt-4 border-t border-[#EAE3D9] space-y-2">
              <label className="block text-xs font-semibold text-[#4A433C]">
                {t.method55x5.dailyReflectionLabel}
              </label>
              <textarea
                rows={2}
                value={currentDayLog.reflection || ""}
                onChange={(e) => handleSaveReflection(e.target.value)}
                placeholder={t.method55x5.reflectionPlaceholder}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] text-xs text-[#2C2723] outline-none resize-none leading-relaxed"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* New Contract Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2723]/30 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#FAF7F2] border border-[#E5DDD2] rounded-3xl p-6 sm:p-8 shadow-xl text-[#2C2723] relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EAE3D9]">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#2C2723]">
                  {t.method55x5.modalTitle}
                </h3>
                <p className="text-xs text-[#8C8276] mt-0.5">{t.method55x5.modalDesc}</p>
              </div>
              <button
                onClick={() => setShowNewModal(false)}
                className="text-[#9E9387] hover:text-[#2C2723] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateContract} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1.5">
                  {t.method55x5.affirmationLabel}
                </label>
                <textarea
                  required
                  rows={3}
                  value={newAffirmation}
                  onChange={(e) => setNewAffirmation(e.target.value)}
                  placeholder={t.method55x5.affirmationPlaceholder}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#E5DDD2] focus:border-[#3B4D3F] text-xs sm:text-sm outline-none resize-none leading-relaxed"
                />
              </div>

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

              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 rounded-2xl text-xs font-medium text-[#70685F] hover:bg-[#EFE9E0] transition-colors cursor-pointer"
                >
                  {t.method369.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
                >
                  {t.method55x5.startContractBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
