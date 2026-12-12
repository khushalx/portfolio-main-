"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={{ opacity: reduced ? 1 : [0.4, 1], y: reduced ? 0 : [38, 0] }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduced ? 0 : 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 180, damping: 20 });
  const y = useSpring(0, { stiffness: 180, damping: 20 });
  function move(e: MouseEvent<HTMLDivElement>) {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current!.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.13);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.13);
  }
  return <motion.div ref={ref} className={className} style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>;
}


export function ProjectLink({ slug, title, children }: { slug: string; title: string; children: ReactNode }) {
  const link = useRef<HTMLAnchorElement>(null);
  const inView = useInView(link, { amount: 0.16 });
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 28 });
  const y = useSpring(0, { stiffness: 260, damping: 28 });

  // Keep the pointer aligned when the cover scrolls past a stationary mouse.
  const mouseY = useRef<number | null>(null);
  useEffect(() => {
    if (!inView || reduced) return;
    function scroll() {
      if (mouseY.current === null || !link.current) return;
      const box = link.current.getBoundingClientRect();
      y.jump(Math.min(box.height - 44, Math.max(44, mouseY.current - box.top)));
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [inView, reduced, y]);

  function track(event: MouseEvent<HTMLAnchorElement>, entering = false) {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    mouseY.current = event.clientY;
    const box = event.currentTarget.getBoundingClientRect();
    const left = Math.min(box.width - 44, Math.max(44, event.clientX - box.left));
    const top = Math.min(box.height - 44, Math.max(44, event.clientY - box.top));
    if (entering) {
      x.jump(left);
      y.jump(top);
    } else {
      x.set(left);
      y.set(top);
    }
  }

  return <Link ref={link} href={`/work/${slug}`} aria-label={`View ${title} project`}
    className="project-link" data-visible={inView}
    onMouseEnter={event => track(event, true)} onMouseMove={event => track(event)} onMouseLeave={() => { mouseY.current = null; }}>
    {children}
    <motion.span className="project-pointer" aria-hidden="true" style={{ x, y }}>
      <ArrowUpRight size={32} strokeWidth={1.7} />
    </motion.span>
  </Link>;
}
