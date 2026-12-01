export type Department =
  | 'All'
  | 'Bijli (Energy)'
  | 'Paani (PHE / Water)'
  | 'Sadak & Naali (PWD)'
  | 'Swasthya (Health)'
  | 'Police (Suraksha)'
  | 'Rajaswa & PDS';

export type District = 'All' | 'Bhopal' | 'Indore' | 'Gwalior' | 'Jabalpur' | 'Ujjain';

export type RootCauseCategory =
  | 'Infrastructure / Material Failure'
  | 'System / Process Bottleneck'
  | 'Staff / Roster Shortage'
  | 'Capacity Overload';

export type ActionStatus = 'pending' | 'dispatched' | 'resolved';

export type TargetRole = 'line_officer' | 'cm_helpline' | 'psmd';

export interface PreventiveTask {
  id: string;
  title: string;
  hindiNote: string;
  ownerDept: string;
  etaDays: number;
  estimatedRepeatDropPct: number;
  completed: boolean;
}

export interface SampleComplaint {
  id: string;
  timestamp: string;
  callerArea: string;
  text: string;
  channel: '181 Call' | 'CM Helpline App' | 'WhatsApp Bot';
  repeatCountByCitizen: number;
}

export interface OfficerContact {
  name: string;
  designation: string;
  office: string;
  phoneMasked: string;
}

export interface GrievanceCluster {
  id: string;
  title: string;
  hinglishSummary: string;
  department: Exclude<Department, 'All'>;
  district: Exclude<District, 'All'>;
  wardZone: string;
  // Coordinates on stylized MP Map SVG (0-100%)
  mapX: number;
  mapY: number;
  severity: 'critical' | 'high' | 'moderate';
  totalComplaints: number;
  repeatRatePct: number;
  weeklyTrend: number[]; // last 6 weeks
  avgReopenCount: number;
  estimatedMonthlySavingInr: number;
  slaBreachRiskPct: number;
  assignedOfficer: OfficerContact;
  // Step A: Pattern Detection
  patternKeywords: string[];
  patternWindow: string;
  // Step B: Root-Cause Intelligence
  rootCauseCategory: RootCauseCategory;
  rootCauseHeadline: string;
  rootCauseDetail: string;
  confidencePct: number;
  evidencePoints: string[];
  // Step C: Preventive Recommendation
  recommendedIntervention: string;
  expectedImpact: string;
  status: ActionStatus;
  dispatchedNote?: string;
  tasks: PreventiveTask[];
  sampleComplaints: SampleComplaint[];
}

export interface LiveStreamEntry {
  id: string;
  timeAgo: string;
  district: Exclude<District, 'All'>;
  wardZone: string;
  department: Exclude<Department, 'All'>;
  text: string;
  matchedClusterId: string;
  matchedClusterTitle: string;
  aiConfidence: number;
  isRepeat: boolean;
}
