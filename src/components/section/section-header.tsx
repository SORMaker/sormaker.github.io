import type { ReactNode } from "react";

/** Left-aligned Google Research editorial section header. */
export function SectionHeader({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className="flex max-w-2xl flex-col gap-2.5">
      <span className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
        {label}
      </span>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-[15.5px]">
        {children}
      </p>
    </div>
  );
}
