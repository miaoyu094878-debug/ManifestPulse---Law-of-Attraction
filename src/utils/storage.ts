import {
  Intention369,
  Contract55x5,
  VisionCard,
  GratitudeEntry,
  SynchronicityEntry,
  ManifestedItem,
  SocialClip,
} from "../types";

const STORAGE_KEYS = {
  INTENTIONS_369: "manifestpulse_369_v2",
  CONTRACTS_55X5: "manifestpulse_55x5_v2",
  VISION_CARDS: "manifestpulse_vision_v2",
  GRATITUDES: "manifestpulse_gratitude_v2",
  SYNCHRONICITIES: "manifestpulse_sync_v2",
  MANIFESTED: "manifestpulse_manifested_v2",
  SOCIAL_CLIPS: "manifestpulse_clips_v2",
  ORACLE_HISTORY: "manifestpulse_oracle_v2",
  SOUND_PREFS: "manifestpulse_sound_v2",
};

// High-frequency English initial seed data tailored for international seekers
const INITIAL_369: Intention369[] = [
  {
    id: "init_369_1",
    title: "Sovereign Monthly Cashflow Exceeding $20,000",
    affirmation: "I am deeply grateful now that over $20,000 in recurring passive income flows effortlessly into my bank accounts each month, giving me complete freedom.",
    category: "wealth",
    createdAt: new Date().toISOString().split("T")[0],
    targetDays: 21,
    logs: {
      [new Date().toISOString().split("T")[0]]: {
        morning: [
          "I am deeply grateful now that over $20,000 flows effortlessly into my life each month.",
          "I am deeply grateful now that over $20,000 flows effortlessly into my life each month.",
          "I am deeply grateful now that over $20,000 flows effortlessly into my life each month.",
        ],
        afternoon: [],
        night: [],
      },
    },
  },
  {
    id: "init_369_2",
    title: "Harmonious Union with My Divine Soulmate",
    affirmation: "I am blissfully cherished and understood in an extraordinary, joyful partnership filled with unconditional love, laughter, and spiritual depth.",
    category: "love",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString().split("T")[0],
    targetDays: 33,
    logs: {},
  },
];

const INITIAL_55X5: Contract55x5[] = [
  {
    id: "init_55_1",
    affirmation: "I am divinely worthy of receiving boundless prosperity, love, and miracles right now.",
    category: "wealth",
    startDate: new Date().toISOString().split("T")[0],
    targetDays: 5,
    dailyLogs: {
      1: {
        date: new Date().toISOString().split("T")[0],
        lines: Array(15).fill("I am divinely worthy of receiving boundless prosperity, love, and miracles right now."),
        completed: false,
        reflection: "Felt an expansive, tingling warmth around my heart center. Deep relief that it is already done.",
      },
    },
  },
];

const INITIAL_VISION_CARDS: VisionCard[] = [
  {
    id: "v_init_1",
    title: "Financial Sovereignty & Generous Impact",
    category: "wealth",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1000&q=80",
    affirmation: "Abundant wealth flows to me in golden streams. I enjoy total financial freedom, creating immense value and giving generously.",
    feelings: ["Unshakable Peace", "Pure Generosity", "Zero Scarcity"],
    targetDate: "2026-12-31",
    status: "aligned",
    createdAt: new Date().toISOString().split("T")[0],
  },
  {
    id: "v_init_2",
    title: "Sunlit Oceanfront Coastal Sanctuary",
    category: "lifestyle",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    affirmation: "I live in a breathtaking sunlit residence by the ocean, waking up to sea breezes, birdsong, and serene elegance every day.",
    feelings: ["Spacious Serenity", "Quiet Luxury", "Deep Belonging"],
    targetDate: "2027-06-30",
    status: "nurturing",
    createdAt: new Date().toISOString().split("T")[0],
  },
  {
    id: "v_init_3",
    title: "Ageless Vitality & Radiant Prana",
    category: "health",
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",
    affirmation: "My physical vessel is light, ageless, and bursting with vital lifeforce. Every cell vibrates in golden harmony.",
    feelings: ["Weightless Joy", "Crystal Clarity", "Boundless Stamina"],
    status: "manifested",
    manifestedDate: "2026-07-15",
    createdAt: "2026-05-01",
  },
];

