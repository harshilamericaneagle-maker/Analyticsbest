"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

import type { ProductSceneVariant } from "@/types/product-scene";

export type { ProductSceneVariant };

const VIOLET = "#7c3aed";
const VIOLET_DARK = "#4c1d95";
const BLUE = "#2563eb";
const GOLD = "#d4af37";

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 6, 4]} intensity={1} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={0.65} color="#c4b5fd" />
      <pointLight position={[3, -1, 4]} intensity={0.45} color="#93c5fd" />
    </>
  );
}

function MiniCard({
  position,
  rotation,
  color = VIOLET_DARK,
  emissive = VIOLET,
  chipGlow = false
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color?: string;
  emissive?: string;
  chipGlow?: boolean;
}) {
  const chip = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!chipGlow || !chip.current) return;
    const material = chip.current.material as THREE.MeshStandardMaterial;
    material.emissiveIntensity = 0.4 + Math.sin(state.clock.elapsedTime * 3) * 0.35;
  });

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[1.5, 0.92, 0.08]} radius={0.06} smoothness={5}>
        <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.2} metalness={0.7} roughness={0.22} />
      </RoundedBox>
      <mesh ref={chip} position={[-0.42, 0.1, 0.05]}>
        <boxGeometry args={[0.24, 0.18, 0.02]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={chipGlow ? 0.75 : 0.3} metalness={0.95} roughness={0.12} />
      </mesh>
    </group>
  );
}

function NetworkLines({ nodeCount = 7, radius = 2.2 }: { nodeCount?: number; radius?: number }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    return Array.from({ length: nodeCount }, (_, i) => {
      const angle = (i / nodeCount) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * 0.35, Math.sin(angle) * radius * 0.35);
    });
  }, [nodeCount, radius]);

  const lineGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < nodes.length; i++) {
      points.push(nodes[i], nodes[(i + 1) % nodes.length]);
      points.push(nodes[i], nodes[(i + 2) % nodes.length]);
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [nodes]);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#93c5fd" transparent opacity={0.55} />
      </lineSegments>
      {nodes.map((node, i) => (
        <mesh key={i} position={node}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#ffffff" emissive={i === 0 ? "#fbbf24" : BLUE} emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene() {
  const card = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!card.current) return;
    card.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.25;
    card.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
  });

  return (
    <group>
      <NetworkLines nodeCount={8} radius={2.4} />
      <group ref={card}>
        <Float speed={1.2} floatIntensity={0.3}>
          <MiniCard position={[0, 0, 0]} rotation={[0.2, -0.3, 0]} chipGlow />
        </Float>
      </group>
    </group>
  );
}

export function CardsScene() {
  const stack = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!stack.current) return;
    stack.current.rotation.y = state.clock.elapsedTime * 0.45;
  });

  return (
    <group ref={stack}>
      <MiniCard position={[0, 0.35, 0]} rotation={[0.35, 0.2, 0.05]} color={VIOLET_DARK} emissive={VIOLET} chipGlow />
      <MiniCard position={[0.12, 0, -0.08]} rotation={[0.25, 0.35, 0.08]} color="#312e81" emissive="#6d28d9" chipGlow />
      <MiniCard position={[-0.1, -0.38, -0.14]} rotation={[0.15, 0.5, 0.1]} color="#1e3a8a" emissive={BLUE} chipGlow />
    </group>
  );
}

