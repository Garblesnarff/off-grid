import { SpaceWeatherData } from '../types';

// In a real production app, this would fetch from a backend proxying NOAA's JSON files.
// Direct browser fetch to NOAA often fails CORS. 
// We will generate realistic data, with a "Simulation Mode" capability to test the AI.

export const fetchCurrentConditions = async (forceStormMode: boolean = false): Promise<SpaceWeatherData> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const now = new Date();
  
  if (forceStormMode) {
    return {
      timestamp: now.toISOString(),
      kpIndex: 6.67, // High Kp for storm
      solarWindSpeed: 650, // High speed
      bzComponent: -15.5, // Strong southward Bz
      xRayFlux: 'M2.4',
      protonFlux: 50,
      stormLevel: 'G3 (Strong)',
      auroraProbability: 85,
      forecast: {
        kp24h: 7,
        text: 'Geomagnetic storming likely to continue for next 12 hours.'
      }
    };
  }

  // "Normal" randomish fluctuations
  const baseKp = 2;
  const variance = Math.random() * 2;
  const kp = parseFloat((baseKp + variance).toFixed(2));
  
  return {
    timestamp: now.toISOString(),
    kpIndex: kp,
    solarWindSpeed: Math.floor(350 + Math.random() * 50),
    bzComponent: parseFloat((Math.random() * 10 - 5).toFixed(1)), // -5 to +5
    xRayFlux: 'B1.2',
    protonFlux: 0.5,
    stormLevel: kp > 4 ? 'G1 (Minor)' : 'G0 (None)',
    auroraProbability: kp > 4 ? 40 : 5,
    forecast: {
      kp24h: kp > 3 ? 4 : 2,
      text: 'Solar activity expected to remain low to moderate.'
    }
  };
};

// Helper for UI charts
export const generateHistoricalData = (hours: number = 24) => {
  const data = [];
  let kp = 2;
  for (let i = 0; i < hours; i++) {
    kp = Math.max(0, Math.min(9, kp + (Math.random() - 0.5)));
    data.push({
      time: `${i}:00`,
      kp: parseFloat(kp.toFixed(1)),
    });
  }
  return data;
};