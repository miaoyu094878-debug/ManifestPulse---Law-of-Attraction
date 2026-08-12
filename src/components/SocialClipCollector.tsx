import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Clipboard,
  Link,
  Plus,
  Bookmark,
  Trash2,
  ExternalLink,
  Share2,
  Tag,
  Check,
  Search,
  Zap,
  Image as ImageIcon,
  Flame,
  ArrowRight,
  Heart,
  Smartphone,
  Info,
  Wand2,
} from "lucide-react";
import { SocialClip, SocialPlatform, ManifestationCategory, Intention369, VisionCard, SynchronicityEntry } from "../types";
import { storage } from "../utils/storage";
import { useLanguage } from "../i18n/LanguageContext";

interface SocialClipCollectorProps {
  onImportTo369?: (affirmation: string, title: string, category: ManifestationCategory) => void;
  onImportToVision?: (title: string, imageUrl: string, affirmation: string, category: ManifestationCategory) => void;
  onImportToSync?: (title: string, description: string, category: ManifestationCategory) => void;
}

export const SocialClipCollector: React.FC<SocialClipCollectorProps> = ({
  onImportTo369,
  onImportToVision,
  onImportToSync,
}) => {
  const { t, language } = useLanguage();
  const [clips, setClips] = useState<SocialClip[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  // New clip form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [platform, setPlatform] = useState<SocialPlatform>("xiaohongshu");
  const [title, setTitle] = useState("");
  const [rawContent, setRawContent] = useState("");
  const [originalUrl, setOriginalUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState<ManifestationCategory>("wealth");
  const [extractedAffirmation, setExtractedAffirmation] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  useEffect(() => {
    loadClips();
  }, []);

  const loadClips = () => {
    setClips(storage.getSocialClips());
  };

  const showNotification = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  // Smart Clipboard Paste Detector
  const handlePasteClipboard = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          // Detect platform from URL if present
          if (text.includes("xiaohongshu.com") || text.includes("xhslink")) {
            setPlatform("xiaohongshu");
          } else if (text.includes("tiktok.com") || text.includes("douyin.com")) {
            setPlatform("tiktok");
          } else if (text.includes("instagram.com")) {
            setPlatform("instagram");
          } else if (text.includes("x.com") || text.includes("twitter.com")) {
            setPlatform("twitter");
          } else if (text.includes("youtube.com") || text.includes("youtu.be")) {
            setPlatform("youtube");
          }

          // Check if it's a URL
          if (text.startsWith("http://") || text.startsWith("https://")) {
            setOriginalUrl(text);
            if (!title) setTitle(language === "zh" ? "社媒收藏与灵感笔记" : "Social Media Clip");
          } else {
            setRawContent(text);
            if (!title) {
              const previewTitle = text.slice(0, 30);
              setTitle(previewTitle.length < text.length ? `${previewTitle}...` : previewTitle);
            }
          }
          setCopySuccess(true);
          setTimeout(() => setCopySuccess(false), 2000);
          setIsFormOpen(true);
        }
      } else {
        alert(language === "zh" ? "请在输入框中手动粘贴内容" : "Please paste directly into the input field.");
      }
    } catch {
      alert(language === "zh" ? "剪贴板读取权限未开启，请在输入框中手动粘贴" : "Clipboard access disabled, please paste manually.");
    }
  };

  // Simulated AI auto-refine for social content into 369 affirmation
  const handleAiRefine = () => {
    if (!title && !rawContent) return;
    setIsAiAnalyzing(true);

    setTimeout(() => {
      const sourceText = `${title} ${rawContent}`;
      let refined = "";

      if (category === "wealth") {
        refined = language === "zh"
          ? "我深知并感激，丰盛与无限的金钱能量时刻如源源不绝的活水汇聚到我的生活中，令我内心充满安宁与自信。"
          : "I am deeply grateful now that unbounded financial abundance and freedom flow into my life smoothly and continuously.";
      } else if (category === "love") {
        refined = language === "zh"
          ? "我被无条件的爱与真挚的理解温暖包围，我的关系充满了喜悦、深层共鸣与灵魂契合。"
          : "I am surrounded by profound, unconditional love and joyful harmony in my highest divine partnership.";
      } else if (category === "career") {
        refined = language === "zh"
          ? "我心仪的事业与黄金机遇正以前所未有的速度完美展现在我面前，我的才华创造着巨大的价值。"
          : "My ideal career path and inspiring opportunities unfold effortlessly, multiplying my purpose and abundance.";
      } else {
        refined = language === "zh"
          ? "我处于纯粹的允许与接收状态，宇宙正将最完美的奇迹与同步性源源不断地呈现在我眼前。"
          : "I live in the pure state of allowing, as miraculous synchronicities unfold beautifully in my physical reality.";
      }

      setExtractedAffirmation(refined);
      setIsAiAnalyzing(false);
    }, 1000);
  };

  const handleSaveClip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newClip: SocialClip = {
      id: `clip_${Date.now()}`,
      sourcePlatform: platform,
      platformName: getPlatformName(platform),
      originalUrl: originalUrl.trim() || undefined,
      title: title.trim(),
      content: rawContent.trim() || title.trim(),
      extractedAffirmation: extractedAffirmation.trim() || undefined,
      imageUrl: imageUrl.trim() || undefined,
      mediaType: imageUrl.trim() ? "image" : "quote",
      category,
      tags: tagsInput ? tagsInput.split(",").map((s) => s.trim()).filter(Boolean) : [getPlatformName(platform)],
      createdAt: new Date().toISOString().split("T")[0],
      isFavorite: true,
    };

    const updated = [newClip, ...clips];
    setClips(updated);
    storage.saveSocialClips(updated);

    // Reset form
    setTitle("");
    setRawContent("");
    setOriginalUrl("");
    setImageUrl("");
    setExtractedAffirmation("");
    setTagsInput("");
    setIsFormOpen(false);

    showNotification(language === "zh" ? "✨ 已成功收藏社媒灵感卡片！" : "✨ Social media inspiration saved successfully!");
  };

  const handleToggleFavorite = (id: string) => {
    const updated = clips.map((c) => (c.id === id ? { ...c, isFavorite: !c.isFavorite } : c));
    setClips(updated);
    storage.saveSocialClips(updated);
  };

  const handleDeleteClip = (id: string) => {
    if (confirm(language === "zh" ? "确认从收藏夹中移除此社媒灵感吗？" : "Are you sure you want to delete this clip?")) {
      const updated = clips.filter((c) => c.id !== id);
      setClips(updated);
      storage.saveSocialClips(updated);
    }
  };

  const handleConvert369 = (clip: SocialClip) => {
    const affirmationToUse = clip.extractedAffirmation || clip.content || clip.title;
    if (onImportTo369) {
      onImportTo369(affirmationToUse, clip.title, clip.category);
      showNotification(language === "zh" ? "⚡ 已成功转入3-6-9显化场！" : "⚡ Transformed into 3-6-9 Intention!");
    } else {
      // Direct save to 369 storage
      const existing = storage.get369Intentions();
      const new369: Intention369 = {
        id: `369_from_clip_${Date.now()}`,
        title: clip.title,
        affirmation: affirmationToUse,
        category: clip.category,
        createdAt: new Date().toISOString().split("T")[0],
        targetDays: 21,
        logs: {},
      };
      storage.save369Intentions([new369, ...existing]);
      showNotification(language === "zh" ? "⚡ 已生成新的3-6-9显化目标！" : "⚡ Generated new 3-6-9 intention!");
    }
  };

  const handleConvertVision = (clip: SocialClip) => {
    const img = clip.imageUrl || "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=1000&q=80";
    const aff = clip.extractedAffirmation || clip.title;

    if (onImportToVision) {
      onImportToVision(clip.title, img, aff, clip.category);
      showNotification(language === "zh" ? "🖼️ 已成功加入梦想愿景板！" : "🖼️ Added to Vision Board!");
    } else {
      const existing = storage.getVisionCards();
      const newCard: VisionCard = {
        id: `v_from_clip_${Date.now()}`,
        title: clip.title,
        category: clip.category,
        imageUrl: img,
        affirmation: aff,
        feelings: ["高频感应", "充满期待"],
        status: "nurturing",
        createdAt: new Date().toISOString().split("T")[0],
      };
      storage.saveVisionCards([newCard, ...existing]);
      showNotification(language === "zh" ? "🖼️ 已成功生成愿景卡片！" : "🖼️ Created new Vision Card!");
    }
  };

  const handleConvertSync = (clip: SocialClip) => {
    if (onImportToSync) {
      onImportToSync(clip.title, clip.content, clip.category);
      showNotification(language === "zh" ? "💖 已记录到同步性奇迹感悟！" : "💖 Logged as Synchronicity!");
    } else {
      const existing = storage.getSynchronicities();
      const newSync: SynchronicityEntry = {
        id: `sync_from_clip_${Date.now()}`,
        date: new Date().toISOString().split("T")[0],
        title: clip.title,
        description: clip.content,
        angelNumber: "888",
        category: clip.category,
      };
      storage.saveSynchronicities([newSync, ...existing]);
      showNotification(language === "zh" ? "💖 已记入同步性显化日志！" : "💖 Logged into Synchronicity Journal!");
    }
  };

  const getPlatformName = (p: SocialPlatform): string => {
    switch (p) {
      case "xiaohongshu":
        return language === "zh" ? "小红书 Xiaohongshu" : "Xiaohongshu";
      case "tiktok":
        return "TikTok / 抖音";
      case "instagram":
        return "Instagram";
      case "twitter":
        return "X / Twitter";
      case "youtube":
        return "YouTube";
      case "wechat":
        return language === "zh" ? "微信公众号" : "WeChat";
      case "pinterest":
        return "Pinterest";
      default:
        return language === "zh" ? "社媒剪藏" : "Social Clip";
    }
  };

  const getPlatformBadgeColor = (p: SocialPlatform): string => {
    switch (p) {
      case "xiaohongshu":
        return "bg-red-500/10 text-red-600 border-red-200";
      case "tiktok":
        return "bg-zinc-900/10 text-zinc-900 border-zinc-300";
      case "instagram":
        return "bg-pink-500/10 text-pink-600 border-pink-200";
      case "twitter":
        return "bg-sky-500/10 text-sky-600 border-sky-200";
      case "youtube":
        return "bg-red-600/10 text-red-700 border-red-300";
      default:
        return "bg-[#8C6239]/10 text-[#8C6239] border-[#E2DBD0]";
    }
  };

  // Filter clips
  const filteredClips = clips.filter((c) => {
    if (showOnlyFavorites && !c.isFavorite) return false;
    if (selectedCategory !== "all" && c.category !== selectedCategory) return false;
    if (selectedPlatform !== "all" && c.sourcePlatform !== selectedPlatform) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.content.toLowerCase().includes(q) ||
        (c.extractedAffirmation && c.extractedAffirmation.toLowerCase().includes(q)) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-[#EAE3D9] max-w-5xl mx-auto space-y-6 pb-20 select-none">
      {/* Toast Notification */}
      {actionNotice && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#2C2723] text-white text-xs font-bold shadow-xl border border-[#4A433C] flex items-center space-x-2 animate-in fade-in slide-in-from-top duration-300">
          <Sparkles className="w-4 h-4 text-[#E6D5B8]" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Main Banner */}
      <div className="p-5 sm:p-7 rounded-3xl bg-gradient-to-br from-white/80 via-[#F7F1F8]/90 to-[#EDF5F7]/80 backdrop-blur-xl border border-white/80 shadow-xs relative overflow-hidden dreamy-aurora-glow">
        <div className="absolute -right-8 -bottom-8 w-56 h-56 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-amber-200/25 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-3.5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-[#3B4D3F] to-[#4A5E4E] text-[#FAF7F2] text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#E6D5B8] animate-pulse" />
              <span>{language === "zh" ? "社媒一键梦幻收藏夹" : "Dreamy Social Clipper"}</span>
            </span>
            <div className="flex items-center space-x-2 text-[11px] font-medium text-[#7A6F65] bg-white/60 px-3 py-1 rounded-full border border-white/60">
              <Smartphone className="w-3.5 h-3.5 text-[#7E52A0]" />
              <span>{language === "zh" ? "小红书 / 抖音 / IG / X / 微信" : "Xiaohongshu / TikTok / IG / Twitter / WeChat"}</span>
            </div>
          </div>

          <div className="max-w-2xl">
            <h1 className="text-xl sm:text-2xl font-bold text-[#2C2723] font-serif leading-tight">
              {language === "zh" ? "刷社媒遇到的灵感金句，一键转化高频显化愿景" : "Turn Social Inspiration & Vibe Quotes into Pure Manifestation Energy"}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E645A] mt-1.5 leading-relaxed">
              {language === "zh"
                ? "当你在小红书、抖音或Instagram刷到触动灵魂的高频金句与美丽愿景时，只需复制，一键自动提炼为 3-6-9 现在时肯定句与高频愿景卡片。"
                : "Spotted a soul-nourishing quote or high-frequency dream aesthetic on social media? Paste the link to auto-extract present-tense 3-6-9 affirmations and vision board memories!"}
            </p>
          </div>

          {/* Quick Action Buttons Bar */}
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              onClick={handlePasteClipboard}
              className="px-4.5 py-2.5 rounded-2xl bg-gradient-to-r from-[#3B4D3F] via-[#465B4A] to-[#2D3C30] text-[#FAF7F2] hover:shadow-md text-xs font-bold shadow-xs transition-all active:scale-95 flex items-center space-x-2 cursor-pointer"
            >
              <Clipboard className="w-4 h-4 text-[#E6D5B8]" />
              <span>{copySuccess ? (language === "zh" ? "已读取剪贴板！" : "Pasted!") : (language === "zh" ? "📋 自动读取剪贴板收藏" : "📋 Auto-Read Clipboard")}</span>
            </button>

            <button
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="px-4.5 py-2.5 rounded-2xl bg-white/90 text-[#2C2723] hover:bg-white border border-purple-200/60 text-xs font-bold shadow-2xs transition-all active:scale-95 flex items-center space-x-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#9C6AA6]" />
              <span>{language === "zh" ? "手动录入灵感" : "Manual Clip Input"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Form Drawer / Accordion */}
      {isFormOpen && (
        <form
          onSubmit={handleSaveClip}
          className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-[#A66E2E]/30 shadow-md space-y-4 animate-in fade-in slide-in-from-top duration-300"
        >
          <div className="flex items-center justify-between pb-3 border-b border-[#EAE3D9]">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-xl bg-[#A66E2E]/10 text-[#A66E2E]">
                <Wand2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-[#2C2723] font-serif">
                {language === "zh" ? "添加社媒收藏与AI显化提炼" : "Add Social Clip & AI Manifestation Extractor"}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="text-xs text-[#70685F] hover:text-[#2C2723] font-bold"
            >
              {language === "zh" ? "关闭" : "Close"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Social Platform Selection */}
            <div>
              <label className="block text-xs font-bold text-[#70685F] mb-1">
                {language === "zh" ? "来源社媒平台" : "Social Platform"}
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as SocialPlatform)}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E2DBD0] text-xs text-[#2C2723] font-medium focus:outline-none focus:border-[#A66E2E]"
              >
                <option value="xiaohongshu">小红书 Xiaohongshu</option>
                <option value="tiktok">TikTok / 抖音</option>
                <option value="instagram">Instagram</option>
                <option value="twitter">X / Twitter</option>
                <option value="youtube">YouTube</option>
                <option value="wechat">微信公众号 WeChat</option>
                <option value="pinterest">Pinterest</option>
                <option value="other">其他网络来源 Other Source</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-[#70685F] mb-1">
                {language === "zh" ? "显化领域分类" : "Manifestation Category"}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ManifestationCategory)}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E2DBD0] text-xs text-[#2C2723] font-medium focus:outline-none focus:border-[#A66E2E]"
              >
                <option value="wealth">{language === "zh" ? "💰 财富与丰盛 Wealth" : "Wealth"}</option>
                <option value="career">{language === "zh" ? "💼 事业与理想 Career" : "Career"}</option>
                <option value="love">{language === "zh" ? "💖 情感与灵魂伴侣 Love" : "Love"}</option>
                <option value="health">{language === "zh" ? "🌿 健康与高频生命力 Health" : "Health"}</option>
                <option value="spirituality">{language === "zh" ? "✨ 灵性觉醒与觉知 Spirituality" : "Spirituality"}</option>
                <option value="lifestyle">{language === "zh" ? "🏡 理想生活方式 Lifestyle" : "Lifestyle"}</option>
              </select>
            </div>
          </div>

          {/* Title / Headline */}
          <div>
            <label className="block text-xs font-bold text-[#70685F] mb-1">
              {language === "zh" ? "帖子标题 / 灵感主题 *" : "Post Title / Inspiration Topic *"}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={language === "zh" ? "例：【吸引力法则】当你不再执着，奇迹就会降临..." : "e.g. When you release attachment, miracles flow..."}
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E2DBD0] text-xs text-[#2C2723] placeholder-[#A8A095] focus:outline-none focus:border-[#A66E2E]"
            />
          </div>

          {/* Content / Body quote */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-[#70685F]">
                {language === "zh" ? "社媒正文 / 金句摘要" : "Post Body / High-Vibe Quote"}
              </label>
              <button
                type="button"
                onClick={handleAiRefine}
                disabled={isAiAnalyzing || (!title && !rawContent)}
                className="text-[11px] font-bold text-[#A66E2E] hover:text-[#8C5820] flex items-center space-x-1 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 ${isAiAnalyzing ? "animate-spin" : ""}`} />
                <span>{isAiAnalyzing ? (language === "zh" ? "AI 提炼中..." : "Analyzing...") : (language === "zh" ? "🤖 AI 自动提炼肯定句" : "🤖 AI Extract Affirmation")}</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={rawContent}
              onChange={(e) => setRawContent(e.target.value)}
              placeholder={language === "zh" ? "在此粘贴社媒帖子的精彩段落、高频金句或博主心得..." : "Paste the inspiring paragraph or post quote here..."}
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E2DBD0] text-xs text-[#2C2723] placeholder-[#A8A095] focus:outline-none focus:border-[#A66E2E]"
            />
          </div>

          {/* Extracted 369 Affirmation */}
          {extractedAffirmation && (
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-300/60 space-y-1">
              <div className="flex items-center space-x-1.5 text-[11px] font-bold text-[#A66E2E]">
                <Zap className="w-3.5 h-3.5" />
                <span>{language === "zh" ? "AI 提炼的 3-6-9 现在时态肯定句：" : "AI Extracted 3-6-9 Present-Tense Affirmation:"}</span>
              </div>
              <p className="text-xs font-serif font-semibold text-[#2C2723] italic leading-relaxed">
                “{extractedAffirmation}”
              </p>
            </div>
          )}

          {/* Image URL & Original URL */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#70685F] mb-1">
                {language === "zh" ? "愿景配图链接 (可选)" : "Image URL (Optional)"}
              </label>
              <div className="relative">
                <ImageIcon className="w-3.5 h-3.5 text-[#A8A095] absolute left-3 top-2.5" />
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E2DBD0] text-xs text-[#2C2723] placeholder-[#A8A095] focus:outline-none focus:border-[#A66E2E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#70685F] mb-1">
                {language === "zh" ? "原帖出处链接 (可选)" : "Original Link (Optional)"}
              </label>
              <div className="relative">
                <Link className="w-3.5 h-3.5 text-[#A8A095] absolute left-3 top-2.5" />
                <input
                  type="url"
                  value={originalUrl}
                  onChange={(e) => setOriginalUrl(e.target.value)}
                  placeholder="https://www.xiaohongshu.com/..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E2DBD0] text-xs text-[#2C2723] placeholder-[#A8A095] focus:outline-none focus:border-[#A66E2E]"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-4 py-2 rounded-xl bg-[#FAF7F2] text-[#70685F] text-xs font-bold hover:bg-[#EFE7DC] cursor-pointer"
            >
              {language === "zh" ? "取消" : "Cancel"}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#3B4D3F] text-[#FAF7F2] hover:bg-[#2D3C30] text-xs font-bold shadow-xs cursor-pointer flex items-center space-x-1.5"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#E6D5B8]" />
              <span>{language === "zh" ? "存入灵感收藏夹" : "Save to Collection"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Filter and Search Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#3B4D3F] text-[#FAF7F2] shadow-2xs"
                  : "bg-white text-[#70685F] hover:bg-[#FAF7F2] border border-[#E2DBD0]"
              }`}
            >
              {language === "zh" ? "全部灵感" : "All Clips"} ({clips.length})
            </button>
            <button
              onClick={() => setSelectedCategory("wealth")}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === "wealth"
                  ? "bg-[#3B4D3F] text-[#FAF7F2] shadow-2xs"
                  : "bg-white text-[#70685F] hover:bg-[#FAF7F2] border border-[#E2DBD0]"
              }`}
            >
              {language === "zh" ? "💰 财富丰盛" : "Wealth"}
            </button>
            <button
              onClick={() => setSelectedCategory("career")}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === "career"
                  ? "bg-[#3B4D3F] text-[#FAF7F2] shadow-2xs"
                  : "bg-white text-[#70685F] hover:bg-[#FAF7F2] border border-[#E2DBD0]"
              }`}
            >
              {language === "zh" ? "💼 事业成功" : "Career"}
            </button>
            <button
              onClick={() => setSelectedCategory("love")}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === "love"
                  ? "bg-[#3B4D3F] text-[#FAF7F2] shadow-2xs"
                  : "bg-white text-[#70685F] hover:bg-[#FAF7F2] border border-[#E2DBD0]"
              }`}
            >
              {language === "zh" ? "💖 灵魂伴侣" : "Love"}
            </button>
            <button
              onClick={() => setSelectedCategory("lifestyle")}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === "lifestyle"
                  ? "bg-[#3B4D3F] text-[#FAF7F2] shadow-2xs"
                  : "bg-white text-[#70685F] hover:bg-[#FAF7F2] border border-[#E2DBD0]"
              }`}
            >
              {language === "zh" ? "🏡 理想生活" : "Lifestyle"}
            </button>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-[#A8A095] absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === "zh" ? "搜索关键词、社媒标签..." : "Search keywords, tags..."}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-[#E2DBD0] text-xs text-[#2C2723] focus:outline-none focus:border-[#A66E2E]"
            />
          </div>
        </div>
      </div>

      {/* Grid Display of Clips */}
      {filteredClips.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white border border-[#EAE3D9] space-y-3">
          <Bookmark className="w-10 h-10 text-[#C4B7A5] mx-auto opacity-50" />
          <h3 className="text-sm font-bold text-[#2C2723]">
            {language === "zh" ? "收藏夹暂无相关社媒灵感" : "No social media clips found"}
          </h3>
          <p className="text-xs text-[#70685F] max-w-sm mx-auto">
            {language === "zh"
              ? "在浏览小红书、抖音或IG时，点击上方‘自动读取剪贴板’按钮，将心仪的隐喻法则与高频文字收入此处。"
              : "Click 'Auto-Read Clipboard' to save inspiring social posts directly into your sanctuary."}
          </p>
          <button
            onClick={handlePasteClipboard}
            className="px-4 py-2 rounded-xl bg-[#3B4D3F] text-[#FAF7F2] text-xs font-bold cursor-pointer"
          >
            {language === "zh" ? "📋 立即读取剪贴板" : "📋 Read Clipboard Now"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClips.map((clip) => (
            <div
              key={clip.id}
              className="rounded-3xl bg-white border border-[#E2DBD0] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Image Header if exists */}
                {clip.imageUrl && (
                  <div className="relative h-44 w-full bg-[#F5F0E8] overflow-hidden">
                    <img
                      src={clip.imageUrl}
                      alt={clip.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                    <div className="absolute top-3 left-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-md ${getPlatformBadgeColor(clip.sourcePlatform)}`}>
                        {clip.platformName}
                      </span>
                    </div>
                    <button
                      onClick={() => handleToggleFavorite(clip.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 backdrop-blur-md text-white hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Heart className={`w-3.5 h-3.5 ${clip.isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                    </button>
                  </div>
                )}

                {/* Card Content Body */}
                <div className="p-4 space-y-2.5">
                  {!clip.imageUrl && (
                    <div className="flex items-center justify-between pb-1">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getPlatformBadgeColor(clip.sourcePlatform)}`}>
                        {clip.platformName}
                      </span>
                      <button
                        onClick={() => handleToggleFavorite(clip.id)}
                        className="text-[#A8A095] hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${clip.isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                      </button>
                    </div>
                  )}

                  <h3 className="text-sm font-bold text-[#2C2723] font-serif leading-snug line-clamp-2">
                    {clip.title}
                  </h3>

                  <p className="text-xs text-[#70685F] line-clamp-3 leading-relaxed bg-[#FAF7F2] p-2.5 rounded-xl border border-[#E2DBD0]/60">
                    “{clip.content}”
                  </p>

                  {/* Extracted 369 Affirmation */}
                  {clip.extractedAffirmation && (
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-300/50 space-y-0.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#A66E2E] flex items-center space-x-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>369 {language === "zh" ? "高频肯定句" : "Affirmation"}</span>
                      </span>
                      <p className="text-[11px] font-serif font-bold text-[#2C2723] italic line-clamp-2">
                        {clip.extractedAffirmation}
                      </p>
                    </div>
                  )}

                  {/* Tags */}
                  {clip.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      {clip.tags.map((tag, idx) => (
                        <span key={idx} className="text-[9px] px-2 py-0.5 rounded-md bg-[#F3EFE9] text-[#70685F] font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="p-3 bg-[#FAF7F2] border-t border-[#EAE3D9] flex items-center justify-between gap-1 text-[11px] font-bold text-[#70685F]">
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleConvert369(clip)}
                    title={language === "zh" ? "一键转化为3-6-9显化目标" : "Convert to 369 Intention"}
                    className="p-1.5 rounded-lg bg-white border border-[#E2DBD0] hover:bg-[#3B4D3F] hover:text-white transition-all cursor-pointer flex items-center space-x-1"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#A66E2E]" />
                    <span className="text-[10px]">369</span>
                  </button>

                  <button
                    onClick={() => handleConvertVision(clip)}
                    title={language === "zh" ? "一键转为愿景卡片" : "Convert to Vision Card"}
                    className="p-1.5 rounded-lg bg-white border border-[#E2DBD0] hover:bg-[#3B4D3F] hover:text-white transition-all cursor-pointer flex items-center space-x-1"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#3B4D3F]" />
                    <span className="text-[10px]">{language === "zh" ? "愿景" : "Vision"}</span>
                  </button>

                  <button
                    onClick={() => handleConvertSync(clip)}
                    title={language === "zh" ? "记入同步性显化日志" : "Log as Synchronicity"}
                    className="p-1.5 rounded-lg bg-white border border-[#E2DBD0] hover:bg-[#3B4D3F] hover:text-white transition-all cursor-pointer flex items-center space-x-1"
                  >
                    <Heart className="w-3.5 h-3.5 text-pink-600" />
                    <span className="text-[10px]">{language === "zh" ? "感悟" : "Sync"}</span>
                  </button>
                </div>

                <div className="flex items-center space-x-1">
                  {clip.originalUrl && (
                    <a
                      href={clip.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg text-[#70685F] hover:text-[#2C2723] cursor-pointer"
                      title={language === "zh" ? "在原社媒打开" : "Open Original Link"}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => handleDeleteClip(clip.id)}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                    title={language === "zh" ? "移除此项" : "Delete"}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
