export type Language = "en" | "zh";

export type ManifestationCategory =
  | "wealth"
  | "career"
  | "love"
  | "health"
  | "spirituality"
  | "lifestyle";

export interface CategoryInfo {
  id: ManifestationCategory;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Intention369 {
  id: string;
  title: string;
  affirmation: string;
  category: ManifestationCategory;
  createdAt: string;
  targetDays: number; // e.g. 21, 33, 45
  logs: {
    [dateKey: string]: {
      morning: string[]; // 3 lines
      afternoon: string[]; // 6 lines
      night: string[]; // 9 lines
      completedAt?: string;
      notes?: string;
    };
  };
  isArchived?: boolean;
  isManifested?: boolean;
}

export interface Contract55x5 {
  id: string;
  affirmation: string;
  category: ManifestationCategory;
  startDate: string;
  targetDays: number; // 5 days
  dailyLogs: {
    [dayIndex: number]: { // 1 to 5
      date: string;
      lines: string[]; // up to 55
      completed: boolean;
      completedAt?: string;
      reflection?: string;
    };
  };
  isCompleted?: boolean;
}

export interface VisionCard {
  id: string;
  title: string;
  category: ManifestationCategory;
  imageUrl: string;
  affirmation: string;
  feelings: string[];
  targetDate?: string;
  status: "nurturing" | "aligned" | "manifested";
  manifestedDate?: string;
  notes?: string;
  createdAt: string;
}

export interface OracleCard {
  id: string;
  name: string;
  englishName: string;
  number: string;
  category: ManifestationCategory;
  theme: string;
  keyword: string;
  affirmation: string;
  insight: string;
  actionGuidance: string;
  frequency: string;
  symbol: string;
  colorGradient: string;
}

export interface GratitudeEntry {
  id: string;
  date: string;
  items: string[];
  vibrationScore: number; // 1-10
}

export interface SynchronicityEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  angelNumber?: string; // e.g. 111, 444, 777, 888
  category: ManifestationCategory;
}

export interface ManifestedItem {
  id: string;
  title: string;
  originalDesireDate: string;
  manifestedDate: string;
  category: ManifestationCategory;
  story: string;
  gratitudeMessage: string;
  imageUrl?: string;
}

export interface FrequencyPreset {
  id: string;
  hz: number;
  name: string;
  chakra: string;
  purpose: string;
  color: string;
  description: string;
}

export type SocialPlatform =
  | "xiaohongshu"
  | "tiktok"
  | "instagram"
  | "twitter"
  | "youtube"
  | "wechat"
  | "pinterest"
  | "other";

export interface SocialClip {
  id: string;
  sourcePlatform: SocialPlatform;
  platformName: string;
  originalUrl?: string;
  title: string;
  content: string;
  extractedAffirmation?: string;
  imageUrl?: string;
  mediaType: "image" | "video" | "quote" | "audio";
  category: ManifestationCategory;
  tags: string[];
  createdAt: string;
  isFavorite: boolean;
}

export type ActiveTab =
  | "dashboard"
  | "369"
  | "55x5"
  | "vision"
  | "clips"
  | "ai-mentor"
  | "oracle"
  | "journal"
  | "breathing";
