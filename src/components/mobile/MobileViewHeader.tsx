import React from "react";
import { ArrowLeft } from "lucide-react";
import { ActiveTab } from "../../types";
import { useLanguage } from "../../i18n/LanguageContext";

interface MobileViewHeaderProps {
  title: string;
  subtitle?: string;
  activeTab: ActiveTab;
  onBackToHome: () => void;
  onOpenInfo?: () => void;
}

export const MobileViewHeader: React.FC<MobileViewHeaderProps> = ({
  title,
  activeTab,
  onBackToHome,
}) => {
  const { t } = useLanguage();

  if (activeTab === "dashboard") return null;

  return (
    <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/[0.05] select-none">
      <button
        onClick={onBackToHome}
        className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-[#EAE3D9] text-[#7A6F65] hover:text-[#2C2723] shadow-2xs transition-all active:scale-95 cursor-pointer text-xs font-semibold"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{t.mobile?.home || "首页"}</span>
      </button>

      <h2 className="text-sm font-bold text-[#2C2723] font-serif tracking-tight pr-2">
        {title}
      </h2>
    </div>
  );
};

