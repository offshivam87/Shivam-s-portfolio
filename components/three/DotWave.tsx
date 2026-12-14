"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import frag from "./shaders/dotwave.frag.glsl";
import { TickerDriver } from "./TickerDriver";
import { store } from "@/lib/store";

const vert = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

function Field() {
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  // initial uniforms; mutated every frame through the material ref (never re-rendered)
  const initial = useMemo(() => ({
    uRes: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uWave: { value: 1 },
    uAlpha: { value: 0.9 },
    uColor: { value: new THREE.Color("#B08A5E") },
  }), []);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);
  useEffect(() => () => {
    geometry.dispose();
  }, [geometry]);

  useFrame((_, delta) => {
    const s = store.get();
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uRes.value.set(size.width * dpr, size.height * dpr);
    u.uTime.value += Math.min(delta, 0.05) * s.particleSpeed;
    u.uWave.value = 0.6 + s.waveAmount * 1.4;
  });
  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <shaderMaterial ref={mat} args={[{ vertexShader: vert, fragmentShader: frag, uniforms: initial, transparent: true, depthWrite: false }]} />
    </mesh>
  );
}

export default function DotWave({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop="never"
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <TickerDriver active={active} />
      <Field />
    </Canvas>
  );
}
