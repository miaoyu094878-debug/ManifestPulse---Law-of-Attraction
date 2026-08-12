import React, { useState, useEffect } from "react";
import {
  Radio,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Pause,
  X,
  Sliders,
  Waves,
  Music,
  CloudRain,
  Waves as OceanIcon,
} from "lucide-react";
import { FrequencyPreset } from "../types";
import { FREQUENCY_PRESETS, getFrequencyPreset } from "../data/frequencyPresets";
import { soundEngine, AmbientType } from "../utils/audioSynthesizer";
import { useLanguage } from "../i18n/LanguageContext";

interface FrequencyPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  onStateChange: (playing: boolean, hz: number) => void;
}

export const FrequencyPlayer: React.FC<FrequencyPlayerProps> = ({
  isOpen,
  onClose,
  onStateChange,
}) => {
  const { language, t } = useLanguage();
  const [activeHz, setActiveHz] = useState<number>(528);
  const [isPlaying, setIsPlaying] = useState(false);
  const [toneVolume, setToneVolume] = useState<number>(0.2);
  const [binauralHz, setBinauralHz] = useState<number>(6.0); // Theta band
  const [ambientSound, setAmbientSound] = useState<AmbientType>("none");
  const [ambientVolume, setAmbientVolume] = useState<number>(0.25);

  const currentPreset = getFrequencyPreset(activeHz, language);

  const handleTogglePlay = () => {
    if (isPlaying) {
      soundEngine.stopTone();
      soundEngine.stopAmbient();
      setIsPlaying(false);
      onStateChange(false, activeHz);
    } else {
      soundEngine.setToneVolume(toneVolume);
      soundEngine.playTone(activeHz, binauralHz);
      if (ambientSound !== "none") {
        soundEngine.setAmbientVolume(ambientVolume);
        soundEngine.playAmbient(ambientSound);
      }
      setIsPlaying(true);
      onStateChange(true, activeHz);
    }
  };

  const handleSelectHz = (hz: number) => {
    setActiveHz(hz);
    if (isPlaying) {
      soundEngine.playTone(hz, binauralHz);
      onStateChange(true, hz);
    }
  };

  const handleBinauralChange = (hz: number) => {
    setBinauralHz(hz);
    if (isPlaying) {
      soundEngine.playTone(activeHz, hz);
    }
  };

  const handleToneVolChange = (val: number) => {
    setToneVolume(val);
    soundEngine.setToneVolume(val);
  };

  const handleAmbientChange = (type: AmbientType) => {
    setAmbientSound(type);
    if (isPlaying) {
      if (type === "none") {
        soundEngine.stopAmbient();
      } else {
        soundEngine.setAmbientVolume(ambientVolume);
        soundEngine.playAmbient(type);
      }
    }
  };

  const handleAmbientVolChange = (val: number) => {
    setAmbientVolume(val);
    soundEngine.setAmbientVolume(val);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2723]/40 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-xl bg-[#FAF7F2] border border-[#E5DDD2] rounded-3xl p-6 sm:p-8 shadow-2xl text-[#2C2723] relative max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#EAE3D9]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-[#F8EFE4] text-[#A66E2E] border border-[#ECD9C3]">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#2C2723]">
                {t.audio.title}
              </h3>
              <p className="text-xs text-[#8C8276] mt-0.5">{t.audio.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#9E9387] hover:text-[#2C2723] hover:bg-[#F2ECE3] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active Frequency Card */}
        <div className="my-6 p-6 rounded-2xl bg-white border border-[#EAE3D9] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#A66E2E] uppercase tracking-wider">
              {currentPreset.chakra}
            </span>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-[#3B4D3F] bg-[#EDF2EE] px-2.5 py-0.5 rounded-full border border-[#D2DFD5]">
                {currentPreset.hz} Hz
              </span>
              {isPlaying && (
                <span className="w-2.5 h-2.5 rounded-full bg-[#5B7B64] animate-ping" />
              )}
            </div>
          </div>

          <h4 className="font-serif text-lg font-bold text-[#2C2723]">
            {currentPreset.name}
          </h4>

          <p className="text-xs text-[#70685F] leading-relaxed">
            {currentPreset.description}
          </p>

          <div className="pt-2 flex items-center justify-between text-xs text-[#8C8276]">
            <span>{currentPreset.purpose}</span>
          </div>
        </div>

        {/* 7 Sacred Frequencies Selector Grid */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-[#4A433C]">
            {t.audio.selectHz}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {FREQUENCY_PRESETS.map((preset) => {
              const isSelected = activeHz === preset.hz;
              const p = getFrequencyPreset(preset.hz, language);
              return (
                <button
                  key={preset.id}
                  onClick={() => handleSelectHz(preset.hz)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#3B4D3F] text-white border-[#3B4D3F] shadow-xs"
                      : "bg-white text-[#4A433C] border-[#EAE3D9] hover:bg-[#F5F0E8]"
                  }`}
                >
                  <div className="font-mono text-xs font-bold">{preset.hz} Hz</div>
                  <div className={`text-[11px] truncate mt-0.5 ${isSelected ? "text-white/90" : "text-[#70685F]"}`}>
                    {p.name.split(" - ")[1] || p.name.split(" · ")[1] || p.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Binaural Beat & Ambient Controls */}
        <div className="my-6 pt-6 border-t border-[#EAE3D9] space-y-5">
          {/* Theta Binaural Selector */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A433C] mb-2">
              <span className="flex items-center space-x-1.5">
                <Waves className="w-3.5 h-3.5 text-[#A66E2E]" />
                <span>{t.audio.binauralLabel}</span>
              </span>
              <span className="font-mono text-xs text-[#A66E2E]">+{binauralHz} Hz</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
                { hz: 4.5, label: "4.5Hz Deep Theta" },
                { hz: 6.0, label: "6.0Hz Manifestation" },
                { hz: 7.83, label: "7.83Hz Schumann" },
                { hz: 10.0, label: "10.0Hz Alpha" },
              ].map((b) => (
                <button
                  key={b.hz}
                  onClick={() => handleBinauralChange(b.hz)}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer ${
                    binauralHz === b.hz
                      ? "bg-[#F8EFE4] text-[#A66E2E] border-[#ECD9C3] font-semibold"
                      : "bg-white text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Ambient Soundscapes */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#4A433C] mb-2">
              <span className="flex items-center space-x-1.5">
                <Music className="w-3.5 h-3.5 text-[#3B666C]" />
                <span>{t.audio.ambientLabel}</span>
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[
                { id: "none" as AmbientType, label: t.audio.ambientNone },
                { id: "cosmic" as AmbientType, label: t.audio.ambientCosmic },
                { id: "rain" as AmbientType, label: t.audio.ambientRain },
                { id: "ocean" as AmbientType, label: t.audio.ambientOcean },
                { id: "bowl" as AmbientType, label: t.audio.ambientBowl },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleAmbientChange(item.id)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-medium border text-center transition-all cursor-pointer ${
                    ambientSound === item.id
                      ? "bg-[#EDF4F5] text-[#3B666C] border-[#D2E2E4] font-semibold"
                      : "bg-white text-[#70685F] border-[#EAE3D9] hover:bg-[#F2ECE3]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dual Volume Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#4A433C] mb-1">
                <span>{t.audio.toneVolume}</span>
                <span className="font-mono">{Math.round(toneVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.8}
                step={0.02}
                value={toneVolume}
                onChange={(e) => handleToneVolChange(Number(e.target.value))}
                className="w-full accent-[#3B4D3F] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#4A433C] mb-1">
                <span>{t.audio.ambientVolume}</span>
                <span className="font-mono">{Math.round(ambientVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.8}
                step={0.02}
                value={ambientVolume}
                onChange={(e) => handleAmbientVolChange(Number(e.target.value))}
                className="w-full accent-[#3B666C] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Master Play / Pause Button */}
        <div className="pt-2">
          <button
            onClick={handleTogglePlay}
            className={`w-full flex items-center justify-center space-x-2 py-3.5 px-6 rounded-2xl font-semibold text-sm shadow-xs transition-all cursor-pointer ${
              isPlaying
                ? "bg-[#A66E2E] hover:bg-[#80511D] text-white"
                : "bg-[#3B4D3F] hover:bg-[#2D3B30] text-white"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5" />
                <span>{t.audio.stopAll}</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 text-[#E6D5B8] fill-[#E6D5B8]" />
                <span>Play {currentPreset.hz}Hz Sanctuary Tone</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
