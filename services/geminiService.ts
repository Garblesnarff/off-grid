import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, SpaceWeatherData, OperationalGuidance } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeConditions = async (
  profile: UserProfile, 
  data: SpaceWeatherData
): Promise<OperationalGuidance> => {
  
  const systemInstruction = `
    You are a Space Weather Operations Advisor. Your job is to interpret space weather data and provide clear operational guidance for specific activities.
    
    INPUTS:
    1. CURRENT CONDITIONS: Real-time space weather data
    2. USER PROFILE: Activity type, location, sensitivity preference
    
    TASK:
    1. Assess current conditions.
    2. Determine impact on user's specific activity (e.g. Drone, Ham Radio, Aurora).
    3. Provide a clear status (green/yellow/red).
    4. Explain in plain language WHY.
    5. Give specific operational guidance.
    
    RULES:
    - Status 'green': Safe/Good conditions.
    - Status 'yellow': Caution/Minor impact.
    - Status 'red': Danger/High impact (OR for Aurora Chasers, High Probability).
    - NOTE FOR AURORA CHASERS: Storms are GOOD. Use GREEN for high probability/visibility, YELLOW for moderate, RED for low/none. 
    - Use plain English, no jargon.
    - Be specific to the user's activity.
  `;

  const userPrompt = `
    --- CURRENT SPACE WEATHER CONDITIONS ---
    Timestamp: ${data.timestamp}
    Kp Index: ${data.kpIndex}
    Storm Level: ${data.stormLevel}
    Solar Wind Speed: ${data.solarWindSpeed} km/s
    Bz Component: ${data.bzComponent} nT
    X-Ray Flux: ${data.xRayFlux}
    Proton Flux: ${data.protonFlux}
    Aurora Probability: ${data.auroraProbability}%

    --- USER PROFILE ---
    Activity: ${profile.activity}
    Location: ${profile.location} (${profile.latitude}°N, ${profile.longitude}°W)
    Sensitivity: ${profile.sensitivity}

    --- ANALYSIS REQUEST ---
    Provide operational status and guidance for this user's activity based on current conditions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING, enum: ['green', 'yellow', 'red'] },
            headline: { type: Type.STRING },
            summary: { type: Type.STRING },
            details: {
              type: Type.OBJECT,
              properties: {
                gpsImpact: { type: Type.STRING, enum: ['none', 'minor', 'moderate', 'severe'] },
                radioImpact: { type: Type.STRING, enum: ['none', 'minor', 'moderate', 'severe'] },
                auroraVisible: { type: Type.BOOLEAN },
                auroraProbability: { type: Type.NUMBER },
              }
            },
            guidance: { type: Type.STRING },
            validUntil: { type: Type.STRING },
            conditionsSummary: {
              type: Type.OBJECT,
              properties: {
                kpCurrent: { type: Type.NUMBER },
                kpForecast: { type: Type.NUMBER },
                stormLevel: { type: Type.STRING },
                solarActivity: { type: Type.STRING },
              }
            }
          }
        }
      }
    });

    const jsonText = response.text || "{}";
    return JSON.parse(jsonText) as OperationalGuidance;

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    // Fallback in case of API error to prevent app crash
    return {
      status: 'yellow',
      headline: 'Analysis Unavailable',
      summary: 'Could not contact the AI advisor. Please check raw data manually.',
      details: {
        gpsImpact: 'minor',
        radioImpact: 'minor',
        auroraVisible: false,
        auroraProbability: 0
      },
      guidance: 'Proceed with caution. Live AI analysis is temporarily offline.',
      validUntil: new Date().toISOString(),
      conditionsSummary: {
        kpCurrent: data.kpIndex,
        kpForecast: 0,
        stormLevel: data.stormLevel,
        solarActivity: 'Unknown'
      }
    };
  }
};