import { ConstitutionType, QuestionData, Language } from './types';

// Updated to the official standard page
export const TCM_STANDARD_URL = "https://std.samr.gov.cn/gb/search/gbDetailed?id=F963FFE38B4E7283E05397BE0A0AE4A7";

export const QUESTIONS_DATA: QuestionData[] = [
  // Qi Deficiency (气虚)
  { 
    id: 1, 
    type: ConstitutionType.QiXu, 
    text: { 
      en: "Do you easily get short of breath or breathless?", 
      zh: "您容易疲乏或气短吗？" 
    },
    explanation: {
      en: "Fatigue: Mental exhaustion and physical weakness. Short of breath: Panting or feeling out of breath after light activity.",
      zh: "疲乏：指精神疲惫，全身乏力。气短：指呼吸短促，接不上气。"
    }
  },
  { 
    id: 2, 
    type: ConstitutionType.QiXu, 
    text: { 
      en: "Do you easily catch colds?", 
      zh: "您容易感冒吗？" 
    },
    explanation: {
      en: "More frequently than average (e.g., more than 2-3 times a year) or takes longer to recover.",
      zh: "指每年感冒次数较多，或者感冒后不容易好。"
    }
  },
  { 
    id: 3, 
    type: ConstitutionType.QiXu, 
    text: { 
      en: "Do you sweat easily even with little activity?", 
      zh: "您活动量稍大就容易出汗吗？" 
    },
    explanation: {
      en: "Spontaneous sweating not caused by hot weather or heavy clothing.",
      zh: "指非因天气炎热、衣被过厚或剧烈活动而容易出汗（自汗）。"
    }
  },
  
  // Yang Deficiency (阳虚)
  { 
    id: 4, 
    type: ConstitutionType.YangXu, 
    text: { 
      en: "Are your hands and feet often cold?", 
      zh: "您手脚平时经常发凉吗？" 
    },
    explanation: {
      en: "Extremities feel cold to the touch or difficult to warm up.",
      zh: "指手足温度明显低于常人，或感觉冰凉。"
    }
  },
  { 
    id: 5, 
    type: ConstitutionType.YangXu, 
    text: { 
      en: "Does your stomach involve discomfort after eating cold food?", 
      zh: "您吃凉的东西会感到胃部不舒服吗？" 
    },
    explanation: {
      en: "Pain, bloating, or diarrhea triggered by cold drinks or raw foods.",
      zh: "指进食生冷食物或饮料后，容易出现胃痛、腹胀或拉肚子。"
    }
  },
  { 
    id: 6, 
    type: ConstitutionType.YangXu, 
    text: { 
      en: "Do you generally feel afraid of the cold?", 
      zh: "您比一般人更怕冷吗？" 
    },
    explanation: {
      en: "Wearing more clothes than others in the same environment.",
      zh: "在同样的温度下，比周围人穿得厚，或更不耐寒。"
    }
  },

  // Yin Deficiency (阴虚)
  { 
    id: 7, 
    type: ConstitutionType.YinXu, 
    text: { 
      en: "Do you feel hot in your palms and soles?", 
      zh: "您感到手心脚心发热吗？" 
    },
    explanation: {
      en: "A sensation of heat in the hands, feet, and sometimes chest.",
      zh: "自觉手心、脚心发烫，有时伴有胸口烦热。"
    }
  },
  { 
    id: 8, 
    type: ConstitutionType.YinXu, 
    text: { 
      en: "Is your mouth and throat often dry?", 
      zh: "您感到口干咽燥吗？" 
    },
    explanation: {
      en: "Feeling thirsty or dry throat, especially slightly relieved by drinking water.",
      zh: "经常感觉口渴，或者喉咙干涩。"
    }
  },
  { 
    id: 9, 
    type: ConstitutionType.YinXu, 
    text: { 
      en: "Do you have dry stools or constipation?", 
      zh: "您经常大便干燥吗？" 
    },
    explanation: {
      en: "Hard, dry stools that are difficult to pass.",
      zh: "指大便干结，排便困难。"
    }
  },

  // Phlegm-Dampness (痰湿)
  { 
    id: 10, 
    type: ConstitutionType.TanShi, 
    text: { 
      en: "Do you feel your chest is stuffy or congested?", 
      zh: "您感到胸闷或腹部胀满吗？" 
    },
    explanation: {
      en: "A feeling of oppression in the chest or fullness in the abdomen.",
      zh: "自觉胸部憋闷，甚至呼吸不畅；或腹部胀满不适。"
    }
  },
  { 
    id: 11, 
    type: ConstitutionType.TanShi, 
    text: { 
      en: "Do you have a lot of phlegm in your throat?", 
      zh: "您感到痰多吗？" 
    },
    explanation: {
      en: "Frequently needing to clear throat or spit out phlegm.",
      zh: "指咽喉部经常有痰，或感觉喉咙不清爽。"
    }
  },
  { 
    id: 12, 
    type: ConstitutionType.TanShi, 
    text: { 
      en: "Do you feel your body is heavy and lethargic?", 
      zh: "您觉得身体沉重不轻松吗？" 
    },
    explanation: {
      en: "Feeling like the body is weighed down, laziness, or lack of desire to move.",
      zh: "感觉身体沉重，懒得动弹，像穿了湿衣服一样。"
    }
  },

  // Damp-Heat (湿热)
  { 
    id: 13, 
    type: ConstitutionType.ShiRe, 
    text: { 
      en: "Is your face often oily?", 
      zh: "您面部鼻部有油腻感吗？" 
    },
    explanation: {
      en: "Skin feels greasy or shiny, especially on the forehead and nose.",
      zh: "指面部油脂分泌旺盛，洗脸后不久又油光满面。"
    }
  },
  { 
    id: 14, 
    type: ConstitutionType.ShiRe, 
    text: { 
      en: "Are you prone to acne or pimples?", 
      zh: "您易生痤疮或疮疖吗？" 
    },
    explanation: {
      en: "Frequent breakouts of red, painful pimples or boils.",
      zh: "指面部或背部容易出现红肿疼痛的痘痘或脓包。"
    }
  },
  { 
    id: 15, 
    type: ConstitutionType.ShiRe, 
    text: { 
      en: "Do you often have a bitter taste in your mouth?", 
      zh: "您常感到口苦吗？" 
    },
    explanation: {
      en: "A bitter taste in the mouth, especially in the morning.",
      zh: "指口中有苦味，早晨起床时尤为明显。"
    }
  },

  // Blood Stasis (血瘀)
  { 
    id: 16, 
    type: ConstitutionType.XueYu, 
    text: { 
      en: "Is your skin dull or do you have dark circles under your eyes?", 
      zh: "您的皮肤晦暗或有色斑吗？" 
    },
    explanation: {
      en: "Skin lacks luster, looks dark, or has pigmentation spots.",
      zh: "指面色发暗无光泽，或眼眶周围发黑，或面部有褐斑。"
    }
  },
  { 
    id: 17, 
    type: ConstitutionType.XueYu, 
    text: { 
      en: "Do you have unexplained bruises easily?", 
      zh: "您身上容易出现淤青吗？" 
    },
    explanation: {
      en: "Bruising after minor bumps or without obvious cause.",
      zh: "指不知不觉中皮肤出现青紫斑块，或轻微磕碰后易留淤青。"
    }
  },
  { 
    id: 18, 
    type: ConstitutionType.XueYu, 
    text: { 
      en: "Do you experience forgetfulness frequently?", 
      zh: "您容易健忘吗？" 
    },
    explanation: {
      en: "Forgetting things easily recently.",
      zh: "指近期记忆力减退，刚刚做过的事或说过的话转头就忘。"
    }
  },

  // Qi Stagnation (气郁)
  { 
    id: 19, 
    type: ConstitutionType.QiYu, 
    text: { 
      en: "Do you often feel depressed or unhappy?", 
      zh: "您经常感到闷闷不乐吗？" 
    },
    explanation: {
      en: "Feeling low, moody, or anxious for no major reason.",
      zh: "指情绪低落，心情不愉快，或容易焦虑。"
    }
  },
  { 
    id: 20, 
    type: ConstitutionType.QiYu, 
    text: { 
      en: "Do you often sigh unconsciously?", 
      zh: "您经常无意识叹气吗？" 
    },
    explanation: {
      en: "Long, deep breaths (sighing) make you feel better.",
      zh: "指经常不自觉地长出气（叹气），感觉这样舒服一些。"
    }
  },
  { 
    id: 21, 
    type: ConstitutionType.QiYu, 
    text: { 
      en: "Do you feel fullness or distension in your flanks/ribs?", 
      zh: "您感到两胁（肋骨侧）胀痛吗？" 
    },
    explanation: {
      en: "Discomfort or pain on the sides of the chest/rib cage.",
      zh: "指胸廓两侧（肋骨部位）感觉胀满、疼痛或不适。"
    }
  },

  // Special Constitution (特禀)
  { 
    id: 22, 
    type: ConstitutionType.TeBing, 
    text: { 
      en: "Do you often have allergic reactions (sneezing, blocked nose) without a cold?", 
      zh: "您没有感冒时也容易打喷嚏、流鼻涕吗？" 
    },
    explanation: {
      en: "Allergic rhinitis symptoms.",
      zh: "指过敏性鼻炎症状，接触粉尘、冷空气等易发作。"
    }
  },
  { 
    id: 23, 
    type: ConstitutionType.TeBing, 
    text: { 
      en: "Does your skin easily break out in hives or itch?", 
      zh: "您的皮肤容易起荨麻疹吗？" 
    },
    explanation: {
      en: "Red, itchy welts on the skin (urticaria) or allergic dermatitis.",
      zh: "指皮肤容易出现风团（风疹块），瘙痒剧烈。"
    }
  },
  { 
    id: 24, 
    type: ConstitutionType.TeBing, 
    text: { 
      en: "Are you sensitive to pollen, seasons, or certain foods?", 
      zh: "您对花粉、季节或某种食物过敏吗？" 
    },
    explanation: {
      en: "Known allergies to environmental factors or diet.",
      zh: "指已知的过敏源，如花粉症、海鲜过敏等。"
    }
  },
  
  // Balanced (平和)
  { 
    id: 25, 
    type: ConstitutionType.PingHe, 
    text: { 
      en: "Do you generally feel energetic?", 
      zh: "您平时精力充沛吗？" 
    },
    explanation: {
      en: "Feeling vibrant and not easily fatigued.",
      zh: "指精神饱满，充满活力，不觉得疲累。"
    }
  },
  { 
    id: 26, 
    type: ConstitutionType.PingHe, 
    text: { 
      en: "Is your sleep quality generally good?", 
      zh: "您睡眠质量好吗？" 
    },
    explanation: {
      en: "Falling asleep easily, sleeping soundly, and waking up refreshed.",
      zh: "指入睡容易，夜间梦少，醒后头脑清醒。"
    }
  },
  { 
    id: 27, 
    type: ConstitutionType.PingHe, 
    text: { 
      en: "Do you have a good appetite?", 
      zh: "您胃口好吗？" 
    },
    explanation: {
      en: "Eating normally with enjoyment, no digestive issues.",
      zh: "指食欲正常，进食津津有味。"
    }
  },
];

