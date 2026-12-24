import { Hairline, ScrollStage } from "@/components/reveal";
import { VlnStage } from "@/components/vln/vln-stage";
import { VlnTrainingChart } from "@/components/vln/vln-training-chart";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "VLN Trajectory Viewer",
  description:
    "2.5D trajectory viewer and logged validation curves from our Matterport3D R2R reproduction.",
};

export default function VlnShowcasePage() {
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
            href="https://github.com/SORMaker/VLN"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            SORMaker/VLN
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <p className="font-mono text-xs text-muted-foreground">
          Matterport3D · R2R Reproduction · 2025
        </p>
        <h1 className="mt-2 font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-[32px]">
          Vision-and-Language Navigation
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          Interactive 2.5D replay of simulator-validated Seq2Seq rollouts on scan EU6Fwq7SyZv,
          alongside the logged student vs. teacher forcing validation curves.
        </p>
      </section>

      {/* Figure 1: 2.5D Trajectory Replay */}
      <section className="pb-10">
        <VlnStage variant="studio" />
      </section>

      {/* Figure 2: Validation Curves */}
      <section className="py-6 sm:py-8">
        <Hairline className="mb-8" />
        <ScrollStage>
          <VlnTrainingChart />
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Student forcing raised Val Seen success rate from 22.8% (5k teacher checkpoint) to 35.9%
            at 20k updates while reducing navigation error from 8.29 m to 6.33 m. Source traces and
            logs live in{" "}
            <a
              href="https://github.com/SORMaker/VLN"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
            >
              SORMaker/VLN
            </a>
            ; this work later grew into{" "}
            <Link
              href="/#publications"
              className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
            >
              MD-Grasp (PRCV 2025)
            </Link>
            .
          </p>
        </ScrollStage>
      </section>
    </main>
  );
}
