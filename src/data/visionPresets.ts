import { Language } from "../types";

export interface VisionPresetImage {
  id: string;
  category: "wealth" | "career" | "love" | "health" | "lifestyle" | "spirituality";
  title: string;
  enTitle: string;
  url: string;
  suggestedAffirmation: string;
  enSuggestedAffirmation: string;
  feelings: string[];
  enFeelings: string[];
}

export const VISION_PRESET_IMAGES: VisionPresetImage[] = [
  {
    id: "v_wealth_01",
    category: "wealth",
    title: "丰盛财富与金钱自由",
    enTitle: "Limitless Wealth & Financial Sovereignty",
    url: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1000&q=80",
    suggestedAffirmation: "金钱以源源不断、毫不费力的方式涌向我的银行账户，我享受着完全的财务自如。",
    enSuggestedAffirmation: "Money flows to me continuously, effortlessly, and abundantly from multiple sources. I am financially free.",
    feelings: ["富足安心", "轻松自如", "由衷感恩"],
    enFeelings: ["Effortless Abundance", "Deep Security", "Profound Gratitude"],
  },
  {
    id: "v_lifestyle_01",
    category: "lifestyle",
    title: "海景阳光静奢寓所",
    enTitle: "Oceanfront Sunlit Sanctuary Villa",
    url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    suggestedAffirmation: "我居住在充满阳光、微风与极致美感的梦想居所，每一天都宛如度假般惬意。",
    enSuggestedAffirmation: "I dwell in my dream sunlit coastal sanctuary surrounded by beauty, sea breezes, and quiet luxury.",
    feelings: ["宁静舒展", "品质雅致", "归宿感"],
    enFeelings: ["Spacious Peace", "Quiet Luxury", "True Belonging"],
  },
  {
    id: "v_love_01",
    category: "love",
    title: "灵魂伴侣日落相伴",
    enTitle: "Soulmate Sunset Love & Deep Union",
    url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1000&q=80",
    suggestedAffirmation: "我与我的灵魂伴侣在深度的理解、无条件的爱与欢笑中共创美好人生。",
    enSuggestedAffirmation: "I am cherished, understood, and passionately loved by my divine soulmate as we build a magical life together.",
    feelings: ["被爱包围", "灵魂共振", "甜蜜笃定"],
    enFeelings: ["Adored & Cherished", "Soul Resonance", "Unshakable Union"],
  },
  {
    id: "v_career_01",
    category: "career",
    title: "巅峰影响力与事业绽放",
    enTitle: "Global Impact & Creative Mastery",
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
    suggestedAffirmation: "我的天赋与才华为世界创造巨大价值，我的事业受到广泛认可与尊重。",
    enSuggestedAffirmation: "My gifts and purpose inspire millions, opening doors to world-class collaborations and legendary impact.",
    feelings: ["自信闪耀", "价值连城", "激情澎湃"],
    enFeelings: ["Sovereign Confidence", "Immense Value", "Pure Creative Flow"],
  },
  {
    id: "v_health_01",
    category: "health",
    title: "山巅晨光与轻盈活力",
    enTitle: "Radiant Health & Boundless Prana",
    url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",
    suggestedAffirmation: "我的身体轻盈、充满无限生机，每一颗细胞都散发着健康的黄金光芒。",
    enSuggestedAffirmation: "My body is ageless, lightweight, and overflowing with youthful vitality. Every cell hums with radiant wellbeing.",
    feelings: ["生机盎然", "清明通透", "敏捷轻盈"],
    enFeelings: ["Youthful Prana", "Crystal Clarity", "Weightless Energy"],
  },
  {
    id: "v_spirit_01",
    category: "spirituality",
    title: "星空冥想与宇宙合一",
    enTitle: "Cosmic Connection & Quantum Awakening",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    suggestedAffirmation: "我与宇宙源头同频共振，我的直觉精准敏锐，奇迹是我的生活常态。",
    enSuggestedAffirmation: "I am seamlessly plugged into the Source quantum field. Miracles and synchronicities are my everyday reality.",
    feelings: ["宇宙同在", "深层开悟", "神圣安定"],
    enFeelings: ["Cosmic Oneness", "Transcendence", "Sacred Grounding"],
  },
  {
    id: "v_travel_01",
    category: "lifestyle",
    title: "环球旅居与自由探索",
    enTitle: "Global Nomadic Freedom & Exploration",
    url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80",
    suggestedAffirmation: "我拥有自由的时间与充沛的资金，随心漫游世界各地的迷人风光。",
    enSuggestedAffirmation: "I explore the world's most breathtaking sanctuaries in total luxury, with boundless time and sovereign freedom.",
    feelings: ["自由无拘", "视野开阔", "心旷神怡"],
    enFeelings: ["Limitless Freedom", "Expansive Wonder", "Joyful Adventure"],
  },
];

export const getPresetVision = (preset: VisionPresetImage, lang: Language = "en") => ({
  id: preset.id,
  category: preset.category,
  title: lang === "zh" ? preset.title : preset.enTitle,
  url: preset.url,
  suggestedAffirmation: lang === "zh" ? preset.suggestedAffirmation : preset.enSuggestedAffirmation,
  feelings: lang === "zh" ? preset.feelings : preset.enFeelings,
});
