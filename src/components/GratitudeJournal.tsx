import React, { useState } from "react";
import {
  BookHeart,
  Sparkles,
  Plus,
  Heart,
  Calendar,
  Zap,
  Award,
  Trash2,
  Smile,
  X,
  Volume2,
} from "lucide-react";
import confetti from "canvas-confetti";
import { GratitudeEntry, SynchronicityEntry, ManifestedItem, ManifestationCategory } from "../types";
import { storage } from "../utils/storage";
import { soundEngine } from "../utils/audioSynthesizer";
import { CATEGORIES, getCategoryInfo } from "../data/categories";
import { useLanguage } from "../i18n/LanguageContext";

export const GratitudeJournal: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<"gratitude" | "sync" | "hall">("gratitude");

  // Gratitude state
  const [gratitudes, setGratitudes] = useState<GratitudeEntry[]>(() => storage.getGratitudes());
  const [gratitude1, setGratitude1] = useState("");
  const [gratitude2, setGratitude2] = useState("");
  const [gratitude3, setGratitude3] = useState("");
  const [vibrationScore, setVibrationScore] = useState<number>(9);

  // Synchronicity state
  const [synchronicities, setSynchronicities] = useState<SynchronicityEntry[]>(() => storage.getSynchronicities());
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [newSyncTitle, setNewSyncTitle] = useState("");
  const [newSyncDesc, setNewSyncDesc] = useState("");
  const [newAngelNumber, setNewAngelNumber] = useState("111");
  const [newSyncCategory, setNewSyncCategory] = useState<ManifestationCategory>("wealth");

  // Hall of Fame state
  const [manifestedList, setManifestedList] = useState<ManifestedItem[]>(() => storage.getManifestedItems());
  const [showHallModal, setShowHallModal] = useState(false);
  const [newMiracleTitle, setNewMiracleTitle] = useState("");
  const [newMiracleStory, setNewMiracleStory] = useState("");
  const [newGratitudeMsg, setNewGratitudeMsg] = useState("");
  const [newMiracleCategory, setNewMiracleCategory] = useState<ManifestationCategory>("wealth");
  const [newMiracleDate, setNewMiracleDate] = useState(new Date().toISOString().split("T")[0]);

  const todayKey = new Date().toISOString().split("T")[0];

  const handleSaveGratitude = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gratitude1.trim() && !gratitude2.trim() && !gratitude3.trim()) return;

    const items = [gratitude1.trim(), gratitude2.trim(), gratitude3.trim()].filter(Boolean);

    const newEntry: GratitudeEntry = {
      id: `grat_${Date.now()}`,
      date: todayKey,
      items,
      vibrationScore,
    };

    const updated = [newEntry, ...gratitudes.filter((g) => g.date !== todayKey)];
    setGratitudes(updated);
    storage.saveGratitudes(updated);

    soundEngine.playSacredChime();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handleSaveSync = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSyncTitle.trim()) return;

    const newSync: SynchronicityEntry = {
      id: `sync_${Date.now()}`,
      date: todayKey,
      title: newSyncTitle.trim(),
      description: newSyncDesc.trim(),
      angelNumber: newAngelNumber,
      category: newSyncCategory,
    };

    const updated = [newSync, ...synchronicities];
    setSynchronicities(updated);
    storage.saveSynchronicities(updated);
    setShowSyncModal(false);
    setNewSyncTitle("");
    setNewSyncDesc("");

    soundEngine.playSacredChime();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handleSaveMiracle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMiracleTitle.trim()) return;

    const newMiracle: ManifestedItem = {
      id: `miracle_${Date.now()}`,
      title: newMiracleTitle.trim(),
      originalDesireDate: todayKey,
      manifestedDate: newMiracleDate,
      category: newMiracleCategory,
      story: newMiracleStory.trim(),
      gratitudeMessage: newGratitudeMsg.trim(),
    };

    const updated = [newMiracle, ...manifestedList];
    setManifestedList(updated);
    storage.saveManifestedItems(updated);
    setShowHallModal(false);
    setNewMiracleTitle("");
    setNewMiracleStory("");
    setNewGratitudeMsg("");

    soundEngine.playSacredChime();
    confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-10 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF0E6] text-[#A66E2E] border border-[#ECD9C3] text-xs font-semibold mb-3">
            <BookHeart className="w-3.5 h-3.5" />
            <span>{t.journal.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C2723] tracking-tight">
            {t.journal.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#70685F] mt-3 leading-relaxed">
            {t.journal.subtitle}
          </p>

          <div className="flex items-center space-x-2 mt-6 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setActiveSubTab("gratitude")}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeSubTab === "gratitude"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              {t.journal.tabGratitude}
            </button>
            <button
              onClick={() => setActiveSubTab("sync")}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeSubTab === "sync"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              {t.journal.tabSynchronicity}
            </button>
            <button
              onClick={() => setActiveSubTab("hall")}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                activeSubTab === "hall"
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-[#FAF7F2] text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
              }`}
            >
              {t.journal.tabHallOfFame}
            </button>
          </div>
        </div>
      </div>

      {/* SUB TAB 1: DAILY 3 GRATITUDES */}
      {activeSubTab === "gratitude" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h3 className="font-serif font-bold text-lg text-[#2C2723]">
                {t.journal.todayGratitudeTitle}
              </h3>
              <p className="text-xs text-[#8C8276] mt-1">
                {t.journal.gratitudeDesc}
              </p>
            </div>

            <form onSubmit={handleSaveGratitude} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.gratitude1}
                </label>
                <textarea
                  rows={2}
                  value={gratitude1}
                  onChange={(e) => setGratitude1(e.target.value)}
                  placeholder="I am so grateful for..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs sm:text-sm text-[#2C2723] outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.gratitude2}
                </label>
                <textarea
                  rows={2}
                  value={gratitude2}
                  onChange={(e) => setGratitude2(e.target.value)}
                  placeholder="I am deeply thankful for..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs sm:text-sm text-[#2C2723] outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.gratitude3}
                </label>
                <textarea
                  rows={2}
                  value={gratitude3}
                  onChange={(e) => setGratitude3(e.target.value)}
                  placeholder="I celebrate the grace of..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] focus:border-[#3B4D3F] focus:bg-white text-xs sm:text-sm text-[#2C2723] outline-none resize-none"
                />
              </div>

              {/* Vibration Score Slider */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#4A433C] mb-2">
                  <span>{t.journal.vibrationScoreLabel}</span>
                  <span className="font-bold text-[#A66E2E]">{vibrationScore} / 10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={vibrationScore}
                  onChange={(e) => setVibrationScore(Number(e.target.value))}
                  className="w-full accent-[#3B4D3F] cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#E6D5B8]" />
                <span>{t.journal.saveGratitudeBtn}</span>
              </button>
            </form>
          </div>

          {/* Past Gratitudes */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-8 shadow-xs space-y-6">
            <h3 className="font-serif font-bold text-lg text-[#2C2723]">
              {t.journal.gratitudeHistoryTitle}
            </h3>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
              {gratitudes.map((entry) => (
                <div
                  key={entry.id}
                  className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs text-[#8C8276]">
                    <span>{entry.date}</span>
                    <span className="font-bold text-[#A66E2E]">
                      Coherence: {entry.vibrationScore}/10
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs text-[#2C2723] leading-relaxed list-disc list-inside">
                    {entry.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB TAB 2: ANGEL NUMBERS & SYNCHRONICITIES */}
      {activeSubTab === "sync" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-xl text-[#2C2723]">
                {t.journal.syncTitle}
              </h3>
              <p className="text-xs text-[#8C8276] mt-1">
                {t.journal.syncSubtitle}
              </p>
            </div>

            <button
              onClick={() => setShowSyncModal(true)}
              className="flex items-center space-x-2 py-2.5 px-5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{t.journal.logSyncBtn}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {synchronicities.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-3xl bg-white border border-[#EAE3D9] space-y-3 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-mono font-bold text-[#A66E2E] bg-[#F8EFE4] px-2.5 py-0.5 rounded-full border border-[#ECD9C3]">
                      {item.angelNumber || "🌟"}
                    </span>
                    <span className="text-[11px] text-[#8C8276]">{item.date}</span>
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#2C2723]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#70685F] mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 3: MANIFESTATION HALL OF FAME */}
      {activeSubTab === "hall" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-xl text-[#2C2723]">
                {t.journal.hallTitle}
              </h3>
              <p className="text-xs text-[#8C8276] mt-1">
                {t.journal.hallSubtitle}
              </p>
            </div>

            <button
              onClick={() => setShowHallModal(true)}
              className="flex items-center space-x-2 py-2.5 px-5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{t.journal.logMiracleBtn}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {manifestedList.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-8 rounded-3xl bg-white border border-[#BED1C1] space-y-4 shadow-xs relative overflow-hidden"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#EAE3D9]">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-[#5B7B64] uppercase tracking-wider">
                      ✨ Manifested Miracle
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#8C8276]">{item.manifestedDate}</span>
                </div>

                <h4 className="font-serif font-bold text-lg sm:text-xl text-[#2C2723]">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-[#4A433C] leading-relaxed font-serif italic">
                  “{item.story}”
                </p>

                {item.gratitudeMessage && (
                  <div className="p-4 rounded-2xl bg-[#F2F5F2] border border-[#D8E2DA] text-xs text-[#3B5448]">
                    <span className="font-semibold block mb-0.5">Gratitude to Cosmos:</span>
                    {item.gratitudeMessage}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sync Modal */}
      {showSyncModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2723]/30 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#FAF7F2] border border-[#E5DDD2] rounded-3xl p-6 sm:p-8 shadow-xl text-[#2C2723] relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EAE3D9]">
              <h3 className="font-serif text-xl font-bold text-[#2C2723]">
                {t.journal.logSyncBtn}
              </h3>
              <button
                onClick={() => setShowSyncModal(false)}
                className="text-[#9E9387] hover:text-[#2C2723] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSync} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.angelNumberLabel}
                </label>
                <input
                  type="text"
                  required
                  value={newAngelNumber}
                  onChange={(e) => setNewAngelNumber(e.target.value)}
                  placeholder="e.g. 111, 222, 333, 444, 555, 777, 888, 999, 11:11"
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.syncEventTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={newSyncTitle}
                  onChange={(e) => setNewSyncTitle(e.target.value)}
                  placeholder={t.journal.syncEventPlaceholder}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.syncDescLabel}
                </label>
                <textarea
                  rows={3}
                  value={newSyncDesc}
                  onChange={(e) => setNewSyncDesc(e.target.value)}
                  placeholder={t.journal.syncDescPlaceholder}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs outline-none resize-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowSyncModal(false)}
                  className="px-4 py-2 rounded-2xl text-xs text-[#70685F] cursor-pointer"
                >
                  {t.method369.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs shadow-xs cursor-pointer"
                >
                  {t.journal.saveSyncBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Hall Modal */}
      {showHallModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2723]/30 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#FAF7F2] border border-[#E5DDD2] rounded-3xl p-6 sm:p-8 shadow-xl text-[#2C2723] relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EAE3D9]">
              <h3 className="font-serif text-xl font-bold text-[#2C2723]">
                {t.journal.logMiracleBtn}
              </h3>
              <button
                onClick={() => setShowHallModal(false)}
                className="text-[#9E9387] hover:text-[#2C2723] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMiracle} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.miracleTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={newMiracleTitle}
                  onChange={(e) => setNewMiracleTitle(e.target.value)}
                  placeholder={t.journal.miracleTitlePlaceholder}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.manifestedDateLabel}
                </label>
                <input
                  type="date"
                  required
                  value={newMiracleDate}
                  onChange={(e) => setNewMiracleDate(e.target.value)}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.miracleStoryLabel}
                </label>
                <textarea
                  rows={3}
                  required
                  value={newMiracleStory}
                  onChange={(e) => setNewMiracleStory(e.target.value)}
                  placeholder={t.journal.miracleStoryPlaceholder}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.journal.gratitudeMessageLabel}
                </label>
                <textarea
                  rows={2}
                  value={newGratitudeMsg}
                  onChange={(e) => setNewGratitudeMsg(e.target.value)}
                  placeholder={t.journal.gratitudeMessagePlaceholder}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs outline-none resize-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowHallModal(false)}
                  className="px-4 py-2 rounded-2xl text-xs text-[#70685F] cursor-pointer"
                >
                  {t.method369.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs shadow-xs cursor-pointer"
                >
                  {t.journal.saveMiracleBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
