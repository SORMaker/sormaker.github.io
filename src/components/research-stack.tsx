"use client";

import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight, BrainCircuit, Cpu, Eye } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Markdown from "react-markdown";

const LAYERS = [
  {
    id: "vla",
    code: "LAYER 03",
    title: "VLA & Policy Learning",
    subtitle: "Multi-task manipulation from human demonstrations",
    icon: BrainCircuit,
    accent: "text-[#1A73E8] dark:text-[#8AB4F8]",
    bg: "bg-[#E8F0FE] dark:bg-[#17253D]",
    summary:
      "Fine-tuning Vision-Language-Action policies (π0.5 + LoRA) and Action Chunking Transformers (ACT) on dual-arm hardware, closing the sim-to-real gap with VR teleoperation and DAgger failure-recovery loops.",
    hardware: ["TRON2 Dual-Arm Robot", "VR Teleoperation Rig", "Simulated Multi-Task Env"],
    methods: ["π0.5", "LoRA", "DAgger", "ACT", "Episode Curation"],
    anchor: "#projects",
    highlight: "2nd in Table Clearing · 5th Overall at TRON Camp 2026",
  },
  {
    id: "perception",
    code: "LAYER 02",
    title: "Spatial Vision & Navigation",
    subtitle: "3D grounding, grasp detection, and LLM planning",
    icon: Eye,
    accent: "text-[#0F9D58] dark:text-[#81C995]",
    bg: "bg-[#E6F4EA] dark:bg-[#132A1E]",
    summary:
      "Bridging semantic language instructions and geometric perception — from student-forced Seq2Seq VLN agents and MapGPT topological planning on Matterport3D to real-time Mamba-Attention grasp detection.",
    hardware: ["Matterport3D Simulator", "RGB-D Cameras", "GPU Inference"],
    methods: ["MD-Grasp (PRCV '25)", "Mamba + Attention", "MapGPT", "Seq2Seq", "Student Forcing"],
    anchor: "#publications",
    highlight: "+11 pts VLN Success Rate · Co-authored MD-Grasp (PRCV 2025)",
  },
  {
    id: "control",
    code: "LAYER 01",
    title: "Real-Time Control & Estimation",
    subtitle: "Bare-metal embedded loops and multi-sensor fusion",
    icon: Cpu,
    accent: "text-[#EA4335] dark:text-[#F28B82]",
    bg: "bg-[#FCE8E6] dark:bg-[#2F1A1A]",
    summary:
      "Building rock-solid physical foundations on microcontrollers: three-loop cascade PID stabilization, Mahony attitude estimation, GPS–IMU fusion, Stanley path tracking, and real-time embedded machine vision.",
    hardware: ["RISC-V CH32V307", "OpenMV / K210", "GNSS + IMU + Magnetometer"],
    methods: ["Cascade PID", "Mahony Filter", "Ellipsoid Calibration", "Stanley Tracking", "B-Splines"],
    anchor: "#honors",
    highlight: "2× National First Prizes (Smart Car 3rd Nationally & NUEDC)",
  },
] as const;

export function ResearchStack() {
  const [activeId, setActiveId] = useState<(typeof LAYERS)[number]["id"]>("vla");
  const active = LAYERS.find((l) => l.id === activeId) ?? LAYERS[0];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: Narrative */}
      <div className="flex flex-col gap-5 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Research Arc
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            From bare-metal control to embodied policies.
          </h2>
        </div>

        <div className="prose max-w-none text-[15px] leading-7 text-pretty text-muted-foreground dark:prose-invert">
          <Markdown>{DATA.summary}</Markdown>
        </div>
      </div>

      {/* Right: Interactive 3-Layer Embodied Stack */}
      <div className="flex flex-col gap-4 lg:col-span-7">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {LAYERS.map((layer) => {
            const Icon = layer.icon;
            const isSelected = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={cn(
                  "group relative flex cursor-pointer flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all",
                  isSelected
                    ? "border-primary/50 bg-card shadow-sm"
                    : "border-border bg-surface/60 hover:border-input hover:bg-surface",
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-[11px] font-medium text-muted-foreground">
                    {layer.code}
                  </span>
                  <span className={cn("inline-flex size-7 items-center justify-center rounded-lg", layer.bg, layer.accent)}>
                    <Icon className="size-4" aria-hidden />
                  </span>
                </div>
                <span className="font-display text-sm font-semibold text-foreground">
                  {layer.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Layer Detail Card */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={cn("font-mono text-xs font-semibold", active.accent)}>
                      {active.code}
                    </span>
                    <span className="text-border">·</span>
                    <span className="text-xs text-muted-foreground">{active.subtitle}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-foreground sm:text-2xl">
                    {active.title}
                  </h3>
                </div>
                <a
                  href={active.anchor}
                  className="inline-flex items-center gap-1 rounded-full bg-surface-high px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary-soft hover:text-primary-soft-foreground"
                >
                  Explore work
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {active.summary}
              </p>

              <div className="rounded-2xl border border-border/80 bg-surface/80 px-4 py-3 text-xs font-medium text-foreground">
                <span className="mr-2 font-mono text-primary">KEY RESULT</span>
                {active.highlight}
              </div>

              <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                <div>
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Methods &amp; Algorithms
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.methods.map((m) => (
                      <span
                        key={m}
                        className="rounded-full bg-surface-high px-2.5 py-0.5 text-xs font-medium text-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Hardware &amp; Platforms
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.hardware.map((hw) => (
                      <span
                        key={hw}
                        className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {hw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
