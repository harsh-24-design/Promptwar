import { District, GrievanceCluster, Department } from './types';

export interface ClassificationResult {
  matchedCluster: GrievanceCluster | null;
  confidence: number;
  matchedTokens: string[];
  inferredDepartment: Exclude<Department, 'All'>;
  inferredRootCauseHint: string;
}

const DEPT_KEYWORDS: Record<Exclude<Department, 'All'>, string[]> = {
  'Bijli (Energy)': ['bijli', 'light', 'transformer', 'voltage', 'fuse', 'current', 'pole', 'wire', 'cable', 'power', 'trip'],
  'Paani (PHE / Water)': ['paani', 'water', 'nal', 'tanker', 'pipeline', 'leak', 'ganda', 'pressure', 'borewell', 'supply'],
  'Sadak & Naali (PWD)': ['sadak', 'road', 'gaddha', 'pothole', 'naali', 'drain', 'culvert', 'waterlogging', 'gutter', 'bridge'],
  'Swasthya (Health)': ['dawai', 'medicine', 'hospital', 'doctor', 'opd', 'ambulance', 'chc', 'clinic', 'health', 'bed'],
  'Police (Suraksha)': ['traffic', 'jam', 'police', 'patrol', 'chori', 'rickshaw', 'beat', 'suraksha', 'night'],
  'Rajaswa & PDS': ['ration', 'ekyc', 'pos', 'biometric', 'angootha', 'gehun', 'pds', 'bpl', 'khasra', 'patwari'],
};

export function classifyIncomingComplaint(
  text: string,
  district: Exclude<District, 'All'>,
  clusters: GrievanceCluster[]
): ClassificationResult {
  const normalized = text.toLowerCase();
  const tokens = normalized.split(/[^a-z0-9]+/).filter((t) => t.length >= 3);

  // Infer department
  let inferredDepartment: Exclude<Department, 'All'> = 'Bijli (Energy)';
  let bestDeptScore = -1;
  (Object.keys(DEPT_KEYWORDS) as Exclude<Department, 'All'>[]).forEach((dept) => {
    const score = DEPT_KEYWORDS[dept].reduce((acc, kw) => (normalized.includes(kw) ? acc + 1 : acc), 0);
    if (score > bestDeptScore) {
      bestDeptScore = score;
      inferredDepartment = dept;
    }
  });

  // Match against existing clusters
  let bestCluster: GrievanceCluster | null = null;
  let bestScore = 0;
  let bestTokens: string[] = [];

  for (const cluster of clusters) {
    let score = 0;
    const hitTokens: string[] = [];

    if (cluster.district === district) score += 25;
    if (cluster.department === inferredDepartment) score += 20;

    for (const kw of cluster.patternKeywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += 18;
        hitTokens.push(kw);
      }
    }

    for (const tk of tokens) {
      if (cluster.wardZone.toLowerCase().includes(tk) || cluster.title.toLowerCase().includes(tk)) {
        score += 10;
        if (!hitTokens.includes(tk)) hitTokens.push(tk);
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestCluster = cluster;
      bestTokens = hitTokens;
    }
  }

  const confidence = Math.min(98, Math.max(68, Math.round(52 + bestScore * 0.55)));

  const inferredRootCauseHint =
    bestCluster?.rootCauseHeadline ||
    'Recurring local pattern detected — probable infrastructure/process bottleneck requiring field audit.';

  return {
    matchedCluster: bestScore >= 30 ? bestCluster : null,
    confidence,
    matchedTokens: bestTokens.slice(0, 5),
    inferredDepartment,
    inferredRootCauseHint,
  };
}
