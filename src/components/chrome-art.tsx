"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent } from "react";

type Kind = "bust" | "lattice" | "star";
const images: Record<Kind, { width: number; height: number }> = {
  bust: { width: 1133, height: 1388 },
  lattice: { width: 1536, height: 1024 },
  star: { width: 1312, height: 1199 },
};

// Decorative renders; the sculpture is an artwork, not a portrait of Khushal.
export function ChromeArt({ kind, className = "", eager = false }: { kind: Kind; className?: string; eager?: boolean }) {
  const reduced = useReducedMotion();
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const x = useSpring(dx, { stiffness: 70, damping: 24 });
  const y = useSpring(dy, { stiffness: 70, damping: 24 });
  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    dx.set((event.clientX - box.left - box.width / 2) * .025);
    dy.set((event.clientY - box.top - box.height / 2) * .025);
  }
  return <div className={`chrome-art chrome-${kind} ${className}`} aria-hidden="true" onPointerMove={move} onPointerLeave={() => { dx.set(0); dy.set(0); }}>
    <motion.div className="chrome-art-image" style={{ x, y }}>
      <Image src={`/images/chrome/${kind}.png`} alt="" {...images[kind]} sizes={kind === "bust" ? "(max-width: 700px) 90vw, 55vw" : "(max-width: 700px) 90vw, 60vw"} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
    </motion.div>
  </div>;
}
