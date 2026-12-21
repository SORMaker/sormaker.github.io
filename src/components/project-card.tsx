/* eslint-disable @next/next/no-img-element */
import type { Project } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";

type ProjectHighlights = { label: string; value: string }[];

const HIGHLIGHTS: Record<string, ProjectHighlights> = {
  "TRON Camp 2026: Multi-Task VLA": [
    { label: "Result", value: "2nd in table clearing · 5th overall (Team LimY)" },
    { label: "Platform", value: "TRON2 dual-arm robot · VR teleoperation & simulation" },
    { label: "Methods", value: "π0.5 + LoRA fine-tuning, DAgger recovery, ACT policies" },
  ],
  "Vision-and-Language Navigation": [
    { label: "Result", value: "+11 pts validation success rate on R2R (student forcing)" },
    { label: "Benchmark", value: "Matterport3D · Reproduced MapGPT (ACL 2024)" },
    { label: "Outcome", value: "Evolved into MD-Grasp (PRCV 2025)" },
  ],
};

export function ProjectCard({
  project,
  expanded = false,
}: {
  project: Project;
  expanded?: boolean;
}) {
  const { title, href, dates, description, technologies, image, imageAlt, imageFit, video } = project;
  const highlights = expanded ? HIGHLIGHTS[title] : undefined;

  return (
    <article
      className={cn(
        "group flex h-full",
        expanded
          ? "flex-col gap-7 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10"
          : "flex-col",
      )}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        className={cn(
          "block overflow-hidden rounded-2xl bg-surface",
          expanded && "lg:col-span-6",
        )}
      >
        <div className="aspect-[16/10] w-full overflow-hidden">
          {video ? (
            <video
              src={video}
              poster={image}
              autoPlay
              loop
              muted
              playsInline
              className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <img
              src={image}
              alt={imageAlt ?? title}
              loading="lazy"
              className={cn(
                "size-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]",
                imageFit === "contain" ? "object-contain p-3" : "object-cover",
              )}
            />
          )}
        </div>
      </a>

      <div
        className={cn(
          "flex flex-1 flex-col gap-3",
          expanded ? "lg:col-span-6" : "mt-5",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <time className="font-mono text-xs text-muted-foreground tabular-nums">{dates}</time>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} on GitHub`}
            className="link-underline inline-flex items-center gap-1 text-xs font-medium text-primary"
          >
            Source
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>

        <h3
          className={cn(
            "font-display font-medium leading-snug tracking-[-0.02em] text-foreground",
            expanded ? "text-2xl sm:text-[26px]" : "text-xl",
          )}
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 group-hover:text-primary"
          >
            {title}
          </a>
        </h3>

        <div className="prose max-w-none flex-1 text-sm leading-relaxed text-pretty text-muted-foreground dark:prose-invert [&_p]:m-0">
          <Markdown>{description}</Markdown>
        </div>

        {highlights && (
          <dl className="mt-2 divide-y divide-border border-y border-border text-sm">
            {highlights.map((item) => (
              <div key={item.label} className="grid grid-cols-12 gap-3 py-2.5">
                <dt className="col-span-3 font-mono text-xs text-muted-foreground">{item.label}</dt>
                <dd className="col-span-9 text-xs leading-relaxed text-foreground sm:text-[13px]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <p className="mt-2 font-mono text-xs text-muted-foreground/80">
          {technologies.join(" · ")}
        </p>
      </div>
    </article>
  );
}
