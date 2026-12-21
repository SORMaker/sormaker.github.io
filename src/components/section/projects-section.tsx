"use client";

import { ProjectCard } from "@/components/project-card";
import { DEEPMIND_EASE, Reveal } from "@/components/reveal";
import { DATA, type Project } from "@/data/resume";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type FilterKey = "all" | "vla" | "perception" | "control";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "vla", label: "Embodied AI" },
  { key: "perception", label: "Perception" },
  { key: "control", label: "Control" },
];

function categoryOf(project: Project): FilterKey {
  if (project.title.includes("TRON")) return "vla";
  if (project.title.includes("Navigation")) return "perception";
  return "control";
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const visible = DATA.projects.filter((p) => filter === "all" || categoryOf(p) === filter);

  return (
    <div className="flex flex-col gap-12">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-3xl">
            Projects
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15.5px]">
            Selected work spanning microcontroller control loops, vision-and-language navigation, and dual-arm VLA
            policies.
          </p>
        </div>

        {/* Quiet DeepMind-style underline filter tabs */}
        <div className="flex items-center gap-6 border-b border-border/80">
          {FILTERS.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={cn(
                  "relative cursor-pointer pb-2.5 text-sm transition-colors duration-200",
                  active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="project-tab-underline"
                    transition={{ duration: 0.35, ease: DEEPMIND_EASE }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-primary"
                  />
                )}
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45, delay: index * 0.04, ease: DEEPMIND_EASE }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
