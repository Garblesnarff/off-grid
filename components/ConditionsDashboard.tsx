import React from 'react';
import { SpaceWeatherData } from '../types';
import { generateHistoricalData } from '../services/noaaService';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Wind, Zap, Gauge, ThermometerSun } from 'lucide-react';

interface ConditionsDashboardProps {
  data: SpaceWeatherData;
}

const ConditionsDashboard: React.FC<ConditionsDashboardProps> = ({ data }) => {
  const chartData = generateHistoricalData(24);

  return (
    <div className="space-y-4">
      
      {/* Kp Index Chart */}
      <div className="bg-space-800 rounded-2xl p-5 border border-space-700">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h3 className="text-space-400 text-sm font-medium">Planetary K-Index</h3>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-mono font-bold ${data.kpIndex >= 5 ? 'text-status-red' : data.kpIndex >= 4 ? 'text-status-yellow' : 'text-status-green'}`}>
                {data.kpIndex.toFixed(1)}
              </span>
              <span className="text-xs text-space-500">current</span>
            </div>
          </div>
          <div className="text-right">
             <span className="text-xs text-space-500 block">Forecast (24h)</span>
             <span className="text-lg font-mono text-white">{data.forecast.kp24h} Kp</span>
          </div>
        </div>
        
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorKp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#38BDF8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F253D', borderColor: '#3E4869', color: '#fff' }}
                itemStyle={{ color: '#38BDF8' }}
              />
              <Area type="monotone" dataKey="kp" stroke="#38BDF8" fillOpacity={1} fill="url(#colorKp)" strokeWidth={2} />
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[0, 9]} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-space-800 p-4 rounded-2xl border border-space-700 flex flex-col">
          <div className="flex items-center gap-2 mb-2 text-space-400">
            <Wind className="w-4 h-4" />
            <span className="text-xs">Solar Wind</span>
          </div>
          <span className="text-xl font-mono font-bold text-white">{data.solarWindSpeed} <span className="text-xs font-sans font-normal text-space-500">km/s</span></span>
        </div>

        <div className="bg-space-800 p-4 rounded-2xl border border-space-700 flex flex-col">
          <div className="flex items-center gap-2 mb-2 text-space-400">
            <Gauge className="w-4 h-4" />
            <span className="text-xs">Bz (Mag Field)</span>
          </div>
          <span className={`text-xl font-mono font-bold ${data.bzComponent < -10 ? 'text-status-red' : 'text-white'}`}>
            {data.bzComponent} <span className="text-xs font-sans font-normal text-space-500">nT</span>
          </span>
        </div>

        <div className="bg-space-800 p-4 rounded-2xl border border-space-700 flex flex-col">
          <div className="flex items-center gap-2 mb-2 text-space-400">
            <Zap className="w-4 h-4" />
            <span className="text-xs">X-Ray Flux</span>
          </div>
          <span className="text-xl font-mono font-bold text-white">{data.xRayFlux}</span>
        </div>

        <div className="bg-space-800 p-4 rounded-2xl border border-space-700 flex flex-col">
          <div className="flex items-center gap-2 mb-2 text-space-400">
            <ThermometerSun className="w-4 h-4" />
            <span className="text-xs">Storm Level</span>
          </div>
          <span className={`text-lg font-mono font-bold ${data.stormLevel.startsWith('G0') ? 'text-status-green' : 'text-status-red'}`}>
            {data.stormLevel.split(' ')[0]}
          </span>
        </div>
      </div>
      
      <div className="bg-space-800 p-4 rounded-2xl border border-space-700">
         <h3 className="text-space-400 text-xs font-medium uppercase mb-2">3-Day Outlook</h3>
         <p className="text-sm text-space-200 leading-relaxed">
           {data.forecast.text}
         </p>
      </div>

    </div>
  );
};

export default ConditionsDashboard;