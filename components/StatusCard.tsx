import React from 'react';
import { OperationalGuidance, ActivityType } from '../types';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

interface StatusCardProps {
  guidance: OperationalGuidance;
  loading: boolean;
  activity: ActivityType;
}

const StatusCard: React.FC<StatusCardProps> = ({ guidance, loading, activity }) => {
  if (loading) {
    return (
      <div className="w-full aspect-[4/3] rounded-3xl bg-space-800 animate-pulse flex flex-col items-center justify-center border border-space-700">
        <div className="w-24 h-24 rounded-full bg-space-700 mb-4"></div>
        <div className="h-4 bg-space-700 rounded w-1/2 mb-2"></div>
        <div className="h-3 bg-space-700 rounded w-1/3"></div>
      </div>
    );
  }

  // Determine colors based on status
  const getColor = (status: string) => {
    switch (status) {
      case 'green': return 'bg-status-green';
      case 'yellow': return 'bg-status-yellow';
      case 'red': return 'bg-status-red';
      default: return 'bg-gray-500';
    }
  };

  const getBorderColor = (status: string) => {
    switch (status) {
      case 'green': return 'border-status-green/30';
      case 'yellow': return 'border-status-yellow/30';
      case 'red': return 'border-status-red/30';
      default: return 'border-gray-500';
    }
  };

  const getShadow = (status: string) => {
    switch (status) {
      case 'green': return 'shadow-[0_0_50px_-12px_rgba(16,185,129,0.4)]';
      case 'yellow': return 'shadow-[0_0_50px_-12px_rgba(245,158,11,0.4)]';
      case 'red': return 'shadow-[0_0_50px_-12px_rgba(239,68,68,0.4)]';
      default: return '';
    }
  };

  const getIcon = (status: string) => {
      switch (status) {
        case 'green': return <CheckCircle className="w-12 h-12 text-space-900" />;
        case 'yellow': return <AlertCircle className="w-12 h-12 text-space-900" />;
        case 'red': return <AlertCircle className="w-12 h-12 text-space-900" />;
        default: return <Info className="w-12 h-12 text-space-900" />;
      }
  };

  const statusColor = getColor(guidance.status);
  const borderColor = getBorderColor(guidance.status);
  const shadow = getShadow(guidance.status);

  return (
    <div className={`relative w-full rounded-3xl bg-space-800 border-2 ${borderColor} p-6 overflow-hidden ${shadow} transition-all duration-500`}>
      
      {/* Background glow effect */}
      <div className={`absolute top-0 right-0 w-64 h-64 ${statusColor} opacity-5 blur-[100px] rounded-full pointer-events-none -mr-20 -mt-20`}></div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Top Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-xs font-mono text-space-500 uppercase tracking-widest">Status</span>
            <h2 className="text-sm text-space-400 font-medium">{activity}</h2>
          </div>
          <div className={`flex items-center justify-center w-20 h-20 rounded-2xl ${statusColor} shadow-lg`}>
            {getIcon(guidance.status)}
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-2xl font-bold text-white mb-2 leading-tight">
            {guidance.headline}
        </h1>

        {/* Summary */}
        <p className="text-space-300 text-sm mb-6 leading-relaxed">
            {guidance.summary}
        </p>

        <div className="h-px w-full bg-space-700 mb-6"></div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-space-900/50 p-3 rounded-xl border border-space-700/50">
                <p className="text-xs text-space-500 mb-1">GPS Impact</p>
                <p className="font-mono text-sm uppercase font-semibold text-white">
                    {guidance.details.gpsImpact}
                </p>
            </div>
            <div className="bg-space-900/50 p-3 rounded-xl border border-space-700/50">
                <p className="text-xs text-space-500 mb-1">HF Radio</p>
                <p className="font-mono text-sm uppercase font-semibold text-white">
                    {guidance.details.radioImpact}
                </p>
            </div>
        </div>

        {/* Guidance Section */}
        <div className="mt-auto bg-space-900/80 p-4 rounded-xl border border-space-700">
            <p className="text-xs text-space-accent font-bold uppercase mb-2 flex items-center gap-2">
                <Info className="w-3 h-3" /> Operational Guidance
            </p>
            <p className="text-sm text-space-200">
                {guidance.guidance}
            </p>
        </div>
      </div>
    </div>
  );
};

export default StatusCard;