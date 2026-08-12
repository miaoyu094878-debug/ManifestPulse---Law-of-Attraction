import React from "react";
import { Sparkles, Radio, MoreHorizontal, Tv } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { DeviceMode } from "../../hooks/useDeviceMode";

interface MobileAppHeaderProps {
  onOpenHub: () => void;
  onOpenAudio: () => void;
  onOpenBackup: () => void;
  isAudioPlaying: boolean;
  activeFrequency: number;
  deviceMode: DeviceMode;
  onToggleDeviceMode: () => void;
  onToggleViewMode?: () => void;
}

export const MobileAppHeader: React.FC<MobileAppHeaderProps> = ({
  onOpenHub,
  onOpenAudio,
  isAudioPlaying,
  activeFrequency,
  onToggleViewMode,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header
      className={`sticky top-0 z-30 w-full backdrop-blur-2xl select-none transition-colors duration-300 border-b ${
        isDark
          ? "bg-[#070416]/80 border-white/10 text-white"
          : "bg-white/70 border-purple-100/80 text-[#4A3F5C] shadow-xs"
      }`}
    >
      <div className="flex items-center justify-between px-3.5 py-2.5 max-w-md mx-auto">
        {/* Left: Clean Brand Identity */}
        <div className="flex items-center space-x-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-xs ${
              isDark
                ? "liquid-glass bg-gradient-to-br from-[#E8B86D]/20 to-[#B8A1E3]/20 border border-white/20 text-[#E8B86D]"
                : "card-liquid bg-gradient-to-br from-amber-100 to-purple-100 text-[#CA8536]"
            }`}
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <span className="font-heading text-lg font-bold tracking-tight italic">
            {t.brandName}
          </span>
        </div>

        {/* Right: Minimal Essential Actions */}
        <div className="flex items-center space-x-1.5">
          {/* Showcase View Toggle Button */}
          {onToggleViewMode && (
            <button
              onClick={onToggleViewMode}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition-all active:scale-95 cursor-pointer ${
                isDark
                  ? "liquid-glass-strong text-[#E8B86D] border border-[#E8B86D]/30"
                  : "btn-liquid-gold text-white shadow-xs"
              }`}
              title="Return to Showcase Page"
            >
              <Tv className="w-3.5 h-3.5" />
              <span>{language === "zh" ? "展台" : "Showcase"}</span>
            </button>
          )}

          {/* Audio Quick Pill */}
          <button
            id="mobile-audio-header-pill"
            onClick={onOpenAudio}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-full text-[11px] font-body transition-all active:scale-95 cursor-pointer ${
              isAudioPlaying
                ? "bg-gradient-to-r from-[#E8B86D] to-[#F4A6BD] text-white shadow-xs font-semibold"
                : isDark
                ? "liquid-glass text-white/80 border border-white/10"
                : "card-liquid text-[#4A3F5C]"
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${isAudioPlaying ? "text-white animate-pulse" : "text-[#E8B86D]"}`} />
            <span>{activeFrequency}Hz</span>
          </button>

          {/* Language Switch Pill */}
          <button
            onClick={() => setLanguage(language === "en" ? "zh" : "en")}
            className={`px-2 py-1.5 rounded-full text-[11px] font-bold transition-all active:scale-95 cursor-pointer ${
              isDark
                ? "liquid-glass text-white/90 border border-white/10"
                : "card-liquid text-[#4A3F5C]"
            }`}
          >
            {language === "en" ? "EN" : "中"}
          </button>

          {/* More Sheet Menu */}
          <button
            onClick={onOpenHub}
            className={`p-1.5 rounded-full transition-all active:scale-95 cursor-pointer ${
              isDark
                ? "liquid-glass text-white/80 border border-white/10"
                : "card-liquid text-[#4A3F5C]"
            }`}
            title="Menu & Settings"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};