const INITIAL_GRATITUDES: GratitudeEntry[] = [
  {
    id: "grat_1",
    date: new Date().toISOString().split("T")[0],
    items: [
      "Deeply grateful for the warm morning sunlight streaming across my desk, reminding me of life's daily grace.",
      "Grateful for my vibrant, healthy body that carries me effortlessly through every adventure.",
      "Grateful for the subtle synchronicities today confirming that the Universe is orchestrating everything behind the scenes.",
    ],
    vibrationScore: 9,
  },
];

const INITIAL_SYNCHRONICITIES: SynchronicityEntry[] = [
  {
    id: "sync_1",
    date: new Date().toISOString().split("T")[0],
    title: "Repeated 888 Angel Number followed by unexpected revenue wire",
    description: "While contemplating my next business launch, I spotted 888 on two consecutive car license plates. Minutes later, an unexpected wire payment landed in my account!",
    angelNumber: "888",
    category: "wealth",
  },
  {
    id: "sync_2",
    date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    title: "Inquiry from an international dream client out of the blue",
    description: "Yesterday after visualizing global partnerships during my 528Hz meditation, a world-class collaborator reached out via email requesting a private consulting session.",
    angelNumber: "111",
    category: "career",
  },
];

const INITIAL_MANIFESTED: ManifestedItem[] = [
  {
    id: "m_1",
    title: "Secured Dream Sunlit Studio in Prime City Hub 20% Under Budget",
    originalDesireDate: "2026-03-10",
    manifestedDate: "2026-06-28",
    category: "career",
    story: "Practiced the 3-6-9 method for 21 days while totally dropping obsessive attachment. On Day 18, a colleague unexpectedly mentioned an off-market top-floor creative loft with floor-to-ceiling windows at an incredible rate!",
    gratitudeMessage: "Thank you Universe, and thank you higher self for holding the vision! When alignment is established, 3D reality snaps into place effortlessly.",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
  },
];

const INITIAL_SOCIAL_CLIPS: SocialClip[] = [
  {
    id: "clip_1",
    sourcePlatform: "xiaohongshu",
    platformName: "小红书 Xiaohongshu",
    originalUrl: "https://www.xiaohongshu.com/discovery/item/65f9011a000000000d0234a1",
    title: "【吸引力法则】当你开始把‘我想要’变成‘我已拥有’，宇宙的奇迹就发生了",
    content: "博主分享：每天醒来第一件事，不要看手机烦躁，而是花1分钟去闭眼感觉理想中的生活。比如感觉你已经坐在理想的独立办公室里，手里拿着热咖啡，那种从容和丰盛感。当你频次调对了，机会和金钱就会主动来找你！",
    extractedAffirmation: "我深知并感激，丰盛与无限的机会正时刻如源源不断的活水般向我汇聚，我内心充满从容与确定。",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    mediaType: "image",
    category: "wealth",
    tags: ["小红书精选", "隐喻法则", "丰盛心态"],
    createdAt: new Date().toISOString().split("T")[0],
    isFavorite: true,
  },
  {
    id: "clip_2",
    sourcePlatform: "tiktok",
    platformName: "TikTok / 抖音",
    originalUrl: "https://www.tiktok.com/@manifestation_guru/video/73829102",
    title: "Neville Goddard Assumption Law: Live in the End Feeling",
    content: "Remember, your 3D physical environment is merely an echo of your past assumptions. Don't react to temporary appearances! Assume the feeling of your desire fulfilled RIGHT NOW.",
    extractedAffirmation: "I rest in the serene certainty that my ideal vision is already completely realized in the quantum realm and manifested in my physical reality.",
    imageUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80",
    mediaType: "quote",
    category: "spirituality",
    tags: ["TikTok", "NevilleGoddard", "3Dvs4D"],
    createdAt: new Date(Date.now() - 86400000).toISOString().split("T")[0],
    isFavorite: true,
  },
  {
    id: "clip_3",
    sourcePlatform: "instagram",
    platformName: "Instagram",
    originalUrl: "https://www.instagram.com/p/C9x81120aM/",
    title: "Minimalist Oceanfront Villa Visual Sanctuary",
    content: "Architectural inspiration clip saved from IG reels. High ceiling windows overlooking serene clear azure waters and natural oak textures.",
    extractedAffirmation: "I am peacefully aligned with a spacious, sunlit, oceanfront home where every morning brings tranquility and inspiration.",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    mediaType: "image",
    category: "lifestyle",
    tags: ["Instagram", "愿景屋", "静谧豪宅"],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString().split("T")[0],
    isFavorite: false,
  },
];

