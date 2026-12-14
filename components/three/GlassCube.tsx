"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { TickerDriver } from "./TickerDriver";

/**
 * The Lens: one glass cube with refraction and chromatic dispersion.
 * Screenshots of the live sites sit behind it and are seen bent through the glass.
 */
function Screens({ urls, index }: { urls: string[]; index: number }) {
  const [textures, setTextures] = useState<THREE.Texture[]>([]);
  const mat = useRef<THREE.MeshBasicMaterial>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let alive = true;
    const loaded: THREE.Texture[] = [];
    void Promise.all(
      urls.map(
        (u) =>
          new Promise<THREE.Texture>((res) =>
            loader.load(u, (t) => {
              t.colorSpace = THREE.SRGBColorSpace;
              t.anisotropy = 4;
              loaded.push(t);
              res(t);
            }),
          ),
      ),
    ).then((t) => alive && setTextures(t));
    return () => {
      alive = false;
      loaded.forEach((t) => t.dispose());
    };
  }, [urls]);

  useEffect(() => {
    if (mat.current && textures[index]) {
      mat.current.map = textures[index];
      mat.current.needsUpdate = true;
    }
  }, [textures, index]);

  return (
    <mesh position={[0, 0, -1.6]}>
      <planeGeometry args={[6.4, 4]} />
      <meshBasicMaterial ref={mat} toneMapped={false} color={textures.length ? "#ffffff" : "#0e0e0e"} />
    </mesh>
  );
}

function Cube() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    const d = Math.min(delta, 0.05);
    ref.current.rotation.x += d * 0.18;
    ref.current.rotation.y += d * 0.26;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
  });
  return (
    <RoundedBox ref={ref} args={[1.7, 1.7, 1.7]} radius={0.12} smoothness={4}>
      <MeshTransmissionMaterial
        samples={6}
        resolution={512}
        thickness={1.4}
        roughness={0.04}
        transmission={1}
        ior={1.45}
        chromaticAberration={0.7}
        anisotropy={0.25}
        distortion={0.25}
        distortionScale={0.4}
        temporalDistortion={0.05}
        backside
        backsideThickness={0.6}
        color="#ffffff"
      />
    </RoundedBox>
  );
}

export default function GlassCube({ urls, index, active }: { urls: string[]; index: number; active: boolean }) {
  const stableUrls = useMemo(() => urls, [urls]);
  return (
    <Canvas
      frameloop="never"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <TickerDriver active={active} />
      <Screens urls={stableUrls} index={index} />
      <Cube />
      {/* local light rig, no HDR download */}
      <Environment resolution={128}>
        <Lightformer intensity={2.2} position={[0, 4, -2]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer intensity={1.6} position={[-4, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[4, 4, 1]} color="#2a5bff" />
        <Lightformer intensity={1.4} position={[4, -1, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[4, 4, 1]} color="#ff4fd8" />
      </Environment>
    </Canvas>
  );
}
