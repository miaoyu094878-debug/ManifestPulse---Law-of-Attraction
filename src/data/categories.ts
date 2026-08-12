import { CategoryInfo, ManifestationCategory, Language } from "../types";

export interface LocalizedCategoryInfo extends CategoryInfo {
  enName: string;
  enDescription: string;
}

export const CATEGORIES: LocalizedCategoryInfo[] = [
  {
    id: "wealth",
    name: "财富与丰盛",
    enName: "Wealth & Infinite Abundance",
    icon: "Coins",
    color: "from-[#C48B5E] to-[#A76D43]",
    description: "金钱涌流、被动收入、财富自由与丰盛意识",
    enDescription: "Effortless cashflow, multiple income streams, financial sovereignty & abundance mindset",
  },
  {
    id: "career",
    name: "事业与创造",
    enName: "Career, Purpose & Mastery",
    icon: "Briefcase",
    color: "from-[#5B738A] to-[#425567]",
    description: "理想工作、创业成功、项目推进与天赋才华绽放",
    enDescription: "Dream projects, entrepreneurial breakthroughs, creative genius & global recognition",
  },
  {
    id: "love",
    name: "真爱与关系",
    enName: "Love, Soulmate & Magnetic Connection",
    icon: "Heart",
    color: "from-[#B86B65] to-[#9E514B]",
    description: "灵魂伴侣、亲密和谐、深层连接与人际磁场吸引",
    enDescription: "Deep soulful intimacy, divine counterpart attraction, unconditional love & harmony",
  },
  {
    id: "health",
    name: "身心与活力",
    enName: "Health, Radiance & Vitality",
    icon: "Sparkles",
    color: "from-[#5B7B64] to-[#43604C]",
    description: "充沛精力、细胞自愈、体态轻盈与内在宁静平衡",
    enDescription: "Cellular rejuvenation, boundless physical energy, glowing presence & inner equilibrium",
  },
  {
    id: "lifestyle",
    name: "理想生活与旅行",
    enName: "Dream Lifestyle & World Travel",
    icon: "Compass",
    color: "from-[#52848A] to-[#3B666C]",
    description: "梦想居所、环球旅居、自由时间与品质人生体验",
    enDescription: "Sanctuary living, globe-trotting freedom, bespoke experiences & spacious living",
  },
  {
    id: "spirituality",
    name: "灵性觉醒与高我",
    enName: "Spiritual Awakening & Higher Self",
    icon: "Eye",
    color: "from-[#7C6E8F] to-[#605273]",
    description: "直觉提升、同步性显化、臣服宇宙与内在开悟",
    enDescription: "Intuitive expansion, quantum synchronicities, surrendering into flow & cosmic unity",
  },
];

export const getCategoryInfo = (
  id: ManifestationCategory,
  lang: Language = "en"
): CategoryInfo => {
  const item = CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
  return {
    id: item.id,
    name: lang === "zh" ? item.name : item.enName,
    icon: item.icon,
    color: item.color,
    description: lang === "zh" ? item.description : item.enDescription,
  };
};
