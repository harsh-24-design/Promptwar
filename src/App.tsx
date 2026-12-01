import React, { useMemo, useState } from 'react';
import {
  ActionStatus,
  Department,
  District,
  GrievanceCluster,
  LiveStreamEntry,
} from './types';
import {
  DEPARTMENTS,
  DISTRICTS,
  INITIAL_CLUSTERS,
  INITIAL_LIVE_STREAM,
} from './data';
import { ClassificationResult } from './aiEngine';
import { MpZoneMap } from './components/MpZoneMap';
import { ClusterDetailPanel } from './components/ClusterDetailPanel';
import { LiveSimulatorPanel } from './components/LiveSimulatorPanel';
import { ArchitectureImpactView } from './components/ArchitectureImpactView';
import { AnalyticsOverviewStrip } from './components/AnalyticsOverviewStrip';
import { WorkOrderModal } from './components/WorkOrderModal';
import {
  Activity,
  AlertTriangle,
  Brain,
  CheckCircle2,
  Download,
  Film,
  Filter,
  IndianRupee,
  Layers,
  PhoneCall,
  Radio,
  Search,
  ShieldAlert,
  TrendingDown,
} from 'lucide-react';

type ActiveTab = 'zones' | 'simulator' | 'architecture';
type SortBy = 'repeat_desc' | 'calls_desc' | 'pending_first';

