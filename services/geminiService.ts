import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, Language } from "../types";
import { CONSTITUTION_NAMES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTCMAdvice = async (result: AnalysisResult, lang: Language): Promise<string> => {
  const model = "gemini-2.5-flash";

  const mainTypesStr = result.mainTypes.map(t => CONSTITUTION_NAMES[t][lang]).join(", ");
  const tendenciesStr = result.tendencies.map(t => CONSTITUTION_NAMES[t][lang]).join(", ");
  
  // Prepare a summary of scores for context
  const scoreSummary = result.results
    .filter(r => r.score > 20)
    .map(r => `${CONSTITUTION_NAMES[r.type][lang]}: ${r.score.toFixed(0)}`)
    .join(", ");

  let prompt = "";
  
  if (lang === 'zh') {
    prompt = `
      你是一位经验丰富的中医专家。
      用户刚刚完成了中医“九种体质”的测评。
      
      **用户结果:**
      - 主体质: ${mainTypesStr || "平和质 / 混合型"}
      - 倾向体质: ${tendenciesStr || "无"}
      - 关键得分 (0-100): ${scoreSummary}

      **任务:**
      请提供一份个性化的中医健康指导报告（Markdown格式）。
      1.  **体质解读:** 简要解释用户的体质组合意味着什么（例如：如果是气虚兼湿热，解释二者的联系）。
      2.  **食疗建议:** 推荐具体的食材和食谱，指出应避免的食物。
      3.  **起居运动:** 适合的运动（如太极、慢跑等）和生活习惯建议。
      4.  **穴位保健:** 推荐1-2个适合的穴位（如足三里），并简述按摩方法。
      
      语气要亲切、专业、鼓舞人心。使用清晰的标题结构。
    `;
  } else {
    prompt = `
      You are a highly experienced Traditional Chinese Medicine (TCM) practitioner.
      The user has completed a 'Nine Constitution' body type assessment.
      
      **User Results:**
      - Main Constitution(s): ${mainTypesStr || "Balanced (PingHe) / Unclear"}
      - Tendencies: ${tendenciesStr || "None"}
      - Key Scores (0-100): ${scoreSummary}

      **Task:**
      Provide a personalized health report in Markdown format.
      1.  **Interpretation:** Briefly explain what their combination means (e.g. if they are both Qi Deficient and Damp, explain the link).
      2.  **Dietary Advice (Shi Liao):** Specific foods to eat and foods to avoid. Mention TCM properties (warming, cooling, etc.).
      3.  **Lifestyle & Exercise:** Suitable activities (e.g., Tai Chi for Qi Deficiency, intense cardio for Dampness) and daily habits.
      4.  **Acupressure:** Suggest 1 or 2 acupoints (e.g., Zusanli) that would be beneficial.
      
      Keep the tone encouraging, professional, and holistic. Structure clearly with headings.
    `;
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: lang === 'zh' 
          ? "你是一位专业的中医健康顾问助手。" 
          : "You are a professional Traditional Chinese Medicine doctor assistant.",
        temperature: 0.7,
      }
    });
    
    return response.text || (lang === 'zh' ? "暂时无法生成建议。" : "Unable to generate advice at this moment.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return lang === 'zh' 
      ? "与 AI 通信时发生错误，请稍后再试。" 
      : "An error occurred while communicating with the AI. Please try again later.";
  }
};
