import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Radio, Play, Pause, ChevronUp } from "lucide-react";
import { getFrequencyPreset } from "../../data/frequencyPresets";
import { useLanguage } from "../../i18n/LanguageContext";

interface MobileMiniPlayerProps {
  isPlaying: boolean;
  activeFrequency: number;
  onTogglePlay: () => void;
  onOpenFullPlayer: () => void;
}

export const MobileMiniPlayer: React.FC<MobileMiniPlayerProps> = ({
  isPlaying,
  activeFrequency,
  onTogglePlay,
  onOpenFullPlayer,
}) => {
  const { language, t } = useLanguage();
  const preset = getFrequencyPreset(activeFrequency, language);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isPlaying || !mounted) return null;

  const playerContent = (
    <div className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+64px)] left-3 right-3 z-45 max-w-md mx-auto animate-in slide-in-from-bottom duration-300">
      <div
        onClick={onOpenFullPlayer}
        className="flex items-center justify-between p-2.5 px-3.5 rounded-2xl bg-[#2C2723]/95 backdrop-blur-xl text-white shadow-lg border border-[#4A433C]/60 cursor-pointer group select-none"
      >
        <div className="flex items-center space-x-3 min-w-0 flex-1 pr-2">
          {/* Animated Wave Indicator */}
          <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-[#3B4D3F] text-[#E6D5B8] shrink-0">
            <Radio className="w-4 h-4 animate-pulse text-[#E6D5B8]" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#5B7B64] animate-ping" />
          </div>

          {/* Title & Frequency info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-bold text-white truncate">{preset.name}</span>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded-md bg-[#FAF7F2]/20 text-[#E6D5B8]">
                {activeFrequency}Hz
              </span>
            </div>
            <p className="text-[10px] text-[#C4B9A9] truncate mt-0.5">
              {t.mobile?.nowPlaying || "Harmonizing"} · {preset.chakra}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
            title="Toggle playback"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-white" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-white" />
            )}
          </button>

          <div className="p-1 text-[#C4B9A9] group-hover:text-white transition-colors">
            <ChevronUp className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(playerContent, document.body);
};
