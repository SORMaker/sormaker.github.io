/* eslint-disable @next/next/no-img-element */
import type { Project } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";

export function ProjectCard({ project }: { project: Project }) {
  const { title, href, dates, description, technologies, image, imageAlt, imageFit, video } = project;

  return (
    <article className="group flex h-full flex-col">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        className="block overflow-hidden rounded-2xl bg-surface"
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

      <div className="mt-5 flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <time className="font-mono text-xs text-muted-foreground tabular-nums">{dates}</time>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} on GitHub`}
            className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-opacity duration-200 hover:opacity-80"
          >
            Source
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>

        <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-foreground">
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

        <p className="mt-2 font-mono text-xs text-muted-foreground/80">
          {technologies.join(" · ")}
        </p>
      </div>
    </article>
  );
}
