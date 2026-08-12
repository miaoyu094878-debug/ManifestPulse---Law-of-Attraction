import React, { useState, useEffect } from "react";
import {
  Compass,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Calendar,
  Heart,
  Layers,
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import confetti from "canvas-confetti";
import { VisionCard, ManifestationCategory } from "../types";
import { storage } from "../utils/storage";
import { soundEngine } from "../utils/audioSynthesizer";
import { CATEGORIES, getCategoryInfo } from "../data/categories";
import { VISION_PRESET_IMAGES, getPresetVision } from "../data/visionPresets";
import { useLanguage } from "../i18n/LanguageContext";

export const VisionBoard: React.FC = () => {
  const { language, t } = useLanguage();
  const [cards, setCards] = useState<VisionCard[]>(() => storage.getVisionCards());
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  // Modal & Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<ManifestationCategory>("wealth");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newAffirmation, setNewAffirmation] = useState("");
  const [newFeelings, setNewFeelings] = useState<string[]>([]);
  const [currentFeelingInput, setCurrentFeelingInput] = useState("");
  const [newTargetDate, setNewTargetDate] = useState("");

  // Fullscreen Cinema Mode
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [cinemaIndex, setCinemaIndex] = useState(0);
  const [isCinemaAutoPlay, setIsCinemaAutoPlay] = useState(true);

  const filteredCards = cards.filter((c) => {
    if (filterCategory !== "all" && c.category !== filterCategory) return false;
    if (filterStatus !== "all" && c.status !== filterStatus) return false;
    return true;
  });

  // Cinema auto-advance
  useEffect(() => {
    if (!isCinemaMode || !isCinemaAutoPlay || filteredCards.length === 0) return;
    const interval = setInterval(() => {
      setCinemaIndex((prev) => (prev + 1) % filteredCards.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isCinemaMode, isCinemaAutoPlay, filteredCards.length]);

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newImageUrl.trim()) return;

    const newCard: VisionCard = {
      id: `vision_${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      imageUrl: newImageUrl.trim(),
      affirmation: newAffirmation.trim() || newTitle.trim(),
      feelings: newFeelings.length > 0 ? newFeelings : [language === "zh" ? "由衷感激" : "Profound Gratitude", language === "zh" ? "丰盛喜悦" : "Joyful Abundance"],
      targetDate: newTargetDate || undefined,
      status: "aligned",
      createdAt: new Date().toISOString().split("T")[0],
    };

    const updated = [newCard, ...cards];
    setCards(updated);
    storage.saveVisionCards(updated);
    setShowAddModal(false);

    // Reset
    setNewTitle("");
    setNewImageUrl("");
    setNewAffirmation("");
    setNewFeelings([]);
    setNewTargetDate("");

    soundEngine.playSacredChime();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handleSelectPreset = (preset: (typeof VISION_PRESET_IMAGES)[0]) => {
    const p = getPresetVision(preset, language);
    setNewTitle(p.title);
    setNewCategory(p.category);
    setNewImageUrl(p.url);
    setNewAffirmation(p.suggestedAffirmation);
    setNewFeelings(p.feelings);
  };

  const handleDeleteCard = (id: string) => {
    if (window.confirm(t.vision.deleteConfirm)) {
      const updated = cards.filter((c) => c.id !== id);
      setCards(updated);
      storage.saveVisionCards(updated);
    }
  };

  const handleToggleStatus = (card: VisionCard) => {
    const nextStatus: Record<VisionCard["status"], VisionCard["status"]> = {
      nurturing: "aligned",
      aligned: "manifested",
      manifested: "nurturing",
    };

    const newSt = nextStatus[card.status];
    const updatedCard = {
      ...card,
      status: newSt,
      manifestedDate: newSt === "manifested" ? new Date().toISOString().split("T")[0] : undefined,
    };

    const updated = cards.map((c) => (c.id === card.id ? updatedCard : c));
    setCards(updated);
    storage.saveVisionCards(updated);

    if (newSt === "manifested") {
      soundEngine.playSacredChime();
      confetti({ particleCount: 100, spread: 90, origin: { y: 0.5 } });
    }
  };

  const handleAddFeelingTag = () => {
    if (currentFeelingInput.trim() && !newFeelings.includes(currentFeelingInput.trim())) {
      setNewFeelings([...newFeelings, currentFeelingInput.trim()]);
      setCurrentFeelingInput("");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-white border border-[#EAE3D9] p-6 sm:p-10 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EDF4F5] text-[#3B666C] border border-[#D2E2E4] text-xs font-semibold mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>{t.vision.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2C2723] tracking-tight">
            {t.vision.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#70685F] mt-3 leading-relaxed">
            {t.vision.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-2 py-2.5 px-5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.vision.addVisionBtn}</span>
            </button>

            <button
              onClick={() => {
                if (filteredCards.length > 0) {
                  setCinemaIndex(0);
                  setIsCinemaMode(true);
                }
              }}
              className="flex items-center space-x-2 py-2.5 px-4 rounded-2xl bg-[#F7F4EF] hover:bg-[#EFE9E0] border border-[#E2DBD0] text-[#4A433C] text-xs sm:text-sm font-medium transition-all cursor-pointer"
            >
              <Maximize2 className="w-4 h-4 text-[#3B666C]" />
              <span>{t.vision.enterCinemaBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Status Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Category Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setFilterCategory("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
              filterCategory === "all"
                ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                : "bg-white text-[#70685F] border-[#EAE3D9] hover:bg-[#F5F0E8]"
            }`}
          >
            {t.vision.filterAll}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                filterCategory === cat.id
                  ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                  : "bg-white text-[#70685F] border-[#EAE3D9] hover:bg-[#F5F0E8]"
              }`}
            >
              {language === "zh" ? cat.name : cat.enName}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#EAE3D9] text-xs text-[#4A433C] outline-none cursor-pointer"
          >
            <option value="all">{t.vision.filterAll}</option>
            <option value="nurturing">{t.vision.filterNurturing}</option>
            <option value="aligned">{t.vision.filterAligned}</option>
            <option value="manifested">{t.vision.filterManifested}</option>
          </select>
        </div>
      </div>

      {/* Vision Cards Grid */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map((card) => {
            const catInfo = getCategoryInfo(card.category, language);
            const isManifested = card.status === "manifested";
            const isAligned = card.status === "aligned";

            return (
              <div
                key={card.id}
                className="group relative rounded-3xl bg-white border border-[#EAE3D9] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col"
              >
                {/* Image Viewport */}
                <div className="relative h-56 w-full overflow-hidden bg-[#2C2723]/10">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-[#2C2723]/70 backdrop-blur-md text-white border border-white/20">
                      {catInfo.name}
                    </span>
                  </div>

                  {/* Status Badge Toggle */}
                  <div className="absolute top-3 right-3 z-10">
                    <button
                      onClick={() => handleToggleStatus(card)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                        isManifested
                          ? "bg-[#5B7B64]/90 text-white border-[#BED1C1]"
                          : isAligned
                          ? "bg-[#C48B5E]/90 text-white border-[#ECD9C3]"
                          : "bg-white/80 text-[#70685F] border-white/40"
                      }`}
                      title="Click to cycle status"
                    >
                      {isManifested
                        ? t.vision.statusManifested
                        : isAligned
                        ? t.vision.statusAligned
                        : t.vision.statusNurturing}
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#2C2723] group-hover:text-[#3B4D3F] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#70685F] italic mt-1.5 leading-relaxed">
                      “{card.affirmation}”
                    </p>
                  </div>

                  {/* Feeling Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {card.feelings.map((f, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-lg bg-[#FAF7F2] border border-[#EAE3D9] text-[10px] text-[#70685F] font-medium"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Footer & Actions */}
                  <div className="pt-3 border-t border-[#EAE3D9] flex items-center justify-between text-[11px] text-[#8C8276]">
                    <span>
                      {card.targetDate ? `${t.vision.targetDate}: ${card.targetDate}` : ""}
                    </span>
                    <button
                      onClick={() => handleDeleteCard(card.id)}
                      className="p-1.5 rounded-lg text-[#AFA497] hover:text-[#9C5340] transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-3xl border border-[#EAE3D9] space-y-4">
          <p className="text-sm text-[#70685F]">
            {language === "zh" ? "暂无符合条件的愿景卡片" : "No vision cards matching this filter."}
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="py-2.5 px-6 rounded-2xl bg-[#3B4D3F] text-white text-sm font-semibold cursor-pointer"
          >
            {t.vision.addVisionBtn}
          </button>
        </div>
      )}

      {/* Fullscreen Vision Cinema Mode */}
      {isCinemaMode && filteredCards.length > 0 && (
        <div className="fixed inset-0 z-50 bg-[#1A1614] flex flex-col justify-between text-white p-6 sm:p-12 animate-in fade-in">
          {/* Cinema Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-[#E6D5B8] uppercase font-semibold">
                Vision Cinema ({cinemaIndex + 1}/{filteredCards.length})
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsCinemaAutoPlay(!isCinemaAutoPlay)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                {isCinemaAutoPlay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsCinemaMode(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cinema Center Stage */}
          <div className="max-w-5xl mx-auto w-full flex flex-col items-center justify-center space-y-6 my-auto text-center">
            <div className="w-full max-h-[55vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src={filteredCards[cinemaIndex]?.imageUrl}
                alt={filteredCards[cinemaIndex]?.title}
                className="w-full h-full max-h-[55vh] object-cover"
              />
            </div>

            <div className="max-w-2xl space-y-3">
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FAF7F2]">
                {filteredCards[cinemaIndex]?.title}
              </h2>
              <p className="font-serif text-base sm:text-xl italic text-[#E6D5B8] leading-relaxed">
                “{filteredCards[cinemaIndex]?.affirmation}”
              </p>
            </div>
          </div>

          {/* Cinema Bottom Navigation */}
          <div className="flex items-center justify-between max-w-5xl mx-auto w-full">
            <button
              onClick={() =>
                setCinemaIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length)
              }
              className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-xs">{language === "zh" ? "上一幕" : "Previous"}</span>
            </button>

            <button
              onClick={() => setCinemaIndex((prev) => (prev + 1) % filteredCards.length)}
              className="flex items-center space-x-2 px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <span className="text-xs">{language === "zh" ? "下一幕" : "Next"}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Add Vision Card Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2723]/30 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-[#FAF7F2] border border-[#E5DDD2] rounded-3xl p-6 sm:p-8 shadow-xl text-[#2C2723] relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EAE3D9]">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#2C2723]">
                  {t.vision.modalTitle}
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#9E9387] hover:text-[#2C2723] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Presets Bar */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-[#70685F] mb-2">
                {t.vision.modalPresetPrompt}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {VISION_PRESET_IMAGES.map((preset) => {
                  const p = getPresetVision(preset, language);
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className="p-2 rounded-xl bg-white border border-[#EAE3D9] hover:border-[#3B4D3F] text-left transition-all text-[11px] truncate cursor-pointer"
                    >
                      <div className="font-semibold text-[#2C2723] truncate">{p.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleAddCard} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.vision.cardTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={t.vision.cardTitlePlaceholder}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs sm:text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.vision.imageUrlLabel}
                </label>
                <input
                  type="url"
                  required
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs sm:text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                  {t.vision.affirmationLabel}
                </label>
                <textarea
                  rows={2}
                  value={newAffirmation}
                  onChange={(e) => setNewAffirmation(e.target.value)}
                  placeholder={t.vision.affirmationPlaceholder}
                  className="w-full px-4 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs sm:text-sm outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                    {t.method369.categoryLabel}
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ManifestationCategory)}
                    className="w-full px-3 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs text-[#4A433C] outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {language === "zh" ? c.name : c.enName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A433C] mb-1">
                    {t.vision.targetDate}
                  </label>
                  <input
                    type="date"
                    value={newTargetDate}
                    onChange={(e) => setNewTargetDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-white border border-[#E5DDD2] text-xs text-[#4A433C] outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-2xl text-xs font-medium text-[#70685F] hover:bg-[#EFE9E0] transition-colors cursor-pointer"
                >
                  {t.method369.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
                >
                  {t.vision.saveVisionBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
