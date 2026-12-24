"use client";

import {
  buildNodeMap,
  dist3D,
  EPISODE_ANNOTATIONS,
  EPISODE_CLAUSES,
  VLN_DATA,
  type EpisodeKey,
  type VlnPose,
} from "@/data/vln-data";
import { cn } from "@/lib/utils";
import {
  Box,
  Layers,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type ViewMode = "iso" | "top";

type CameraAngles = {
  yaw: number;
  pitch: number;
  zoom: number;
};

const ISO_CAMERA: CameraAngles = { yaw: -0.68, pitch: 0.56, zoom: 1.04 };
const TOP_CAMERA: CameraAngles = { yaw: 0.0, pitch: 1.56, zoom: 1.02 };

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

/** 2D convex hull (Andrew's monotone chain) expanded outward slightly for architectural floor slabs. */
function computeFloorHull(points: { x: number; y: number }[], pad = 0.65): { x: number; y: number }[] {
  if (points.length < 3) return points;
  const pts = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const cross = (o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower: { x: number; y: number }[] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: { x: number; y: number }[] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  const hull = lower.concat(upper);
  if (hull.length < 3) return hull;

  const cx = hull.reduce((s, p) => s + p.x, 0) / hull.length;
  const cy = hull.reduce((s, p) => s + p.y, 0) / hull.length;
  return hull.map((p) => {
    const dx = p.x - cx;
    const dy = p.y - cy;
    const len = Math.hypot(dx, dy) || 1;
    return { x: p.x + (dx / len) * pad, y: p.y + (dy / len) * pad };
  });
}

function getPoseAtProgress(episodeKey: EpisodeKey, progress: number): {
  pose: VlnPose;
  stepIndex: number;
  action: string;
} {
  const ep = VLN_DATA.episodes[episodeKey];
  const total = ep.steps.length;
  const clamped = Math.max(0, Math.min(total, progress));
  if (clamped <= 0 || total === 0) {
    return { pose: ep.initialState, stepIndex: 0, action: "start" };
  }
  if (clamped >= total) {
    const last = ep.steps[total - 1];
    return { pose: last.target, stepIndex: total, action: last.action };
  }
  const idx = Math.floor(clamped);
  const frac = easeInOutCubic(clamped - idx);
  const step = ep.steps[idx];
  return {
    pose: {
      viewpoint: frac < 0.5 ? step.source.viewpoint : step.target.viewpoint,
      heading: lerpAngle(step.source.heading, step.target.heading, frac),
      elevation: lerp(step.source.elevation, step.target.elevation, frac),
      viewIndex: frac < 0.5 ? step.source.viewIndex : step.target.viewIndex,
      x: lerp(step.source.x, step.target.x, frac),
      y: lerp(step.source.y, step.target.y, frac),
      z: lerp(step.source.z, step.target.z, frac),
    },
    stepIndex: idx + 1,
    action: step.action,
  };
}

type VlnStageProps = {
  /** "preview" is a clean auto-playing card for the homepage; "studio" is the full interactive workbench. */
  variant?: "preview" | "studio";
  className?: string;
};

export function VlnStage({ variant = "studio", className }: VlnStageProps) {
  const isPreview = variant === "preview";
  const { resolvedTheme } = useTheme();

  const [episodeKey, setEpisodeKey] = useState<EpisodeKey>("success");
  const [viewMode, setViewMode] = useState<ViewMode>("iso");
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(isPreview ? 1.15 : 1.0);
  const [progress, setProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const camRef = useRef<CameraAngles>({ ...ISO_CAMERA });
  const targetCamRef = useRef<CameraAngles>({ ...ISO_CAMERA });
  const dragRef = useRef<{
    active: boolean;
    x: number;
    y: number;
    yaw: number;
    pitch: number;
  }>({ active: false, x: 0, y: 0, yaw: 0, pitch: 0 });

  const progressRef = useRef(0);
  const playingRef = useRef(playing);
  const speedRef = useRef(speed);
  const episodeRef = useRef(episodeKey);
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    episodeRef.current = episodeKey;
  }, [episodeKey]);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  // Precompute scene bounds and architectural floor hulls once
  const sceneGeometry = useMemo(() => {
    const nodes = VLN_DATA.nodes;
    const nodeMap = buildNodeMap(nodes);
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity,
      minZ = Infinity,
      maxZ = -Infinity;
    for (const n of nodes) {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
      if (n.z < minZ) minZ = n.z;
      if (n.z > maxZ) maxZ = n.z;
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const cz = (minZ + maxZ) / 2;
    const span = Math.max(maxX - minX, maxY - minY, (maxZ - minZ) * 1.45);

    const upperNodes = nodes.filter((n) => n.z > 3.6);
    const mainNodes = nodes.filter((n) => n.z >= 0.5 && n.z <= 2.6);

    const floors = [
      {
        label: "L1 · 1.5m",
        z: 1.45,
        hull: computeFloorHull(mainNodes, 0.75),
      },
      {
        label: "L2 · 5.0m",
        z: 4.95,
        hull: computeFloorHull(upperNodes, 0.7),
      },
    ];

    return { nodes, nodeMap, minX, maxX, minY, maxY, minZ, maxZ, cx, cy, cz, span, floors };
  }, []);

  const switchViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    targetCamRef.current = mode === "iso" ? { ...ISO_CAMERA } : { ...TOP_CAMERA };
  }, []);

  const switchEpisode = useCallback((key: EpisodeKey) => {
    setEpisodeKey(key);
    progressRef.current = 0;
    setProgress(0);
    setPlaying(true);
  }, []);

  const resetCamera = useCallback(() => {
    targetCamRef.current = viewMode === "iso" ? { ...ISO_CAMERA } : { ...TOP_CAMERA };
  }, [viewMode]);

  const stepBy = useCallback((delta: number) => {
    setPlaying(false);
    const total = VLN_DATA.episodes[episodeRef.current].steps.length;
    const next = Math.max(0, Math.min(total, Math.round(progressRef.current) + delta));
    progressRef.current = next;
    setProgress(next);
  }, []);

  // Main 60fps render loop — natively adapts between Light Architectural Frost and Dark Obsidian
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let pauseHold = 0;
    let uiSyncAccum = 0;

    const project = (
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      cam: CameraAngles,
    ) => {
      const dx = x - sceneGeometry.cx;
      const dy = y - sceneGeometry.cy;
      const dz = (z - sceneGeometry.cz) * 1.25;

      const cosY = Math.cos(cam.yaw);
      const sinY = Math.sin(cam.yaw);
      const rx = dx * cosY - dy * sinY;
      const ry = dx * sinY + dy * cosY;

      // Right-side-up Z-up projection: positive dz ALWAYS goes UP on screen
      const cosP = Math.cos(cam.pitch);
      const sinP = Math.sin(cam.pitch);
      const up = ry * sinP + dz * cosP;
      const depth = -ry * cosP + dz * sinP;

      const baseScale =
        (Math.min(w, h) / sceneGeometry.span) * (isPreview ? 0.98 : 0.96) * cam.zoom;
      const persp = 1 + depth * 0.01;
      return {
        sx: w * 0.5 + rx * baseScale * persp,
        sy: h * (isPreview ? 0.54 : 0.53) - up * baseScale * persp,
        depth,
      };
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const ep = VLN_DATA.episodes[episodeRef.current];
      const total = ep.steps.length;

      if (playingRef.current) {
        if (progressRef.current >= total) {
          pauseHold += dt;
          if (pauseHold > (isPreview ? 1.8 : 2.4)) {
            progressRef.current = 0;
            pauseHold = 0;
          }
        } else {
          const curIdx = Math.min(total - 1, Math.floor(progressRef.current));
          const isMove = ep.steps[curIdx]?.action === "forward";
          const rate = (isMove ? 1.1 : 2.1) * speedRef.current;
          progressRef.current = Math.min(total, progressRef.current + dt * rate);
          pauseHold = 0;
        }
      }

      uiSyncAccum += dt;
      if (uiSyncAccum >= 0.05) {
        uiSyncAccum = 0;
        setProgress(progressRef.current);
      }

      const cam = camRef.current;
      const tgt = targetCamRef.current;
      if (isPreview) {
        const sway = Math.sin(now * 0.00026) * 0.12;
        cam.yaw = lerp(cam.yaw, ISO_CAMERA.yaw + sway, 0.05);
        cam.pitch = lerp(cam.pitch, ISO_CAMERA.pitch, 0.08);
        cam.zoom = lerp(cam.zoom, ISO_CAMERA.zoom, 0.08);
      } else if (!dragRef.current.active) {
        cam.yaw = lerp(cam.yaw, tgt.yaw, 0.1);
        cam.pitch = lerp(cam.pitch, tgt.pitch, 0.1);
        cam.zoom = lerp(cam.zoom, tgt.zoom, 0.1);
      }

      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.floor(rect.width));
        const h = Math.max(1, Math.floor(rect.height));
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          const isDark = themeRef.current === "dark";

          // Theme-native architectural palettes
          const bg = isDark ? "#0b0e14" : "#f4f6f9";
          const gridStroke = isDark ? "rgba(148, 163, 184, 0.055)" : "rgba(15, 23, 42, 0.048)";
          const edgeStroke = isDark ? "rgba(148, 163, 184, 0.13)" : "rgba(71, 85, 105, 0.15)";
          const nodeLow = isDark ? "rgba(148, 163, 184, 0.30)" : "rgba(100, 116, 139, 0.34)";
          const nodeHigh = isDark ? "rgba(226, 232, 240, 0.55)" : "rgba(30, 41, 59, 0.52)";
          const gtColor = isDark ? "#f59e0b" : "#d97706";
          const agentColor = isDark ? "#60a5fa" : "#1a73e8";
          const agentGlow = isDark ? "rgba(96, 165, 250, 0.28)" : "rgba(26, 115, 232, 0.18)";
          const successColor = isDark ? "#34d399" : "#059669";
          const failureColor = isDark ? "#f87171" : "#dc2626";
          const tagBg = isDark ? "rgba(11, 14, 20, 0.82)" : "rgba(255, 255, 255, 0.92)";
          const tagBorder = isDark ? "rgba(148, 163, 184, 0.22)" : "rgba(15, 23, 42, 0.12)";
          const startTextColor = isDark ? "#cbd5e1" : "#334155";
          const startStroke = isDark ? "rgba(226, 232, 240, 0.75)" : "rgba(51, 65, 85, 0.75)";
          const footerText = isDark ? "rgba(148, 163, 184, 0.85)" : "rgba(71, 85, 105, 0.82)";

          // 1. Soft studio backdrop
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          const spot = ctx.createRadialGradient(
            w * 0.5,
            h * 0.45,
            Math.min(w, h) * 0.05,
            w * 0.5,
            h * 0.5,
            Math.max(w, h) * 0.75,
          );
          if (isDark) {
            spot.addColorStop(0, "rgba(59, 130, 246, 0.09)");
            spot.addColorStop(0.55, "rgba(15, 23, 42, 0.02)");
            spot.addColorStop(1, "rgba(0, 0, 0, 0.32)");
          } else {
            spot.addColorStop(0, "rgba(255, 255, 255, 0.85)");
            spot.addColorStop(0.65, "rgba(244, 246, 249, 0.2)");
            spot.addColorStop(1, "rgba(226, 232, 240, 0.45)");
          }
          ctx.fillStyle = spot;
          ctx.fillRect(0, 0, w, h);

          // 2. Ground reference grid at basement floor (minZ)
          const floorZ = sceneGeometry.minZ - 0.1;
          const gx0 = Math.floor(sceneGeometry.minX) - 1;
          const gx1 = Math.ceil(sceneGeometry.maxX) + 1;
          const gy0 = Math.floor(sceneGeometry.minY) - 1;
          const gy1 = Math.ceil(sceneGeometry.maxY) + 1;
          ctx.strokeStyle = gridStroke;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let gx = gx0; gx <= gx1; gx += 2) {
            const p0 = project(gx, gy0, floorZ, w, h, cam);
            const p1 = project(gx, gy1, floorZ, w, h, cam);
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p1.sx, p1.sy);
          }
          for (let gy = gy0; gy <= gy1; gy += 2) {
            const p0 = project(gx0, gy, floorZ, w, h, cam);
            const p1 = project(gx1, gy, floorZ, w, h, cam);
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p1.sx, p1.sy);
          }
          ctx.stroke();

          // 3. Translucent architectural floor slabs (L1 Main Floor, L2 Upper Floor)
          const tiltAmount = Math.max(0, Math.cos(cam.pitch));
          for (let fi = 0; fi < sceneGeometry.floors.length; fi++) {
            const fl = sceneGeometry.floors[fi];
            if (fl.hull.length < 3) continue;
            const projHull = fl.hull.map((pt) => project(pt.x, pt.y, fl.z, w, h, cam));

            ctx.save();
            ctx.beginPath();
            projHull.forEach((p, idx) => {
              if (idx === 0) ctx.moveTo(p.sx, p.sy);
              else ctx.lineTo(p.sx, p.sy);
            });
            ctx.closePath();

            if (isDark) {
              ctx.fillStyle =
                fi === 0 ? "rgba(148, 163, 184, 0.045)" : "rgba(96, 165, 250, 0.055)";
              ctx.strokeStyle =
                fi === 0 ? "rgba(148, 163, 184, 0.16)" : "rgba(147, 197, 253, 0.22)";
            } else {
              ctx.fillStyle =
                fi === 0 ? "rgba(255, 255, 255, 0.68)" : "rgba(232, 240, 254, 0.72)";
              ctx.strokeStyle =
                fi === 0 ? "rgba(100, 116, 139, 0.26)" : "rgba(26, 115, 232, 0.28)";
            }
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.stroke();

            if (!isPreview && tiltAmount > 0.22) {
              let anchor = projHull[0];
              for (const p of projHull) {
                if (p.sx > anchor.sx) anchor = p;
              }
              ctx.font = "500 10.5px var(--font-jetbrains-mono), ui-monospace, monospace";
              ctx.fillStyle = isDark
                ? fi === 0
                  ? "rgba(203, 213, 225, 0.78)"
                  : "rgba(186, 230, 253, 0.88)"
                : fi === 0
                  ? "rgba(71, 85, 105, 0.82)"
                  : "rgba(26, 115, 232, 0.85)";
              ctx.fillText(fl.label, anchor.sx + 8, anchor.sy + 3);
            }
            ctx.restore();
          }

          // 4. Connectivity graph edges
          const projMap = new Map<string, ReturnType<typeof project>>();
          for (const n of sceneGeometry.nodes) {
            projMap.set(n.id, project(n.x, n.y, n.z, w, h, cam));
          }

          ctx.strokeStyle = edgeStroke;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          for (const [u, v] of VLN_DATA.edges) {
            const pu = projMap.get(u);
            const pv = projMap.get(v);
            if (!pu || !pv) continue;
            ctx.moveTo(pu.sx, pu.sy);
            ctx.lineTo(pv.sx, pv.sy);
          }
          ctx.stroke();

          // 5. Graph nodes
          for (const n of sceneGeometry.nodes) {
            const p = projMap.get(n.id)!;
            ctx.fillStyle = n.z > 3.2 ? nodeHigh : nodeLow;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, isPreview ? 1.5 : 1.9, 0, Math.PI * 2);
            ctx.fill();
          }

          // 6. Ground-truth reference path
          const refPts = ep.referencePath
            .map((id) => sceneGeometry.nodeMap.get(id))
            .filter((n): n is NonNullable<typeof n> => Boolean(n));

          if (refPts.length >= 2) {
            ctx.save();
            ctx.strokeStyle = gtColor;
            ctx.globalAlpha = isDark ? 0.78 : 0.85;
            ctx.lineWidth = isPreview ? 2 : 2.3;
            ctx.setLineDash([5, 5]);
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.beginPath();
            refPts.forEach((pt, i) => {
              const p = project(pt.x, pt.y, pt.z, w, h, cam);
              if (i === 0) ctx.moveTo(p.sx, p.sy);
              else ctx.lineTo(p.sx, p.sy);
            });
            ctx.stroke();
            ctx.restore();
          }

          // 7. Start & Goal markers
          const startNode = sceneGeometry.nodeMap.get(ep.referencePath[0]);
          const goalNode = sceneGeometry.nodeMap.get(ep.metrics.goalViewpoint);

          const drawTag = (text: string, x: number, y: number, color: string) => {
            ctx.save();
            ctx.font = "600 9.5px var(--font-jetbrains-mono), ui-monospace, monospace";
            const tw = ctx.measureText(text).width;
            const px = x + 10;
            const py = y - 8;
            ctx.fillStyle = tagBg;
            ctx.strokeStyle = tagBorder;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(px, py, tw + 10, 16, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = color;
            ctx.fillText(text, px + 5, py + 11);
            ctx.restore();
          };

          if (startNode) {
            const sp = project(startNode.x, startNode.y, startNode.z, w, h, cam);
            ctx.fillStyle = bg;
            ctx.strokeStyle = startStroke;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(sp.sx, sp.sy, isPreview ? 3.8 : 4.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            if (!isPreview) drawTag("START", sp.sx, sp.sy, startTextColor);
          }

          const { pose } = getPoseAtProgress(episodeRef.current, progressRef.current);
          const distToGoal = goalNode ? dist3D(pose, goalNode) : 0;
          const reached = progressRef.current >= total - 0.05 && ep.metrics.successAt3m;
          const failedEnd = progressRef.current >= total - 0.05 && !ep.metrics.successAt3m;

          if (goalNode) {
            const gp = project(goalNode.x, goalNode.y, goalNode.z, w, h, cam);
            const goalAccent = reached ? successColor : failedEnd ? failureColor : gtColor;

            const pulse = (now % 2200) / 2200;
            ctx.save();
            ctx.strokeStyle = goalAccent;
            ctx.globalAlpha = (1 - pulse) * 0.45;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(gp.sx, gp.sy, (isPreview ? 6.5 : 8.5) + pulse * 13, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            ctx.fillStyle = bg;
            ctx.strokeStyle = goalAccent;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(gp.sx, gp.sy, isPreview ? 5 : 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = goalAccent;
            ctx.beginPath();
            ctx.arc(gp.sx, gp.sy, isPreview ? 2.1 : 2.5, 0, Math.PI * 2);
            ctx.fill();

            if (!isPreview) drawTag("GOAL", gp.sx, gp.sy, goalAccent);
          }

          // 8. Agent traversed path
          const traversed: { x: number; y: number; z: number }[] = [ep.initialState];
          const completedSteps = Math.floor(progressRef.current);
          for (let i = 0; i < completedSteps && i < ep.steps.length; i++) {
            traversed.push(ep.steps[i].target);
          }
          traversed.push(pose);

          if (traversed.length >= 2) {
            ctx.save();
            ctx.strokeStyle = failedEnd
              ? isDark
                ? "rgba(248, 113, 113, 0.28)"
                : "rgba(220, 38, 38, 0.18)"
              : agentGlow;
            ctx.lineWidth = isPreview ? 7 : 9;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.beginPath();
            traversed.forEach((pt, i) => {
              const p = project(pt.x, pt.y, pt.z, w, h, cam);
              if (i === 0) ctx.moveTo(p.sx, p.sy);
              else ctx.lineTo(p.sx, p.sy);
            });
            ctx.stroke();

            ctx.strokeStyle = failedEnd ? failureColor : agentColor;
            ctx.lineWidth = isPreview ? 2.4 : 2.8;
            ctx.stroke();
            ctx.restore();

            for (let i = 1; i < traversed.length - 1; i++) {
              const prev = traversed[i - 1];
              const cur = traversed[i];
              if (dist3D(prev, cur) < 0.05) continue;
              const p = project(cur.x, cur.y, cur.z, w, h, cam);
              ctx.fillStyle = bg;
              ctx.strokeStyle = failedEnd ? failureColor : agentColor;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.arc(p.sx, p.sy, isPreview ? 2.6 : 3.2, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }

          // 9. Agent 360° Matterport3D panoramic ring + true 3D elevation-aware camera frustum
          const ap = project(pose.x, pose.y, pose.z, w, h, cam);
          const coneColor = failedEnd ? failureColor : reached ? successColor : agentColor;
          const coneRgba = (alpha: number) => {
            if (failedEnd) return isDark ? `rgba(248,113,113,${alpha})` : `rgba(220,38,38,${alpha})`;
            if (reached) return isDark ? `rgba(52,211,153,${alpha})` : `rgba(5,150,105,${alpha})`;
            return isDark ? `rgba(96,165,250,${alpha})` : `rgba(26,115,232,${alpha})`;
          };

          // 9a. 360° panoramic observation ring
          const panoR = isPreview ? 1.15 : 1.35;
          const ringSteps = 36;
          ctx.save();
          ctx.strokeStyle = coneRgba(isDark ? 0.28 : 0.34);
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i <= ringSteps; i++) {
            const ang = (i / ringSteps) * Math.PI * 2;
            const rp = project(
              pose.x + Math.sin(ang) * panoR,
              pose.y + Math.cos(ang) * panoR,
              pose.z,
              w,
              h,
              cam,
            );
            if (i === 0) ctx.moveTo(rp.sx, rp.sy);
            else ctx.lineTo(rp.sx, rp.sy);
          }
          ctx.closePath();
          ctx.stroke();
          ctx.fillStyle = coneRgba(isDark ? 0.06 : 0.055);
          ctx.fill();

          if (!isPreview) {
            ctx.strokeStyle = coneRgba(isDark ? 0.38 : 0.42);
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let k = 0; k < 12; k++) {
              const ang = (k / 12) * Math.PI * 2;
              const pIn = project(
                pose.x + Math.sin(ang) * (panoR - 0.16),
                pose.y + Math.cos(ang) * (panoR - 0.16),
                pose.z,
                w,
                h,
                cam,
              );
              const pOut = project(
                pose.x + Math.sin(ang) * panoR,
                pose.y + Math.cos(ang) * panoR,
                pose.z,
                w,
                h,
                cam,
              );
              ctx.moveTo(pIn.sx, pIn.sy);
              ctx.lineTo(pOut.sx, pOut.sy);
            }
            ctx.stroke();
          }

          // 9b. True 3D camera frustum (uses heading & elevation)
          const frustumLen = isPreview ? 1.75 : 2.1;
          const hfovHalf = Math.PI / 5.5;
          const vfovHalf = Math.PI / 6;
          const hAng = pose.heading;
          const eAng = pose.elevation;

          const dirPt = (dh: number, de: number, r: number) => {
            const hh = hAng + dh;
            const ee = eAng + de;
            const cosE = Math.cos(ee);
            return project(
              pose.x + Math.sin(hh) * cosE * r,
              pose.y + Math.cos(hh) * cosE * r,
              pose.z + Math.sin(ee) * r,
              w,
              h,
              cam,
            );
          };

          const tl = dirPt(-hfovHalf, vfovHalf, frustumLen);
          const tr = dirPt(hfovHalf, vfovHalf, frustumLen);
          const br = dirPt(hfovHalf, -vfovHalf, frustumLen);
          const bl = dirPt(-hfovHalf, -vfovHalf, frustumLen);
          const ctr = dirPt(0, 0, frustumLen);

          const frustumGrad = ctx.createLinearGradient(ap.sx, ap.sy, ctr.sx, ctr.sy);
          frustumGrad.addColorStop(0, coneRgba(isDark ? 0.36 : 0.24));
          frustumGrad.addColorStop(1, coneRgba(0.03));

          const faces = [
            [ap, tl, tr],
            [ap, tr, br],
            [ap, br, bl],
            [ap, bl, tl],
          ];
          ctx.fillStyle = frustumGrad;
          for (const [a, b, c] of faces) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.lineTo(c.sx, c.sy);
            ctx.closePath();
            ctx.fill();
          }

          ctx.strokeStyle = coneRgba(isDark ? 0.42 : 0.45);
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          for (const corner of [tl, tr, br, bl]) {
            ctx.moveTo(ap.sx, ap.sy);
            ctx.lineTo(corner.sx, corner.sy);
          }
          ctx.moveTo(tl.sx, tl.sy);
          ctx.lineTo(tr.sx, tr.sy);
          ctx.lineTo(br.sx, br.sy);
          ctx.lineTo(bl.sx, bl.sy);
          ctx.closePath();
          ctx.stroke();
          ctx.restore();

          // Clean single downward plumb-line from agent to reference floor
          if (tiltAmount > 0.14) {
            const apFloor = project(pose.x, pose.y, floorZ, w, h, cam);
            ctx.save();
            ctx.strokeStyle = coneColor;
            ctx.globalAlpha = 0.35;
            ctx.lineWidth = 1.1;
            ctx.setLineDash([2, 3]);
            ctx.beginPath();
            ctx.moveTo(ap.sx, ap.sy);
            ctx.lineTo(apFloor.sx, apFloor.sy);
            ctx.stroke();

            ctx.fillStyle = coneColor;
            ctx.globalAlpha = 0.45;
            ctx.beginPath();
            ctx.arc(apFloor.sx, apFloor.sy, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Agent position dot
          ctx.fillStyle = coneColor;
          ctx.beginPath();
          ctx.arc(ap.sx, ap.sy, isPreview ? 5 : 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = bg;
          ctx.lineWidth = 2;
          ctx.stroke();

          if (isPreview) {
            ctx.font = "500 10.5px var(--font-jetbrains-mono), ui-monospace, monospace";
            ctx.fillStyle = footerText;
            ctx.fillText(
              `EU6Fwq7SyZv · z ${pose.z.toFixed(1)}m · d ${distToGoal.toFixed(1)}m`,
              14,
              h - 14,
            );
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isPreview, sceneGeometry]);

  // Pointer drag-to-orbit handlers (studio mode only)
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isPreview) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      x: e.clientX,
      y: e.clientY,
      yaw: camRef.current.yaw,
      pitch: camRef.current.pitch,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active || isPreview) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    const nextYaw = dragRef.current.yaw + dx * 0.007;
    const nextPitch = Math.max(0.18, Math.min(1.56, dragRef.current.pitch + dy * 0.006));
    camRef.current.yaw = nextYaw;
    camRef.current.pitch = nextPitch;
    targetCamRef.current.yaw = nextYaw;
    targetCamRef.current.pitch = nextPitch;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const ep = VLN_DATA.episodes[episodeKey];
  const totalSteps = ep.steps.length;
  const current = getPoseAtProgress(episodeKey, progress);
  const goalNode = sceneGeometry.nodeMap.get(ep.metrics.goalViewpoint);
  const currentDist = goalNode ? dist3D(current.pose, goalNode) : 0;
  const isFinished = progress >= totalSteps - 0.05;
  const clauses = EPISODE_CLAUSES[episodeKey];
  const meta = EPISODE_ANNOTATIONS[episodeKey];

  const elevationSeries = useMemo(() => {
    return [ep.initialState.z, ...ep.steps.map((s) => s.target.z)];
  }, [ep]);

  // Compact Preview Card Mode (for Homepage ProjectCard)
  if (isPreview) {
    return (
      <div
        ref={containerRef}
        className={cn(
          "relative size-full overflow-hidden select-none bg-[#f4f6f9] dark:bg-[#0b0e14]",
          className,
        )}
      >
        <canvas ref={canvasRef} className="block size-full" />
        <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-3 rounded-full border border-border/80 bg-background/80 px-2.5 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5 text-foreground">
            <span className="h-[2px] w-2.5 rounded-full bg-primary" />
            Agent
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[2px] w-2.5 border-t-2 border-dashed border-amber-500" />
            GT
          </span>
        </div>
      </div>
    );
  }

  // Full Studio Mode — theme-native restrained architectural spatial figure
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="overflow-hidden rounded-xl border border-border bg-card text-foreground">
        {/* Quiet Top Bar: Episode Switch + Camera Projection */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-1">
            {(["success", "failure"] as EpisodeKey[]).map((key) => {
              const active = episodeKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchEpisode(key)}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 text-xs transition-colors",
                    active
                      ? "bg-surface-high font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {key === "success" ? "Success · 2658_2" : "Failure · 1145_2"}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex items-center rounded-md border border-border p-0.5">
              <button
                type="button"
                onClick={() => switchViewMode("iso")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-sm px-2 py-0.5 text-[11px] transition-colors",
                  viewMode === "iso"
                    ? "bg-surface-high font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Box className="size-3" />
                2.5D
              </button>
              <button
                type="button"
                onClick={() => switchViewMode("top")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-sm px-2 py-0.5 text-[11px] transition-colors",
                  viewMode === "top"
                    ? "bg-surface-high font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Layers className="size-3" />
                Top-Down
              </button>
            </div>
            <button
              type="button"
              onClick={resetCamera}
              title="Reset camera angle"
              aria-label="Reset camera angle"
              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
            >
              <RotateCcw className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Instruction Strip */}
        <div className="border-b border-border bg-surface/50 px-4 py-3 sm:px-5">
          <p className="font-display text-[14.5px] leading-relaxed text-muted-foreground sm:text-[15.5px]">
            <span className="mr-2 font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground/75">
              Instruction
            </span>
            <span>
              {"\u201C"}
              {clauses.map((clause, i) => {
                const isActive =
                  current.stepIndex >= clause.startStep && current.stepIndex <= clause.endStep;
                const isPast = current.stepIndex > clause.endStep;
                return (
                  <span key={clause.text}>
                    <span
                      className={cn(
                        "rounded-xs px-0.5 transition-colors duration-300",
                        isActive
                          ? "bg-primary-soft font-medium text-primary-soft-foreground"
                          : isPast
                            ? "text-foreground"
                            : "text-muted-foreground",
                      )}
                    >
                      {clause.text}
                    </span>
                    {i < clauses.length - 1 ? " " : ""}
                  </span>
                );
              })}
              {"\u201D"}
            </span>
          </p>
        </div>

        {/* Interactive 2.5D Viewport */}
        <div
          ref={containerRef}
          className="relative h-[340px] w-full cursor-grab bg-[#f4f6f9] active:cursor-grabbing sm:h-[420px] dark:bg-[#0b0e14]"
        >
          <canvas
            ref={canvasRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="block size-full touch-none"
          />

          {/* Minimal Corner Legend */}
          <div className="pointer-events-none absolute top-3 left-4 flex items-center gap-3.5 font-mono text-[10.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <span className="h-[2px] w-3 rounded-full bg-primary" />
              360° Pano + 3D FOV
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-[2px] w-3 border-t-2 border-dashed border-amber-500" />
              Ground Truth
            </span>
          </div>

          {/* Floating Telemetry + Live Elevation Profile Sparkline */}
          <div className="pointer-events-none absolute right-4 bottom-3 flex items-center gap-3 rounded-xl border border-border/80 bg-background/88 px-3.5 py-2 font-mono text-[11px] backdrop-blur-md">
            <div className="hidden flex-col sm:flex">
              <span className="text-[9.5px] uppercase tracking-wider text-muted-foreground">
                Elevation Profile
              </span>
              <svg width="76" height="22" viewBox="0 0 76 22" className="mt-0.5 overflow-visible">
                <path
                  d={elevationSeries
                    .map((z, idx) => {
                      const x = (idx / Math.max(1, elevationSeries.length - 1)) * 74 + 1;
                      const y = 20 - ((z - 1.0) / 4.5) * 18;
                      return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${Math.max(2, Math.min(20, y)).toFixed(1)}`;
                    })
                    .join(" ")}
                  fill="none"
                  stroke="currentColor"
                  className="text-muted-foreground/45"
                  strokeWidth="1.3"
                />
                <circle
                  cx={(progress / Math.max(1, totalSteps)) * 74 + 1}
                  cy={Math.max(2, Math.min(20, 20 - ((current.pose.z - 1.0) / 4.5) * 18))}
                  r="3"
                  fill={episodeKey === "failure" && isFinished ? "#dc2626" : "var(--primary)"}
                />
              </svg>
            </div>
            <div className="hidden h-7 w-px bg-border sm:block" />
            <div className="flex flex-col">
              <span className="text-[9.5px] uppercase tracking-wider text-muted-foreground">
                Action
              </span>
              <span className="font-medium text-foreground capitalize">{current.action}</span>
            </div>
            <div className="h-7 w-px bg-border" />
            <div className="flex flex-col">
              <span className="text-[9.5px] uppercase tracking-wider text-muted-foreground">
                Z Height
              </span>
              <span className="tabular-nums text-foreground">{current.pose.z.toFixed(2)} m</span>
            </div>
            <div className="h-7 w-px bg-border" />
            <div className="flex flex-col">
              <span className="text-[9.5px] uppercase tracking-wider text-muted-foreground">
                To Goal
              </span>
              <span className="tabular-nums text-foreground">{currentDist.toFixed(2)} m</span>
            </div>
          </div>
        </div>

        {/* Sleek Unified Transport Bar */}
        <div className="border-t border-border bg-surface/50 px-4 py-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Previous step"
                className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
              >
                <SkipBack className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (progressRef.current >= totalSteps) {
                    progressRef.current = 0;
                    setProgress(0);
                  }
                  setPlaying((p) => !p);
                }}
                aria-label={playing ? "Pause replay" : "Play replay"}
                className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md bg-foreground px-3 text-xs font-medium text-background transition-opacity hover:opacity-88"
              >
                {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
                {playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Next step"
                className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
              >
                <SkipForward className="size-3.5" />
              </button>
            </div>

            <div className="flex min-w-[140px] flex-1 items-center gap-3">
              <input
                type="range"
                min={0}
                max={totalSteps}
                step={0.05}
                value={progress}
                aria-label="Replay step"
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setPlaying(false);
                  progressRef.current = val;
                  setProgress(val);
                }}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary"
              />
              <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                {Math.min(totalSteps, Math.round(progress))}/{totalSteps}
              </span>
            </div>

            <div className="flex items-center gap-0.5 rounded-md border border-border p-0.5 font-mono text-[10.5px]">
              {[0.5, 1, 2].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  className={cn(
                    "cursor-pointer rounded-sm px-2 py-0.5 transition-colors",
                    speed === s
                      ? "bg-surface-high font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {s}×
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Caption */}
      <p className="text-sm leading-relaxed text-muted-foreground">{meta.summary}</p>
    </div>
  );
}
