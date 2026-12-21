/* eslint-disable @next/next/no-img-element */
import { Icons } from "@/components/icons";
import BlurFade from "@/components/magicui/blur-fade";
import ContactSection from "@/components/section/contact-section";
import HonorsSection from "@/components/section/honors-section";
import ProjectsSection from "@/components/section/projects-section";
import { DATA } from "@/data/resume";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

const RESEARCH_AREAS = ["Robot Learning", "VLA Policies", "Manipulation", "Control & Embedded"];

export default function Page() {
  return (
    <main className="flex flex-col gap-20 sm:gap-24">
      {/* Hero */}
      <section
        id="hero"
        className="grid grid-cols-1 items-center gap-10 border-b border-border pb-14 md:grid-cols-12 md:pb-16"
      >
        <div className="order-2 flex flex-col items-start gap-5 md:order-1 md:col-span-8">
          <BlurFade delay={0.02}>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-medium text-primary-soft-foreground">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              Open to Embodied AI &amp; VLA Internships
            </span>
          </BlurFade>

          <BlurFade delay={0.05}>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              {DATA.name}
            </h1>
          </BlurFade>

          <BlurFade delay={0.08}>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {DATA.description}
            </p>
          </BlurFade>

          <BlurFade delay={0.11}>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${DATA.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Mail className="size-4" aria-hidden />
                Get in touch
              </a>
              <Link
                href="/blog/"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-high"
              >
                Read Blog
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
              <a
                href={DATA.contact.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
              >
                ORCID
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={0.06} className="order-1 flex md:order-2 md:col-span-4 md:justify-end">
          <div className="relative size-32 overflow-hidden rounded-3xl border border-border bg-surface shadow-xs sm:size-40 md:size-48">
            <img
              src={DATA.avatarUrl}
              alt={DATA.name}
              className="size-full object-cover"
            />
          </div>
        </BlurFade>
      </section>

      {/* About */}
      <section id="about" className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        <BlurFade delay={0.04} className="flex flex-col gap-4 md:col-span-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            About
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {RESEARCH_AREAS.map((area) => (
              <span
                key={area}
                className="rounded-full bg-surface-high px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {area}
              </span>
            ))}
          </div>
        </BlurFade>

        <BlurFade delay={0.08} className="md:col-span-8">
          <div className="prose max-w-none text-[15.5px] leading-7 text-pretty text-muted-foreground dark:prose-invert">
            <Markdown>{DATA.summary}</Markdown>
          </div>
        </BlurFade>
      </section>

      {/* Education */}
      <section id="education" className="grid grid-cols-1 gap-8 border-t border-border pt-16 md:grid-cols-12 md:gap-10">
        <BlurFade delay={0.04} className="md:col-span-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Education
          </h2>
        </BlurFade>

        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card md:col-span-8">
          {DATA.education.map((education, index) => (
            <BlurFade key={education.school} delay={0.06 + index * 0.04}>
              <a
                href={education.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-surface/80 sm:p-6"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="flex size-11 flex-none items-center justify-center overflow-hidden rounded-xl border border-border bg-background p-1.5">
                    <img
                      src={education.logoUrl}
                      alt=""
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex items-center gap-1.5 font-display text-[15px] font-semibold text-foreground transition-colors group-hover:text-primary">
                      <span className="truncate">{education.school}</span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      />
                    </div>
                    <div className="text-sm text-muted-foreground">{education.degree}</div>
                  </div>
                </div>
                <div className="hidden flex-none font-mono text-xs text-muted-foreground tabular-nums sm:block">
                  {education.start} — {education.end}
                </div>
              </a>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Publications */}
      <section
        id="publications"
        className="grid grid-cols-1 gap-8 border-t border-border pt-16 md:grid-cols-12 md:gap-10"
      >
        <BlurFade delay={0.04} className="flex flex-col gap-3 md:col-span-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Publications
          </h2>
          <a
            href={DATA.contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4"
          >
            View ORCID profile
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </BlurFade>

        <div className="divide-y divide-border border-y border-border md:col-span-8">
          {DATA.publications.map((publication, index) => (
            <BlurFade key={publication.title} delay={0.06 + index * 0.05}>
              <article className="flex flex-col gap-2.5 py-6 first:pt-5 last:pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  {publication.year ? (
                    <span className="rounded-full bg-surface-high px-2.5 py-0.5 font-mono text-xs font-medium text-muted-foreground tabular-nums">
                      {publication.year}
                    </span>
                  ) : (
                    <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary-soft-foreground">
                      {publication.venue}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-semibold leading-snug text-foreground sm:text-[17px]">
                  {publication.title}
                </h3>
                <div className="text-sm leading-relaxed text-muted-foreground [&_p]:m-0 [&_strong]:font-semibold [&_strong]:text-foreground">
                  <Markdown>{publication.authors}</Markdown>
                </div>
                {publication.year && (
                  <p className="text-sm text-muted-foreground italic">{publication.venue}</p>
                )}
              </article>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-border pt-16">
        <ProjectsSection delay={0.04} />
      </section>

      {/* Honors */}
      <section id="honors" className="border-t border-border pt-16">
        <HonorsSection />
      </section>

      {/* Contact */}
      <section id="contact" className="pt-4">
        <BlurFade delay={0.06}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
