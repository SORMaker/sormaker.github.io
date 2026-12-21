"use client";

import { ProjectCard } from "@/components/project-card";
import { DEEPMIND_EASE } from "@/components/reveal";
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
  const isSingle = visible.length === 1;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
            Projects
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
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
                  "relative cursor-pointer pb-2 text-sm transition-colors duration-300",
                  active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="project-tab-underline"
                    transition={{ duration: 0.4, ease: DEEPMIND_EASE }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-primary"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Silky cross-dissolve + gentle glide between grid and full-width spotlight */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.34, ease: DEEPMIND_EASE }}
          className={cn(
            "grid grid-cols-1 gap-x-8 gap-y-10",
            !isSingle && "md:grid-cols-2",
          )}
        >
          {visible.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.42,
                delay: index * 0.05,
                ease: DEEPMIND_EASE,
              }}
            >
              <ProjectCard project={project} expanded={isSingle} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
