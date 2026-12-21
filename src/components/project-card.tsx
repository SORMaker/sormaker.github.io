/* eslint-disable @next/next/no-img-element */
import { Icons } from "@/components/icons";
import type { Project } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";

export function ProjectCard({ project }: { project: Project }) {
  const { title, href, dates, description, technologies, image, imageAlt, imageFit, video } = project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-input hover:shadow-md">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        className="relative block aspect-[16/10] shrink-0 overflow-hidden border-b border-border/70 bg-surface"
      >
        {video ? (
          <video
            src={video}
            poster={image}
            autoPlay
            loop
            muted
            playsInline
            className="size-full object-cover"
          />
        ) : (
          <img
            src={image}
            alt={imageAlt ?? title}
            loading="lazy"
            className={cn(
              "size-full transition-transform duration-500 group-hover:scale-[1.03]",
              imageFit === "contain" ? "object-contain p-2" : "object-cover",
            )}
          />
        )}
      </a>

      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <div className="flex items-center justify-between gap-3">
          <time className="font-mono text-[11px] text-muted-foreground tabular-nums">{dates}</time>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} on GitHub`}
            className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:underline underline-offset-4"
          >
            <Icons.github className="size-3.5" aria-hidden />
            Code
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>

        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-primary"
          >
            {title}
          </a>
        </h3>

        <div className="prose max-w-none flex-1 text-xs leading-relaxed text-pretty text-muted-foreground sm:text-[13.5px] dark:prose-invert [&_p]:m-0">
          <Markdown>{description}</Markdown>
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {technologies.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface-high px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