export const storage = {
  get369Intentions: (): Intention369[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.INTENTIONS_369) || localStorage.getItem("manifestpulse_369_v1");
      return data ? JSON.parse(data) : INITIAL_369;
    } catch {
      return INITIAL_369;
    }
  },
  save369Intentions: (items: Intention369[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.INTENTIONS_369, JSON.stringify(items));
    } catch (e) {}
  },

  get55x5Contracts: (): Contract55x5[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONTRACTS_55X5) || localStorage.getItem("manifestpulse_55x5_v1");
      return data ? JSON.parse(data) : INITIAL_55X5;
    } catch {
      return INITIAL_55X5;
    }
  },
  save55x5Contracts: (items: Contract55x5[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONTRACTS_55X5, JSON.stringify(items));
    } catch (e) {}
  },

  getVisionCards: (): VisionCard[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.VISION_CARDS) || localStorage.getItem("manifestpulse_vision_v1");
      return data ? JSON.parse(data) : INITIAL_VISION_CARDS;
    } catch {
      return INITIAL_VISION_CARDS;
    }
  },
  saveVisionCards: (items: VisionCard[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.VISION_CARDS, JSON.stringify(items));
    } catch (e) {}
  },

  getGratitudes: (): GratitudeEntry[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GRATITUDES) || localStorage.getItem("manifestpulse_gratitude_v1");
      return data ? JSON.parse(data) : INITIAL_GRATITUDES;
    } catch {
      return INITIAL_GRATITUDES;
    }
  },
  saveGratitudes: (items: GratitudeEntry[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.GRATITUDES, JSON.stringify(items));
    } catch (e) {}
  },

  getSynchronicities: (): SynchronicityEntry[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SYNCHRONICITIES) || localStorage.getItem("manifestpulse_sync_v1");
      return data ? JSON.parse(data) : INITIAL_SYNCHRONICITIES;
    } catch {
      return INITIAL_SYNCHRONICITIES;
    }
  },
  saveSynchronicities: (items: SynchronicityEntry[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SYNCHRONICITIES, JSON.stringify(items));
    } catch (e) {}
  },

  getManifestedItems: (): ManifestedItem[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MANIFESTED) || localStorage.getItem("manifestpulse_manifested_v1");
      return data ? JSON.parse(data) : INITIAL_MANIFESTED;
    } catch {
      return INITIAL_MANIFESTED;
    }
  },
  saveManifestedItems: (items: ManifestedItem[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.MANIFESTED, JSON.stringify(items));
    } catch (e) {}
  },

  getSocialClips: (): SocialClip[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SOCIAL_CLIPS) || localStorage.getItem("manifestpulse_clips_v1");
      return data ? JSON.parse(data) : INITIAL_SOCIAL_CLIPS;
    } catch {
      return INITIAL_SOCIAL_CLIPS;
    }
  },
  saveSocialClips: (items: SocialClip[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SOCIAL_CLIPS, JSON.stringify(items));
    } catch (e) {}
  },

  // Export full backup
  exportAllData: (): string => {
    const bundle = {
      intentions369: storage.get369Intentions(),
      contracts55x5: storage.get55x5Contracts(),
      visionCards: storage.getVisionCards(),
      gratitudes: storage.getGratitudes(),
      synchronicities: storage.getSynchronicities(),
      manifested: storage.getManifestedItems(),
      socialClips: storage.getSocialClips(),
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(bundle, null, 2);
  },

  // Import backup
  importData: (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.intentions369) storage.save369Intentions(parsed.intentions369);
      if (parsed.contracts55x5) storage.save55x5Contracts(parsed.contracts55x5);
      if (parsed.visionCards) storage.saveVisionCards(parsed.visionCards);
      if (parsed.gratitudes) storage.saveGratitudes(parsed.gratitudes);
      if (parsed.synchronicities) storage.saveSynchronicities(parsed.synchronicities);
      if (parsed.manifested) storage.saveManifestedItems(parsed.manifested);
      if (parsed.socialClips) storage.saveSocialClips(parsed.socialClips);
      return true;
    } catch {
      return false;
    }
  },
};
