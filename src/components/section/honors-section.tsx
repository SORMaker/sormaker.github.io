import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";

export default function HonorsSection() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col gap-2.5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
        <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
          Honors &amp; Awards
        </h2>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          National competition prizes in autonomous vehicles and embedded systems, alongside academic scholarships.
        </p>
      </div>

      <div className="divide-y divide-border border-y border-border lg:col-span-8">
        {DATA.honors.map((honor) => (
          <div
            key={honor.title + honor.dates}
            className="group flex flex-col justify-between gap-1.5 py-4 transition-colors duration-300 hover:bg-surface/55 sm:flex-row sm:items-baseline sm:gap-8 sm:px-4"
          >
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-[15px] font-medium text-foreground">
                {honor.title}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{honor.organization}</p>
              {honor.description && (
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground/90">
                  {honor.description}
                </p>
              )}
              {honor.source && (
                <a
                  href={honor.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-primary"
                >
                  Source
                  <ArrowUpRight className="size-3" aria-hidden />
                </a>
              )}
            </div>
            <time className="flex-none font-mono text-xs text-muted-foreground tabular-nums">
              {honor.dates}
            </time>
          </div>
        ))}
      </div>
    </div>
  );
}
