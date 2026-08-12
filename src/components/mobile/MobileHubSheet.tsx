import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Sparkles,
  Layers,
  ScrollText,
  Compass,
  Bot,
  Eye,
  BookHeart,
  Wind,
  Radio,
  Download,
  Smartphone,
  Monitor,
  CheckCircle,
  Bookmark,
} from "lucide-react";
import { ActiveTab } from "../../types";
import { useLanguage } from "../../i18n/LanguageContext";
import { DeviceMode } from "../../hooks/useDeviceMode";

interface MobileHubSheetProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  deviceMode: DeviceMode;
  setDeviceMode: (mode: DeviceMode) => void;
  onOpenAudio: () => void;
  onOpenBackup: () => void;
}

export const MobileHubSheet: React.FC<MobileHubSheetProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  deviceMode,
  setDeviceMode,
  onOpenAudio,
  onOpenBackup,
}) => {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const tools = [
    {
      id: "dashboard" as ActiveTab,
      name: t.nav.dashboard,
      desc: t.mobile?.home || "Sanctuary overview & routine",
      icon: Sparkles,
      color: "bg-[#436A55] text-[#FAF7F2]",
      badge: "Home",
    },
    {
      id: "369" as ActiveTab,
      name: t.nav["369"],
      desc: "Morning (3x), Afternoon (6x), Night (9x) daily log",
      icon: Layers,
      color: "bg-[#CA8536] text-[#FAF7F2]",
      badge: "Core",
    },
    {
      id: "55x5" as ActiveTab,
      name: t.nav["55x5"],
      desc: "55 repetitions for 5 consecutive days contract",
      icon: ScrollText,
      color: "bg-[#436A55] text-[#FAF7F2]",
      badge: "Contract",
    },
    {
      id: "oracle" as ActiveTab,
      name: t.nav.oracle,
      desc: "Daily high-frequency guidance & cards",
      icon: Eye,
      color: "bg-[#70558F] text-[#FAF7F2]",
      badge: "Daily",
    },
    {
      id: "vision" as ActiveTab,
      name: t.nav.vision,
      desc: "Visual manifestation board & focus mode",
      icon: Compass,
      color: "bg-[#9B5C4B] text-[#FAF7F2]",
    },
    {
      id: "clips" as ActiveTab,
      name: t.nav.clips,
      desc: "Social media 1-click Clipper & Inspiration Hub",
      icon: Bookmark,
      color: "bg-[#864E64] text-[#FAF7F2]",
      badge: "NEW",
    },
    {
      id: "ai-mentor" as ActiveTab,
      name: t.nav["ai-mentor"],
      desc: "Neville Goddard & Abraham-Hicks AI Mentor",
      icon: Bot,
      color: "bg-[#34627E] text-[#FAF7F2]",
      badge: "AI 369",
    },
    {
      id: "journal" as ActiveTab,
      name: t.nav.journal,
      desc: "High vibration gratitude & evidence log",
      icon: BookHeart,
      color: "bg-[#8E526C] text-[#FAF7F2]",
    },
    {
      id: "breathing" as ActiveTab,
      name: t.nav.breathing,
      desc: "4-7-8 & Coherence vagus nerve tuning",
      icon: Wind,
      color: "bg-[#3B7476] text-[#FAF7F2]",
    },
  ];

  const sheetContent = (
    <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Main Sheet Container */}
      <div className="w-full liquid-glass-strong rounded-t-[32px] border-t border-white/90 p-5 max-h-[85vh] overflow-y-auto shadow-2xl space-y-6 animate-in slide-in-from-bottom duration-300 pb-12">
        {/* Handle Bar */}
        <div className="w-12 h-1.5 bg-white/60 rounded-full mx-auto -mt-2 mb-2 shadow-2xs" />

        {/* Sheet Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/80">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#25322A]">
              {t.mobile?.hubTitle || "Sacred Sanctuary & Tools"}
            </h2>
            <p className="text-xs text-[#63756C] mt-0.5">
              {t.mobile?.hubSubtitle || "Select a manifestation practice or settings"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-2xl liquid-glass-pill text-[#63756C] hover:text-[#25322A] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Display Mode Switcher Card */}
        <div className="liquid-glass rounded-2xl p-4 border border-white/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#25322A] uppercase tracking-wider">
              {t.mobile?.viewMode || "View Display Mode"}
            </span>
            <span className="text-[10px] text-[#CA8536] font-medium bg-[#FAF3E8]/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-[#F0DEC5]">
              {deviceMode === "mobile"
                ? "Mobile App Mode"
                : deviceMode === "desktop"
                ? "Desktop Mode"
                : "Auto Responsive"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setDeviceMode("auto")}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                deviceMode === "auto"
                  ? "bg-[#436A55] text-white border-[#436A55] font-bold shadow-2xs"
                  : "liquid-glass-pill text-[#63756C] hover:bg-white"
              }`}
            >
              <div className="text-[11px] font-semibold">Auto</div>
              <div className="text-[9px] opacity-80 mt-0.5">Device Detect</div>
            </button>

            <button
              onClick={() => setDeviceMode("mobile")}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                deviceMode === "mobile"
                  ? "bg-[#436A55] text-white border-[#436A55] font-bold shadow-2xs"
                  : "liquid-glass-pill text-[#63756C] hover:bg-white"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 mx-auto mb-1" />
              <div className="text-[11px] font-semibold">Mobile App</div>
            </button>

            <button
              onClick={() => setDeviceMode("desktop")}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                deviceMode === "desktop"
                  ? "bg-[#436A55] text-white border-[#436A55] font-bold shadow-2xs"
                  : "liquid-glass-pill text-[#63756C] hover:bg-white"
              }`}
            >
              <Monitor className="w-3.5 h-3.5 mx-auto mb-1" />
              <div className="text-[11px] font-semibold">Desktop Web</div>
            </button>
          </div>
        </div>

        {/* Quick Utilities */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenAudio();
            }}
            className="flex items-center space-x-3 p-3.5 rounded-2xl bg-white border border-[#E3EDE7] text-left hover:border-[#BED1C1] transition-all cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EDF5F0] text-[#365745] flex items-center justify-center shrink-0">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#25322A]">{t.solfeggioAudio}</div>
              <div className="text-[10px] text-[#63756C]">Solfeggio Sound Console</div>
            </div>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenBackup();
            }}
            className="flex items-center space-x-3 p-3.5 rounded-2xl bg-white border border-[#E3EDE7] text-left hover:border-[#F0DEC5] transition-all cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FAF3E8] text-[#CA8536] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#25322A]">{t.backupRestore}</div>
              <div className="text-[10px] text-[#63756C]">Export / Import Data</div>
            </div>
          </button>
        </div>

        {/* Tools List */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#63756C] px-1">
            {t.mobile?.toolsTitle || "Sacred Toolset"}
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isActive = activeTab === tool.id;

              return (
                <button
                  key={tool.id}
                  onClick={() => {
                    setActiveTab(tool.id);
                    onClose();
                  }}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? "bg-white border-[#436A55] shadow-xs ring-1 ring-[#436A55]"
                      : "bg-white/80 border-[#E3EDE7] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={`w-10 h-10 rounded-2xl ${tool.color} flex items-center justify-center shrink-0 shadow-2xs`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-[#25322A] truncate">
                          {tool.name}
                        </span>
                        {tool.badge && (
                          <span className="text-[9px] font-semibold px-1.5 py-0.2 rounded-md bg-[#EDF5F0] text-[#436A55] border border-[#D5E5DC]">
                            {tool.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#63756C] truncate mt-0.5">
                        {tool.desc}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <CheckCircle className="w-5 h-5 text-[#436A55] shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(sheetContent, document.body);
};
