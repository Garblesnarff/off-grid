import React, { useState, useEffect, useCallback } from 'react';
import Onboarding from './components/Onboarding';
import StatusCard from './components/StatusCard';
import ConditionsDashboard from './components/ConditionsDashboard';
import { UserProfile, SpaceWeatherData, OperationalGuidance } from './types';
import { fetchCurrentConditions } from './services/noaaService';
import { analyzeConditions } from './services/geminiService';
import { RefreshCw, Settings, ShieldAlert, Wifi } from 'lucide-react';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [weatherData, setWeatherData] = useState<SpaceWeatherData | null>(null);
  const [guidance, setGuidance] = useState<OperationalGuidance | null>(null);
  const [loading, setLoading] = useState(false);
  const [simulatedStorm, setSimulatedStorm] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Load profile from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('offgrid_profile');
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  const handleProfileComplete = (newProfile: UserProfile) => {
    localStorage.setItem('offgrid_profile', JSON.stringify(newProfile));
    setProfile(newProfile);
  };

  const handleClearProfile = () => {
    localStorage.removeItem('offgrid_profile');
    setProfile(null);
    setGuidance(null);
  };

  const refreshData = useCallback(async () => {
    if (!profile) return;
    
    setLoading(true);
    try {
      const data = await fetchCurrentConditions(simulatedStorm);
      setWeatherData(data);
      
      // Call Gemini
      const aiAnalysis = await analyzeConditions(profile, data);
      setGuidance(aiAnalysis);
      setLastUpdated(new Date());

    } catch (e) {
      console.error("Failed to refresh", e);
    } finally {
      setLoading(false);
    }
  }, [profile, simulatedStorm]);

  // Initial fetch when profile exists
  useEffect(() => {
    if (profile) {
      refreshData();
    }
  }, [profile, refreshData]);

  if (!profile) {
    return <Onboarding onComplete={handleProfileComplete} />;
  }

  return (
    <div className="min-h-screen bg-space-900 text-white pb-20 font-sans selection:bg-space-accent selection:text-space-900">
      
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-space-900/80 backdrop-blur-md border-b border-space-700 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-space-accent animate-pulse"></div>
           <span className="font-bold tracking-tight">OFF-GRID</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSimulatedStorm(!simulatedStorm)}
            className={`p-2 rounded-full transition-colors ${simulatedStorm ? 'bg-status-red text-white' : 'text-space-500 hover:text-white'}`}
            title="Toggle Simulation"
          >
            <ShieldAlert className="w-5 h-5" />
          </button>
          <button 
            onClick={handleClearProfile}
            className="p-2 text-space-500 hover:text-white transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">
        
        {/* Connection Status / Last Update */}
        <div className="flex justify-between items-center text-xs text-space-500 px-1">
          <div className="flex items-center gap-1">
            <Wifi className="w-3 h-3" />
            <span>Connected to NOAA SWPC</span>
          </div>
          <span>Updated: {lastUpdated ? lastUpdated.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}</span>
        </div>

        {/* Main Status Traffic Light */}
        {guidance && (
          <StatusCard 
            guidance={guidance} 
            loading={loading} 
            activity={profile.activity}
          />
        )}

        {/* Refresh Button */}
        <button 
          onClick={refreshData}
          disabled={loading}
          className="w-full bg-space-800 hover:bg-space-700 border border-space-700 text-space-300 font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Analyzing data...' : 'Refresh Analysis'}
        </button>

        {/* Data Dashboard */}
        {weatherData && (
            <>
                <h2 className="text-lg font-bold text-white px-1">Conditions</h2>
                <ConditionsDashboard data={weatherData} />
            </>
        )}

      </main>

    </div>
  );
};

export default App;