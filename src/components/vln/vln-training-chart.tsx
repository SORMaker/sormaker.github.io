"use client";

import { VLN_DATA } from "@/data/vln-data";
import { cn } from "@/lib/utils";
import { useState } from "react";

type MetricTab = "sr" | "spl" | "err";

const TABS: {
  key: MetricTab;
  label: string;
  unit: string;
  seenKey: "seenSr" | "seenSpl" | "seenErr";
  unseenKey: "unseenSr" | "unseenSpl" | "unseenErr";
  teacherSeen: number;
  teacherUnseen: number;
  yMax: number;
  yTicks: number[];
}[] = [
  {
    key: "sr",
    label: "Success Rate",
    unit: "%",
    seenKey: "seenSr",
    unseenKey: "unseenSr",
    teacherSeen: VLN_DATA.teacherCheckpoint5k.valSeen.sr,
    teacherUnseen: VLN_DATA.teacherCheckpoint5k.valUnseen.sr,
    yMax: 40,
    yTicks: [0, 10, 20, 30, 40],
  },
  {
    key: "spl",
    label: "SPL",
    unit: "%",
    seenKey: "seenSpl",
    unseenKey: "unseenSpl",
    teacherSeen: VLN_DATA.teacherCheckpoint5k.valSeen.spl,
    teacherUnseen: VLN_DATA.teacherCheckpoint5k.valUnseen.spl,
    yMax: 35,
    yTicks: [0, 10, 20, 30],
  },
  {
    key: "err",
    label: "Nav Error",
    unit: "m",
    seenKey: "seenErr",
    unseenKey: "unseenErr",
    teacherSeen: VLN_DATA.teacherCheckpoint5k.valSeen.navError,
    teacherUnseen: VLN_DATA.teacherCheckpoint5k.valUnseen.navError,
    yMax: 12,
    yTicks: [0, 4, 8, 12],
  },
];

export function VlnTrainingChart() {
  const [tabKey, setTabKey] = useState<MetricTab>("sr");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const tab = TABS.find((t) => t.key === tabKey) ?? TABS[0];
  const pts = VLN_DATA.studentCurve;
  const maxIter = 20000;

  const W = 680;
  const H = 260;
  const padL = 46;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (iter: number) => padL + (iter / maxIter) * plotW;
  const yOf = (val: number) => padT + plotH - (Math.min(tab.yMax, Math.max(0, val)) / tab.yMax) * plotH;

  const buildPath = (key: "seenSr" | "unseenSr" | "seenSpl" | "unseenSpl" | "seenErr" | "unseenErr") =>
    pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${xOf(p.iter).toFixed(1)} ${yOf(p[key]).toFixed(1)}`)
      .join(" ");

  const activePoint = hoverIdx !== null ? pts[hoverIdx] : pts[pts.length - 1];

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-border/80 pb-3.5">
        <div>
          <h3 className="font-display text-[15px] font-medium text-foreground">
            R2R Validation Curves · ResNet-152
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            20k student-forcing updates vs. 5k teacher-forcing checkpoint (dashed).
          </p>
        </div>

        {/* Quiet DeepMind-style underline tabs matching ProjectsSection */}
        <div className="flex items-center gap-5">
          {TABS.map((t) => {
            const active = tabKey === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTabKey(t.key)}
                className={cn(
                  "relative cursor-pointer pb-1.5 text-xs transition-colors",
                  active
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live readout strip */}
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs">
        <span className="text-muted-foreground">
          Iter <strong className="font-medium text-foreground tabular-nums">{activePoint.iter.toLocaleString()}</strong>
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <span className="size-2 rounded-full bg-primary" />
          Val Seen:{" "}
          <strong className="font-medium text-foreground tabular-nums">
            {activePoint[tab.seenKey].toFixed(2)}
            {tab.unit}
          </strong>
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <span className="size-2 rounded-full bg-amber-500" />
          Val Unseen:{" "}
          <strong className="font-medium text-foreground tabular-nums">
            {activePoint[tab.unseenKey].toFixed(2)}
            {tab.unit}
          </strong>
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <span className="h-[2px] w-3 border-t border-dashed border-muted-foreground" />
          Teacher 5k Seen:{" "}
          <strong className="font-medium text-foreground tabular-nums">
            {tab.teacherSeen.toFixed(2)}
            {tab.unit}
          </strong>
        </span>
      </div>

      {/* SVG Plot */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full min-w-[460px] select-none"
          onMouseLeave={() => setHoverIdx(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * W;
            const targetIter = ((relX - padL) / plotW) * maxIter;
            let best = 0;
            let bestDist = Infinity;
            pts.forEach((p, idx) => {
              const d = Math.abs(p.iter - targetIter);
              if (d < bestDist) {
                bestDist = d;
                best = idx;
              }
            });
            setHoverIdx(best);
          }}
        >
          {/* Horizontal grid lines */}
          {tab.yTicks.map((tick) => {
            const y = yOf(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke="currentColor"
                  className="text-border"
                  strokeWidth={1}
                />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-muted-foreground font-mono text-[10px]"
                >
                  {tick}
                  {tab.unit}
                </text>
              </g>
            );
          })}

          {/* X-axis ticks */}
          {[0, 5000, 10000, 15000, 20000].map((it) => {
            const x = xOf(it);
            return (
              <text
                key={it}
                x={x}
                y={H - 10}
                textAnchor="middle"
                className="fill-muted-foreground font-mono text-[10px]"
              >
                {it === 0 ? "0" : `${it / 1000}k`}
              </text>
            );
          })}

          {/* Teacher 5k baseline reference line (Val Seen) */}
          <line
            x1={padL}
            y1={yOf(tab.teacherSeen)}
            x2={W - padR}
            y2={yOf(tab.teacherSeen)}
            stroke="currentColor"
            className="text-muted-foreground/55"
            strokeDasharray="4 4"
            strokeWidth={1.2}
          />

          {/* Val Unseen curve */}
          <path
            d={buildPath(tab.unseenKey)}
            fill="none"
            stroke="#f59e0b"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Val Seen curve */}
          <path
            d={buildPath(tab.seenKey)}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Active hover crosshair */}
          <line
            x1={xOf(activePoint.iter)}
            y1={padT}
            x2={xOf(activePoint.iter)}
            y2={padT + plotH}
            stroke="currentColor"
            className="text-border"
            strokeWidth={1}
          />
          <circle
            cx={xOf(activePoint.iter)}
            cy={yOf(activePoint[tab.seenKey])}
            r={4}
            fill="var(--primary)"
            stroke="var(--background)"
            strokeWidth={2}
          />
          <circle
            cx={xOf(activePoint.iter)}
            cy={yOf(activePoint[tab.unseenKey])}
            r={4}
            fill="#f59e0b"
            stroke="var(--background)"
            strokeWidth={2}
          />
        </svg>
      </div>
    </div>
  );
}
