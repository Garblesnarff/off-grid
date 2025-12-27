export enum ActivityType {
  DRONE = 'Drone Operations',
  AGRICULTURE = 'Precision Agriculture',
  HAM_RADIO = 'Amateur Radio',
  ASTROPHOTOGRAPHY = 'Astrophotography',
  AURORA_CHASING = 'Aurora Chasing',
  GPS_SURVEYING = 'GPS Surveying',
  AVIATION = 'Aviation',
  GENERAL = 'General Interest'
}

export enum Sensitivity {
  CONSERVATIVE = 'Conservative', // Alert early
  BALANCED = 'Balanced',         // Standard
  AGGRESSIVE = 'Aggressive'      // Only critical
}

export interface UserProfile {
  id: string;
  activity: ActivityType;
  location: string;
  latitude: number;
  longitude: number;
  sensitivity: Sensitivity;
}

export interface SpaceWeatherData {
  timestamp: string;
  kpIndex: number; // 0-9
  solarWindSpeed: number; // km/s
  bzComponent: number; // nT
  xRayFlux: string; // e.g., "M1.2"
  protonFlux: number;
  stormLevel: string; // G1, G2, etc.
  auroraProbability: number; // 0-100%
  forecast: {
    kp24h: number;
    text: string;
  };
}

export type StatusCode = 'green' | 'yellow' | 'red';

export interface OperationalGuidance {
  status: StatusCode;
  headline: string;
  summary: string;
  details: {
    gpsImpact: 'none' | 'minor' | 'moderate' | 'severe';
    radioImpact: 'none' | 'minor' | 'moderate' | 'severe';
    auroraVisible: boolean;
    auroraProbability: number;
  };
  guidance: string;
  validUntil: string;
  conditionsSummary: {
    kpCurrent: number;
    kpForecast: number;
    stormLevel: string;
    solarActivity: string;
  };
}