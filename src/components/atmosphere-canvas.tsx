"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type Props = { reduced: boolean; active: boolean; onReady: () => void; onFailure: () => void };

function ChromeKnot({ reduced }: Pick<Props, "reduced">) {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const reflection = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024; canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#111114"; ctx.fillRect(0, 0, 1024, 512);
    const top = ctx.createLinearGradient(0, 0, 0, 512);
    top.addColorStop(0, "#adadb5"); top.addColorStop(.3, "#38383e"); top.addColorStop(.5, "#0b0b0d"); top.addColorStop(.8, "#27272c"); top.addColorStop(1, "#9b9ba2");
    ctx.fillStyle = top; ctx.fillRect(0, 0, 1024, 512);
    for (const [x, width, color] of [[90, 85, "#f8f8ff"], [290, 22, "#ffffff"], [510, 120, "#d3d3dc"], [820, 40, "#ffffff"]] as const) {
      const strip = ctx.createLinearGradient(x - 30, 0, x + width + 30, 0);
      strip.addColorStop(0, "#303034"); strip.addColorStop(.2, color); strip.addColorStop(.8, color); strip.addColorStop(1, "#303034");
      ctx.fillStyle = strip; ctx.fillRect(x - 30, 30, width + 60, 430);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  useEffect(() => () => reflection.dispose(), [reflection]);
  useFrame((state, dt) => {
    if (!group.current || reduced) return;
    elapsed.current += Math.min(dt, .04);
    group.current.rotation.y = -.5 + elapsed.current * .065 + state.pointer.x * .12;
    group.current.rotation.x = .25 + Math.sin(elapsed.current * .18) * .07 + state.pointer.y * .07;
  });
  return <group ref={group} rotation={[.25, -.5, -.37]} scale={.74}>
    <mesh><torusKnotGeometry args={[1.4, .46, 240, 40, 2, 3]} /><meshPhysicalMaterial color="#d9d9e0" metalness={1} roughness={.19} envMap={reflection} envMapIntensity={1.5} clearcoat={.6} clearcoatRoughness={.16} /></mesh>
  </group>;
}
function Health({ onReady, onFailure }: Pick<Props, "onReady" | "onFailure">) {
  const gl = useThree(state => state.gl);
  useEffect(() => {
    const frame = requestAnimationFrame(onReady);
    const lost = (event: Event) => { event.preventDefault(); onFailure(); };
    gl.domElement.addEventListener("webglcontextlost", lost);
    return () => { cancelAnimationFrame(frame); gl.domElement.removeEventListener("webglcontextlost", lost); };
  }, [gl, onReady, onFailure]);
  return null;
}
export default function AtmosphereCanvas(props: Props) {
  return <Canvas camera={{ position: [0, 0, 7.3], fov: 38 }} dpr={[1, 1.5]} frameloop={props.active && !props.reduced ? "always" : "demand"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={<span />}>
    <ambientLight intensity={.4} /><directionalLight position={[3, 4, 4]} intensity={3} /><directionalLight position={[-4, -2, 2]} intensity={1} />
    <Health onReady={props.onReady} onFailure={props.onFailure} /><ChromeKnot reduced={props.reduced} />
  </Canvas>;
}
