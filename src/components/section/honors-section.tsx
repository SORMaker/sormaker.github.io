import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Award, Trophy } from "lucide-react";

export default function HonorsSection() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
      <BlurFade delay={0.04} className="flex flex-col gap-3 md:col-span-4">
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
          Recognition
        </span>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Honors &amp; Awards
        </h2>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
          I spent most of my undergraduate years in the lab, building autonomous vehicles and embedded systems with my
          teammates for national competitions.
        </p>
      </BlurFade>

      <div className="divide-y divide-border border-y border-border md:col-span-8">
        {DATA.honors.map((honor, index) => {
          const Icon = honor.competition ? Trophy : Award;
          return (
            <BlurFade key={honor.title + honor.dates} delay={0.05 + index * 0.03}>
              <div className="flex items-start gap-4 py-5">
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
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <h3 className="font-display text-[15px] font-semibold leading-snug text-foreground">
                      {honor.title}
                    </h3>
                    <time className="flex-none font-mono text-xs text-muted-foreground tabular-nums">
                      {honor.dates}
                    </time>
                  </div>
                  <p className="text-sm text-muted-foreground">{honor.organization}</p>
                  {honor.description && (
                    <p className="text-sm leading-relaxed text-muted-foreground/90">{honor.description}</p>
                  )}
                  {honor.source && (
                    <a
                      href={honor.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex w-fit items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4"
                    >
                      View repository
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
}
