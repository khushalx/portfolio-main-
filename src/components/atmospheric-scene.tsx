"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export type SceneMode = "silk" | "particles" | "curtain";
const AtmosphereCanvas = dynamic(() => import("./atmosphere-canvas"), { ssr: false });
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function AtmosphericScene({ className = "" }: { mode: SceneMode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) setMounted(true);
      update();
    }, { rootMargin: "80px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return <div ref={ref} className={`atmospheric-scene ${ready && !failed ? "scene-ready" : ""} ${className}`} aria-hidden="true">
    <div className="scene-fallback"><i /><i /><i /></div>
    {mounted && !failed && <SceneBoundary><AtmosphereCanvas reduced={!!reduced} active={active} onReady={() => setReady(true)} onFailure={() => setFailed(true)} /></SceneBoundary>}
  </div>;
}
