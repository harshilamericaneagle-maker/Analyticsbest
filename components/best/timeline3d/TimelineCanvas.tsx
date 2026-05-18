"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Stars } from "@react-three/drei";
import * as THREE from "three";
import { journey } from "@/data/journey";

const MILESTONE_COUNT = journey.length;

function buildCurve() {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(-7, 0, 3),
    new THREE.Vector3(-4.5, 1.8, 1),
    new THREE.Vector3(-2, 3.6, -1.5),
    new THREE.Vector3(0.5, 5.2, 0.5),
    new THREE.Vector3(3, 6.8, 2),
    new THREE.Vector3(5.5, 8.4, 0),
    new THREE.Vector3(8, 10, -2)
  ]);
}

function TimelineExperience({ progressRef }: { progressRef: React.RefObject<number> }) {
  const curve = useMemo(() => buildCurve(), []);
  const tubeGeometry = useMemo(() => new THREE.TubeGeometry(curve, 240, 0.07, 16, false), [curve]);
  const lookTarget = useRef(new THREE.Vector3());
  const smoothProgress = useRef(0);

  const milestoneTs = useMemo(
    () => journey.map((_, index) => (MILESTONE_COUNT === 1 ? 0 : index / (MILESTONE_COUNT - 1))),
    []
  );

  useFrame((state, delta) => {
    const target = progressRef.current ?? 0;
    smoothProgress.current = THREE.MathUtils.damp(smoothProgress.current, target, 3.5, delta);

    const t = smoothProgress.current;
    const point = curve.getPointAt(t);
    const ahead = curve.getPointAt(Math.min(1, t + 0.06));

    const cameraOffset = new THREE.Vector3(0.85, 0.55, 1.35).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      t * Math.PI * 0.35
    );
    const desiredPosition = point.clone().add(cameraOffset);

    state.camera.position.lerp(desiredPosition, 1 - Math.exp(-4 * delta));
    lookTarget.current.lerp(ahead.clone().add(new THREE.Vector3(0, 0.35, 0)), 1 - Math.exp(-5 * delta));
    state.camera.lookAt(lookTarget.current);
  });

  return (
    <>
      <color attach="background" args={["#ebe6f6"]} />
      <fog attach="fog" args={["#ebe6f6", 14, 32]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 10, 4]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-4, 6, 2]} intensity={0.8} color="#c4b5fd" />
      <pointLight position={[6, 4, -2]} intensity={0.6} color="#93c5fd" />

      <Stars radius={42} depth={28} count={1200} factor={2.2} saturation={0.25} fade speed={0.35} />

      <mesh geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#7c3aed"
          emissive="#5b21b6"
          emissiveIntensity={0.35}
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>

      {journey.map((item, index) => {
        const t = milestoneTs[index];
        const position = curve.getPointAt(t);
        return (
          <MilestoneNode
            key={item.year}
            position={position}
            accent={item.accent}
            year={item.year}
            progressRef={progressRef}
            milestoneT={t}
            isLast={index === MILESTONE_COUNT - 1}
          />
        );
      })}

      <gridHelper args={[28, 28, "#c4b5fd", "#ddd6fe"]} position={[0, -0.35, 0]} />
    </>
  );
}

function MilestoneNode({
  position,
  accent,
  year,
  progressRef,
  milestoneT,
  isLast
}: {
  position: THREE.Vector3;
  accent: string;
  year: string;
  progressRef: React.RefObject<number>;
  milestoneT: number;
  isLast: boolean;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [isActive, setIsActive] = useState(false);

  useFrame((_, delta) => {
    const p = progressRef.current ?? 0;
    const d = Math.abs(p - milestoneT);
    const active = d < 0.11 || (isLast && p > 0.92);
    setIsActive((prev) => (prev === active ? prev : active));
    const pulse = active ? 1 + Math.sin(Date.now() * 0.004) * 0.08 : 1;
    const scale = active ? 1.35 * pulse : 0.85 + Math.max(0, 0.2 - d * 1.4);

    if (coreRef.current) coreRef.current.scale.setScalar(scale);
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * (active ? 1.2 : 0.35);
      ringRef.current.rotation.y += delta * (active ? 0.9 : 0.25);
      ringRef.current.scale.setScalar(scale * 1.55);
    }
    if (glowRef.current) glowRef.current.scale.setScalar(scale * 2.2);
  });

  return (
    <group position={position.toArray()}>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshBasicMaterial color={accent} transparent opacity={0.14} />
      </mesh>
      <Float speed={isActive ? 2.2 : 1} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.28, 1]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={0.85}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </Float>
      <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[0.5, 0.035, 12, 48]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={accent}
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
      {isActive ? (
        <Html center distanceFactor={10} style={{ pointerEvents: "none" }}>
          <span className="rounded-full bg-[#190b35]/90 px-3 py-1 text-xs font-black tabular-nums text-white shadow-lg">
            {year}
          </span>
        </Html>
      ) : null}
    </group>
  );
}

export function TimelineCanvas({ progressRef }: { progressRef: React.RefObject<number> }) {
  return (
    <Canvas
      camera={{ position: [0, 2, 12], fov: 48, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.75]}
      style={{ background: "#ebe6f6" }}
    >
      <TimelineExperience progressRef={progressRef} />
    </Canvas>
  );
}
