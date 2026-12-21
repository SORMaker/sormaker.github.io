"use client";

/* eslint-disable @next/next/no-img-element */
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Award, GraduationCap, Trophy } from "lucide-react";
import { useState } from "react";

type HonorTab = "all" | "competitions" | "scholarships";

export default function HonorsSection() {
  const [tab, setTab] = useState<HonorTab>("all");

  const filteredHonors = DATA.honors.filter((h) => {
    if (tab === "competitions") return Boolean(h.competition);
    if (tab === "scholarships") return !h.competition;
    return true;
  });

  return (
    <div className="flex flex-col gap-12">
      {/* Education Bento Row */}
      <div id="education" className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Background
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Education &amp; Recognition
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {DATA.education.map((edu, idx) => (
            <a
              key={edu.school}
              href={edu.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-200 hover:border-input hover:shadow-md sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-13 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background p-2 shadow-xs">
                  <img src={edu.logoUrl} alt="" className="size-full object-contain" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-high px-3 py-1 font-mono text-xs text-muted-foreground tabular-nums">
                  <GraduationCap className="size-3.5 text-primary" aria-hidden />
                  {edu.start} — {edu.end}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                  <span>{edu.school}</span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden
                  />
                </div>
                <p className="text-sm text-muted-foreground">{edu.degree}</p>
                <p className="mt-2 font-mono text-[11px] text-muted-foreground/80">
                  {idx === 0 ? "CURRENT · SHENZHEN, CHINA" : "ALUMNUS · SHANGHAI, CHINA"}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Honors & Awards Interactive Panel */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground">
              Honors &amp; Competition Awards
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              National competitions in autonomous systems, embedded vision, and academic honors.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1">
            {(
              [
                { key: "all", label: "All" },
                { key: "competitions", label: "Competitions" },
                { key: "scholarships", label: "Scholarships" },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  tab === item.key
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredHonors.map((honor) => {
            const Icon = honor.competition ? Trophy : Award;
            return (
              <div
                key={honor.title + honor.dates}
                className="flex items-start gap-3.5 rounded-2xl border border-border/70 bg-surface/50 p-4 transition-colors hover:border-input hover:bg-surface"
              >
                <div
                  className={cn(
                    "mt-0.5 flex size-9 flex-none items-center justify-center rounded-xl",
                    honor.competition
                      ? "bg-primary-soft text-primary-soft-foreground"
                      : "bg-surface-high text-muted-foreground",
                  )}
                >
                  <Icon className="size-4" aria-hidden />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold leading-snug text-foreground">
                      {honor.title}
                    </h4>
                    <time className="flex-none font-mono text-[11px] text-muted-foreground tabular-nums">
                      {honor.dates}
                    </time>
                  </div>
                  <p className="text-xs text-muted-foreground">{honor.organization}</p>
                  {honor.description && (
                    <p className="text-xs leading-relaxed text-muted-foreground/90">
                      {honor.description}
                    </p>
                  )}
                  {honor.source && (
                    <a
                      href={honor.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex w-fit items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4"
                    >
                      Source code
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
