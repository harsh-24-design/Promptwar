import React, { useState } from 'react';
import { District, GrievanceCluster, LiveStreamEntry } from '../types';
import { BATCH_MOCK_COMPLAINTS, DISTRICTS, SAMPLE_HINGLISH_PROMPTS } from '../data';
import { classifyIncomingComplaint, ClassificationResult } from '../aiEngine';
import {
  Sparkles,
  PhoneCall,
  ArrowRight,
  Cpu,
  AlertCircle,
  CheckCircle2,
  PlusCircle,
  Layers,
  Upload,
} from 'lucide-react';

interface LiveSimulatorPanelProps {
  clusters: GrievanceCluster[];
  liveStream: LiveStreamEntry[];
  onIngestComplaint: (
    text: string,
    district: Exclude<District, 'All'>,
    result: ClassificationResult
  ) => void;
  onIngestBatch: (
    items: { text: string; district: Exclude<District, 'All'>; result: ClassificationResult }[]
  ) => void;
  onSelectCluster: (clusterId: string) => void;
}

export const LiveSimulatorPanel: React.FC<LiveSimulatorPanelProps> = ({
  clusters,
  liveStream,
  onIngestComplaint,
  onIngestBatch,
  onSelectCluster,
}) => {
  const [district, setDistrict] = useState<Exclude<District, 'All'>>('Bhopal');
  const [complaintText, setComplaintText] = useState<string>(SAMPLE_HINGLISH_PROMPTS[0].text);
  const [lastResult, setLastResult] = useState<ClassificationResult | null>(null);
  const [batchSummary, setBatchSummary] = useState<{ total: number; matched: number } | null>(null);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintText.trim()) return;
    const result = classifyIncomingComplaint(complaintText, district, clusters);
    setLastResult(result);
    setBatchSummary(null);
    onIngestComplaint(complaintText.trim(), district, result);
  };

  const handleRunBatch = () => {
    const processed = BATCH_MOCK_COMPLAINTS.map((item) => ({
      text: item.text,
      district: item.district,
      result: classifyIncomingComplaint(item.text, item.district, clusters),
    }));
    const matched = processed.filter((p) => p.result.matchedCluster !== null).length;
    setBatchSummary({ total: processed.length, matched });
    setLastResult(null);
    onIngestBatch(processed);
  };

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      const lines = content
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 8)
        .slice(0, 25);
      if (lines.length === 0) return;

      const validDistricts = DISTRICTS.filter((d) => d !== 'All') as Exclude<District, 'All'>[];
      const processed = lines.map((line) => {
        const lower = line.toLowerCase();
        const inferredDist =
          validDistricts.find((d) => lower.includes(d.toLowerCase())) || 'Bhopal';
        return {
          text: line,
          district: inferredDist,
          result: classifyIncomingComplaint(line, inferredDist, clusters),
        };
      });
      const matched = processed.filter((p) => p.result.matchedCluster !== null).length;
      setBatchSummary({ total: processed.length, matched });
      setLastResult(null);
      onIngestBatch(processed);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Live AI Classifier Input */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-600" />
            Live 181 Complaint AI Simulator & Batch Clustering
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRunBatch}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-sm transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              Run Batch (8 Calls)
            </button>
            <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-[11px] font-semibold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Upload CSV/TXT
              <input type="file" accept=".csv,.txt" onChange={handleCsvUpload} className="hidden" />
            </label>
          </div>
        </div>
        <p className="text-xs text-slate-500 mb-3">
          Single Hinglish shikayat test karein, ya <strong>Run Batch</strong> / <strong>CSV upload</strong> se ek saath kai 181 calls cluster karein.
        </p>

        {/* Quick Sample Pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {SAMPLE_HINGLISH_PROMPTS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => {
                setDistrict(sample.district);
                setComplaintText(sample.text);
              }}
              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 border border-slate-200 text-slate-700 transition-colors"
            >
              + {sample.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleAnalyze} className="space-y-2.5">
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value as Exclude<District, 'All'>)}
              className="sm:w-40 px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {DISTRICTS.filter((d) => d !== 'All').map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={complaintText}
              onChange={(e) => setComplaintText(e.target.value)}
              placeholder="e.g. Kolar Road mein phir transformer kharab ho gaya..."
              className="flex-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Scan & Cluster
            </button>
          </div>
        </form>

        {/* Batch Result Banner */}
        {batchSummary && (
          <div className="mt-3 p-3 rounded-lg border border-emerald-200 bg-emerald-50 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-950 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Batch AI Clustering Complete: <strong>{batchSummary.total} complaints</strong> scanned →{' '}
                <strong>{batchSummary.matched} repeat patterns</strong> auto-linked into MP clusters!
              </span>
            </div>
          </div>
        )}

        {/* Single Result Box */}
        {lastResult && (
          <div className="mt-3 p-3 rounded-lg border border-indigo-200 bg-indigo-50/60 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                AI Analysis Complete • Dept: {lastResult.inferredDepartment}
              </div>
              <span className="px-2 py-0.5 rounded bg-indigo-600 text-white text-[10px] font-bold">
                {lastResult.confidence}% Match Confidence
              </span>
            </div>

            {lastResult.matchedCluster ? (
              <div className="bg-white border border-indigo-100 rounded-md p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-rose-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Repeat Pattern Detected → Merged into {lastResult.matchedCluster.id}
                  </div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">
                    {lastResult.matchedCluster.title}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    Asli Jad: <span className="font-semibold">{lastResult.inferredRootCauseHint}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCluster(lastResult.matchedCluster!.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-bold whitespace-nowrap"
                >
                  Open Root-Cause Plan <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div className="bg-white border border-amber-200 rounded-md p-2.5 text-xs text-slate-700 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  New emerging pattern logged for <strong>{lastResult.inferredDepartment}</strong> ({district}). Watching for repeat threshold (3+ calls/48h).
                </span>
              </div>
            )}

            {lastResult.matchedTokens.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap text-[10px] text-slate-600">
                <span>Matched Signals:</span>
                {lastResult.matchedTokens.map((tk) => (
                  <span key={tk} className="px-1.5 py-0.5 rounded bg-white border border-indigo-200 font-mono text-indigo-800">
                    {tk}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Stream Feed */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-emerald-600" />
            Live 181 Incoming Grievance Stream ({liveStream.length})
          </h3>
          <span className="text-[11px] font-mono text-emerald-700 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            AI Clustering Active
          </span>
        </div>

        <div className="divide-y divide-slate-100 max-h-[340px] overflow-y-auto">
          {liveStream.map((item) => (
            <div
              key={item.id}
              onClick={() => item.matchedClusterId && onSelectCluster(item.matchedClusterId)}
              className="p-3.5 hover:bg-slate-50 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-slate-700">{item.id}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                    {item.district} • {item.wardZone}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-orange-50 text-orange-700 font-semibold">
                    {item.department}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">{item.timeAgo}</span>
              </div>

              <p className="text-xs text-slate-800 mt-1">"{item.text}"</p>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <div className="text-[11px] font-medium text-indigo-700 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Cluster: <span className="font-bold">{item.matchedClusterTitle}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.isRepeat && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                      REPEAT PATTERN
                    </span>
                  )}
                  <span className="text-[10px] font-mono text-slate-500">
                    AI {item.aiConfidence}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
