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

  // Gentle staggered scroll parallax across the 3 milestones
  const mcuY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const vlnY = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const handY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const handRotate = useTransform(scrollYProgress, [0, 1], [-6, -12]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-x-clip pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16"
    >
      {/* Winding organic graphite pencil path connecting MCU -> VLN -> Robot Hand */}
      <motion.svg
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.72 }}
        transition={{ duration: 0.8, delay: 0.2, ease: DEEPMIND_EASE }}
        viewBox="0 0 1100 380"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 hidden size-full text-foreground/75 md:block"
      >
        <defs>
          <filter id="graphite-journey" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              seed="11"
              result="grain"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="grain"
              scale="1.55"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g filter="url(#graphite-journey)">
          {/* Arrow 1: hugs MCU chip with gentle breathing room -> curves up-right to Neural Network */}
          <motion.path
            d="M 432 316 C 402 316, 396 286, 412 254 C 428 220, 474 206, 510 192 C 526 186, 538 176, 548 168"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.95, delay: 0.2, ease: DEEPMIND_EASE }}
          />
          <motion.path
            d="M 433 317 C 403 317, 397 287, 413 255 C 429 221, 475 207, 511 193 C 527 187, 539 177, 549 169"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeOpacity="0.42"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.95, delay: 0.23, ease: DEEPMIND_EASE }}
          />
          <motion.path
            d="M 534 168 C 539 168.5, 544 168.2, 549 167.5 C 546 172, 543.5 176.5, 541.5 181"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 1.05 }}
          />

          {/* Arrow 2: airy breathing room off Neural Network -> loop-de-loop -> breathing room before Robotic Hand */}
          <motion.path
            d="M 704 82 C 736 58, 772 48, 798 56 C 818 62, 816 84, 794 84 C 772 84, 768 56, 800 50 C 832 45, 862 72, 894 88"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.75, ease: DEEPMIND_EASE }}
          />
          <motion.path
            d="M 705 83 C 737 59, 773 49, 799 57 C 819 63, 817 85, 795 85 C 773 85, 769 57, 801 51 C 833 46, 863 73, 895 89"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeOpacity="0.42"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.78, ease: DEEPMIND_EASE }}
          />
          <motion.path
            d="M 882 79 C 886 82.5, 890.5 85.5, 895 88.5 C 889.5 90, 884.5 91.5, 879.5 92.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 1.75 }}
          />
        </g>
      </motion.svg>

      {/* Row 1: "Learning," + Stage 2 (VLN Spatial Cube) + Stage 3 (Robotic Hand) */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: DEEPMIND_EASE }}
          className="font-display text-[54px] font-normal leading-[0.95] tracking-[-0.045em] text-foreground sm:text-[74px] md:col-span-6 lg:col-span-5 lg:text-[98px]"
        >
          Learning,
        </motion.h1>

        {/* Stage 2: 3D Neural Network Sculpture */}
        <motion.div
          style={{ y: vlnY }}
          initial={{ opacity: 0, scale: 0.92, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: DEEPMIND_EASE }}
          className="relative hidden items-center justify-center md:col-span-3 md:flex lg:col-span-3 lg:translate-y-4"
        >
          <img
            src="/hero/neural-net.png"
            alt="3D neural network architecture"
            className="h-24 w-auto select-none object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.07)] lg:h-28 dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
          />
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.55, ease: DEEPMIND_EASE }}
            className="absolute right-4 bottom-0 size-2.5 rounded-full bg-[#FBBC04]"
          />
        </motion.div>

        {/* Stage 3: Embodied Robotic Hand */}
        <motion.div
          style={{ y: handY, rotate: handRotate }}
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: DEEPMIND_EASE }}
          className="relative mx-auto flex items-center justify-center sm:mx-0 md:col-span-3 md:justify-end lg:col-span-4 lg:pr-4"
        >
          <img
            src="/hero/robot-hand.png"
            alt="Articulated robotic manipulator hand"
            className="h-32 w-auto select-none object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.08)] sm:h-36 lg:h-44 dark:drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
          />
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.65, ease: DEEPMIND_EASE }}
            className="absolute right-2 bottom-7 size-3.5 rounded-full bg-[#4285F4]"
          />
        </motion.div>
      </div>

      {/* Row 2: Mission Copy + Stage 1 (MCU Chip) + "to reality." */}
      <div className="relative z-10 mt-6 grid grid-cols-1 items-center gap-8 md:mt-8 md:grid-cols-12 md:gap-4">
        {/* Left: Editorial mission statement + quiet links */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: DEEPMIND_EASE }}
          className="order-2 flex flex-col gap-5 md:order-1 md:col-span-4"
        >
          <p className="max-w-[290px] text-[14.5px] leading-[1.65] text-muted-foreground sm:text-[15px]">
            Master&apos;s student at SUSTech. From embedded microcontrollers to robots.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm">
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

        {/* Stage 1: Microcontroller Chip (where the journey starts) */}
        <motion.div
          style={{ y: mcuY }}
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: DEEPMIND_EASE }}
          className="relative order-3 hidden items-center justify-center md:order-2 md:col-span-3 md:flex lg:-translate-x-4 lg:translate-y-4"
        >
          <img
            src="/hero/mcu-chip.png"
            alt="Embedded RISC-V microcontroller chip"
            className="h-20 w-auto select-none object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)] lg:h-24 dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
          />
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.45, ease: DEEPMIND_EASE }}
            className="absolute right-7 -bottom-1 size-2.5 rounded-full bg-[#EA4335]"
          />
        </motion.div>

        {/* Right: "to reality." */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: DEEPMIND_EASE }}
          className="order-1 md:order-3 md:col-span-5 md:text-right"
        >
          <p
            aria-label="to reality."
            className="font-display text-[54px] font-normal leading-[0.95] tracking-[-0.045em] text-foreground sm:text-[74px] lg:text-[98px]"
          >
            to reality.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
