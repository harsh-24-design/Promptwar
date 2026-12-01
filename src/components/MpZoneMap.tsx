import React from 'react';
import { GrievanceCluster } from '../types';
import { MapPin, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

interface MpZoneMapProps {
  clusters: GrievanceCluster[];
  selectedClusterId: string;
  onSelectCluster: (id: string) => void;
}

export const MpZoneMap: React.FC<MpZoneMapProps> = ({
  clusters,
  selectedClusterId,
  onSelectCluster,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-orange-600" />
            Madhya Pradesh — High-Alert Repeat Zones (Geo-Clusters)
          </h3>
          <p className="text-xs text-slate-500">
            Kisi bhi pulsing zone par click karke uski asli jad (root cause) aur preventive plan dekhein
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block animate-pulse" /> Critical
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> High
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Resolved
          </span>
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 h-[270px] w-full overflow-hidden">
        {/* Grid overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="mp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mp-grid)" />
        </svg>

        {/* Stylized Madhya Pradesh Silhouette */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <path
            d="M 48 10 L 58 14 L 62 24 L 74 28 L 86 35 L 90 48 L 80 62 L 66 72 L 52 74 L 38 82 L 22 76 L 14 60 L 18 42 L 32 34 L 42 22 Z"
            fill="rgba(255, 255, 255, 0.06)"
            stroke="rgba(251, 146, 60, 0.45)"
            strokeWidth="0.7"
          />
          {/* District connection lines to CM Helpline Bhopal Hub */}
          {clusters.map((c) => (
            <line
              key={`line-${c.id}`}
              x1="47"
              y1="52"
              x2={c.mapX}
              y2={c.mapY}
              stroke={c.id === selectedClusterId ? '#fb923c' : 'rgba(148,163,184,0.22)'}
              strokeWidth={c.id === selectedClusterId ? '0.6' : '0.35'}
              strokeDasharray="1.5 1.5"
            />
          ))}
        </svg>

        {/* Watermark label */}
        <div className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-slate-900/70 px-2.5 py-1 rounded border border-slate-700/60">
          AI Geo-Cluster Layer • CM Helpline 181 MP
        </div>

        {/* Cluster Pins */}
        {clusters.map((cluster) => {
          const isSelected = cluster.id === selectedClusterId;
          const isResolved = cluster.status === 'resolved';
          const pinColor = isResolved
            ? 'bg-emerald-500 border-emerald-200'
            : cluster.severity === 'critical'
            ? 'bg-rose-500 border-rose-200'
            : cluster.severity === 'high'
            ? 'bg-amber-500 border-amber-200'
            : 'bg-sky-500 border-sky-200';

          const ringColor = isResolved
            ? 'bg-emerald-400/30'
            : cluster.severity === 'critical'
            ? 'bg-rose-500/35'
            : 'bg-amber-400/30';

          return (
            <button
              key={cluster.id}
              onClick={() => onSelectCluster(cluster.id)}
              style={{ left: `${cluster.mapX}%`, top: `${cluster.mapY}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none transition-transform ${
                isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
              }`}
              title={`${cluster.district}: ${cluster.title}`}
            >
              <span
                className={`absolute inset-0 -m-2.5 rounded-full ${ringColor} ${
                  !isResolved ? 'animate-ping' : ''
                }`}
              />
              <div
                className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-white text-[11px] font-semibold shadow-lg ${pinColor} ${
                  isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900' : ''
                }`}
              >
                {isResolved ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : cluster.status === 'dispatched' ? (
                  <Clock className="w-3 h-3" />
                ) : (
                  <AlertTriangle className="w-3 h-3" />
                )}
                <span>{cluster.district}</span>
                <span className="bg-black/30 px-1.5 py-0.2 rounded-full text-[10px] font-mono">
                  {cluster.totalComplaints}
                </span>
              </div>
              <div
                className={`mt-1 px-2 py-0.5 rounded bg-slate-950/90 text-[10px] text-slate-200 whitespace-nowrap border border-slate-700/80 shadow transition-opacity ${
                  isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                {cluster.wardZone}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
