"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function CreditCard({
  position,
  rotation,
  color,
  emissive
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  emissive: string;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = rotation[2] + Math.sin(state.clock.elapsedTime * 0.6 + position[0]) * 0.04;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={group} position={position} rotation={rotation}>
        <RoundedBox args={[1.75, 1.05, 0.09]} radius={0.07} smoothness={6}>
          <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.22} metalness={0.72} roughness={0.22} />
        </RoundedBox>
        <mesh position={[-0.48, 0.12, 0.05]}>
          <boxGeometry args={[0.28, 0.22, 0.02]} />
          <meshStandardMaterial color="#d4af37" emissive="#b8860b" emissiveIntensity={0.35} metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[-0.48, -0.28, 0.05]}>
          <boxGeometry args={[0.55, 0.1, 0.015]} />
          <meshStandardMaterial color="#1e1b4b" metalness={0.85} roughness={0.35} />
        </mesh>
        <mesh position={[0.42, 0.32, 0.05]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#c4b5fd" emissiveIntensity={0.6} metalness={0.3} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

function PaymentTerminal() {
  const ringRef = useRef<THREE.Mesh>(null);
  const terminalRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      const scale = 1 + (Math.sin(t * 2.4) * 0.5 + 0.5) * 0.35;
      ringRef.current.scale.setScalar(scale);
      const material = ringRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.55 - (scale - 1) * 0.9;
    }
    if (terminalRef.current) {
      terminalRef.current.position.y = -0.55 + Math.sin(t * 0.8) * 0.03;
    }
  });

  return (
    <group ref={terminalRef} position={[0.15, -0.55, 0.2]}>
      <RoundedBox args={[1.35, 0.85, 0.22]} radius={0.06} smoothness={4}>
        <meshStandardMaterial color="#1e293b" emissive="#312e81" emissiveIntensity={0.35} metalness={0.8} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0.12, 0.14]}>
        <planeGeometry args={[0.95, 0.42]} />
        <meshStandardMaterial color="#0f172a" emissive="#4c1d95" emissiveIntensity={0.55} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.55, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.35, 0.42, 32]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.45} />
      </mesh>
      <mesh position={[0, 0.55, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.52, 0.58, 32]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

function seededUnit(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function buildParticleData(count: number) {
  const pos = new Float32Array(count * 3);
  const spd = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (seededUnit(i * 3 + 1) - 0.5) * 2.5;
    pos[i * 3 + 1] = (seededUnit(i * 3 + 2) - 0.5) * 1.8;
    pos[i * 3 + 2] = (seededUnit(i * 3 + 3) - 0.5) * 1.2;
    spd[i] = 0.3 + seededUnit(i + 100) * 0.7;
  }
  return { positions: pos, speeds: spd };
}

const PARTICLE_DATA = buildParticleData(120);

function TransactionParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 120;
  const { positions, speeds } = PARTICLE_DATA;

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let x = attr.getX(i) + delta * speeds[i] * 0.35;
      if (x > 1.4) x = -1.4;
      attr.setX(i, x);
      attr.setY(i, attr.getY(i) + Math.sin(state.clock.elapsedTime * 2 + i) * delta * 0.08);
    }
    attr.needsUpdate = true;
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.04} color="#93c5fd" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function ProcessingRig() {
  const rig = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!rig.current) return;
    rig.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.12;
  });

  return (
    <group ref={rig}>
      <CreditCard position={[-1.05, 0.45, 0.15]} rotation={[0.15, -0.35, -0.12]} color="#4c1d95" emissive="#5b21b6" />
      <CreditCard position={[0.95, 0.65, -0.1]} rotation={[-0.1, 0.42, 0.18]} color="#1e3a8a" emissive="#2563eb" />
      <CreditCard position={[0.05, 1.05, 0.25]} rotation={[0.35, 0.1, 0.08]} color="#312e81" emissive="#7c3aed" />
      <PaymentTerminal />
      <TransactionParticles />
    </group>
  );
}

export function CardProcessingScene() {
  return (
    <Canvas
      className="!h-full !w-full"
      camera={{ position: [0, 0.35, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.75]}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 4]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={0.75} color="#c4b5fd" />
      <pointLight position={[3, 0, 4]} intensity={0.55} color="#60a5fa" />
      <spotLight position={[0, 4, 2]} angle={0.4} penumbra={0.6} intensity={0.6} color="#a78bfa" />
      <ProcessingRig />
    </Canvas>
  );
}
