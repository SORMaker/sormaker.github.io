import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div className="flex max-w-xl flex-col gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
            Contact
          </span>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Get in Touch
          </h2>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-[15.5px]">
            I&apos;m looking for internships in embodied AI and VLA. If you&apos;re working on robot learning or
            manipulation, I&apos;d love to hear from you.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:shrink-0">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" aria-hidden />
            Send an email
          </a>
          <a
            href={DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-high"
          >
            <Icons.github className="size-4" aria-hidden />
            GitHub
          </a>
          <a
            href={DATA.contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-high"
          >
            ORCID
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
