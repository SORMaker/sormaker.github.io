"use client";

/* eslint-disable @next/next/no-img-element */
import { DEEPMIND_EASE } from "@/components/reveal";
import { DATA } from "@/data/resume";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

export function ResearchHero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Whisper-gentle continuous scroll parallax for floating editorial objects
  const handY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const handRotate = useTransform(scrollYProgress, [0, 1], [-6, -12]);
  const moduleY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const moduleRotate = useTransform(scrollYProgress, [0, 1], [2, -4]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-x-clip pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      {/* Top-right hand-drawn curved arrow accent (inspired by research.google) */}
      <motion.svg
        aria-hidden
        initial={{ opacity: 0, pathLength: 0 }}
        animate={{ opacity: 0.72 }}
        transition={{ duration: 0.9, delay: 0.25, ease: DEEPMIND_EASE }}
        viewBox="0 0 180 76"
        fill="none"
        className="pointer-events-none absolute top-4 right-0 hidden w-36 text-foreground/75 lg:block xl:w-44"
      >
        <motion.path
          d="M 174 52 C 138 6, 72 6, 18 32"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="2 1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: DEEPMIND_EASE }}
        />
        <motion.path
          d="M 24 21 L 16 33 L 29 36"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.0 }}
        />
      </motion.svg>

      {/* Bottom-left delicate curved arc accent */}
      <motion.svg
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 0.9, delay: 0.4, ease: DEEPMIND_EASE }}
        viewBox="0 0 120 48"
        fill="none"
        className="pointer-events-none absolute bottom-1 left-0 hidden w-24 text-foreground/65 md:block"
      >
        <path
          d="M 2 22 C 36 8, 78 14, 108 44"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeDasharray="2 1.5"
        />
      </motion.svg>

      {/* Row 1: "Learning," + Floating Robotic Hand + Google Blue Dot */}
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:pr-28">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: DEEPMIND_EASE }}
          className="font-display text-[56px] font-normal leading-[0.95] tracking-[-0.045em] text-foreground sm:text-[76px] lg:text-[104px]"
        >
          Learning,
        </motion.h1>

        {/* Floating editorial robotic hand cutout */}
        <motion.div
          style={{ y: handY, rotate: handRotate }}
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: DEEPMIND_EASE }}
          className="relative mx-auto flex items-center justify-center sm:mx-0 lg:mr-10"
        >
          <img
            src="/hero/robot-hand.png"
            alt="Articulated robotic manipulator hand"
            className="h-32 w-auto select-none object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.08)] sm:h-40 lg:h-48 dark:drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
          />
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.45, delay: 0.45, ease: DEEPMIND_EASE }}
            className="absolute right-0 bottom-8 size-3.5 rounded-full bg-[#4285F4] sm:size-4"
          />
        </motion.div>
      </div>

      {/* Row 2: Editorial Mission Copy + Floating Autonomous Module + "to reality." */}
      <div className="relative mt-6 grid grid-cols-1 items-center gap-8 md:mt-8 md:grid-cols-12 md:gap-4">
        {/* Left: Concise mission statement + quiet links */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: DEEPMIND_EASE }}
          className="order-2 flex flex-col gap-5 md:order-1 md:col-span-4"
        >
          <p className="max-w-[290px] text-[14.5px] leading-[1.65] text-muted-foreground sm:text-[15px]">
            Master&apos;s student at SUSTech. Bridging robot learning, VLA policies, and real-time control on physical
            hardware.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm">
            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex items-center rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-90"
            >
              Get in touch
            </a>
            <Link
              href="/blog/"
              className="link-underline group inline-flex items-center gap-1 text-xs font-medium text-foreground"
            >
              Notes
              <ArrowRight
                className="size-3.5 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden
              />
            </Link>
            <a
              href={DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
            <a
              href={DATA.contact.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              ORCID
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
          </div>
        </motion.div>

        {/* Middle: Floating robotics hardware cutout + Google Yellow Dot */}
        <motion.div
          style={{ y: moduleY, rotate: moduleRotate }}
          initial={{ opacity: 0, scale: 0.92, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: DEEPMIND_EASE }}
          className="relative order-3 hidden items-center justify-center md:order-2 md:col-span-3 md:flex"
        >
          <img
            src="/hero/robot-module.png"
            alt="Autonomous robotics sensor module"
            className="h-24 w-auto select-none object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)] lg:h-28 dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
          />
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.45, delay: 0.55, ease: DEEPMIND_EASE }}
            className="absolute right-4 -bottom-2 size-2.5 rounded-full bg-[#FBBC04]"
          />
        </motion.div>

        {/* Right: "to reality." */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: DEEPMIND_EASE }}
          className="order-1 md:order-3 md:col-span-5 md:text-right"
        >
          <p
            aria-label="to reality."
            className="font-display text-[56px] font-normal leading-[0.95] tracking-[-0.045em] text-foreground sm:text-[76px] lg:text-[104px]"
          >
            to reality.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