export const CONSTITUTION_NAMES: Record<ConstitutionType, { en: string; zh: string }> = {
  [ConstitutionType.PingHe]: { en: "Balanced (PingHe)", zh: "平和质" },
  [ConstitutionType.QiXu]: { en: "Qi Deficiency", zh: "气虚质" },
  [ConstitutionType.YangXu]: { en: "Yang Deficiency", zh: "阳虚质" },
  [ConstitutionType.YinXu]: { en: "Yin Deficiency", zh: "阴虚质" },
  [ConstitutionType.TanShi]: { en: "Phlegm-Dampness", zh: "痰湿质" },
  [ConstitutionType.ShiRe]: { en: "Damp-Heat", zh: "湿热质" },
  [ConstitutionType.XueYu]: { en: "Blood Stasis", zh: "血瘀质" },
  [ConstitutionType.QiYu]: { en: "Qi Stagnation", zh: "气郁质" },
  [ConstitutionType.TeBing]: { en: "Special Constitution", zh: "特禀质" },
};

export const CONSTITUTION_DESCRIPTIONS: Record<ConstitutionType, { en: string; zh: string }> = {
  [ConstitutionType.PingHe]: {
    en: "Your body is in a state of balance. Yin, Yang, Qi, and Blood are harmonious.",
    zh: "体质平和，阴阳气血调和。面色红润，精力充沛，睡眠良好，适应能力强。"
  },
  [ConstitutionType.QiXu]: {
    en: "Your vital energy (Qi) is low. You may fatigue easily and have a weak voice.",
    zh: "元气不足。容易疲乏，气短，自汗，肌肉松软，性格内向，易感冒。"
  },
  [ConstitutionType.YangXu]: {
    en: "You lack sufficient 'Yang' heat. You tend to feel cold and have cold extremities.",
    zh: "阳气不足，以畏寒怕冷为主要特征。手脚冰凉，喜热饮食，精神不振。"
  },
  [ConstitutionType.YinXu]: {
    en: "You lack 'Yin' fluid/moisture. You tend to feel internal heat and dryness.",
    zh: "阴液亏少，以口燥咽干、手足心热为主要特征。性情急躁，外向好动。"
  },
  [ConstitutionType.TanShi]: {
    en: "Fluid metabolism is poor, leading to accumulation of dampness/phlegm.",
    zh: "痰湿凝聚。体形肥胖，腹部肥满，口黏苔腻，面部油脂较多。"
  },
  [ConstitutionType.ShiRe]: {
    en: "Internal dampness has generated heat. Oily skin and bitter taste are common.",
    zh: "湿热内蕴。面垢油光，易生痤疮，口苦口臭，身重困倦，性情急躁。"
  },
  [ConstitutionType.XueYu]: {
    en: "Blood circulation is sluggish. Pain or dark spots may occur.",
    zh: "血行不畅。肤色晦暗，色素沉着，容易出现瘀斑，口唇黯淡。"
  },
  [ConstitutionType.QiYu]: {
    en: "Energy flow is blocked, often due to emotional stress.",
    zh: "气机郁滞。神情抑郁，忧虑脆弱，经常叹气，肋骨部位胀痛。"
  },
  [ConstitutionType.TeBing]: {
    en: "You have a sensitive constitution, prone to allergies or genetic conditions.",
    zh: "先天失常，以生理缺陷、过敏反应等为主要特征。易患哮喘、荨麻疹。"
  },
};

