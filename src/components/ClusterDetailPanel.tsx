import React, { useState } from 'react';
import { GrievanceCluster, ActionStatus } from '../types';
import {
  AlertOctagon,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Send,
  TrendingUp,
  Wrench,
  MessageSquareWarning,
  ShieldCheck,
  Clock,
  IndianRupee,
  UserCheck,
  Plus,
  Gauge,
} from 'lucide-react';

interface ClusterDetailPanelProps {
  cluster: GrievanceCluster;
  onToggleTask: (clusterId: string, taskId: string) => void;
  onAddTask: (clusterId: string, title: string, ownerDept: string) => void;
  onOpenDispatchModal: (cluster: GrievanceCluster) => void;
  onUpdateStatus: (clusterId: string, status: ActionStatus) => void;
}

export const ClusterDetailPanel: React.FC<ClusterDetailPanelProps> = ({
  cluster,
  onToggleTask,
  onAddTask,
  onOpenDispatchModal,
  onUpdateStatus,
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);

  const completedCount = cluster.tasks.filter((t) => t.completed).length;
  const maxTrend = Math.max(...cluster.weeklyTrend, 1);

  const statusBadge = {
    pending: {
      label: 'Action Pending (Alert Ready)',
      cls: 'bg-rose-50 text-rose-700 border-rose-200',
    },
    dispatched: {
      label: 'Work Order Dispatched',
      cls: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    resolved: {
      label: 'Root Cause Fixed • Repeat Stopped',
      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  }[cluster.status];

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(cluster.id, newTaskTitle.trim(), cluster.assignedOfficer.office);
    setNewTaskTitle('');
    setShowAddTask(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-full overflow-hidden">
      {/* Top Cluster Header */}
      <div className="p-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 via-white to-orange-50/50">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-mono font-semibold">
              {cluster.id}
            </span>
            <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-800 text-[11px] font-semibold">
              {cluster.department}
            </span>
            <span className="text-xs font-medium text-slate-600">{cluster.district}</span>
          </div>
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadge.cls}`}>
            {statusBadge.label}
          </span>
        </div>

        <h2 className="text-base font-bold text-slate-900 leading-snug">{cluster.title}</h2>
        <p className="text-xs text-slate-600 mt-1">{cluster.hinglishSummary}</p>

        {/* Quick Cluster Stats + ROI */}
        <div className="grid grid-cols-4 gap-2 mt-3">
          <div className="bg-white border border-slate-200/80 rounded-lg px-2.5 py-1.5">
            <div className="text-[10px] text-slate-500 uppercase font-semibold">Calls</div>
            <div className="text-sm font-bold text-slate-900">{cluster.totalComplaints}</div>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-lg px-2.5 py-1.5">
            <div className="text-[10px] text-slate-500 uppercase font-semibold">Repeat</div>
            <div className="text-sm font-bold text-rose-600">{cluster.repeatRatePct}%</div>
          </div>
          <div className="bg-white border border-slate-200/80 rounded-lg px-2.5 py-1.5">
            <div className="text-[10px] text-slate-500 uppercase font-semibold flex items-center gap-0.5">
              <Gauge className="w-2.5 h-2.5" /> SLA Risk
            </div>
            <div className="text-sm font-bold text-amber-600">{cluster.slaBreachRiskPct}%</div>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg px-2.5 py-1.5">
            <div className="text-[10px] text-emerald-700 uppercase font-semibold flex items-center gap-0.5">
              <IndianRupee className="w-2.5 h-2.5" /> Save/Mo
            </div>
            <div className="text-sm font-bold text-emerald-800">
              ₹{(cluster.estimatedMonthlySavingInr / 100000).toFixed(1)}L
            </div>
          </div>
        </div>

        {/* Nodal Officer Bar */}
        <div className="mt-2.5 px-2.5 py-1.5 rounded-lg bg-slate-100/80 border border-slate-200/80 flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5 text-slate-700 font-medium truncate">
            <UserCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <strong className="text-slate-900">{cluster.assignedOfficer.name}</strong>
            <span className="text-slate-500 hidden sm:inline">({cluster.assignedOfficer.designation})</span>
          </span>
          <span className="font-mono text-[10px] text-slate-500 shrink-0">
            {cluster.assignedOfficer.phoneMasked}
          </span>
        </div>

        {cluster.dispatchedNote && (
          <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
            <strong>Dispatched SLA:</strong> {cluster.dispatchedNote}
          </div>
        )}
      </div>

      {/* Scrollable 3-Step AI Analysis */}
      <div className="p-4 space-y-4 overflow-y-auto flex-1">
        {/* STEP A: Pattern Detection */}
        <section className="border border-slate-200 rounded-lg p-3 bg-slate-50/50">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-indigo-700 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Step A: Pattern Detection (Cluster)
            </h4>
            <span className="text-[11px] font-medium text-slate-500">{cluster.patternWindow}</span>
          </div>

          {/* 6-Week Trend Bars */}
          <div className="flex items-end gap-1.5 h-14 mt-2 mb-2 px-1">
            {cluster.weeklyTrend.map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-mono text-slate-500">{val}</span>
                <div
                  className="w-full rounded-t bg-indigo-500/85 hover:bg-indigo-600 transition-all"
                  style={{ height: `${Math.max(16, Math.round((val / maxTrend) * 34))}px` }}
                />
                <span className="text-[9px] text-slate-400">W{idx + 1}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 mt-2">
            {cluster.patternKeywords.map((kw) => (
              <span
                key={kw}
                className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-mono"
              >
                #{kw}
              </span>
            ))}
          </div>
        </section>

        {/* STEP B: Root-Cause Intelligence */}
        <section className="border border-amber-200 rounded-lg p-3 bg-amber-50/40">
          <div className="flex items-center justify-between mb-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wide text-amber-800 flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5" />
              Step B: Asli Jad (Root-Cause Intelligence)
            </h4>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">
              {cluster.confidencePct}% AI Confidence
            </span>
          </div>

          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-amber-200 text-[10px] font-semibold text-amber-800 mb-1.5">
            <AlertOctagon className="w-3 h-3" />
            Category: {cluster.rootCauseCategory}
          </div>

          <div className="text-sm font-bold text-slate-900">{cluster.rootCauseHeadline}</div>
          <p className="text-xs text-slate-700 mt-1 leading-relaxed">{cluster.rootCauseDetail}</p>

          <ul className="mt-2.5 space-y-1">
            {cluster.evidencePoints.map((pt, i) => (
              <li key={i} className="text-[11px] text-slate-600 flex items-start gap-1.5">
                <span className="text-amber-600 font-bold mt-0.5">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* STEP C: Preventive Recommendation */}
        <section className="border border-emerald-200 rounded-lg p-3 bg-emerald-50/40">
          <div className="flex items-center justify-between mb-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-800 flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5" />
              Step C: Preventive Action Checklist
            </h4>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-emerald-700">
                {completedCount}/{cluster.tasks.length} Done
              </span>
              <button
                type="button"
                onClick={() => setShowAddTask((v) => !v)}
                className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-white border border-emerald-300 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <Plus className="w-3 h-3" /> Add Task
              </button>
            </div>
          </div>

          {showAddTask && (
            <form onSubmit={handleCreateTask} className="flex gap-1.5 mb-2.5">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Naya preventive action likhein (e.g. Feeder audit)..."
                className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
              >
                Add
              </button>
            </form>
          )}

          <div className="bg-white border border-emerald-200/80 rounded-md p-2.5 mb-2.5">
            <div className="text-[11px] font-semibold text-emerald-900">
              AI Recommendation: {cluster.recommendedIntervention}
            </div>
            <div className="text-[11px] text-emerald-700 mt-0.5 font-medium">
              Expected Impact: {cluster.expectedImpact}
            </div>
          </div>

          <div className="space-y-2">
            {cluster.tasks.map((task) => (
              <label
                key={task.id}
                className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                  task.completed
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-white border-slate-200 hover:border-emerald-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleTask(cluster.id, task.id)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-xs font-semibold ${
                      task.completed ? 'line-through text-slate-500' : 'text-slate-800'
                    }`}
                  >
                    {task.title}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{task.hindiNote}</div>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px]">
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                      {task.ownerDept}
                    </span>
                    <span className="text-slate-500 flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" /> ETA: {task.etaDays}d
                    </span>
                    <span className="text-emerald-700 font-semibold">
                      -{task.estimatedRepeatDropPct}% repeats
                    </span>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </section>

        {/* Citizen Voice Samples */}
        <section className="border border-slate-200 rounded-lg p-3">
          <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700 flex items-center gap-1.5 mb-2">
            <MessageSquareWarning className="w-3.5 h-3.5 text-rose-500" />
            Sample 181 Citizen Complaints (Raw Input)
          </h4>
          <div className="space-y-2">
            {cluster.sampleComplaints.map((c) => (
              <div key={c.id} className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
                <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                  <span className="font-mono font-semibold text-slate-700">
                    {c.id} • {c.channel}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-semibold">
                    Citizen called {c.repeatCountByCitizen}x
                  </span>
                </div>
                <p className="text-xs text-slate-800 italic">"{c.text}"</p>
                <div className="text-[10px] text-slate-400 mt-1">
                  {c.callerArea} • {c.timestamp}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Action Footer */}
      <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
        {cluster.status === 'pending' && (
          <button
            onClick={() => onOpenDispatchModal(cluster)}
            className="flex-1 flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold py-2.5 px-3 rounded-lg shadow-sm transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Officer Ko Alert & Work Order Dispatch Karein
          </button>
        )}
        {cluster.status === 'dispatched' && (
          <button
            onClick={() => onUpdateStatus(cluster.id, 'resolved')}
            className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-3 rounded-lg shadow-sm transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Mark Root Cause Resolved (Close Pattern)
          </button>
        )}
        {cluster.status === 'resolved' && (
          <div className="flex-1 flex items-center justify-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold py-2 px-3 rounded-lg border border-emerald-200">
            <CheckCircle2 className="w-4 h-4" />
            Preventive Fix Verified • Repeat Calls Band!
          </div>
        )}
        {cluster.status !== 'pending' && (
          <button
            onClick={() => onUpdateStatus(cluster.id, 'pending')}
            className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-lg"
            title="Reset demo status"
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
