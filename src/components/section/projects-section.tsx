"use client";

import { Icons } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { DATA, type Project } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Play } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import Markdown from "react-markdown";

type FilterKey = "all" | "vla" | "perception" | "control";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "vla", label: "Embodied AI & VLA" },
  { key: "perception", label: "Perception & VLN" },
  { key: "control", label: "Control & Embedded" },
];

function categoryOf(project: Project): FilterKey {
  if (project.title.includes("TRON")) return "vla";
  if (project.title.includes("Navigation")) return "perception";
  return "control";
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const featured = DATA.projects[0];
  const rest = DATA.projects.slice(1);
  const filteredAll = DATA.projects.filter((p) => filter === "all" || categoryOf(p) === filter);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-2">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Selected Work
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Projects &amp; Hardware Systems
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15.5px]">
            From bare-metal RISC-V balance control to multi-task VLA policies on dual-arm robots.
          </p>
        </div>

        {/* Animated Google-style sliding filter pills */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-border bg-surface p-1">
          {FILTERS.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={cn(
                  "relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Flagship Spotlight (shown in "all" view) */}
      {filter === "all" && featured && (
        <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:border-input hover:shadow-lg lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden bg-surface lg:col-span-7 lg:aspect-auto">
            {featured.video ? (
              <video
                src={featured.video}
                poster={featured.image}
                autoPlay
                loop
                muted
                playsInline
                className="size-full object-cover"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featured.image}
                alt={featured.imageAlt ?? featured.title}
                className="size-full object-cover"
              />
            )}
            <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/65 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
              <Play className="size-3 fill-current" aria-hidden />
              SIM · TRON2 DUAL-ARM · ACT
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-primary-soft px-3 py-0.5 text-xs font-medium text-primary-soft-foreground">
                  Featured · Embodied AI
                </span>
                <time className="font-mono text-xs text-muted-foreground tabular-nums">
                  {featured.dates}
                </time>
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                {featured.title}
              </h3>

              <div className="prose max-w-none text-sm leading-relaxed text-muted-foreground dark:prose-invert [&_p]:m-0">
                <Markdown>{featured.description}</Markdown>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-border/70 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {featured.technologies.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-high px-2.5 py-0.5 text-xs font-medium text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Icons.github className="size-3.5" aria-hidden />
                Inspect Repository
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
          </div>
        </article>
      )}

      {/* Project Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {(filter === "all" ? rest : filteredAll).map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
