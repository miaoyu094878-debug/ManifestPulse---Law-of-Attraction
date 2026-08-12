import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI client
function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API: Refine Intention to High-Frequency Present-Tense Manifestation
app.post("/api/manifest/refine", async (req, res) => {
  const { rawIntention = "Financial sovereignty and time freedom", category = "wealth", language = "en" } = req.body;

  const isEn = language !== "zh";

  const fallbackResult = isEn
    ? {
        affirmations: [
          {
            text: `I am overflowing with immense gratitude now that infinite wealth and freedom flow into my reality effortlessly every single day.`,
            theme: "Core Coherence & Abundance",
            frequency: "528Hz Miracle Resonance",
          },
          {
            text: `My biomagnetic energy field is continuously attracting the ideal collaborators, windfalls, and synchronicities aligned with my highest vision.`,
            theme: "Law of Magnetic Attraction",
            frequency: "432Hz Cosmic Harmony",
          },
          {
            text: `With every breath I take, I deeply feel the boundless support, luxury, and peace of the universe holding me.`,
            theme: "Unconditional Allowing",
            frequency: "639Hz Heart Equilibrium",
          },
        ],
        analysis: `Your raw desire has been transmuted: the subtle undertones of anxiety and craving have been dissolved into commanding present-tense gratitude. When writing these, focus on the warmth in your chest and feel the relief that it is already done.`,
      }
    : {
        affirmations: [
          {
            text: `我由衷感激我现在已经沉浸在${rawIntention.replace(/想要|希望|能够/g, "")}的无限丰盛与自由之中。`,
            theme: "核心同频",
            frequency: "528Hz 奇迹转化",
          },
          {
            text: `我的能量场正在源源不断地吸引与${rawIntention.replace(/想要|希望|能够/g, "")}完美契合的所有人事物。`,
            theme: "吸引法则",
            frequency: "432Hz 宇宙共振",
          },
          {
            text: `在每一天的呼吸中，我都深切感受着宇宙对我的全然支持与无限回馈。`,
            theme: "全然信任",
            frequency: "639Hz 关系和谐",
          },
        ],
        analysis: `原意图已剔除潜在的“匮乏与渴求”语态，转化为“已经拥有”的高维感激状态。当您书写这些肯定句时，请把注意力集中在心轮处，体会松弛与确信。`,
      };

  try {
    const ai = getGenAIClient();
    if (!ai) {
      return res.json(fallbackResult);
    }

    const prompt = isEn
      ? `You are an elite Quantum Manifestation Master and subconscious alignment mentor, deeply versed in the Law of Attraction, Neville Goddard's "Feeling is the Secret", and quantum physics.
The user provided a raw desire/intention:
"${rawIntention}" (Category: ${category})

Please purify this intention: eradicate all subtle frequencies of craving, begging, scarcity, or future-tense longing. Transmute it into 3 sovereign, commanding present-tense affirmations vibrating with joyful gratitude and relief.

Respond ONLY with valid JSON in this exact structure:
{
  "affirmations": [
    {
      "text": "Powerful present-tense affirmation 1 (charged with certainty and joy, 15-30 words)",
      "theme": "Core Theme (e.g. Sovereign Wealth & Ease)",
      "frequency": "Recommended Resonance Frequency (e.g. 528Hz Miracle Wave)"
    },
    {
      "text": "Affirmation 2 (focused on effortless cosmic orchestration)",
      "theme": "Magnetic Flow",
      "frequency": "432Hz Cosmic Equilibrium"
    },
    {
      "text": "Affirmation 3 (focused on bodily relaxation and living from the wish fulfilled)",
      "theme": "Deep Embodiment",
      "frequency": "639Hz Heart Alignment"
    }
  ],
  "analysis": "Concise, razor-sharp subconscious frequency diagnosis and guidance for the user's nervous system (under 60 words)."
}`
      : `你是一位精通吸引力法则（Law of Attraction）、意识显化理论（Neville Goddard 感觉即秘密）的资深显化导师。
用户提出了一个原始愿望或意图：
"${rawIntention}" (分类: ${category})

请对该意图进行深度“意识提纯”与“频率重构”，消除匮乏感、焦虑感、乞求语态，将其转化为拥有感、现在进行时、深层感恩的顶频显化肯定句。

请输出纯 JSON 格式：
{
  "affirmations": [
    {
      "text": "强有力的现在完成时肯定句1（充满喜悦与笃定，20-40字）",
      "theme": "核心主题（如：全然富足）",
      "frequency": "推荐共振频率（如：528Hz 转化与奇迹）"
    },
    {
      "text": "肯定句2（侧重宇宙支持与水到渠成）",
      "theme": "维度2",
      "frequency": "432Hz 自然和谐"
    },
    {
      "text": "肯定句3（侧重身心合一与当下拥有的幸福感）",
      "theme": "维度3",
      "frequency": "639Hz 连结与爱"
    }
  ],
  "analysis": "简明透彻的潜意识频率分析与调频建议（100字以内）"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const resultText = response.text || "{}";
    const parsed = JSON.parse(resultText);
    return res.json(parsed);
  } catch (error: any) {
    console.error("Refine API error (using fallback):", error?.message);
    return res.json(fallbackResult);
  }
});

// API: Scripting Method (Future Diary / Sensory Scripting)
app.post("/api/manifest/script", async (req, res) => {
  const { dreamTopic = "An extraordinarily abundant, inspired life", timeframe = "one year from today", language = "en" } = req.body;

  const isEn = language !== "zh";

  const fallbackScript = isEn
    ? {
        title: `Gratitude Journal from ${timeframe}`,
        scriptContent: `Today is ${timeframe}, and as the golden morning sunlight washes across my serene living sanctuary, I sit with a warm cup of ceremonial tea, my heart overflowing with tears of quiet joy and profound awe.\n\nLooking back over this past year, everything unfolded with divine elegance. Everything regarding "${dreamTopic}" is now my everyday reality. I wake up each morning completely unhurried, energized by meaningful creative ventures that elevate people across the globe.\n\nAbundant money, brilliant partnerships, and lavish ease flow to me continuously from channels I could never have planned. I am deeply thankful to the Universe and to myself for daring to believe, letting go, and living from the feeling of the wish fulfilled. It is all so breathtakingly real. Thank you, thank you, thank you.`,
        sensoryAnchors: {
          visual: "Warm golden light pooling on polished hardwood floors, panoramic sunlit windows, expansive and uncluttered space.",
          auditory: "Gentle ocean breeze rustling soft linen curtains, birdsong in the courtyard, a steady and calm heartbeat.",
          tactile: "The smooth warmth of ceramic mug in hands, a completely relaxed nervous system with shoulders dropped.",
          emotion: "Unshakable serenity, majestic ease, and an overwhelming wave of grateful certainty.",
        },
      }
    : {
        title: `来自${timeframe}的感恩手记`,
        scriptContent: `今天是${timeframe}，当清晨的第一缕柔和阳光照进我的房间，我坐在舒适的软椅上，端着温热的香茗，内心满溢着难以言喻的平静与感动。\n\n回顾过去的这一年，一切都如同神圣精妙的画卷般自然展开。关于“${dreamTopic}”的一切，如今都已真实地成为了我日常生活的底色。\n\n我清晰地看到自己每天都在做着发自内心热爱的事情，身边的伙伴与家人都因我的充盈而感到温暖喜悦。金钱与资源以各种不可思议且轻松自如的方式持续流向我。\n\n我发自内心地感激宇宙与更高的自我，感谢自己在当初选择坚信、选择放松并全然接纳这一切。我现在拥有的一切，都是如此完美而神圣。谢谢，谢谢，谢谢。`,
        sensoryAnchors: {
          visual: "阳光洒在光洁地板上的金色光斑，开阔明亮的视野与自由舒展的空间",
          auditory: "微风吹拂窗帘的沙沙声，远处传来的鸟鸣，内心宁静平稳的节律",
          tactile: "手中温热陶瓷杯的质感，全身每一个细胞都在放松深呼吸",
          emotion: "深度的松弛、笃定与无条件的深深感激",
        },
      };

  try {
    const ai = getGenAIClient();
    if (!ai) {
      return res.json(fallbackScript);
    }

    const prompt = isEn
      ? `You are an acclaimed master of Future Scripting and the Neville Goddard method of living in the end.
Write a deeply evocative, 1st-person sensory journal entry dated 【${timeframe}】, describing a day in the life where the dream is already fully manifested.
Dream Scenario: ${dreamTopic}

Respond ONLY with valid JSON in this exact structure:
{
  "title": "Poetic, inspiring script title",
  "scriptContent": "Rich 1st-person future diary entry (180-280 words). Emphasize the morning awakening, sensory details, the effortless unfolding of wealth/love/purpose, and emotional gratitude.",
  "sensoryAnchors": {
    "visual": "Specific visual details and aesthetics",
    "auditory": "Environmental and internal sounds",
    "tactile": "Physical sensations and relaxed bodily feelings",
    "emotion": "Dominant emotional frequency"
  }
}`
      : `你是一位精通戏剧化潜意识剧本法（Scripting Manifestation）的引导导师。
请以【${timeframe}】的第一人称视角，撰写一篇充满五感细节、现在完成时、热泪盈眶般的未来感恩日记。
梦想主题：${dreamTopic}

请输出纯 JSON 格式：
{
  "title": "富有诗意与力量的剧本标题",
  "scriptContent": "长篇未来第一人称日记（250-400字，描写早晨醒来的细节、身处其中的喜悦、不可思议的同步性、对宇宙与自己的无尽感恩）",
  "sensoryAnchors": {
    "visual": "视觉细节画面",
    "auditory": "听觉环境声音",
    "tactile": "身体感觉触感",
    "emotion": "核心主导情绪"
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const resultText = response.text || "{}";
    const parsed = JSON.parse(resultText);
    return res.json(parsed);
  } catch (error: any) {
    console.error("Script API error (using fallback):", error?.message);
    return res.json(fallbackScript);
  }
});

// API: Reframe Limiting Belief
app.post("/api/manifest/reframe", async (req, res) => {
  const { limitingThought = "I feel like I'm not ready or good enough", language = "en" } = req.body;

  const isEn = language !== "zh";

  const fallbackReframe = isEn
    ? {
        empoweringTruth: `I am a divine, sovereign extension of the infinite universe. My worth is an inherent cosmic constant, not something I have to earn or prove.`,
        insights: `The thought "${limitingThought}" is merely an obsolete defensive loop created by the ego to avoid vulnerability. The quantum truth is: the universe does not demand perfection before blessing you. The moment you embody self-sovereignty, reality bends to match.`,
      }
    : {
        empoweringTruth: `我是宇宙无尽丰盛的自然延伸，我当下的存在本身就已经拥有全然的价值与被爱的配得感。`,
        insights: `“${limitingThought}”只是过去为了保护你而产生的一种防御性思维习惯。真相是：宇宙并不要求你完美才给予你支持，当你敢于接纳自己的完整，真正的奇迹就会毫无阻力地降临。`,
      };

  try {
    const ai = getGenAIClient();
    if (!ai) {
      return res.json(fallbackReframe);
    }

    const prompt = isEn
      ? `The user entered a limiting belief / subconscious resistance blocking their manifestation:
"${limitingThought}"

As a Quantum Cognitive Reconstructor, dissolve this illusion and establish an immutable sovereign truth.
Respond ONLY with valid JSON:
{
  "empoweringTruth": "Electrifying, profound sovereign truth affirmation (25-45 words)",
  "insights": "Quantum cognitive breakdown explaining why the old belief was an illusion and how to release it somatically (under 70 words)"
}`
      : `用户输入了一个阻碍显化的限制性信念/消极念头：
"${limitingThought}"

请作为高维认知重构导师，进行信念瓦解与宇宙真理重设：
请输出纯 JSON：
{
  "empoweringTruth": "力量型宇宙真理替代肯定句（30-60字，强有力、直击心灵）",
  "insights": "从量子认知与潜意识角度，剖析为何旧信念是虚妄的，以及如何从身体感觉上解绑（100字以内）"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const resultText = response.text || "{}";
    const parsed = JSON.parse(resultText);
    return res.json(parsed);
  } catch (error: any) {
    console.error("Reframe API error (using fallback):", error?.message);
    return res.json(fallbackReframe);
  }
});

// API: Oracle Deep Reading
app.post("/api/manifest/oracle", async (req, res) => {
  const { cardName = "Infinite Abundance", cardTheme = "Cosmic Supply", userQuestion = "", language = "en" } = req.body;

  const isEn = language !== "zh";

  const fallbackReading = isEn
    ? {
        interpretation: `The arrival of 【${cardName}】 reveals that your inquiry regarding "${userQuestion || "your current timeline"}" is at a pivotal tipping point of materialization. The Universe urges you to stop forcing through willpower and shift immediately into receptive, relaxed allowing.`,
        suggestion: `Take 3 slow, diaphragmatic breaths today while affirming: "I trust the divine choreography of the cosmos. Everything is organizing for my highest fulfillment."`,
      }
    : {
        interpretation: `【${cardName}】的出现表明，你所关注的“${userQuestion || "当前课题"}”正处于能量转化与显化的临界点。宇宙正在提醒你：停止过度用力，从“追逐”切换到“允许”与“接收”。`,
        suggestion: `今天找一个安静的时刻，做3组缓慢深长的呼吸，在心中默念：“我信任宇宙的神圣安排，一切都在以对我和所有人最高的福祉展开。”`,
      };

  try {
    const ai = getGenAIClient();
    if (!ai) {
      return res.json(fallbackReading);
    }

    const prompt = isEn
      ? `The user drew the manifestation oracle card 【${cardName}】 (Theme: ${cardTheme}).
User's specific situation or question:
"${userQuestion}"

Deliver an empowering, deeply intuitive oracle reading in a wise, compassionate tone.
Respond ONLY with valid JSON:
{
  "interpretation": "In-depth energetic diagnosis and spiritual insight (80-130 words)",
  "suggestion": "Specific micro-action or somatic frequency practice for today (25-45 words)"
}`
      : `用户抽到了显化神谕卡【${cardName}】（主题：${cardTheme}）。
用户的具体困惑或提问是：
"${userQuestion}"

请以充满智慧、慈悲与深层启发性的神谕使者口吻，为用户进行深度解卡指引。
请输出纯 JSON：
{
  "interpretation": "核心深度解读与能量洞察（120-180字）",
  "suggestion": "具体而微小的今日调频微行动（40-70字）"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const resultText = response.text || "{}";
    const parsed = JSON.parse(resultText);
    return res.json(parsed);
  } catch (error: any) {
    console.error("Oracle API error (using fallback):", error?.message);
    return res.json(fallbackReading);
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ManifestPulse server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
