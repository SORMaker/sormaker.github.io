import rawData from "./vln-showcase-data.json";

export type VlnNode = {
  id: string;
  x: number;
  y: number;
  z: number;
};

export type VlnPose = {
  viewpoint: string;
  heading: number;
  elevation: number;
  viewIndex: number;
  x: number;
  y: number;
  z: number;
};

export type VlnStep = {
  action: "left" | "right" | "up" | "down" | "forward" | "stop" | string;
  source: VlnPose;
  target: VlnPose;
};

export type VlnEpisodeMetrics = {
  goalViewpoint: string;
  finalViewpoint: string;
  navErrorM: number;
  oracleErrorM: number;
  trajectoryLengthM: number;
  shortestPathLengthM: number;
  successAt3m: boolean;
  oracleSuccessAt3m: boolean;
  splAt3m: number;
};

export type VlnEpisode = {
  instrId: string;
  scan: string;
  instruction: string;
  referencePath: string[];
  initialState: VlnPose;
  termination: string;
  metrics: VlnEpisodeMetrics;
  steps: VlnStep[];
};

export type StudentCurvePoint = {
  iter: number;
  trainLoss: number;
  seenSr: number;
  unseenSr: number;
  seenSpl: number;
  unseenSpl: number;
  seenErr: number;
  unseenErr: number;
};

export type TeacherCurvePoint = {
  iter: number;
  trainLoss: number;
};

export type SplitSummary = {
  count: number;
  sr: number;
  oracleSr: number;
  spl: number;
  navError: number;
};

export type VlnShowcaseData = {
  scan: string;
  nodes: VlnNode[];
  edges: [string, string][];
  episodes: {
    success: VlnEpisode;
    failure: VlnEpisode;
  };
  teacherCheckpoint5k: {
    iteration: number;
    valSeen: SplitSummary;
    valUnseen: SplitSummary;
  };
  studentCurve: StudentCurvePoint[];
  teacherCurve: TeacherCurvePoint[];
};

export const VLN_DATA = rawData as VlnShowcaseData;

export type EpisodeKey = "success" | "failure";

/** Clause-level grounding ranges for the two Matterport3D episodes. */
export const EPISODE_CLAUSES: Record<
  EpisodeKey,
  { text: string; startStep: number; endStep: number }[]
> = {
  success: [
    { text: "Go down the stairs", startStep: 0, endStep: 10 },
    { text: "and turn right.", startStep: 10, endStep: 14 },
    { text: "Head toward the pool table", startStep: 14, endStep: 17 },
    { text: "and when you get to the fireplace wait there.", startStep: 17, endStep: 19 },
  ],
  failure: [
    { text: "Walk through the sitting area", startStep: 0, endStep: 3 },
    { text: "and wait under the stairs", startStep: 3, endStep: 6 },
    { text: "next to the railing.", startStep: 6, endStep: 8 },
  ],
};

export const EPISODE_ANNOTATIONS: Record<
  EpisodeKey,
  { label: string; badge: string; summary: string }
> = {
  success: {
    label: "Episode 2658_2 · Exact Goal",
    badge: "Success · 0.00 m",
    summary:
      "Agent aligns on the upper landing (z = 5.05 m), descends the full 3.60 m staircase, turns right onto the lower level, and stops at the exact fireplace viewpoint (SPL 77.5%).",
  },
  failure: {
    label: "Episode 1145_2 · Floor-Level Failure",
    badge: "Failure · 14.13 m",
    summary:
      "Instructed to wait under the stairs on the lower level (z = 1.44 m), the agent instead climbs up the staircase to z = 5.05 m — a classic vertical grounding error exposed clearly in 2.5D.",
  },
};

export function buildNodeMap(nodes: VlnNode[]): Map<string, VlnNode> {
  const map = new Map<string, VlnNode>();
  for (const n of nodes) map.set(n.id, n);
  return map;
}

export function dist3D(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }): number {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}