export const ANSWER_OPTIONS = [
  { value: 1, label: { en: "Never", zh: "没有 (根本不)" } },
  { value: 2, label: { en: "Rarely", zh: "很少 (有一点)" } },
  { value: 3, label: { en: "Sometimes", zh: "有时 (有些)" } },
  { value: 4, label: { en: "Often", zh: "经常 (相当)" } },
  { value: 5, label: { en: "Always", zh: "总是 (非常)" } },
];

export const UI_TEXT = {
  title: { en: "TCM Constitution Analyzer", zh: "中医体质辨识" },
  subtitle: { en: "TCM Harmony", zh: "中医养生" },
  heroTitle: { en: "Know Your Constitution", zh: "了解您的中医体质" },
  heroDesc: {
    en: "Traditional Chinese Medicine identifies 9 body constitution types. Understanding yours is the key to personalized health, diet, and harmony.",
    zh: "中医将人的体质分为9种。了解您的体质是进行个性化养生、饮食调理和疾病预防的关键。"
  },
  sourceRef: {
    en: "Based on 'Classification and Determination of TCM Constitution' (ZYYXH/T157-2009)",
    zh: "引用标准：《中医体质分类与判定》"
  },
  viewSource: { en: "View Standard", zh: "查看全文" },
  heroTip: { en: "Answer based on your experience in the last 3-12 months.", zh: "请根据您最近3-12个月的体验回答。" },
  heroTime: { en: "Takes about 2 minutes.", zh: "预计耗时 2 分钟。" },
  startBtn: { en: "Start Assessment", zh: "开始测评" },
  retakeBtn: { en: "Retake", zh: "重新测试" },
  questionProgress: { en: "Question", zh: "问题" },
  of: { en: "of", zh: "/" },
  answerHonest: { en: "Answer honestly based on your experience.", zh: "请根据您的真实感受作答。" },
  primaryType: { en: "Primary Type", zh: "主要体质" },
  tendencies: { en: "Tendencies", zh: "倾向体质" },
  mixed: { en: "Mixed / Balanced", zh: "混合 / 平和" },
  allScores: { en: "All Scores", zh: "详细得分" },
  analysisTitle: { en: "Personalized Health Analysis", zh: "个性化健康建议" },
  poweredBy: { en: "Powered by Gemini AI", zh: "基于 Gemini AI 智能分析" },
  consulting: { en: "Consulting the ancient texts...", zh: "正在解读您的体质..." },
  error: { en: "Unable to generate advice.", zh: "暂时无法生成建议。" },
  disclaimer: {
    en: "Disclaimer: This application provides health information based on TCM theories for educational purposes only. It does not provide medical diagnosis or treatment.",
    zh: "免责声明：本应用基于中医理论提供健康资讯，仅供参考，不作为医疗诊断或治疗依据。如有身体不适，请咨询专业医师。"
  }
};