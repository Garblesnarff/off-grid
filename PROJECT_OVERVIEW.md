# Off-Grid: Space Weather Station - Project Overview

## PROJECT OVERVIEW
**Name:** Off-Grid: Space Weather Station
**One-liner:** AI-powered space weather advisor that translates NOAA data into actionable Green/Yellow/Red guidance for outdoor activities.
**Purpose:** Helps drone pilots, ham radio operators, aurora chasers, and others understand how solar storms and geomagnetic activity affect their operations. Instead of interpreting raw Kp indices and X-ray flux values, users get personalized, activity-specific guidance from Gemini AI.

## CURRENT STATE
**Status:** Prototype
**Last meaningful work:** Initial project scaffolding with full onboarding flow, dashboard UI, and Gemini integration

**What's working:**
- Complete 3-step onboarding flow (activity, location, sensitivity)
- User profile persistence via localStorage
- Mock space weather data generation with storm simulation mode
- Gemini AI integration for activity-specific guidance
- Polished dashboard UI with Kp chart and key metrics
- Traffic-light status system (green/yellow/red)

**What's broken/incomplete:**
- No real NOAA API integration (data is mocked due to CORS)
- Requires `GEMINI_API_KEY` in `.env.local` to function
- No tests
- Historical chart data is randomly generated, not actual history
- Location selection is hardcoded (no geolocation or custom input)

**Next logical step:** Implement backend proxy to fetch real NOAA SWPC data

## TECH STACK
- **Runtime:** Node.js
- **Framework:** React 19 + Vite 6
- **Database:** None (localStorage only)
- **Deployment:** Local dev / AI Studio compatible
- **Key dependencies:**
  - `@google/genai` - Gemini AI SDK for analysis
  - `recharts` - Kp index visualization
  - `lucide-react` - Icons
  - `vite` + `typescript` - Build tooling

## KEY FILES
- `App.tsx` - Main app orchestrator, state management, data refresh logic
- `types.ts` - Core TypeScript types (UserProfile, SpaceWeatherData, OperationalGuidance)
- `services/geminiService.ts` - Gemini AI prompt and response schema
- `services/noaaService.ts` - Mock space weather data generator
- `components/Onboarding.tsx` - 3-step user setup wizard
- `components/StatusCard.tsx` - Main traffic-light status display
- `components/ConditionsDashboard.tsx` - Kp chart and metrics grid
- `constants.ts` - Activity types, sensitivities, mock locations

## ENTRY POINTS
- **Run dev:** `npm run dev`
- **Build:** `npm run build`
- **Test:** None configured
- **Deploy:** Built for AI Studio, or run `npm run preview` after build

## CONNECTIONS
- **Depends on:**
  - Google Gemini API (requires `GEMINI_API_KEY`)
  - NOAA SWPC data (currently mocked)
- **Used by:** Standalone end-user app
- **Related repos:** None
