/* eslint-disable @next/next/no-img-element */
import { PublicationsSection } from "@/components/publications-section";
import { Hairline, Reveal, ScrollStage } from "@/components/reveal";
import ContactSection from "@/components/section/contact-section";
import HonorsSection from "@/components/section/honors-section";
import ProjectsSection from "@/components/section/projects-section";
import { DATA } from "@/data/resume";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

export default function Page() {
  return (
    <main id="top" className="flex flex-col">
      {/* Editorial Hero — compact, grounded, zero wasted void */}
      <section className="pt-6 pb-10 sm:pt-10 sm:pb-12 lg:pt-14 lg:pb-14">
        <Reveal y={10}>
          <p className="text-sm font-medium text-primary">
            Zhengyang Xie · SUSTech
          </p>
        </Reveal>

        <Reveal delay={0.05} y={12}>
          <h1 className="mt-3.5 max-w-4xl font-display text-4xl font-normal tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[58px] lg:leading-[1.08]">
            Robot learning for the physical world.
          </h1>
        </Reveal>

        <Reveal delay={0.1} y={10}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[18.5px] sm:leading-[1.6]">
            Master&apos;s student in Control Science and Engineering. Working on robotic manipulation,
            Vision-Language-Action policies, and control systems that hold up on real hardware.
          </p>
        </Reveal>

        <Reveal delay={0.14} y={8}>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-90"
            >
              Get in touch
            </a>
            <Link
              href="/blog/"
              className="link-underline group inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
            >
              Read study notes
              <ArrowRight
                className="size-4 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-foreground"
                aria-hidden
              />
            </Link>
            <a
              href={DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
            <a
              href={DATA.contact.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              ORCID
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </div>
        </Reveal>
      </section>

      {/* About & Education — sticky left rail, gliding right column */}
      <section id="about" className="py-8 sm:py-12">
        <Hairline className="mb-8 sm:mb-10" />

        <ScrollStage>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
                About
              </h2>
              <div className="flex items-center gap-3">
                <img
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  className="size-11 rounded-full border border-border object-cover"
                />
                <div className="text-sm">
                  <div className="font-medium text-foreground">{DATA.name}</div>
                  <div className="text-xs text-muted-foreground">Shenzhen, China</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-10 lg:col-span-8">
              <div className="prose max-w-none text-[16px] leading-[1.75] text-pretty text-muted-foreground dark:prose-invert">
                <Markdown>{DATA.summary}</Markdown>
              </div>

              <div id="education">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Education
                </h3>
                <div className="divide-y divide-border border-y border-border">
                  {DATA.education.map((edu) => (
                    <a
                      key={edu.school}
                      href={edu.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-4 transition-colors duration-300 hover:bg-surface/60 sm:px-3"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <img
                          src={edu.logoUrl}
                          alt=""
                          className="size-9 flex-none rounded-lg border border-border/80 bg-background object-contain p-1"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 font-display text-[15px] font-medium text-foreground transition-colors duration-200 group-hover:text-primary">
                            <span className="truncate">{edu.school}</span>
                            <ArrowUpRight
                              className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100"
                              aria-hidden
                            />
                          </div>
                          <div className="text-sm text-muted-foreground">{edu.degree}</div>
                        </div>
                      </div>
                      <time className="hidden flex-none font-mono text-xs text-muted-foreground tabular-nums sm:block">
                        {edu.start} — {edu.end}
                      </time>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollStage>
      </section>

      {/* Research / Publications */}
      <section id="publications" className="py-8 sm:py-12">
        <Hairline className="mb-8 sm:mb-10" />
        <ScrollStage>
          <PublicationsSection />
        </ScrollStage>
      </section>

      {/* Projects */}
      <section id="projects" className="py-8 sm:py-12">
        <Hairline className="mb-8 sm:mb-10" />
        <ScrollStage>
          <ProjectsSection />
        </ScrollStage>
      </section>

      {/* Honors */}
      <section id="honors" className="py-8 sm:py-12">
        <Hairline className="mb-8 sm:mb-10" />
        <ScrollStage>
          <HonorsSection />
        </ScrollStage>
      </section>

      {/* Contact */}
      <section id="contact" className="py-8 sm:py-12">
        <Hairline className="mb-8 sm:mb-10" />
        <ScrollStage>
          <ContactSection />
        </ScrollStage>
      </section>
    </main>
  );
}
