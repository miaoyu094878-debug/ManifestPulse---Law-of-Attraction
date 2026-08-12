import React, { useState, useEffect } from "react";
import {
  Download,
  Smartphone,
  X,
  Sparkles,
  WifiOff,
  CheckCircle2,
  Share,
  PlusSquare,
  ArrowDown,
  Globe,
  Zap,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export const PwaInstallPrompt: React.FC = () => {
  const { language } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showPromptBanner, setShowPromptBanner] = useState(false);
  const [showIosModal, setShowIosModal] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showOfflineNotice, setShowOfflineNotice] = useState(false);

  useEffect(() => {
    // Check if running as standalone app
    const isStandaloneApp =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(isStandaloneApp);

    // Detect iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIos(isIosDevice);

    // Listen for beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Check if user previously dismissed
      const dismissed = localStorage.getItem("manifestpulse_pwa_dismissed");
      if (!dismissed) {
        setShowPromptBanner(true);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Online/Offline status listeners
    const handleOnline = () => {
      setIsOffline(false);
      setShowOfflineNotice(false);
    };
    const handleOffline = () => {
      setIsOffline(true);
      setShowOfflineNotice(true);
      setTimeout(() => setShowOfflineNotice(false), 5000);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === "accepted") {
        setShowPromptBanner(false);
        setDeferredPrompt(null);
      }
    } else if (isIos) {
      setShowIosModal(true);
    } else {
      alert(
        language === "zh"
          ? "请点击浏览器菜单，选择‘添加到主屏幕’或‘安装应用’"
          : "Please tap your browser menu and choose 'Add to Home Screen' or 'Install App'."
      );
    }
  };

  const handleDismissBanner = () => {
    setShowPromptBanner(false);
    localStorage.setItem("manifestpulse_pwa_dismissed", "true");
  };

  if (isStandalone) {
    // App is already running as installed PWA
    return null;
  }

  return (
    <>
      {/* Offline Toast Notice */}
      {showOfflineNotice && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#2C2723] text-white text-xs font-bold shadow-xl border border-[#4A433C] flex items-center space-x-2 animate-in fade-in slide-in-from-top duration-300">
          <WifiOff className="w-4 h-4 text-amber-300" />
          <span>
            {language === "zh"
              ? "已无缝切入离线显化神殿 · 你的369与愿景数据已安全保存在本地"
              : "Switched to Offline Sanctuary · Your 369 & Vision data saved locally"}
          </span>
        </div>
      )}

      {/* Floating Bottom PWA Install Banner */}
      {showPromptBanner && (
        <div className="fixed bottom-20 sm:bottom-6 left-4 right-4 max-w-lg mx-auto z-50 animate-in fade-in slide-in-from-bottom duration-300">
          <div className="p-4 sm:p-4.5 rounded-3xl bg-gradient-to-r from-white/95 via-[#FAF5FC]/95 to-[#F0F8F8]/95 backdrop-blur-2xl border border-white shadow-2xl space-y-3 dreamy-aurora-glow">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#3B4D3F] to-[#4A5E4E] text-[#FAF7F2] flex items-center justify-center shadow-md flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-[#E6D5B8] animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h3 className="text-sm font-bold text-[#2C2723] font-serif">
                      {language === "zh" ? "安装 ManifestPulse 应用" : "Install ManifestPulse App"}
                    </h3>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/10 text-[#A66E2E] border border-amber-200">
                      PWA
                    </span>
                  </div>
                  <p className="text-[11px] text-[#70685F] mt-0.5 leading-snug">
                    {language === "zh"
                      ? "无需通过 App Store 下载！安装至桌面即刻拥有原生级流畅体验与离线神殿。"
                      : "No store download required! Instant full-screen app access & offline sanctuary."}
                  </p>
                </div>
              </div>

              <button
                onClick={handleDismissBanner}
                className="p-1 rounded-full text-[#A8A095] hover:text-[#2C2723] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 gap-2">
              <div className="flex items-center space-x-2 text-[10px] text-[#70685F] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3B4D3F]" />
                <span>{language === "zh" ? "离线高频练习 · 零广告 · 秒开" : "Offline Ready · Zero Ads · Fast"}</span>
              </div>

              <button
                onClick={handleInstallClick}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#3B4D3F] to-[#2D3C30] text-[#FAF7F2] text-xs font-bold shadow-xs hover:shadow-md transition-all active:scale-95 flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#E6D5B8]" />
                <span>{language === "zh" ? "一键安装到手机/电脑" : "Install Now"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* iOS Installation Instruction Modal */}
      {showIosModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl border border-white/80 relative">
            <button
              onClick={() => setShowIosModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-[#A8A095] hover:text-[#2C2723]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#3B4D3F] text-[#FAF7F2] mx-auto flex items-center justify-center shadow-md">
                <Smartphone className="w-6 h-6 text-[#E6D5B8]" />
              </div>
              <h3 className="text-base font-bold text-[#2C2723] font-serif">
                {language === "zh" ? "在 iOS Safari 中添加应用" : "Add to Home Screen on iOS"}
              </h3>
              <p className="text-xs text-[#70685F]">
                {language === "zh"
                  ? "遵循以下简单的两步，将 ManifestPulse 显化神殿添加到 iPhone 或 iPad 主屏幕："
                  : "Follow these 2 quick steps to add ManifestPulse to your iPhone or iPad home screen:"}
              </p>
            </div>

            <div className="space-y-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[#E2DBD0]">
              <div className="flex items-start space-x-3 text-xs text-[#2C2723]">
                <div className="p-1.5 rounded-xl bg-amber-500/10 text-[#A66E2E] font-bold">1</div>
                <div className="space-y-0.5">
                  <p className="font-bold flex items-center gap-1">
                    <span>{language === "zh" ? "点击 Safari 底部的‘分享’图标" : "Tap the 'Share' icon in Safari"}</span>
                    <Share className="w-3.5 h-3.5 text-blue-600 inline" />
                  </p>
                  <p className="text-[11px] text-[#70685F]">
                    {language === "zh" ? "位于浏览器底部工具栏中央" : "Located at the bottom of Safari browser"}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs text-[#2C2723]">
                <div className="p-1.5 rounded-xl bg-amber-500/10 text-[#A66E2E] font-bold">2</div>
                <div className="space-y-0.5">
                  <p className="font-bold flex items-center gap-1">
                    <span>{language === "zh" ? "向上滑动，选择‘添加到主屏幕’" : "Scroll down & tap 'Add to Home Screen'"}</span>
                    <PlusSquare className="w-3.5 h-3.5 text-zinc-800 inline" />
                  </p>
                  <p className="text-[11px] text-[#70685F]">
                    {language === "zh" ? "点击右上角‘添加’即可一键启动" : "Tap 'Add' in the top right corner"}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowIosModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#3B4D3F] text-[#FAF7F2] text-xs font-bold hover:bg-[#2D3C30] cursor-pointer"
            >
              {language === "zh" ? "我知道了" : "Got It"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
