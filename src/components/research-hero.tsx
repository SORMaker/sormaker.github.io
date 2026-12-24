"use client";

/* eslint-disable @next/next/no-img-element */
import { DEEPMIND_EASE } from "@/components/reveal";
import { DATA } from "@/data/resume";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type ArrowPaths = {
  width: number;
  height: number;
  arrow1: string;
  arrow1Head: string;
  arrow2: string;
  arrow2Head: string;
};

/** Build a small hand-drawn open arrowhead at (x, y) pointing along angle `rad`. */
function makeArrowHead(x: number, y: number, rad: number, len = 11): string {
  const spread = 0.52;
  const x1 = x - len * Math.cos(rad - spread);
  const y1 = y - len * Math.sin(rad - spread);
  const x2 = x - len * Math.cos(rad + spread);
  const y2 = y - len * Math.sin(rad + spread);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x.toFixed(1)} ${y.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function ResearchHero() {
  const containerRef = useRef<HTMLElement>(null);
  const mcuRef = useRef<HTMLImageElement>(null);
  const tfRef = useRef<HTMLImageElement>(null);
  const handRef = useRef<HTMLImageElement>(null);

  const [paths, setPaths] = useState<ArrowPaths | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Gentle staggered scroll parallax across the 3 milestones
  const mcuY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const tfY = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const handY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const handRotate = useTransform(scrollYProgress, [0, 1], [-5, -10]);

  const computePaths = useCallback(() => {
    const container = containerRef.current;
    const mcuEl = mcuRef.current;
    const tfEl = tfRef.current;
    const handEl = handRef.current;
    if (!container || !mcuEl || !tfEl || !handEl) return;

    const c = container.getBoundingClientRect();
    const m = mcuEl.getBoundingClientRect();
    const t = tfEl.getBoundingClientRect();
    const h = handEl.getBoundingClientRect();

    // Hide on mobile where MCU & Transformer are hidden
    if (m.width === 0 || t.width === 0 || h.width === 0) {
      setPaths(null);
      return;
    }

    const rel = (r: DOMRect) => ({
      left: r.left - c.left,
      right: r.right - c.left,
      top: r.top - c.top,
      bottom: r.bottom - c.top,
      w: r.width,
      h: r.height,
    });

    const mcu = rel(m);
    const tf = rel(t);
    const hand = rel(h);

    // Arrow 1: starts with breathing room above MCU top-left -> hooks gently right with breathing room before scratch paper
    const a1StartX = mcu.left + mcu.w * 0.22;
    const a1StartY = mcu.top - 10;
    const a1EndX = tf.left - 18;
    const a1EndY = tf.top + tf.h * 0.66;

    const a1Dy = Math.max(40, a1StartY - a1EndY);
    const a1C1X = a1StartX - 2;
    const a1C1Y = a1StartY - a1Dy * 0.62;
    const a1C2X = a1StartX + (a1EndX - a1StartX) * 0.42;
    const a1C2Y = a1EndY - 8;

    const arrow1 = `M ${a1StartX.toFixed(1)} ${a1StartY.toFixed(1)} C ${a1C1X.toFixed(1)} ${a1C1Y.toFixed(1)}, ${a1C2X.toFixed(1)} ${a1C2Y.toFixed(1)}, ${a1EndX.toFixed(1)} ${a1EndY.toFixed(1)}`;
    const a1Angle = Math.atan2(a1EndY - a1C2Y, a1EndX - a1C2X);
    const arrow1Head = makeArrowHead(a1EndX, a1EndY, a1Angle);

    // Arrow 2: 18px off Neural Network right -> centered loop-de-loop -> 18px before Robotic Hand
    const a2StartX = tf.right + 18;
    const a2StartY = tf.top + tf.h * 0.34;
    const a2EndX = hand.left - 18;
    const a2EndY = hand.top + hand.h * 0.34;

    const gap = Math.max(80, a2EndX - a2StartX);
    const midX = (a2StartX + a2EndX) / 2;
    const topY = Math.min(a2StartY, a2EndY) - Math.min(26, gap * 0.12);
    const loopR = Math.min(20, gap * 0.095);

    const p1X = midX + loopR * 0.85;
    const p1Y = topY + loopR * 0.25;
    const p2X = midX - loopR * 0.1;
    const p2Y = topY + loopR * 1.95;
    const p3X = midX + loopR * 0.65;
    const p3Y = topY + loopR * 0.05;

    const exitCtrlX = a2EndX - gap * 0.2;
    const exitCtrlY = a2EndY - loopR * 0.7;

    const arrow2 = [
      `M ${a2StartX.toFixed(1)} ${a2StartY.toFixed(1)}`,
      `C ${(a2StartX + gap * 0.18).toFixed(1)} ${(topY - 6).toFixed(1)}, ${(midX - loopR * 0.6).toFixed(1)} ${(topY - 8).toFixed(1)}, ${p1X.toFixed(1)} ${p1Y.toFixed(1)}`,
      `C ${(midX + loopR * 1.85).toFixed(1)} ${(topY + loopR * 0.75).toFixed(1)}, ${(midX + loopR * 1.45).toFixed(1)} ${p2Y.toFixed(1)}, ${p2X.toFixed(1)} ${p2Y.toFixed(1)}`,
      `C ${(midX - loopR * 1.65).toFixed(1)} ${p2Y.toFixed(1)}, ${(midX - loopR * 1.35).toFixed(1)} ${(topY + loopR * 0.3).toFixed(1)}, ${p3X.toFixed(1)} ${p3Y.toFixed(1)}`,
      `C ${(midX + loopR * 2.2).toFixed(1)} ${(topY - loopR * 0.2).toFixed(1)}, ${exitCtrlX.toFixed(1)} ${exitCtrlY.toFixed(1)}, ${a2EndX.toFixed(1)} ${a2EndY.toFixed(1)}`,
    ].join(" ");

    const a2Angle = Math.atan2(a2EndY - exitCtrlY, a2EndX - exitCtrlX);
    const arrow2Head = makeArrowHead(a2EndX, a2EndY, a2Angle);

    setPaths({
      width: c.width,
      height: c.height,
      arrow1,
      arrow1Head,
      arrow2,
      arrow2Head,
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const raf = requestAnimationFrame(computePaths);
    const ro = new ResizeObserver(() => computePaths());
    ro.observe(container);
    window.addEventListener("resize", computePaths);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", computePaths);
    };
  }, [computePaths]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-x-clip pt-6 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16"
    >
      {/* Fully responsive graphite pencil arrows dynamically anchored to the 3 live elements */}
      {paths && (
        <motion.svg
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.74 }}
          transition={{ duration: 0.7, delay: 0.15, ease: DEEPMIND_EASE }}
          viewBox={`0 0 ${paths.width} ${paths.height}`}
          fill="none"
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
                scale="1.5"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>

          <g filter="url(#graphite-journey)">
            {/* Arrow 1: MCU -> Transformer */}
            <motion.path
              d={paths.arrow1}
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: DEEPMIND_EASE }}
            />
            <motion.path
              d={paths.arrow1Head}
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 1.0 }}
            />

            {/* Arrow 2: Transformer -> loop-de-loop -> Robotic Hand */}
            <motion.path
              d={paths.arrow2}
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.05, delay: 0.65, ease: DEEPMIND_EASE }}
            />
            <motion.path
              d={paths.arrow2Head}
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 1.6 }}
            />
          </g>
        </motion.svg>
      )}

      {/* Row 1: "Learning," + Stage 2 (Transformer) + Stage 3 (Robotic Hand) */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: DEEPMIND_EASE }}
          className="font-display text-[54px] font-normal leading-[0.95] tracking-[-0.045em] text-foreground sm:text-[74px] md:col-span-5 lg:text-[98px]"
        >
          Learning,
        </motion.h1>

        {/* Stage 2: Folded Handwritten Flow-Matching VLA Scratch Paper */}
        <motion.div
          style={{ y: tfY }}
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: DEEPMIND_EASE }}
          className="relative hidden items-center justify-center md:col-span-3 md:flex lg:translate-y-4"
        >
          <img
            ref={tfRef}
            src="/hero/vla-scratch-paper.png"
            alt="Folded handwritten Flow-Matching VLA lab scratch paper"
            onLoad={computePaths}
            className="h-28 w-auto select-none object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.06)] sm:h-32 lg:h-36 dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)]"
          />
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.55, ease: DEEPMIND_EASE }}
            className="absolute right-4 -bottom-2 size-2.5 rounded-full bg-[#FBBC04]"
          />
        </motion.div>

        {/* Stage 3: Embodied Robotic Hand */}
        <motion.div
          style={{ y: handY, rotate: handRotate }}
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: DEEPMIND_EASE }}
          className="relative mx-auto flex items-center justify-center sm:mx-0 md:col-span-4 md:justify-end lg:pr-4"
        >
          <img
            ref={handRef}
            src="/hero/robot-hand.png"
            alt="Articulated robotic manipulator hand"
            onLoad={computePaths}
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
            <a
              href={DATA.contact.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-0.5 text-xs font-medium text-foreground transition-colors hover:text-primary"
            >
              CV
              <ArrowUpRight className="size-3 text-muted-foreground" aria-hidden />
            </a>
            <Link
              href="/blog/"
              className="link-underline group inline-flex items-center gap-1 text-xs font-medium text-foreground"
            >
              Blog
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

        {/* Stage 1: Microcontroller Chip */}
        <motion.div
          style={{ y: mcuY }}
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: DEEPMIND_EASE }}
          className="relative order-3 hidden items-center justify-center md:order-2 md:col-span-3 md:flex lg:-translate-x-4 lg:translate-y-4"
        >
          <img
            ref={mcuRef}
            src="/hero/mcu-chip.png"
            alt="Embedded RISC-V microcontroller chip"
            onLoad={computePaths}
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
