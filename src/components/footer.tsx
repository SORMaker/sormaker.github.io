import { DATA } from "@/data/resume";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-surface/50">
      <div
        aria-hidden
        className="h-[2px] w-full"
        style={{
          background:
            "linear-gradient(to right, #4285F4, #EA4335, #FBBC04, #34A853)",
        }}
      />
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-sm">
            <span aria-hidden className="grid grid-cols-2 gap-[3px]">
              <span className="size-1 rounded-full bg-[#4285F4]" />
              <span className="size-1 rounded-full bg-[#EA4335]" />
              <span className="size-1 rounded-full bg-[#FBBC04]" />
              <span className="size-1 rounded-full bg-[#34A853]" />
            </span>
            <span className="font-display font-semibold text-foreground">
              {DATA.name}
            </span>
            <span aria-hidden className="text-muted-foreground/60">
              ·
            </span>
            <span className="text-muted-foreground">
              Embodied AI &amp; Robot Learning
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
          >
            <Link href="/blog/" className="transition-colors hover:text-foreground">
              Blog
            </Link>
            <a
              href={DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={DATA.contact.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              ORCID
            </a>
            <a
              href={`mailto:${DATA.contact.email}`}
              className="transition-colors hover:text-foreground"
            >
              Email
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>Southern University of Science and Technology (SUSTech)</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