export function WalletScene() {
  const phone = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!phone.current) return;
    phone.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  const bubbles: [number, number, number][] = [
    [-0.85, 0.55, 0.3],
    [0.95, 0.75, 0.1],
    [-0.55, -0.65, 0.4],
    [0.75, -0.45, 0.25]
  ];

  return (
    <group>
      <group ref={phone}>
        <RoundedBox args={[0.95, 1.75, 0.12]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color="#f8fafc" emissive="#ede9fe" emissiveIntensity={0.15} metalness={0.5} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.05, 0.07]}>
          <planeGeometry args={[0.72, 1.25]} />
          <meshStandardMaterial color="#1e1b4b" emissive={VIOLET} emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, 0.45, 0.08]}>
          <planeGeometry args={[0.5, 0.12]} />
          <meshStandardMaterial color={VIOLET} emissive={VIOLET} emissiveIntensity={0.5} />
        </mesh>
      </group>
      {bubbles.map((pos, i) => (
        <Float key={i} speed={1.5 + i * 0.2} floatIntensity={0.5}>
          <mesh position={pos}>
            <sphereGeometry args={[0.14 + (i % 2) * 0.05, 16, 16]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={0.85}
              thickness={0.4}
              roughness={0.05}
              transparent
              opacity={0.9}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function DonationsScene() {
  const flow = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!flow.current) return;
    flow.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
  });

  return (
    <group ref={flow}>
      <Float speed={1.3} floatIntensity={0.25}>
        <group>
          <RoundedBox args={[1.4, 0.88, 0.08]} radius={0.06} smoothness={5}>
            <meshStandardMaterial color="#fdf4ff" emissive={VIOLET} emissiveIntensity={0.45} metalness={0.4} roughness={0.2} />
          </RoundedBox>
          <mesh position={[0, 0.15, 0.06]}>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial color="#f472b6" emissive="#ec4899" emissiveIntensity={0.9} />
          </mesh>
        </group>
      </Float>
      {[
        [0.9, 0.4, 0.2],
        [-0.95, 0.2, 0.15],
        [0.7, -0.55, 0.25],
        [-0.75, -0.45, 0.1]
      ].map((pos, i) => (
        <Float key={i} speed={1.6} floatIntensity={0.45}>
          <mesh position={pos as [number, number, number]}>
            {i % 2 === 0 ? (
              <sphereGeometry args={[0.12, 12, 12]} />
            ) : (
              <octahedronGeometry args={[0.11, 0]} />
            )}
            <meshStandardMaterial
              color={i % 2 === 0 ? GOLD : "#fbbf24"}
              emissive={i % 2 === 0 ? "#b8860b" : "#f59e0b"}
              emissiveIntensity={0.7}
              metalness={0.85}
              roughness={0.15}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function PosScene() {
  const bars = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!bars.current) return;
    bars.current.children.forEach((bar, i) => {
      const mesh = bar as THREE.Mesh;
      const base = [0.4, 0.7, 0.55, 0.85, 0.62][i % 5];
      mesh.scale.y = base + Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.12;
    });
  });

  return (
    <group>
      <group position={[-0.55, -0.35, 0]}>
        <RoundedBox args={[1, 0.65, 0.18]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#1e293b" emissive={VIOLET_DARK} emissiveIntensity={0.35} metalness={0.75} roughness={0.28} />
        </RoundedBox>
        <mesh position={[0, 0.38, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.2, 0.26, 24]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.5} />
        </mesh>
      </group>
      <group position={[0.75, 0.15, 0.1]} rotation={[0, -0.25, 0]}>
        <RoundedBox args={[1.15, 0.85, 0.06]} radius={0.04} smoothness={3}>
          <meshStandardMaterial color="#ffffff" emissive="#ede9fe" emissiveIntensity={0.2} metalness={0.3} roughness={0.4} />
        </RoundedBox>
        <group ref={bars} position={[-0.35, -0.15, 0.04]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[i * 0.18, 0, 0]}>
              <boxGeometry args={[0.1, 0.5, 0.02]} />
              <meshStandardMaterial color={VIOLET} emissive={VIOLET} emissiveIntensity={0.4} />
            </mesh>
          ))}
        </group>
      </group>
      <group position={[0.55, -0.55, -0.05]} rotation={[0, 0.2, 0]}>
        <RoundedBox args={[0.95, 0.6, 0.05]} radius={0.04} smoothness={3}>
          <meshStandardMaterial color="#f8fafc" emissive={BLUE} emissiveIntensity={0.15} />
        </RoundedBox>
      </group>
    </group>
  );
}

export function SecurityScene() {
  const shield = useRef<THREE.Group>(null);
  const tunnel = useRef<THREE.Points>(null);

  const particleGeo = useMemo(() => {
    const count = 100;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      pos[i * 3] = Math.cos(t) * 0.55;
      pos[i * 3 + 1] = (i / count) * 2 - 1;
      pos[i * 3 + 2] = Math.sin(t) * 0.55;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (shield.current) shield.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
    if (tunnel.current) {
      tunnel.current.rotation.y = state.clock.elapsedTime * 0.5;
      const attr = tunnel.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i++) {
        attr.setY(i, attr.getY(i) + 0.008);
        if (attr.getY(i) > 1) attr.setY(i, -1);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.75, 0.06, 16, 48]} />
        <meshStandardMaterial color="#c4b5fd" emissive={VIOLET} emissiveIntensity={0.4} metalness={0.7} roughness={0.25} transparent opacity={0.7} />
      </mesh>
      <points ref={tunnel} geometry={particleGeo}>
        <pointsMaterial size={0.035} color="#93c5fd" transparent opacity={0.75} sizeAttenuation />
      </points>
      <group ref={shield} position={[0, 0.05, 0]}>
        <mesh position={[0, 0.15, 0]}>
          <coneGeometry args={[0.55, 0.7, 4]} />
          <meshStandardMaterial color={VIOLET} emissive={VIOLET} emissiveIntensity={0.5} metalness={0.65} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.35, 0]}>
          <boxGeometry args={[0.7, 0.55, 0.12]} />
          <meshStandardMaterial color={VIOLET_DARK} emissive="#5b21b6" emissiveIntensity={0.45} metalness={0.7} roughness={0.22} />
        </mesh>
      </group>
    </group>
  );
}

