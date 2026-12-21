/* eslint-disable @next/next/no-img-element */
import { PublicationsSection } from "@/components/publications-section";
import { Hairline, Reveal } from "@/components/reveal";
import ContactSection from "@/components/section/contact-section";
import HonorsSection from "@/components/section/honors-section";
import ProjectsSection from "@/components/section/projects-section";
import { DATA } from "@/data/resume";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

export default function Page() {
  const featured = DATA.projects[0];

  return (
    <main id="top" className="flex flex-col">
      {/* Editorial Hero */}
      <section className="pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20">
        <Reveal y={18}>
          <p className="text-sm font-medium text-primary">
            Zhengyang Xie · SUSTech
          </p>
        </Reveal>

        <Reveal delay={0.07} y={20}>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-normal tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[62px] lg:leading-[1.08]">
            Robot learning for the physical world.
          </h1>
        </Reveal>

        <Reveal delay={0.14} y={16}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-[20px] sm:leading-[1.6]">
            Master&apos;s student in Control Science and Engineering. Working on robotic manipulation,
            Vision-Language-Action policies, and control systems that hold up on real hardware.
          </p>
        </Reveal>

        <Reveal delay={0.2} y={14}>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-90"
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

        {/* Quiet Cinema Showcase of Real Robotics Work */}
        {featured && (
          <Reveal delay={0.26} y={22} className="mt-14 sm:mt-18">
            <figure className="group">
              <div className="overflow-hidden rounded-2xl bg-surface">
                <video
                  src={featured.video}
                  poster={featured.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                />
              </div>
              <figcaption className="mt-4 flex flex-col justify-between gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center">
                <span>
                  <span className="font-medium text-foreground">{featured.title}</span>
                  <span className="mx-2 text-border">—</span>
                  Simulated TRON2 dual-arm three-bowl stacking with ACT
                </span>
                <a
                  href={featured.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex w-fit shrink-0 items-center gap-1 text-sm font-medium text-primary"
                >
                  View repository
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </figcaption>
            </figure>
          </Reveal>
        )}
      </section>

      {/* About & Education */}
      <section id="about" className="py-16 sm:py-24">
        <Hairline className="mb-14 sm:mb-16" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col gap-5 lg:col-span-4">
            <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-3xl">
              About
            </h2>
            <div className="flex items-center gap-3.5">
              <img
                src={DATA.avatarUrl}
                alt={DATA.name}
                className="size-12 rounded-full border border-border object-cover"
              />
              <div className="text-sm">
                <div className="font-medium text-foreground">{DATA.name}</div>
                <div className="text-muted-foreground">Shenzhen, China</div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-14 lg:col-span-8">
            <Reveal delay={0.06}>
              <div className="prose max-w-none text-[16.5px] leading-[1.8] text-pretty text-muted-foreground dark:prose-invert">
                <Markdown>{DATA.summary}</Markdown>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div id="education">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Education
                </h3>
                <div className="divide-y divide-border border-y border-border">
                  {DATA.education.map((edu) => (
                    <a
                      key={edu.school}
                      href={edu.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-5 transition-colors duration-300 hover:bg-surface/60 sm:px-3"
                    >
                      <div className="flex min-w-0 items-center gap-4">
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Research / Publications */}
      <section id="publications" className="py-16 sm:py-24">
        <Hairline className="mb-14 sm:mb-16" />
        <PublicationsSection />
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 sm:py-24">
        <Hairline className="mb-14 sm:mb-16" />
        <ProjectsSection />
      </section>

      {/* Honors */}
      <section id="honors" className="py-16 sm:py-24">
        <Hairline className="mb-14 sm:mb-16" />
        <HonorsSection />
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-24">
        <Hairline className="mb-14 sm:mb-16" />
        <ContactSection />
      </section>
    </main>
  );
}
