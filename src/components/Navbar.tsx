import React, { useState } from "react";
import {
  Sparkles,
  Radio,
  Flame,
  Download,
  Upload,
  Layers,
  ScrollText,
  Compass,
  Bot,
  Eye,
  BookHeart,
  Wind,
  CheckCircle2,
  X,
  Globe,
  Smartphone,
  Monitor,
  Bookmark,
} from "lucide-react";
import { ActiveTab } from "../types";
import { storage } from "../utils/storage";
import { useLanguage } from "../i18n/LanguageContext";

import { DeviceMode } from "../hooks/useDeviceMode";

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isAudioPlaying: boolean;
  activeFrequency: number;
  onToggleAudioPanel: () => void;
  deviceMode?: DeviceMode;
  onToggleDeviceMode?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isAudioPlaying,
  activeFrequency,
  onToggleAudioPanel,
  deviceMode,
  onToggleDeviceMode,
}) => {
  const { language, toggleLanguage, setLanguage, t } = useLanguage();
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: "dashboard", label: t.nav.dashboard, icon: Sparkles },
    { id: "369", label: t.nav["369"], icon: Layers },
    { id: "55x5", label: t.nav["55x5"], icon: ScrollText },
    { id: "vision", label: t.nav.vision, icon: Compass },
    { id: "clips", label: t.nav.clips, icon: Bookmark },
    { id: "ai-mentor", label: t.nav["ai-mentor"], icon: Bot },
    { id: "oracle", label: t.nav.oracle, icon: Eye },
    { id: "journal", label: t.nav.journal, icon: BookHeart },
    { id: "breathing", label: t.nav.breathing, icon: Wind },
  ];

  const handleExport = () => {
    const dataStr = storage.exportAllData();
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `manifestpulse-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = storage.importData(content);
      if (success) {
        setImportStatus(t.backup.importSuccess);
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setImportStatus(t.backup.importError);
      }
    };
    reader.readAsText(file);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-2xl bg-white/60 border-b border-white/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Identity */}
          <div
            id="app-brand-logo"
            onClick={() => setActiveTab("dashboard")}
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full liquid-glass bg-gradient-to-br from-[#436A55] to-[#2D493B] text-[#FAF7F2] shadow-sm group-hover:scale-105 transition-all duration-300">
              <Sparkles className="w-5 h-5 text-[#EBD8B8] animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-heading text-xl sm:text-2xl font-bold text-[#25322A] tracking-tight">
                  {t.brandName}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r from-emerald-100/80 via-amber-100/80 to-purple-100/80 text-[#2E4537] border border-white/90 shadow-2xs backdrop-blur-md">
                  QUANTUM
                </span>
              </div>
              <p className="text-[11px] text-[#63756C] font-body hidden sm:block">
                {t.brandTagline}
              </p>
            </div>
          </div>

          {/* Desktop Navigation - Liquid Glass Pill System */}
          <nav className="hidden lg:flex items-center space-x-1 liquid-glass-strong p-1.5 rounded-full border border-white/90 shadow-2xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-body transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#436A55] to-[#365745] text-[#FAF7F2] shadow-xs font-semibold scale-[1.02]"
                      : "text-[#55695E] hover:text-[#25322A] hover:bg-white/70"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#EBD8B8]" : "text-[#8CA095]"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Switcher Pill */}
            <div className="flex items-center bg-white/80 backdrop-blur-md border border-white rounded-full p-0.5 shadow-2xs">
              <button
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-full text-xs font-body transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-[#3B4D3F] text-white shadow-2xs font-semibold"
                    : "text-[#70685F] hover:text-[#2C2723]"
                }`}
                title="Switch to English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("zh")}
                className={`px-2.5 py-1 rounded-full text-xs font-body transition-all cursor-pointer ${
                  language === "zh"
                    ? "bg-[#3B4D3F] text-white shadow-2xs font-semibold"
                    : "text-[#70685F] hover:text-[#2C2723]"
                }`}
                title="切换为中文"
              >
                中文
              </button>
            </div>

            {/* Audio Tuner Quick Toggle */}
            <button
              id="header-frequency-tuner-btn"
              onClick={onToggleAudioPanel}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-body transition-all border cursor-pointer ${
                isAudioPlaying
                  ? "bg-gradient-to-r from-[#EAF0EB] to-[#F3EAF8] border-[#BED1C1] text-[#344E39] shadow-xs font-semibold"
                  : "bg-white/80 border-white text-[#70685F] hover:text-[#2C2723] hover:bg-white"
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Radio className={`w-4 h-4 ${isAudioPlaying ? "text-[#3B4D3F] animate-pulse" : "text-[#9E9387]"}`} />
                {isAudioPlaying && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#5B7B64] animate-ping" />
                )}
              </div>
              <span className="hidden sm:inline">
                {isAudioPlaying ? `${activeFrequency}Hz ${t.playing}` : t.solfeggioAudio}
              </span>
            </button>

            {/* Daily Streak Badge */}
            <div
              id="streak-badge-header"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#F8EFE4] to-[#FFF8EF] border border-[#ECD9C3] text-[#A66E2E] text-xs font-body font-medium select-none shadow-2xs"
              title={t.coherenceStreak}
            >
              <Flame className="w-3.5 h-3.5 text-[#C48B5E] fill-[#C48B5E]" />
              <span>7 {t.daysStreak}</span>
            </div>

            {/* Device Mode Toggle */}
            {onToggleDeviceMode && (
              <button
                id="btn-toggle-device-mode"
                onClick={onToggleDeviceMode}
                className="hidden sm:flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#F5F0E8] border border-[#E5DDD2] text-[#70685F] hover:text-[#2C2723] text-xs font-medium transition-colors cursor-pointer"
                title={t.mobile?.viewMode || "Toggle Display Mode"}
              >
                {deviceMode === "mobile" ? (
                  <>
                    <Smartphone className="w-3.5 h-3.5 text-[#A66E2E]" />
                    <span className="hidden md:inline">App</span>
                  </>
                ) : (
                  <>
                    <Monitor className="w-3.5 h-3.5 text-[#3B4D3F]" />
                    <span className="hidden md:inline">Web</span>
                  </>
                )}
              </button>
            )}

            {/* Backup & Settings */}
            <button
              id="btn-open-backup-modal"
              onClick={() => setShowBackupModal(true)}
              className="p-2 rounded-xl bg-white hover:bg-[#F5F0E8] border border-[#E5DDD2] text-[#70685F] hover:text-[#2C2723] transition-colors cursor-pointer"
              title={t.backupRestore}
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Scrollbar */}
        <div className="flex lg:hidden overflow-x-auto py-2.5 space-x-1.5 scrollbar-none border-t border-[#EAE3D9]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-white text-[#2C2723] border border-[#DCD3C7] shadow-xs font-semibold"
                    : "text-[#70685F] bg-[#F2ECE3]/70 border border-[#E5DDD2]"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#3B4D3F]" : "text-[#9E9387]"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Backup & Restore Modal */}
      {showBackupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2723]/30 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#FAF7F2] border border-[#E5DDD2] rounded-3xl p-6 shadow-xl text-[#2C2723] relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EAE3D9]">
              <h3 className="font-serif text-lg font-bold text-[#2C2723] flex items-center space-x-2">
                <Download className="w-5 h-5 text-[#3B4D3F]" />
                <span>{t.backup.modalTitle}</span>
              </h3>
              <button
                onClick={() => setShowBackupModal(false)}
                className="text-[#9E9387] hover:text-[#2C2723] text-sm p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#70685F] mb-6 leading-relaxed">
              {t.backup.modalDesc}
            </p>

            <div className="space-y-3">
              <button
                onClick={handleExport}
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-[#3B4D3F] hover:bg-[#2D3B30] text-white font-semibold text-sm transition-all shadow-xs cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{t.backup.exportBtn}</span>
              </button>

              <label className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-white hover:bg-[#F5F0E8] border border-[#E5DDD2] text-[#4A433C] font-medium text-sm transition-all cursor-pointer">
                <Upload className="w-4 h-4 text-[#8C8276]" />
                <span>{t.backup.importBtn}</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
            </div>

            {importStatus && (
              <div className="mt-4 p-3 rounded-2xl bg-[#EAF0EB] border border-[#BED1C1] text-[#344E39] text-xs flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#5B7B64]" />
                <span>{importStatus}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
