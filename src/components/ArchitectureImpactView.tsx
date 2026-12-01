import React, { useState } from 'react';
import { TargetRole } from '../types';
import {
  Database,
  Cpu,
  LayoutDashboard,
  TrendingDown,
  ArrowRight,
  Users,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

export const ArchitectureImpactView: React.FC = () => {
  const [role, setRole] = useState<TargetRole>('line_officer');

  const roleDetails: Record<
    TargetRole,
    {
      title: string;
      subtitle: string;
      who: string;
      painPoint: string;
      howAiHelps: string[];
    }
  > = {
    line_officer: {
      title: 'Line Department Officers',
      subtitle: 'Bijli, Paani, Nagar Nigam, Health, Police',
      who: 'Field Engineers, Zone Officers, SHO, CMHO',
      painPoint: 'Har hafte wahi 50 tickets close karne padte hain kyunki root cause (jaise overloaded transformer) ka data/budget approval nahi dikhta.',
      howAiHelps: [
        'Exact GPS High-Alert Zone aur fault pattern ek screen par milta hai.',
        'Ready-made Preventive Action Checklist aur technical justification milti hai.',
        'Temporary patch-work ki jagah ek baar permanent fix karke repeat workload 60–70% kam hota hai.',
      ],
    },
    cm_helpline: {
      title: 'CM Helpline 181 Team',
      subtitle: 'Call Center & Grievance Routing Operations',
      who: '181 Supervisors, Quality Analysts, L1/L2 Monitors',
      painPoint: 'Same caller 4–5 baar call karke shikayat reopen karwata hai, jisse call volume aur pendency dono badhti hai.',
      howAiHelps: [
        'Incoming call/text auto-tag hokar existing cluster se link ho jaati hai.',
        'Fake/superficial closures (bina jad theek kiye ticket band karna) turant flag hote hain.',
        'Proactive updates citizens ko bheje ja sakte hain jab permanent repair chal rahi ho.',
      ],
    },
    psmd: {
      title: 'Public Service Management Dept',
      subtitle: 'State-Level Policy & District Collectors',
      who: 'PSMD Leadership, Collectors, Department Secretaries',
      painPoint: 'Sirf "kitni complaints aayi aur kitni close hui" dikhta hai — yeh nahi dikhta ki kis scheme ya area mein systemic failure hai.',
      howAiHelps: [
        'District-wise systemic bottleneck heatmap (Material vs Staff vs Process failure).',
        'Budget allocation data-driven ho jaata hai (jahan sabse zyada repeat calls, wahan pehle upgrade).',
        'Before/After Impact tracking: Repeat Complaints Rate as a true governance KPI.',
      ],
    },
  };

  const active = roleDetails[role];

  return (
    <div className="space-y-4">
      {/* 4-Stage System Diagram (from Problem Statement) */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
        <h3 className="text-sm font-bold text-slate-900 mb-1">
          Proper System Architecture (Software-Only AI Brain)
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Koi hardware nahi — existing CM Helpline 181 database ke upar ek smart Analytics & Root-Cause Layer.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
          {/* Stage 1 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-800 text-white">
                  1. Data Input
                </span>
                <Database className="w-4 h-4 text-slate-600" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">CM Helpline 181 Data</h4>
              <p className="text-[11px] text-slate-600 mt-1">
                Calls, Hinglish/Hindi text, Ward GPS, Department, Reopen History.
              </p>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-200 text-[10px] font-mono text-slate-500">
              API / CSV / Call Logs
            </div>
          </div>

          {/* Stage 2 */}
          <div className="rounded-xl border-2 border-indigo-300 bg-indigo-50/50 p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-600 text-white">
                  2. AI / Analytics Layer
                </span>
                <Cpu className="w-4 h-4 text-indigo-600" />
              </div>
              <ul className="space-y-1.5 text-[11px] text-slate-800">
                <li>
                  <strong className="text-indigo-700">Step A:</strong> Pattern Clustering (Area + Topic)
                </li>
                <li>
                  <strong className="text-amber-700">Step B:</strong> Root-Cause Intelligence (Material / Staff / Load)
                </li>
                <li>
                  <strong className="text-emerald-700">Step C:</strong> Preventive Intervention Engine
                </li>
              </ul>
            </div>
            <div className="mt-2 pt-2 border-t border-indigo-200 text-[10px] font-mono text-indigo-700">
              NLP + Geo-Spatial + Anomaly ML
            </div>
          </div>

          {/* Stage 3 */}
          <div className="rounded-xl border border-orange-200 bg-orange-50/40 p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-orange-600 text-white">
                  3. Officer Dashboard
                </span>
                <LayoutDashboard className="w-4 h-4 text-orange-600" />
              </div>
              <ul className="space-y-1 text-[11px] text-slate-700">
                <li>• High-Alert Zones Map</li>
                <li>• Asli Kaaran (Root Cause Report)</li>
                <li>• Preventive Action Checklist</li>
              </ul>
            </div>
            <div className="mt-2 pt-2 border-t border-orange-200 text-[10px] font-mono text-orange-700">
              Instant Work-Order Alerts
            </div>
          </div>

          {/* Stage 4 */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-600 text-white">
                  4. Asli Impact
                </span>
                <TrendingDown className="w-4 h-4 text-emerald-600" />
              </div>
              <h4 className="text-xs font-bold text-emerald-950">Repeat Complaints BAND!</h4>
              <p className="text-[11px] text-emerald-800 mt-1">
                Jad se samasya khatam hone par citizen satisfaction badhti hai aur 181 load ghatta hai.
              </p>
            </div>
            <div className="mt-2 pt-2 border-t border-emerald-200 text-[10px] font-mono text-emerald-700">
              -62% Repeat Grievance Target
            </div>
          </div>
        </div>
      </div>

      {/* Before vs After Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-white border border-rose-200 rounded-xl p-4">
          <div className="text-xs font-bold text-rose-700 uppercase flex items-center gap-1.5 mb-2">
            <XCircle className="w-4 h-4" />
            Purana System (Ticket Forwarding Only)
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600">
            <li>• Har call sirf alag department ko forward hoti hai.</li>
            <li>• Kolar Road par har hafte 50 baar fuse badal kar ticket close.</li>
            <li>• Root cause (118% overload) kabhi pakad mein nahi aata.</li>
            <li>• Repeat complaints aur public frustration badhta rehta hai.</li>
          </ul>
        </div>

        <div className="bg-white border border-emerald-200 rounded-xl p-4">
          <div className="text-xs font-bold text-emerald-700 uppercase flex items-center gap-1.5 mb-2">
            <CheckCircle2 className="w-4 h-4" />
            Hamara AI Analytics Layer (Preventive Governance)
          </div>
          <ul className="space-y-1.5 text-xs text-slate-700">
            <li>• 50 calls ko ek Geo-Cluster mein jodkar pattern alert deta hai.</li>
            <li>• Asli jad batata hai: "11kV cable + transformer overload".</li>
            <li>• Officer ko actionable fix deta hai: "250 kVA upgrade karein".</li>
            <li>• Ek baar permanent fix = future ki 100+ calls pehle hi ruk jaati hain.</li>
          </ul>
        </div>
      </div>

      {/* Target Users Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-orange-600" />
            Target Users View (Kiske Liye Bana Hai?)
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['line_officer', 'Line Departments'],
                ['cm_helpline', 'CM Helpline Team'],
                ['psmd', 'Public Service Mgmt Dept'],
              ] as [TargetRole, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setRole(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  role === key
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-bold text-slate-900">{active.title}</div>
              <div className="text-xs text-slate-500">{active.subtitle}</div>
            </div>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700">
              Users: {active.who}
            </span>
          </div>
          <div className="mt-3 p-2.5 rounded bg-rose-50/70 border border-rose-100 text-xs text-rose-900">
            <strong>Current Challenge:</strong> {active.painPoint}
          </div>
          <ul className="mt-2.5 space-y-1.5">
            {active.howAiHelps.map((point, idx) => (
              <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
