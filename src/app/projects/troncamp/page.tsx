import { Hairline, ScrollStage } from "@/components/reveal";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "TRON Camp 2026: Multi-Task VLA",
  description:
    "Unified T1–T4 dual-arm ACT policies in RoboTwin simulation and onsite TRON2 multi-task VLA deployment (Team LimY — 2nd in table clearing, 5th overall).",
};

const TRACKS = [
  {
    track: "T1",
    task: "adjust_bottle",
    episodes: "200",
    arch: "50 / 512 / 3200",
    epochs: "6,000",
    compute: "1 GPU",
    score: "59",
  },
  {
    track: "T2",
    task: "grab_roller",
    episodes: "200",
    arch: "50 / 512 / 3200",
    epochs: "6,000",
    compute: "1 GPU",
    score: "66",
  },
  {
    track: "T3",
    task: "stack_bowls_two",
    episodes: "400",
    arch: "100 / 768 / 3200",
    epochs: "6,000",
    compute: "1 GPU",
    score: "74",
  },
  {
    track: "T4",
    task: "stack_bowls_three",
    episodes: "1,021",
    arch: "100 / 1024 / 4096",
    epochs: "8,000",
    compute: "3 GPU DDP",
    score: "64.3",
    highlight: true,
  },
];

const RELIABILITY_NOTES = [
  {
    title: "Cosine LR Schedule",
    detail: "Smooth CosineAnnealingLR decay (1e-5 → 1e-6) to suppress late-stage oscillation across 6k–8k epochs.",
  },
  {
    title: "Resumable DDP Loop",
    detail: "Checkpoint resume (--resume_ckpt, --start_epoch) with synchronized scheduler state and tail-slice loss stats.",
  },
  {
    title: "Atomic Best Checkpointing",
    detail: "Immediate temp-file flush + os.replace on validation improvement so crashes never corrupt policy_best.ckpt.",
  },
  {
    title: "NaN / Inf Guards",
    detail: "Per-batch finite-loss assertions logging epoch, rank, and loss components to catch numerical drift early.",
  },
];

export default function TronCampPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col pb-12">
      {/* Minimal Academic Header */}
      <section className="pt-4 pb-7 sm:pt-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Projects
          </Link>
          <a
            href="https://github.com/SORMaker/troncamp-mani"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            SORMaker/troncamp-mani
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          LimX Dynamics TRON Camp · Team LimY · Jul 2026 — Aug 2026
        </p>
        <h1 className="mt-2 font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-[32px]">
          TRON Camp 2026: Multi-Task VLA
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          <strong className="font-medium text-foreground">
            2nd in table clearing, 5th overall
          </strong>{" "}
          on the TRON2 dual-arm robot. The project spans two stages: a unified T1–T4 ACT policy
          codebase for simulated qualification, and an onsite multi-task π0.5 + LoRA + DAgger
          deployment with Team LimY.
        </p>
      </section>

      {/* Figure 1: Dual-Arm Simulation Policy Rollouts (T3 & T4) */}
      <section className="pb-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-border bg-[#0b0e14]">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <video
                src="/projects/act-t3.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls
                className="size-full object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-slate-300">
              <span>T3 · stack_bowls_two</span>
              <span className="text-slate-400">Score 74 · 400 eps</span>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-xl border border-border bg-[#0b0e14]">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <video
                src="/projects/act-t4.mp4"
                poster="/projects/act-t4-poster.webp"
                autoPlay
                loop
                muted
                playsInline
                controls
                className="size-full object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-slate-300">
              <span>T4 · stack_bowls_three</span>
              <span className="text-slate-400">Score 64.3 · 1,021 eps</span>
            </figcaption>
          </figure>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Simulated TRON2 dual-arm rollouts (16-D bimanual state &amp; action, 3 RGB views:{" "}
          <code className="font-mono text-foreground">cam_high</code>,{" "}
          <code className="font-mono text-foreground">cam_left_wrist</code>,{" "}
          <code className="font-mono text-foreground">cam_right_wrist</code>).
        </p>
      </section>

      {/* Table 1: Unified T1-T4 ACT Progression */}
      <section className="py-6 sm:py-8">
        <Hairline className="mb-8" />
        <ScrollStage>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-normal tracking-[-0.02em] text-foreground">
              Online Qualification: Unified T1–T4 ACT
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              AdamW · bs 8/GPU · KL 10 · Cosine 1e-5 → 1e-6
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="border-b border-border bg-surface font-mono text-[11px] uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Track</th>
                  <th className="px-4 py-2.5 font-medium">Task</th>
                  <th className="px-4 py-2.5 text-right font-medium">Demos</th>
                  <th className="px-4 py-2.5 font-medium">Chunk / Hidden / FFN</th>
                  <th className="px-4 py-2.5 text-right font-medium">Epochs</th>
                  <th className="px-4 py-2.5 font-medium">Compute</th>
                  <th className="px-4 py-2.5 text-right font-medium">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono tabular-nums">
                {TRACKS.map((row) => (
                  <tr
                    key={row.track}
                    className={row.highlight ? "bg-primary-soft/30" : undefined}
                  >
                    <td className="px-4 py-2.5 font-medium text-foreground">{row.track}</td>
                    <td className="px-4 py-2.5 text-foreground">{row.task}</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground">{row.episodes}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{row.arch}</td>
                    <td className="px-4 py-2.5 text-right text-muted-foreground">{row.epochs}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{row.compute}</td>
                    <td className="px-4 py-2.5 text-right font-medium text-foreground">
                      {row.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Long-horizon training reliability engineering */}
          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-y border-border py-5 sm:grid-cols-2">
            {RELIABILITY_NOTES.map((item) => (
              <div key={item.title}>
                <dt className="font-mono text-xs font-medium text-foreground">{item.title}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollStage>
      </section>

      {/* Onsite Finals: Real TRON2 Dual-Arm VLA */}
      <section className="py-6 sm:py-8">
        <Hairline className="mb-8" />
        <ScrollStage>
          <h2 className="mb-4 font-display text-xl font-normal tracking-[-0.02em] text-foreground">
            Onsite Finals: Real TRON2 Multi-Task VLA
          </h2>
          <dl className="divide-y divide-border border-y border-border text-sm">
            <div className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:gap-4">
              <dt className="font-mono text-xs text-muted-foreground sm:col-span-3">
                Team System
              </dt>
              <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-9">
                Team LimY fine-tuned a single{" "}
                <strong className="font-medium text-foreground">π0.5</strong> policy with{" "}
                <strong className="font-medium text-foreground">LoRA</strong> across table clearing
                and flower insertion on the physical TRON2 dual-arm robot, using{" "}
                <strong className="font-medium text-foreground">DAgger</strong> to collect 50
                targeted correction trajectories for failed insertions.
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:gap-4">
              <dt className="font-mono text-xs text-muted-foreground sm:col-span-3">
                My Role
              </dt>
              <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-9">
                Collected 1,100 VR teleoperation demonstrations with the team (500 for table
                clearing across 10 prompts, 600 for cloth folding), audited datasets to remove
                corrupted episodes, and built the unified T1–T4 ACT training pipeline for
                qualification.
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:gap-4">
              <dt className="font-mono text-xs text-muted-foreground sm:col-span-3">Outcome</dt>
              <dd className="text-sm leading-relaxed text-foreground sm:col-span-9">
                2nd place in table clearing · 5th place overall.
              </dd>
            </div>
          </dl>
        </ScrollStage>
      </section>
    </main>
  );
}
