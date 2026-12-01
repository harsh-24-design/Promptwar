import React from 'react';
import { Department, GrievanceCluster, RootCauseCategory } from '../types';
import { BarChart3, PieChart, TrendingDown } from 'lucide-react';

interface AnalyticsOverviewStripProps {
  clusters: GrievanceCluster[];
  selectedDepartment: Department;
  onSelectDepartment: (dept: Department) => void;
}

const ROOT_CAUSE_COLORS: Record<RootCauseCategory, { bar: string; badge: string }> = {
  'Capacity Overload': { bar: 'bg-rose-500', badge: 'text-rose-700 bg-rose-50 border-rose-200' },
  'Infrastructure / Material Failure': {
    bar: 'bg-amber-500',
    badge: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  'System / Process Bottleneck': {
    bar: 'bg-indigo-500',
    badge: 'text-indigo-700 bg-indigo-50 border-indigo-200',
  },
  'Staff / Roster Shortage': {
    bar: 'bg-cyan-500',
    badge: 'text-cyan-700 bg-cyan-50 border-cyan-200',
  },
};

export const AnalyticsOverviewStrip: React.FC<AnalyticsOverviewStripProps> = ({
  clusters,
  selectedDepartment,
  onSelectDepartment,
}) => {
  // Department aggregation
  const deptMap = new Map<Exclude<Department, 'All'>, { calls: number; repeatRate: number; count: number }>();
  for (const c of clusters) {
    const prev = deptMap.get(c.department) || { calls: 0, repeatRate: 0, count: 0 };
    deptMap.set(c.department, {
      calls: prev.calls + c.totalComplaints,
      repeatRate: prev.repeatRate + c.repeatRatePct,
      count: prev.count + 1,
    });
  }
  const deptRows = Array.from(deptMap.entries())
    .map(([dept, info]) => ({
      dept,
      calls: info.calls,
      avgRepeat: Math.round(info.repeatRate / info.count),
    }))
    .sort((a, b) => b.calls - a.calls);
  const maxDeptCalls = Math.max(...deptRows.map((d) => d.calls), 1);

  // Root-Cause aggregation
  const rcMap = new Map<RootCauseCategory, number>();
  for (const c of clusters) {
    rcMap.set(c.rootCauseCategory, (rcMap.get(c.rootCauseCategory) || 0) + c.totalComplaints);
  }
  const totalCalls = clusters.reduce((s, c) => s + c.totalComplaints, 0) || 1;
  const rcRows = Array.from(rcMap.entries()).sort((a, b) => b[1] - a[1]);

  // Before vs After SVG curve
  const resolvedBoost = clusters.filter((c) => c.status !== 'pending').length;
  const withoutAi = [48, 56, 65, 74, 83, 92];
  const withAi = [48, 52, 46, Math.max(24, 38 - resolvedBoost * 2), Math.max(18, 30 - resolvedBoost * 2), Math.max(12, 23 - resolvedBoost * 2)];

  const toPolyline = (pts: number[]) =>
    pts
      .map((val, idx) => {
        const x = 14 + idx * 44;
        const y = 78 - (val / 100) * 62;
        return `${x},${y}`;
      })
      .join(' ');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
      {/* Chart 1: Department Repeat Volume (Clickable Filter) */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-orange-600" />
            Department Repeat Volume
          </h3>
          <span className="text-[10px] text-slate-400">Click bar to filter</span>
        </div>
        <div className="space-y-2">
          {deptRows.map((row) => {
            const isSelected = selectedDepartment === row.dept;
            return (
              <button
                key={row.dept}
                type="button"
                onClick={() => onSelectDepartment(isSelected ? 'All' : row.dept)}
                className={`w-full text-left group rounded-md p-1 -mx-1 transition-colors ${
                  isSelected ? 'bg-orange-50 ring-1 ring-orange-300' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] mb-0.5">
                  <span className="font-semibold text-slate-700 truncate pr-2">{row.dept}</span>
                  <span className="font-mono text-slate-600 shrink-0">
                    {row.calls} <span className="text-rose-600 font-semibold">({row.avgRepeat}%)</span>
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isSelected ? 'bg-orange-600' : 'bg-slate-700 group-hover:bg-orange-500'
                    }`}
                    style={{ width: `${Math.round((row.calls / maxDeptCalls) * 100)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chart 2: Root-Cause Breakdown */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <PieChart className="w-4 h-4 text-indigo-600" />
              Asli Jad Breakdown (Root Causes)
            </h3>
            <span className="text-[10px] text-slate-400">Across {totalCalls} calls</span>
          </div>

          {/* Stacked Bar */}
          <div className="w-full h-3.5 rounded-full overflow-hidden flex gap-0.5 bg-slate-100 mb-3">
            {rcRows.map(([cat, count]) => (
              <div
                key={cat}
                className={`${ROOT_CAUSE_COLORS[cat].bar} h-full transition-all`}
                style={{ width: `${(count / totalCalls) * 100}%` }}
                title={`${cat}: ${Math.round((count / totalCalls) * 100)}%`}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            {rcRows.map(([cat, count]) => {
              const pct = Math.round((count / totalCalls) * 100);
              return (
                <div key={cat} className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${ROOT_CAUSE_COLORS[cat].bar}`} />
                    <span className="text-slate-700 font-medium truncate">{cat}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-800 shrink-0">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-slate-100 text-[10px] text-slate-500">
          AI separates <strong className="text-slate-700">Material/Infra</strong> vs <strong className="text-slate-700">Process/Staff</strong> gaps automatically.
        </div>
      </div>

      {/* Chart 3: Before AI vs After AI Repeat Curve */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-emerald-600" />
              Repeat Trend: Forwarding vs AI Fix
            </h3>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
              Live Model
            </span>
          </div>

          <svg viewBox="0 0 250 90" className="w-full h-24 overflow-visible">
            <line x1="10" y1="78" x2="242" y2="78" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="10" y1="45" x2="242" y2="45" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="10" y1="16" x2="242" y2="16" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />

            {/* Without AI */}
            <polyline
              fill="none"
              stroke="#f43f5e"
              strokeWidth="2.2"
              strokeDasharray="4 3"
              points={toPolyline(withoutAi)}
            />
            {/* With AI */}
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2.8"
              points={toPolyline(withAi)}
            />

            {withAi.map((val, idx) => {
              const x = 14 + idx * 44;
              const y = 78 - (val / 100) * 62;
              return <circle key={idx} cx={x} cy={y} r="3" fill="#10b981" stroke="#fff" strokeWidth="1.2" />;
            })}

            {['W1', 'W2', 'W3', 'W4', 'W5', 'W6'].map((lbl, idx) => (
              <text
                key={lbl}
                x={14 + idx * 44}
                y="89"
                textAnchor="middle"
                className="fill-slate-400 text-[8px] font-mono"
              >
                {lbl}
              </text>
            ))}
          </svg>
        </div>

        <div className="flex items-center justify-between text-[10px] pt-1 border-t border-slate-100">
          <span className="flex items-center gap-1 text-rose-600 font-semibold">
            <span className="w-3 h-0.5 bg-rose-500 inline-block" /> Old Forwarding
          </span>
          <span className="flex items-center gap-1 text-emerald-700 font-semibold">
            <span className="w-3 h-0.5 bg-emerald-500 inline-block" /> AI Preventive Mode
          </span>
        </div>
      </div>
    </div>
  );
};
