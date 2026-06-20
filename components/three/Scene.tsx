"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Points,
  PointMaterial,
  Icosahedron,
  Float,
  MeshDistortMaterial,
  AdaptiveDpr,
  Preload,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

function ParticleField({ count, color }: { count: number; color: string }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4.5 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.018;
    ref.current.rotation.x += delta * 0.006;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={0.026}
        sizeAttenuation
        depthWrite={false}
        opacity={0.9}
      />
    </Points>
  );
}

function CrystalCore() {
  return (
    <Float speed={1.1} rotationIntensity={0.6} floatIntensity={0.9}>
      <Icosahedron args={[1.7, 6]}>
        <MeshDistortMaterial
          color="#7c8cf8"
          emissive="#2dd4bf"
          emissiveIntensity={0.25}
          wireframe
          distort={0.35}
          speed={1.4}
          roughness={0.25}
          metalness={0.4}
        />
      </Icosahedron>
    </Float>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const scroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight || 1;
      scroll.current = window.scrollY / max;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const { pointer } = state;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.x * 0.35, 0.04);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.y * 0.25, 0.04);
    g.position.y = THREE.MathUtils.lerp(g.position.y, scroll.current * 3, 0.04);
  });

  return <group ref={group}>{children}</group>;
}

export default function Scene({ quality }: { quality: "high" | "low" }) {
  const high = quality === "high";
  return (
    <Canvas
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, high ? 2 : 1.3]}
      camera={{ position: [0, 0, 9], fov: 55 }}
    >
      <fog attach="fog" args={["#06070a", 9, 26]} />
      <ambientLight intensity={0.55} />
      <pointLight position={[6, 6, 6]} intensity={45} color="#7c8cf8" />
      <pointLight position={[-6, -4, 2]} intensity={30} color="#2dd4bf" />
      <pointLight position={[4, -6, -4]} intensity={18} color="#e879f9" />

      <Suspense fallback={null}>
        <Rig>
          <ParticleField count={high ? 2600 : 1100} color="#aab0cc" />
          <CrystalCore />
        </Rig>
        <Preload all />
      </Suspense>

      {high && (
        <EffectComposer>
          <Bloom
            intensity={0.9}
            luminanceThreshold={0.18}
            luminanceSmoothing={0.4}
            mipmapBlur
          />
        </EffectComposer>
      )}

      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
