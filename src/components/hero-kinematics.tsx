"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive 2-link planar robotic arm + VLA action-chunk trajectory canvas.
 * Solves analytical 2-DOF inverse kinematics toward the pointer (or an autonomous
 * smooth manipulation path when idle) at 60 fps.
 */
export function HeroKinematics() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.65,
    y: 0.42,
    active: false,
  });
  const [telemetry, setTelemetry] = useState({ q1: 32, q2: -54, mode: "AUTO" });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    let lastTelemetry = 0;
    let curX = 0.65;
    let curY = 0.42;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, w, h);

      t += 0.016;

      // Subtle coordinate grid
      const gridColor = isDark ? "rgba(138, 180, 248, 0.07)" : "rgba(26, 115, 232, 0.07)";
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      const step = 36;
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Robot base at bottom-left-center
      const baseX = w * 0.24;
      const baseY = h * 0.78;
      const L1 = Math.min(w, h) * 0.36;
      const L2 = Math.min(w, h) * 0.31;

      // Target: either user pointer or smooth autonomous manipulation loop
      let targetNormX: number;
      let targetNormY: number;
      if (pointerRef.current.active) {
        targetNormX = pointerRef.current.x;
        targetNormY = pointerRef.current.y;
      } else {
        targetNormX = 0.62 + 0.16 * Math.cos(t * 0.85);
        targetNormY = 0.42 + 0.14 * Math.sin(t * 1.7);
      }

      // Smooth low-pass filter (like a real servo controller)
      curX += (targetNormX - curX) * 0.09;
      curY += (targetNormY - curY) * 0.09;

      let tx = curX * w;
      let ty = curY * h;

      // Clamp target inside reachable workspace annulus
      const dx = tx - baseX;
      const dy = ty - baseY;
      const dist = Math.hypot(dx, dy);
      const maxReach = (L1 + L2) * 0.94;
      const minReach = Math.abs(L1 - L2) + 18;
      const clampedDist = Math.max(minReach, Math.min(maxReach, dist));
      const angleToTarget = Math.atan2(dy, dx);
      tx = baseX + Math.cos(angleToTarget) * clampedDist;
      ty = baseY + Math.sin(angleToTarget) * clampedDist;

      // Analytical 2-DOF Inverse Kinematics (elbow-up)
      const cosQ2 = Math.max(
        -1,
        Math.min(1, (clampedDist * clampedDist - L1 * L1 - L2 * L2) / (2 * L1 * L2)),
      );
      const q2 = -Math.acos(cosQ2);
      const k1 = L1 + L2 * Math.cos(q2);
      const k2 = L2 * Math.sin(q2);
      const q1 = angleToTarget - Math.atan2(k2, k1);

      const elbowX = baseX + L1 * Math.cos(q1);
      const elbowY = baseY + L1 * Math.sin(q1);
      const eeX = elbowX + L2 * Math.cos(q1 + q2);
      const eeY = elbowY + L2 * Math.sin(q1 + q2);

      // Workspace outer boundary ring
      ctx.save();
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = isDark ? "rgba(154, 160, 166, 0.2)" : "rgba(95, 99, 104, 0.18)";
      ctx.beginPath();
      ctx.arc(baseX, baseY, maxReach, -Math.PI * 0.65, Math.PI * 0.18);
      ctx.stroke();
      ctx.restore();

      // Predicted VLA action-chunk trajectory arc (future waypoints)
      const primaryColor = isDark ? "#8AB4F8" : "#1A73E8";
      const greenColor = isDark ? "#81C995" : "#34A853";
      const redColor = isDark ? "#F28B82" : "#EA4335";

      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 18; i++) {
        const dt = i * 0.12;
        const px = (0.62 + 0.16 * Math.cos((t + dt) * 0.85)) * w;
        const py = (0.42 + 0.14 * Math.sin((t + dt) * 1.7)) * h;
        const mix = pointerRef.current.active ? Math.min(1, i / 18) * 0.45 : 1;
        const wx = eeX * (1 - mix) + px * mix;
        const wy = eeY * (1 - mix) + py * mix;
        if (i === 0) ctx.moveTo(wx, wy);
        else ctx.lineTo(wx, wy);
      }
      ctx.strokeStyle = isDark ? "rgba(138, 180, 248, 0.45)" : "rgba(26, 115, 232, 0.35)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Action chunk waypoint dots
      for (let i = 3; i <= 15; i += 4) {
        const dt = i * 0.12;
        const px = (0.62 + 0.16 * Math.cos((t + dt) * 0.85)) * w;
        const py = (0.42 + 0.14 * Math.sin((t + dt) * 1.7)) * h;
        const mix = pointerRef.current.active ? Math.min(1, i / 18) * 0.45 : 1;
        const wx = eeX * (1 - mix) + px * mix;
        const wy = eeY * (1 - mix) + py * mix;
        ctx.fillStyle = i === 15 ? greenColor : primaryColor;
        ctx.globalAlpha = 0.85 - i * 0.03;
        ctx.beginPath();
        ctx.arc(wx, wy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Link 1 & Link 2
      ctx.lineCap = "round";
      ctx.strokeStyle = isDark ? "rgba(232, 234, 237, 0.85)" : "rgba(32, 33, 36, 0.85)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(elbowX, elbowY);
      ctx.stroke();

      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(elbowX, elbowY);
      ctx.lineTo(eeX, eeY);
      ctx.stroke();

      // Base joint
      ctx.fillStyle = isDark ? "#13161C" : "#FFFFFF";
      ctx.strokeStyle = isDark ? "#E8EAED" : "#202124";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(baseX, baseY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Elbow joint
      ctx.beginPath();
      ctx.arc(elbowX, elbowY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // End-effector gripper halo + node
      ctx.fillStyle = isDark ? "rgba(138, 180, 248, 0.22)" : "rgba(26, 115, 232, 0.16)";
      ctx.beginPath();
      ctx.arc(eeX, eeY, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pointerRef.current.active ? redColor : primaryColor;
      ctx.beginPath();
      ctx.arc(eeX, eeY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Throttled React telemetry state update (~8 Hz)
      if (now - lastTelemetry > 125) {
        lastTelemetry = now;
        setTelemetry({
          q1: Math.round((-q1 * 180) / Math.PI),
          q2: Math.round((-q2 * 180) / Math.PI),
          mode: pointerRef.current.active ? "TELEOP" : "POLICY",
        });
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className="relative h-[260px] w-full overflow-hidden rounded-3xl border border-border bg-surface/80 sm:h-[300px] lg:h-[340px]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <canvas ref={canvasRef} className="size-full cursor-crosshair" />

      {/* Top-left subtle badge */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-border/80 bg-background/85 px-3 py-1 font-mono text-[11px] text-muted-foreground backdrop-blur-md">
        <span
          className={
            telemetry.mode === "TELEOP"
              ? "size-1.5 rounded-full bg-[#EA4335]"
              : "size-1.5 rounded-full bg-[#34A853]"
          }
        />
        <span>{telemetry.mode === "TELEOP" ? "TELEOP · CURSOR IK" : "POLICY · ACTION CHUNK"}</span>
      </div>

      {/* Bottom-right live joint angles */}
      <div className="pointer-events-none absolute right-3.5 bottom-3.5 flex items-center gap-3 rounded-full border border-border/80 bg-background/85 px-3 py-1 font-mono text-[11px] text-muted-foreground tabular-nums backdrop-blur-md">
        <span>θ₁ {telemetry.q1}°</span>
        <span className="text-border">|</span>
        <span>θ₂ {telemetry.q2}°</span>
      </div>
    </div>
  );
}
