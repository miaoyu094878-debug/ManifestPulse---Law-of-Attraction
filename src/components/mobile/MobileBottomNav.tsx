import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Sparkles, Layers, ScrollText, Eye, LayoutGrid } from "lucide-react";
import { ActiveTab } from "../../types";
import { useLanguage } from "../../i18n/LanguageContext";

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenHub: () => void;
  isHubOpen: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenHub,
  isHubOpen,
}) => {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isMoreActive =
    isHubOpen ||
    activeTab === "vision" ||
    activeTab === "ai-mentor" ||
    activeTab === "journal" ||
    activeTab === "breathing";

  const navContent = (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-2xl border-t border-white/90 px-3 py-1.5 select-none pb-[calc(env(safe-area-inset-bottom,0px)+6px)] shadow-[0_-8px_32px_rgba(37,50,42,0.08)]">
      <div className="max-w-md mx-auto grid grid-cols-5 gap-1 items-center">
        {/* 1. Sanctuary Home */}
        <button
          id="mobile-tab-sanctuary"
          onClick={() => setActiveTab("dashboard")}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all active:scale-90 cursor-pointer ${
            activeTab === "dashboard" && !isHubOpen
              ? "text-[#436A55] font-bold"
              : "text-[#7A8A80] hover:text-[#25322A]"
          }`}
        >
          <div
            className={`p-1.5 rounded-full transition-all ${
              activeTab === "dashboard" && !isHubOpen
                ? "bg-[#436A55] text-[#FAF7F2] shadow-2xs scale-105"
                : "text-[#7A8A80]"
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-[10px] mt-0.5 font-body tracking-tight truncate max-w-[60px]">
            {t.mobile?.home || t.nav.dashboard}
          </span>
        </button>

        {/* 2. 3-6-9 Method */}
        <button
          id="mobile-tab-369"
          onClick={() => setActiveTab("369")}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all active:scale-90 cursor-pointer ${
            activeTab === "369" && !isHubOpen
              ? "text-[#CA8536] font-bold"
              : "text-[#7A8A80] hover:text-[#25322A]"
          }`}
        >
          <div
            className={`p-1.5 rounded-full transition-all ${
              activeTab === "369" && !isHubOpen
                ? "bg-[#CA8536] text-[#FAF7F2] shadow-2xs scale-105"
                : "text-[#7A8A80]"
            }`}
          >
            <Layers className="w-4 h-4" />
          </div>
          <span className="text-[10px] mt-0.5 font-body tracking-tight truncate max-w-[60px]">
            3-6-9
          </span>
        </button>

        {/* 3. 55x5 Contract */}
        <button
          id="mobile-tab-55x5"
          onClick={() => setActiveTab("55x5")}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all active:scale-90 cursor-pointer ${
            activeTab === "55x5" && !isHubOpen
              ? "text-[#436A55] font-bold"
              : "text-[#7A8A80] hover:text-[#25322A]"
          }`}
        >
          <div
            className={`p-1.5 rounded-full transition-all ${
              activeTab === "55x5" && !isHubOpen
                ? "bg-[#436A55] text-[#FAF7F2] shadow-2xs scale-105"
                : "text-[#7A8A80]"
            }`}
          >
            <ScrollText className="w-4 h-4" />
          </div>
          <span className="text-[10px] mt-0.5 font-body tracking-tight truncate max-w-[60px]">
            55×5
          </span>
        </button>

        {/* 4. Daily Oracle */}
        <button
          id="mobile-tab-oracle"
          onClick={() => setActiveTab("oracle")}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all active:scale-90 cursor-pointer ${
            activeTab === "oracle" && !isHubOpen
              ? "text-[#70558F] font-bold"
              : "text-[#7A8A80] hover:text-[#25322A]"
          }`}
        >
          <div
            className={`p-1.5 rounded-full transition-all ${
              activeTab === "oracle" && !isHubOpen
                ? "bg-[#70558F] text-[#FAF7F2] shadow-2xs scale-105"
                : "text-[#7A8A80]"
            }`}
          >
            <Eye className="w-4 h-4" />
          </div>
          <span className="text-[10px] mt-0.5 font-body tracking-tight truncate max-w-[60px]">
            {t.nav.oracle}
          </span>
        </button>

        {/* 5. More / Explore Hub */}
        <button
          id="mobile-tab-hub"
          onClick={onOpenHub}
          className={`flex flex-col items-center justify-center py-1 px-1 rounded-2xl transition-all active:scale-90 cursor-pointer ${
            isMoreActive
              ? "text-[#25322A] font-bold"
              : "text-[#7A8A80] hover:text-[#25322A]"
          }`}
        >
          <div
            className={`p-1.5 rounded-full transition-all ${
              isMoreActive
                ? "bg-[#25322A] text-[#FAF7F2] shadow-2xs scale-105"
                : "text-[#7A8A80]"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </div>
          <span className="text-[10px] mt-0.5 font-body tracking-tight truncate max-w-[60px]">
            {t.mobile?.moreTab || "Explore"}
          </span>
        </button>
      </div>
    </nav>
  );

  if (!mounted) return null;
  return createPortal(navContent, document.body);
};
