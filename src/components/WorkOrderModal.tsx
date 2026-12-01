import React, { useState } from 'react';
import { GrievanceCluster } from '../types';
import {
  Check,
  Copy,
  Send,
  ShieldAlert,
  UserCheck,
  X,
  MessageSquare,
  CalendarClock,
} from 'lucide-react';

interface WorkOrderModalProps {
  cluster: GrievanceCluster;
  onClose: () => void;
  onConfirmDispatch: (clusterId: string, note: string) => void;
}

export const WorkOrderModal: React.FC<WorkOrderModalProps> = ({
  cluster,
  onClose,
  onConfirmDispatch,
}) => {
  const [slaWindow, setSlaWindow] = useState<'24 Hours (Emergency)' | '72 Hours (Priority)' | '7 Days (Planned)'>(
    cluster.severity === 'critical' ? '24 Hours (Emergency)' : '72 Hours (Priority)'
  );
  const [officerNote, setOfficerNote] = useState<string>(
    `Sir/Ma'am, ${cluster.wardZone} mein ${cluster.totalComplaints} repeat calls (${cluster.repeatRatePct}% reopen) detect hui hain. Temporary patch ki jagah root cause "${cluster.rootCauseHeadline}" par preventive action lein.`
  );
  const [copied, setCopied] = useState(false);

  const smsPreview = `[CM HELPLINE 181 - AI PREVENTIVE ALERT]\nCluster: ${cluster.id} (${cluster.district})\nZone: ${cluster.wardZone}\nDept: ${cluster.department}\nAsli Jad: ${cluster.rootCauseHeadline}\nAction: ${cluster.recommendedIntervention}\nSLA: ${slaWindow}\nNote: ${officerNote}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(smsPreview);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Dispatch Preventive Work Order</h3>
              <p className="text-[11px] text-slate-300">
                {cluster.id} • {cluster.district} ({cluster.department})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Assigned Officer Card */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">{cluster.assignedOfficer.name}</div>
                <div className="text-[11px] text-slate-600">
                  {cluster.assignedOfficer.designation} • {cluster.assignedOfficer.office}
                </div>
              </div>
            </div>
            <span className="text-[11px] font-mono bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-700">
              {cluster.assignedOfficer.phoneMasked}
            </span>
          </div>

          {/* SLA Priority */}
          <div>
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
              <CalendarClock className="w-3.5 h-3.5 text-orange-600" />
              Preventive Fix SLA Deadline
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['24 Hours (Emergency)', '72 Hours (Priority)', '7 Days (Planned)'] as const).map(
                (opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSlaWindow(opt)}
                    className={`py-2 px-2.5 rounded-lg border text-[11px] font-semibold transition-colors ${
                      slaWindow === opt
                        ? 'bg-orange-600 text-white border-orange-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
                    }`}
                  >
                    {opt}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Editable Directive */}
          <div>
            <label className="text-xs font-bold text-slate-700 mb-1 block">
              Officer Directive / Remarks (Hinglish)
            </label>
            <textarea
              rows={3}
              value={officerNote}
              onChange={(e) => setOfficerNote(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-800"
            />
          </div>

          {/* WhatsApp / SMS Alert Preview */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold text-emerald-900 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                Auto-Generated WhatsApp / SMS Alert Preview
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-emerald-200 text-[10px] font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="text-[11px] font-mono text-slate-700 whitespace-pre-wrap leading-relaxed bg-white/80 p-2.5 rounded-lg border border-emerald-100">
              {smsPreview}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirmDispatch(cluster.id, `${slaWindow} — ${officerNote}`)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
            Send Alert & Dispatch Work Order
          </button>
        </div>
      </div>
    </div>
  );
};
