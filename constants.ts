import { ActivityType, Sensitivity } from './types';

export const ACTIVITIES = [
  { id: ActivityType.DRONE, label: 'Drone Operations', icon: '✈️' },
  { id: ActivityType.AGRICULTURE, label: 'Precision Agriculture', icon: '🚜' },
  { id: ActivityType.HAM_RADIO, label: 'Amateur Radio', icon: '📻' },
  { id: ActivityType.ASTROPHOTOGRAPHY, label: 'Astrophotography', icon: '🔭' },
  { id: ActivityType.AURORA_CHASING, label: 'Aurora Chasing', icon: '🌌' },
  { id: ActivityType.GPS_SURVEYING, label: 'GPS Surveying', icon: '📐' },
  { id: ActivityType.AVIATION, label: 'Aviation', icon: '🛫' },
  { id: ActivityType.GENERAL, label: 'General Interest', icon: '🌍' },
];

export const SENSITIVITIES = [
  { id: Sensitivity.CONSERVATIVE, label: 'Conservative', description: 'Alert me on minor disturbances.' },
  { id: Sensitivity.BALANCED, label: 'Balanced', description: 'Alert on likely operational impacts.' },
  { id: Sensitivity.AGGRESSIVE, label: 'Aggressive', description: 'Only alert on severe storms.' },
];

export const MOCK_LOCATIONS = [
  { name: 'Denver, CO', lat: 39.7392, lon: -104.9903 },
  { name: 'Seattle, WA', lat: 47.6062, lon: -122.3321 },
  { name: 'Fairbanks, AK', lat: 64.8378, lon: -147.7164 },
  { name: 'London, UK', lat: 51.5074, lon: -0.1278 },
  { name: 'Reykjavik, IS', lat: 64.1466, lon: -21.9426 },
];