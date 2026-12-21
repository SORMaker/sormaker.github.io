/* eslint-disable @next/next/no-img-element */
import { HeroKinematics } from "@/components/hero-kinematics";
import { Icons } from "@/components/icons";
import BlurFade from "@/components/magicui/blur-fade";
import { PublicationsSection } from "@/components/publications-section";
import { ResearchStack } from "@/components/research-stack";
import ContactSection from "@/components/section/contact-section";
import HonorsSection from "@/components/section/honors-section";
import ProjectsSection from "@/components/section/projects-section";
import { DATA } from "@/data/resume";
import { getAllNotes } from "@/lib/notes";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

export default function Page() {
  const noteCount = getAllNotes().length;

  const metrics = [
    { value: "2nd / 5th", label: "TRON Camp 2026", detail: "Table Clearing & Overall (TRON2)" },
    { value: "2× 1st", label: "National Prizes", detail: "Smart Car (3rd) & NUEDC" },
    { value: "PRCV '25", label: "Research", detail: "Co-author + 1st-Author Under Revision" },
    { value: `${noteCount}`, label: "Study Notes", detail: "Rust, Linear Algebra & Systems" },
  ];

  return (
    <main id="top" className="flex flex-col gap-20 sm:gap-28">
      {/* Flagship Hero Theater */}
      <section className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-6 sm:p-10 lg:p-12">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 mask-[radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Editorial Identity & CTAs */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <BlurFade delay={0.02}>
              <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background/90 py-1 pr-3.5 pl-1.5 shadow-xs backdrop-blur-md">
                <img
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  className="size-7 rounded-full border border-border object-cover"
                />
                <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <span className="size-1.5 rounded-full bg-[#34A853]" aria-hidden />
                  SUSTech M.Eng. · Open to Embodied AI &amp; VLA Internships
                </span>
              </div>
            </BlurFade>

            <BlurFade delay={0.05}>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
                {DATA.name}
                <span className="mt-2 block text-2xl font-medium tracking-tight sm:text-3xl lg:text-[34px]">
                  <span className="gemini-text-gradient">Embodied AI &amp; Robot Learning</span>
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.08}>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Teaching robots to manipulate the physical world — bridging bare-metal control systems, spatial
                perception, and multi-task Vision-Language-Action policies.
              </p>
            </BlurFade>

            <BlurFade delay={0.11}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${DATA.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90"
                >
                  <Mail className="size-4" aria-hidden />
                  Get in touch
                </a>
                <Link
                  href="/blog/"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-high"
                >
                  Explore {noteCount} Notes
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <a
                  href={DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
                >
                  <Icons.github className="size-4" aria-hidden />
                  GitHub
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </div>
            </BlurFade>
          </div>

          {/* Right: Live Interactive 2-DOF Kinematics & VLA Trajectory Canvas */}
          <BlurFade delay={0.08} className="lg:col-span-5">
            <HeroKinematics />
            <p className="mt-2.5 text-center font-mono text-[11px] text-muted-foreground">
              Interactive 2-DOF inverse kinematics · move cursor over canvas to teleoperate
            </p>
          </BlurFade>
        </div>

        {/* Bottom Telemetry Bento Strip */}
        <BlurFade delay={0.14}>
          <div className="relative z-10 mt-10 grid grid-cols-2 gap-3 border-t border-border/80 pt-8 lg:grid-cols-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col gap-1 rounded-2xl border border-border/70 bg-surface/70 p-4"
              >
                <span className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[26px]">
                  {m.value}
                </span>
                <span className="text-xs font-semibold text-primary">{m.label}</span>
                <span className="text-xs text-muted-foreground">{m.detail}</span>
              </div>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* Interactive Research Stack (Control -> Vision -> VLA) */}
      <section id="stack">
        <ResearchStack />
      </section>

      {/* Flagship Projects Showcase */}
      <section id="projects">
        <ProjectsSection />
      </section>

      {/* Academic Publications with One-Click BibTeX */}
      <section id="publications">
        <PublicationsSection />
      </section>

      {/* Education & Honors Bento */}
      <section id="honors">
        <HonorsSection />
      </section>

      {/* Contact Aura Card */}
      <section id="contact">
        <ContactSection />
      </section>
    </main>
  );
}
