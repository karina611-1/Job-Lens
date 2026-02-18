
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, JobInfo, JobAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    job_audit_report: {
      type: Type.OBJECT,
      properties: {
        score_card: {
          type: Type.OBJECT,
          properties: {
            match_score: { type: Type.NUMBER },
            score_vibe: { type: Type.STRING },
            ui_config: {
              type: Type.OBJECT,
              properties: {
                bg_gradient: { type: Type.ARRAY, items: { type: Type.STRING } },
                text_color: { type: Type.STRING },
                roast_bubble_color: { type: Type.STRING }
              },
              required: ["bg_gradient", "text_color", "roast_bubble_color"]
            },
            one_sentence_roast: { type: Type.STRING }
          },
          required: ["match_score", "score_vibe", "ui_config", "one_sentence_roast"]
        },
        behavioral_decoder: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              source: { type: Type.STRING },
              truth: { type: Type.STRING },
              risk_level: { type: Type.STRING },
              ui_box: {
                type: Type.OBJECT,
                properties: {
                  bg_color: { type: Type.STRING },
                  accent_line: { type: Type.STRING },
                  tag_label: { type: Type.STRING }
                },
                required: ["bg_color", "accent_line", "tag_label"]
              }
            },
            required: ["source", "truth", "risk_level", "ui_box"]
          }
        },
        salary_strategy_box: {
          type: Type.OBJECT,
          properties: {
            current_market_avg: { type: Type.STRING },
            your_leverage: { type: Type.STRING },
            ui_box: {
              type: Type.OBJECT,
              properties: {
                bg_color: { type: Type.STRING },
                accent_line: { type: Type.STRING },
                icon: { type: Type.STRING }
              },
              required: ["bg_color", "accent_line", "icon"]
            }
          },
          required: ["current_market_avg", "your_leverage", "ui_box"]
        },
        career_health_check: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            warning: { type: Type.STRING },
            ui_box: {
              type: Type.OBJECT,
              properties: {
                bg_color: { type: Type.STRING },
                accent_line: { type: Type.STRING }
              },
              required: ["bg_color", "accent_line"]
            }
          },
          required: ["status", "warning", "ui_box"]
        },
        job_optimization: {
          type: Type.OBJECT,
          properties: {
            resume_pivots: { type: Type.ARRAY, items: { type: Type.STRING } },
            lethal_questions: { type: Type.ARRAY, items: { type: Type.STRING } },
            interview_tactics: {
              type: Type.OBJECT,
              properties: {
                be_challenged_on: { type: Type.STRING },
                counter_response: { type: Type.STRING }
              },
              required: ["be_challenged_on", "counter_response"]
            }
          },
          required: ["resume_pivots", "lethal_questions", "interview_tactics"]
        }
      },
      required: ["score_card", "behavioral_decoder", "salary_strategy_box", "career_health_check", "job_optimization"]
    }
  },
  required: ["job_audit_report"]
};

export async function analyzeJob(profile: UserProfile, job: JobInfo): Promise<JobAnalysisResult> {
  const prompt = `
    You are "JobLens (职场透视眼)", an elite AI auditing engine for global careers.
    
    USER PROFILE:
    ${JSON.stringify(profile)}
    
    JOB INFO:
    Company: ${job.companyName}
    JD: ${job.jdText}
    
    TASK:
    Conduct a professional "God-perspective" job audit. 
    Style: Cynical, sharp, yet extremely refined and professional (毒舌但克制). 
    Metaphor: A high-end business intelligence report like Harvard Business Review.
    
    UI THEME: Morandi Professional
    - bg_color: "#E5E4E2"
    - accent_color: "#778899"
    - text_color: "#4A4A4A"

    SPECIFIC OUTPUT STRUCTURE:
    Strictly follow the JSON structure provided in the examples, ensuring the "score_card" uses a gradient that reflects the match level (e.g., low score = gray/red tints, high score = blue/gold tints).
    
    Respond strictly in JSON using Chinese for textual content.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: ANALYSIS_SCHEMA as any,
    },
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(response.text);
}
