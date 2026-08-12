import { FrequencyPreset, Language } from "../types";

export interface LocalizedFrequencyPreset extends FrequencyPreset {
  enName: string;
  enChakra: string;
  enPurpose: string;
  enDescription: string;
}

export const FREQUENCY_PRESETS: LocalizedFrequencyPreset[] = [
  {
    id: "528",
    hz: 528,
    name: "528 Hz - 奇迹之音与DNA修复",
    enName: "528 Hz · The Miracle Tone & DNA Repair",
    chakra: "心轮 (Heart Chakra)",
    enChakra: "Heart Chakra (Anahata)",
    purpose: "吸引奇迹、显化愿望、激活深层爱与丰盛磁场",
    enPurpose: "Manifesting miracles, opening the heart center, cellular repair & unconditional love",
    color: "from-amber-400 to-emerald-500",
    description: "被誉为‘奇迹之音’或‘爱的频率’，能够协助抚平情绪创伤，重塑正向潜意识信念，促进细胞共振与愿望加速显化。",
    enDescription: "Known as the 'Miracle Tone' or 'Love Frequency'. Renowned for repairing bio-fields, releasing emotional trauma, accelerating positive subconscious manifestation, and restoring quantum vitality.",
  },
  {
    id: "432",
    hz: 432,
    name: "432 Hz - 宇宙黄金律与心灵和谐",
    enName: "432 Hz · Cosmic Harmonic & Nature's Tuning",
    chakra: "全脉轮协同",
    enChakra: "All Chakras Coherence",
    purpose: "释放焦虑、稳定情绪基底、接入自然黄金分割能量",
    enPurpose: "Deep nervous system relaxation, alpha brainwave induction & sacred geometry alignment",
    color: "from-indigo-400 to-purple-500",
    description: "符合宇宙黄金螺旋斐波那契数列的天然谐振频率，能快速降低皮质醇，让大脑进入深度平静祥和的 Alpha 创造波段。",
    enDescription: "Vibrates in harmony with the golden ratio (Phi) and the sacred geometry of nature. Instantly dissolves mental chatter and lowers cortisol, inviting effortless serenity.",
  },
  {
    id: "639",
    hz: 639,
    name: "639 Hz - 灵魂伴侣与人际共鸣",
    enName: "639 Hz · Soulmate Attraction & Heart Harmony",
    chakra: "心轮 & 喉轮",
    enChakra: "Heart & Throat Chakras",
    purpose: "修复亲密关系、吸引正缘灵魂伴侣、增进沟通与包容",
    enPurpose: "Healing interpersonal barriers, magnetic romantic alignment & soul-level communication",
    color: "from-rose-400 to-pink-500",
    description: "专注疗愈人际阻隔与亲密关系阴影，散发出温柔包容的磁场，吸引与你灵魂频率高度契合的人与机遇。",
    enDescription: "Enhances telepathic connection, heals relational wounds, and radiates a magnetic aura that attracts authentic soul partners and compassionate synchronicities.",
  },
  {
    id: "852",
    hz: 852,
    name: "852 Hz - 直觉觉醒与高我连接",
    enName: "852 Hz · Third Eye Awakening & Intuitive Vision",
    chakra: "眉心轮 / 第三眼",
    enChakra: "Third Eye Chakra (Ajna)",
    purpose: "看清幻象、增强直觉敏锐度、接收宇宙隐秘指引",
    enPurpose: "Dissolving illusions, heightened clairvoyance & downloading direct spiritual guidance",
    color: "from-violet-500 to-fuchsia-600",
    description: "打开内在智慧之眼，消融精神层面的执念与过度理性分析，让直觉如泉水般自然流淌，捕捉灵感与同步性迹象。",
    enDescription: "Awakens inner sight and deepens spiritual clarity. Clears overthinking and mental fog, allowing gut instincts and eureka flashes to flow seamlessly.",
  },
  {
    id: "963",
    hz: 963,
    name: "963 Hz - 宇宙合一与松果体激活",
    enName: "963 Hz · Pineal Gland Activation & Oneness",
    chakra: "顶轮 (Crown Chakra)",
    enChakra: "Crown Chakra (Sahasrara)",
    purpose: "接入量子源头场、超越物质限制、达到纯粹灵性丰足",
    enPurpose: "Reconnecting to pure Source consciousness, transcending limitations & quantum unity",
    color: "from-amber-300 to-violet-400",
    description: "回归神圣源头的神圣频率，帮助你在冥想中体验到‘我与宇宙万物同在’的无界意识，让显化不再是费力求索，而是自然流露。",
    enDescription: "The frequency of the Gods. Activates the pineal gland, merges individual identity with the infinite quantum field, turning manifestation from effort into effortless becoming.",
  },
  {
    id: "396",
    hz: 396,
    name: "396 Hz - 释放恐惧与匮乏愧疚",
    enName: "396 Hz · Liberation from Fear, Guilt & Scarcity",
    chakra: "海底轮 (Root Chakra)",
    enChakra: "Root Chakra (Muladhara)",
    purpose: "粉碎配得感低落、消除生存恐惧、扎根安全与信任",
    enPurpose: "Clearing unworthiness wounds, grounding physical security & releasing survival anxiety",
    color: "from-red-500 to-amber-600",
    description: "强力清理深藏于潜意识底层的‘我不够好’、‘我不配拥有’等限制性毒素信念，为你建立坚不可摧的物质安全基底。",
    enDescription: "A powerful sonic purge for subconscious subconscious blocks of 'I am not enough' or 'I don't deserve this'. Establishes an unshakable foundation of safety and deservingness.",
  },
  {
    id: "7.83",
    hz: 7.83,
    name: "7.83 Hz - 舒曼波地球母体脉动",
    enName: "7.83 Hz · Schumann Resonance (Earth's Heartbeat)",
    chakra: "地球之星轮",
    enChakra: "Earth Star Chakra & Biomagnetic Field",
    purpose: "深度接地（Grounding）、消除电磁疲劳、同频自然节律",
    enPurpose: "Deep grounding, electromagnetic detox, circadian balance & bio-energetic alignment",
    color: "from-emerald-400 to-cyan-600",
    description: "地球电离层天然存在的谐振基频，被称为‘地球的心跳’。听此频段能使身心极速归位，感受大地母亲的坚定支持与充能。",
    enDescription: "The fundamental electromagnetic pulse of planet Earth. Entrains brainwaves into grounded equilibrium, wiping away fatigue and anchoring you deeply into the present moment.",
  },
];

export const getFrequencyPreset = (hz: number, lang: Language = "en"): FrequencyPreset => {
  const item = FREQUENCY_PRESETS.find((p) => p.hz === hz) || FREQUENCY_PRESETS[0];
  return {
    id: item.id,
    hz: item.hz,
    name: lang === "zh" ? item.name : item.enName,
    chakra: lang === "zh" ? item.chakra : item.enChakra,
    purpose: lang === "zh" ? item.purpose : item.enPurpose,
    color: item.color,
    description: lang === "zh" ? item.description : item.enDescription,
  };
};