const ECOSYSTEM_HUBS: [number, number, number][] = [
  [0, 0.5, 0],
  [-1.2, -0.2, 0.3],
  [1.15, -0.15, -0.2],
  [-0.4, -0.85, 0.15],
  [0.95, -0.75, 0.25],
  [-1, -0.7, -0.15]
];

export function EcosystemScene() {
  const rig = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!rig.current) return;
    rig.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  const lineGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const center = new THREE.Vector3(...ECOSYSTEM_HUBS[0]);
    ECOSYSTEM_HUBS.slice(1).forEach((h) => {
      points.push(center, new THREE.Vector3(...h));
    });
    for (let i = 1; i < ECOSYSTEM_HUBS.length; i++) {
      points.push(
        new THREE.Vector3(...ECOSYSTEM_HUBS[i]),
        new THREE.Vector3(...ECOSYSTEM_HUBS[(i % (ECOSYSTEM_HUBS.length - 1)) + 1])
      );
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  return (
    <group ref={rig} scale={0.85}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#a78bfa" transparent opacity={0.6} />
      </lineSegments>
      <mesh position={ECOSYSTEM_HUBS[0]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1} />
      </mesh>
      <group position={[-1.2, -0.2, 0.3]} scale={0.45}>
        <MiniCard position={[0, 0, 0]} rotation={[0.2, 0.4, 0]} chipGlow />
      </group>
      <group position={[1.15, -0.15, -0.2]} scale={0.4}>
        <RoundedBox args={[0.5, 0.9, 0.06]} radius={0.04} smoothness={3}>
          <meshStandardMaterial color="#ede9fe" emissive={VIOLET} emissiveIntensity={0.35} />
        </RoundedBox>
      </group>
      <group position={[-0.4, -0.85, 0.15]} scale={0.35}>
        <RoundedBox args={[0.8, 0.5, 0.06]} radius={0.03} smoothness={3}>
          <meshStandardMaterial color="#fdf4ff" emissive="#ec4899" emissiveIntensity={0.4} />
        </RoundedBox>
      </group>
      <group position={[0.95, -0.75, 0.25]} scale={0.38}>
        <RoundedBox args={[0.55, 0.38, 0.08]} radius={0.04} smoothness={3}>
          <meshStandardMaterial color="#1e293b" emissive={BLUE} emissiveIntensity={0.35} />
        </RoundedBox>
      </group>
      <mesh position={[-1, -0.7, -0.15]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color={VIOLET} emissive={VIOLET} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export function ProductSceneContent({ variant }: { variant: ProductSceneVariant }) {
  return (
    <>
      <SceneLights />
      {variant === "hero" && <HeroScene />}
      {variant === "cards" && <CardsScene />}
      {variant === "wallet" && <WalletScene />}
      {variant === "donations" && <DonationsScene />}
      {variant === "pos" && <PosScene />}
      {variant === "security" && <SecurityScene />}
      {variant === "ecosystem" && <EcosystemScene />}
    </>
  );
}