export const CmHelplineApp: React.FC = () => {
  const [clusters, setClusters] = useState<GrievanceCluster[]>(INITIAL_CLUSTERS);
  const [liveStream, setLiveStream] = useState<LiveStreamEntry[]>(INITIAL_LIVE_STREAM);
  const [selectedDepartment, setSelectedDepartment] = useState<Department>('All');
  const [selectedDistrict, setSelectedDistrict] = useState<District>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortBy>('repeat_desc');
  const [selectedClusterId, setSelectedClusterId] = useState<string>(INITIAL_CLUSTERS[0].id);
  const [activeTab, setActiveTab] = useState<ActiveTab>('zones');
  const [dispatchModalCluster, setDispatchModalCluster] = useState<GrievanceCluster | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const filteredClusters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = clusters.filter((c) => {
      const deptMatch = selectedDepartment === 'All' || c.department === selectedDepartment;
      const distMatch = selectedDistrict === 'All' || c.district === selectedDistrict;
      const qMatch =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.wardZone.toLowerCase().includes(q) ||
        c.rootCauseHeadline.toLowerCase().includes(q) ||
        c.patternKeywords.some((k) => k.toLowerCase().includes(q));
      return deptMatch && distMatch && qMatch;
    });

    const statusOrder: Record<ActionStatus, number> = { pending: 0, dispatched: 1, resolved: 2 };
    return [...list].sort((a, b) => {
      if (sortBy === 'calls_desc') return b.totalComplaints - a.totalComplaints;
      if (sortBy === 'pending_first') return statusOrder[a.status] - statusOrder[b.status];
      return b.repeatRatePct - a.repeatRatePct;
    });
  }, [clusters, selectedDepartment, selectedDistrict, searchQuery, sortBy]);

  const selectedCluster = useMemo(() => {
    return (
      filteredClusters.find((c) => c.id === selectedClusterId) ||
      filteredClusters[0] ||
      clusters[0]
    );
  }, [filteredClusters, selectedClusterId, clusters]);

  // Dynamic KPIs
  const kpis = useMemo(() => {
    const totalCalls = clusters.reduce((sum, c) => sum + c.totalComplaints, 0);
    const activeRepeatClusters = clusters.filter((c) => c.status !== 'resolved').length;
    const dispatchedOrResolved = clusters.filter((c) => c.status !== 'pending').length;
    const avgRepeatRate = Math.round(
      clusters.reduce((sum, c) => sum + c.repeatRatePct, 0) / clusters.length
    );

    const completedDrop = clusters.reduce((sum, c) => {
      const taskDrop = c.tasks
        .filter((t) => t.completed)
        .reduce((ts, t) => ts + t.estimatedRepeatDropPct, 0);
      return sum + Math.min(75, taskDrop);
    }, 0);
    const projectedDropPct = Math.min(78, Math.round(32 + completedDrop / clusters.length));
    const totalMonthlySavingInr = clusters.reduce((s, c) => s + c.estimatedMonthlySavingInr, 0);

    return {
      totalCalls,
      activeRepeatClusters,
      dispatchedOrResolved,
      avgRepeatRate,
      projectedDropPct,
      totalMonthlySavingLakhs: (totalMonthlySavingInr / 100000).toFixed(1),
    };
  }, [clusters]);

  const handleToggleTask = (clusterId: string, taskId: string) => {
    setClusters((prev) =>
      prev.map((c) => {
        if (c.id !== clusterId) return c;
        const updatedTasks = c.tasks.map((t) =>
          t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        const allDone = updatedTasks.every((t) => t.completed);
        return {
          ...c,
          tasks: updatedTasks,
          status: allDone ? 'resolved' : c.status === 'resolved' ? 'dispatched' : c.status,
        };
      })
    );
  };

  const handleAddTask = (clusterId: string, title: string, ownerDept: string) => {
    setClusters((prev) =>
      prev.map((c) => {
        if (c.id !== clusterId) return c;
        return {
          ...c,
          tasks: [
            ...c.tasks,
            {
              id: `custom-${Date.now()}`,
              title,
              hindiNote: 'Officer-added preventive step',
              ownerDept,
              etaDays: 3,
              estimatedRepeatDropPct: 10,
              completed: false,
            },
          ],
        };
      })
    );
    showToast('Naya preventive action item checklist mein add ho gaya!');
  };

  const handleUpdateStatus = (clusterId: string, status: ActionStatus, note?: string) => {
    setClusters((prev) =>
      prev.map((c) => {
        if (c.id !== clusterId) return c;
        return {
          ...c,
          status,
          dispatchedNote: status === 'dispatched' ? note || c.dispatchedNote : status === 'pending' ? undefined : c.dispatchedNote,
          tasks:
            status === 'resolved'
              ? c.tasks.map((t) => ({ ...t, completed: true }))
              : c.tasks,
        };
      })
    );
    if (status === 'dispatched') {
      showToast(`Work order & WhatsApp/SMS Alert ${clusterId} ke Officer ko dispatch ho gaya!`);
    } else if (status === 'resolved') {
      showToast(`${clusterId} ki asli jad theek mark ki gayi — repeat complaints drop tracked!`);
    }
  };

  const applyClassification = (
    items: { text: string; district: Exclude<District, 'All'>; result: ClassificationResult }[]
  ) => {
    const newEntries: LiveStreamEntry[] = items.map((item, idx) => {
      const matched = item.result.matchedCluster;
      return {
        id: `STR-${Math.floor(300 + Math.random() * 699)}-${idx}`,
        timeAgo: 'Just now',
        district: item.district,
        wardZone: matched ? matched.wardZone : `${item.district} Central Ward`,
        department: item.result.inferredDepartment,
        text: item.text,
        matchedClusterId: matched ? matched.id : '',
        matchedClusterTitle: matched
          ? matched.title
          : `New Pattern Watch (${item.result.inferredDepartment})`,
        aiConfidence: item.result.confidence,
        isRepeat: Boolean(matched),
      };
    });

    setLiveStream((prev) => [...newEntries, ...prev]);

    // Tally increments per cluster
    const clusterHits = new Map<string, { text: string; district: Exclude<District, 'All'> }[]>();
    items.forEach((it) => {
      if (!it.result.matchedCluster) return;
      const cid = it.result.matchedCluster.id;
      clusterHits.set(cid, [...(clusterHits.get(cid) || []), { text: it.text, district: it.district }]);
    });

    if (clusterHits.size > 0) {
      setClusters((prev) =>
        prev.map((c) => {
          const hits = clusterHits.get(c.id);
          if (!hits || hits.length === 0) return c;
          const nextTrend = [...c.weeklyTrend];
          nextTrend[nextTrend.length - 1] = nextTrend[nextTrend.length - 1] + hits.length;
          const addedSamples = hits.map((h, i) => ({
            id: `CMP-181-${Math.floor(91000 + Math.random() * 8999)}-${i}`,
            timestamp: 'Just now',
            callerArea: `${h.district} (${c.wardZone})`,
            text: h.text,
            channel: '181 Call' as const,
            repeatCountByCitizen: 2,
          }));
          return {
            ...c,
            totalComplaints: c.totalComplaints + hits.length,
            weeklyTrend: nextTrend,
            sampleComplaints: [...addedSamples, ...c.sampleComplaints].slice(0, 4),
          };
        })
      );
      const firstMatchedId = Array.from(clusterHits.keys())[0];
      setSelectedClusterId(firstMatchedId);
    }
  };

  const handleIngestComplaint = (
    text: string,
    district: Exclude<District, 'All'>,
    result: ClassificationResult
  ) => {
    applyClassification([{ text, district, result }]);
    if (result.matchedCluster) {
      showToast(`AI matched complaint into ${result.matchedCluster.id} (+1 repeat logged)`);
    } else {
      showToast(`New complaint logged under ${result.inferredDepartment} (${district})`);
    }
  };

  const handleIngestBatch = (
    items: { text: string; district: Exclude<District, 'All'>; result: ClassificationResult }[]
  ) => {
    applyClassification(items);
    showToast(`Batch scan complete: ${items.length} calls processed into MP clusters!`);
  };

  const handleExportCsv = () => {
    const headers = [
      'Cluster_ID',
      'District',
      'Ward_Zone',
      'Department',
      'Total_Calls',
      'Repeat_Rate_Pct',
      'Root_Cause_Category',
      'Root_Cause_Headline',
      'Recommended_Intervention',
      'Assigned_Officer',
      'Status',
      'Monthly_Saving_INR',
    ];
    const escapeCsv = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = filteredClusters.map((c) =>
      [
        c.id,
        c.district,
        c.wardZone,
        c.department,
        c.totalComplaints,
        c.repeatRatePct,
        c.rootCauseCategory,
        c.rootCauseHeadline,
        c.recommendedIntervention,
        `${c.assignedOfficer.name} (${c.assignedOfficer.designation})`,
        c.status,
        c.estimatedMonthlySavingInr,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CM_Helpline_181_RootCause_Report.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredClusters.length} clusters to CSV Report!`);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Work Order Modal */}
      {dispatchModalCluster && (
        <WorkOrderModal
          cluster={dispatchModalCluster}
          onClose={() => setDispatchModalCluster(null)}
          onConfirmDispatch={(cid, note) => {
            handleUpdateStatus(cid, 'dispatched', note);
            setDispatchModalCluster(null);
          }}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Governance Header */}
      <header className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="h-1 bg-gradient-to-r from-orange-500 via-white to-emerald-500" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg font-extrabold text-sm tracking-tight ring-2 ring-orange-400/30">
              181
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight">
                  CM Helpline 181 — AI Root-Cause Intelligence
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-semibold">
                  <Radio className="w-3 h-3 animate-pulse" />
                  MP Analytics Layer Active
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Sirf Ticket Forward Nahi — Repeat Shikayaton Ki Asli Jad Pakadkar Preventive Action
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Navigation Tabs */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('zones')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'zones'
                    ? 'bg-orange-600 text-white shadow'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                High-Alert Zones
              </button>
              <button
                onClick={() => setActiveTab('simulator')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'simulator'
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                Live 181 AI Simulator
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'architecture'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                System & Impact
              </button>
            </div>

            <a
              href="/video.html"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white transition-colors"
              title="Watch Animated Hinglish Feature Explainer Video"
            >
              <Film className="w-3.5 h-3.5" />
              Video Guide
            </a>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
              title="Download CSV Report for Collectors & Dept Heads"
            >
              <Download className="w-3.5 h-3.5 text-orange-400" />
              Export CSV
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-4 space-y-4 flex-1">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>181 Calls Scanned</span>
              <Activity className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{kpis.totalCalls}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Calls + App + WhatsApp</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Active Hotspots</span>
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            </div>
            <div className="text-2xl font-extrabold text-rose-600 mt-1">
              {kpis.activeRepeatClusters}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Unresolved repeat zones</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Avg Repeat Rate</span>
              <Brain className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">
              {kpis.avgRepeatRate}%
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Same issue reopened</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Actions Dispatched</span>
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-2xl font-extrabold text-orange-600 mt-1">
              {kpis.dispatchedOrResolved}/{clusters.length}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Officer work orders</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Monthly Cost Saved</span>
              <IndianRupee className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl font-extrabold text-teal-700 mt-1">
              ₹{kpis.totalMonthlySavingLakhs}L
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Avoided repeat rework</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-xs text-emerald-100 font-medium">
              <span>Projected Repeat Drop</span>
              <TrendingDown className="w-4 h-4 text-emerald-200" />
            </div>
            <div className="text-2xl font-extrabold mt-1">-{kpis.projectedDropPct}%</div>
            <div className="text-[11px] text-emerald-100 mt-0.5">
              Checklist se badhta hai
            </div>
          </div>
        </div>

        {/* Interactive Analytics Charts Row */}
        {activeTab !== 'architecture' && (
          <AnalyticsOverviewStrip
            clusters={clusters}
            selectedDepartment={selectedDepartment}
            onSelectDepartment={setSelectedDepartment}
          />
        )}

        {/* Filter & Search Bar */}
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ward, keyword, cluster ID, ya asli jad (e.g. Kolar, transformer, PoS)..."
                className="w-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value as District)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    District: {d}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="repeat_desc">Sort: Highest Repeat %</option>
                <option value="calls_desc">Sort: Most Calls</option>
                <option value="pending_first">Sort: Pending Action First</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mr-1">
              <Filter className="w-3 h-3 text-orange-600" /> Dept:
            </span>
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  selectedDepartment === dept
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Main Workspace Split */}
        {activeTab === 'architecture' ? (
          <ArchitectureImpactView />
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            {/* Left/Center Column */}
            <div className="xl:col-span-7 space-y-4">
              {activeTab === 'zones' ? (
                <>
                  <MpZoneMap
                    clusters={filteredClusters}
                    selectedClusterId={selectedCluster.id}
                    onSelectCluster={setSelectedClusterId}
                  />

                  {/* Recurring Cluster List */}
                  <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-800">
                        Detected Recurring Patterns ({filteredClusters.length})
                      </h3>
                      <span className="text-[11px] text-slate-500">
                        Select any row for Root-Cause & Action Checklist
                      </span>
                    </div>

                    {filteredClusters.length === 0 ? (
                      <div className="p-8 text-center text-xs text-slate-500">
                        Is filter/search ke liye koi cluster nahi mila. Filters reset karke dekhein.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {filteredClusters.map((c) => {
                          const isSelected = c.id === selectedCluster.id;
                          return (
                            <button
                              key={c.id}
                              onClick={() => setSelectedClusterId(c.id)}
                              className={`w-full text-left p-3.5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                                isSelected
                                  ? 'bg-orange-50/80 border-l-4 border-l-orange-600'
                                  : 'hover:bg-slate-50'
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-800">
                                    {c.id}
                                  </span>
                                  <span className="text-[11px] font-semibold text-orange-700">
                                    {c.department}
                                  </span>
                                  <span className="text-[11px] text-slate-400">•</span>
                                  <span className="text-[11px] font-medium text-slate-600">
                                    {c.district} ({c.wardZone})
                                  </span>
                                </div>
                                <div className="text-sm font-bold text-slate-900 truncate">
                                  {c.title}
                                </div>
                                <div className="text-xs text-slate-600 mt-0.5">
                                  <span className="font-semibold text-amber-800">Asli Jad:</span>{' '}
                                  {c.rootCauseHeadline}
                                </div>
                              </div>

                              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-bold text-slate-900">
                                    {c.totalComplaints} calls
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                                    {c.repeatRatePct}% repeat
                                  </span>
                                </div>
                                <span
                                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                    c.status === 'resolved'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : c.status === 'dispatched'
                                      ? 'bg-amber-100 text-amber-800'
                                      : 'bg-slate-100 text-slate-700'
                                  }`}
                                >
                                  {c.status === 'resolved'
                                    ? 'Resolved'
                                    : c.status === 'dispatched'
                                    ? 'Dispatched'
                                    : 'Pending Action'}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <LiveSimulatorPanel
                  clusters={clusters}
                  liveStream={liveStream}
                  onIngestComplaint={handleIngestComplaint}
                  onIngestBatch={handleIngestBatch}
                  onSelectCluster={(id) => {
                    setSelectedClusterId(id);
                  }}
                />
              )}
            </div>

            {/* Right Column: Actionable Officer Deep-Dive */}
            <div className="xl:col-span-5 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6.5rem)]">
              <ClusterDetailPanel
                cluster={selectedCluster}
                onToggleTask={handleToggleTask}
                onAddTask={handleAddTask}
                onOpenDispatchModal={(c) => setDispatchModalCluster(c)}
                onUpdateStatus={(cid, st) => handleUpdateStatus(cid, st)}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
