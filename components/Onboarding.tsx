import React, { useState } from 'react';
import { UserProfile, ActivityType, Sensitivity } from '../types';
import { ACTIVITIES, SENSITIVITIES, MOCK_LOCATIONS } from '../constants';
import { Rocket, Check, MapPin, AlertTriangle } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [activity, setActivity] = useState<ActivityType | null>(null);
  const [location, setLocation] = useState(MOCK_LOCATIONS[0]);
  const [sensitivity, setSensitivity] = useState<Sensitivity>(Sensitivity.BALANCED);

  const handleFinish = () => {
    if (activity) {
      onComplete({
        id: crypto.randomUUID(),
        activity,
        location: location.name,
        latitude: location.lat,
        longitude: location.lon,
        sensitivity
      });
    }
  };

  return (
    <div className="min-h-screen bg-space-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-space-800 rounded-full mb-4 ring-1 ring-space-600">
            <Rocket className="w-8 h-8 text-space-accent" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Off-Grid</h1>
          <p className="text-space-500">Space Weather Operations Advisor</p>
        </div>

        {/* Step 1: Activity */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-semibold mb-6">What do you do?</h2>
            <div className="grid grid-cols-1 gap-3 max-h-[60vh] overflow-y-auto pr-2">
              {ACTIVITIES.map((act) => (
                <button
                  key={act.id}
                  onClick={() => setActivity(act.id)}
                  className={`flex items-center p-4 rounded-xl border transition-all text-left group
                    ${activity === act.id 
                      ? 'bg-space-800 border-space-accent shadow-[0_0_15px_rgba(56,189,248,0.2)]' 
                      : 'bg-space-900 border-space-700 hover:border-space-500 hover:bg-space-800'
                    }`}
                >
                  <span className="text-2xl mr-4">{act.icon}</span>
                  <span className="font-medium flex-1">{act.label}</span>
                  {activity === act.id && <Check className="w-5 h-5 text-space-accent" />}
                </button>
              ))}
            </div>
            <button
              disabled={!activity}
              onClick={() => setStep(2)}
              className="w-full mt-6 bg-space-accent text-space-900 font-bold py-3 rounded-lg hover:bg-sky-400 disabled:opacity-50 transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Location */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button onClick={() => setStep(1)} className="text-sm text-space-500 mb-4 hover:text-white">← Back</button>
            <h2 className="text-xl font-semibold mb-6">Where are you?</h2>
            <p className="text-sm text-space-500 mb-4">Location is used for Aurora visibility and local magnetic field calculations.</p>
            
            <div className="space-y-3">
              {MOCK_LOCATIONS.map((loc) => (
                <button
                  key={loc.name}
                  onClick={() => setLocation(loc)}
                  className={`w-full flex items-center p-4 rounded-xl border transition-all text-left
                    ${location.name === loc.name 
                      ? 'bg-space-800 border-space-accent' 
                      : 'bg-space-900 border-space-700 hover:border-space-500'
                    }`}
                >
                  <MapPin className={`w-5 h-5 mr-3 ${location.name === loc.name ? 'text-space-accent' : 'text-space-500'}`} />
                  <span className="font-medium flex-1">{loc.name}</span>
                  <span className="text-xs text-space-500 font-mono">{loc.lat}°N</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(3)}
              className="w-full mt-6 bg-space-accent text-space-900 font-bold py-3 rounded-lg hover:bg-sky-400 transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 3: Sensitivity */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button onClick={() => setStep(2)} className="text-sm text-space-500 mb-4 hover:text-white">← Back</button>
            <h2 className="text-xl font-semibold mb-6">Alert Sensitivity</h2>
            
            <div className="space-y-3">
              {SENSITIVITIES.map((sens) => (
                <button
                  key={sens.id}
                  onClick={() => setSensitivity(sens.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all
                    ${sensitivity === sens.id 
                      ? 'bg-space-800 border-space-accent' 
                      : 'bg-space-900 border-space-700 hover:border-space-500'
                    }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium">{sens.label}</span>
                    {sensitivity === sens.id && <Check className="w-4 h-4 text-space-accent" />}
                  </div>
                  <p className="text-sm text-space-500">{sens.description}</p>
                </button>
              ))}
            </div>

            <div className="mt-8 bg-space-800/50 p-4 rounded-lg border border-space-700 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />
              <p className="text-xs text-space-400">
                You can change these settings later. Space weather forecasts are probabilistic.
              </p>
            </div>

            <button
              onClick={handleFinish}
              className="w-full mt-6 bg-space-accent text-space-900 font-bold py-3 rounded-lg hover:bg-sky-400 transition-colors"
            >
              Launch Station
            </button>
          </div>
        )}

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[1, 2, 3].map(i => (
            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${step === i ? 'bg-space-accent' : 'bg-space-700'}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;