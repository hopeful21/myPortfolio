"use client";

import { useRef, useMemo, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, Text, Line } from "@react-three/drei";
import * as THREE from "three";

// ─── Core Glowing Sphere ──────────────────────────────────────────
function CoreSphere() {
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.25;
      coreRef.current.rotation.x = Math.sin(t * 0.15) * 0.12;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.12;
      wireRef.current.rotation.z = t * 0.06;
    }
    if (glowRef.current) {
      const s = 1 + Math.sin(t * 1.8) * 0.06;
      glowRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      {/* Solid core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.75, 3]} />
        <meshPhysicalMaterial
          color="#6366f1"
          emissive="#4338ca"
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.9}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Wireframe shell */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Outer glow (back-side sphere) */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.15, 16, 16]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

// ─── Floating Code Symbols ────────────────────────────────────────
type SymbolProps = {
  label: string;
  position: [number, number, number];
  color: string;
};

function CodeSymbol({ label, position, color }: SymbolProps) {
  const groupRef = useRef<THREE.Group>(null);
  const speed = useMemo(() => Math.random() * 0.25 + 0.12, []);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);
  const baseY = position[1];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = baseY + Math.sin(t * speed + phase) * 0.28;
      groupRef.current.rotation.y = Math.sin(t * 0.18 + phase) * 0.25;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Glassmorphism backing panel */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[0.9, 0.44]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.08} />
      </mesh>
      <mesh position={[0, 0, -0.06]}>
        <planeGeometry args={[0.92, 0.46]} />
        <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.12} />
      </mesh>
      <Text fontSize={0.3} color={color} anchorX="center" anchorY="middle" fillOpacity={0.9}>
        {label}
      </Text>
    </group>
  );
}

// ─── IoT Node ────────────────────────────────────────────────────
type NodeProps = { position: [number, number, number]; color: string };

function IoTNode({ position, color }: NodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const speed = useMemo(() => Math.random() * 0.45 + 0.18, []);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);
  const baseY = position[1];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = baseY + Math.sin(t * speed + phase) * 0.22;
      meshRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[0.13, 0]} />
      <meshPhysicalMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        roughness={0.05}
        metalness={0.5}
      />
    </mesh>
  );
}

// ─── Connecting Lines from nodes to center ────────────────────────
function ConnectingLines({ nodes }: { nodes: [number, number, number][] }) {
  const origin: [number, number, number] = [0, 0, 0];
  return (
    <>
      {nodes.map((pos, i) => (
        <Line
          key={i}
          points={[origin, pos]}
          color="#6366f1"
          lineWidth={0.4}
          transparent
          opacity={0.25}
        />
      ))}
    </>
  );
}

// ─── Custom Particle Field ────────────────────────────────────────
function Particles({ count = 350 }: { count?: number }) {
  const posArr = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 4;
    }
    return arr;
  }, [count]);

  const ref = useRef<THREE.Points>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.018;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[posArr, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#818cf8"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.55}
      />
    </points>
  );
}

// ─── Mouse Parallax Camera Rig ────────────────────────────────────
function CameraRig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    // Subtle parallax — keep camera z fixed at 7, only shift x/y slightly
    camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (mouse.current.y * 0.3 - camera.position.y) * 0.05;
    camera.position.z = 7; // always keep z stable
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Full Scene ───────────────────────────────────────────────────
const IOT_NODES: [number, number, number][] = [
  [-2.6, 1.3, -1.0],
  [ 2.6, 1.6, -0.6],
  [-2.2, -1.6, -1.0],
  [ 2.3, -1.4, -0.9],
  [ 0.2,  2.6, -1.5],
  [-0.8, -2.4, -1.2],
  [ 3.4,  0.2, -2.0],
  [-3.2, -0.3, -1.8],
];

const CODE_SYMBOLS: SymbolProps[] = [
  { label: "</>",  position: [-3.8,  1.0, -2.5], color: "#06b6d4" },
  { label: "{ }",  position: [ 3.5,  1.2, -2.0], color: "#818cf8" },
  { label: "( )",  position: [-3.2, -1.4, -2.0], color: "#a78bfa" },
  { label: "=>",   position: [ 3.6, -1.0, -2.5], color: "#06b6d4" },
  { label: "[ ]",  position: [ 0.4, -3.0, -2.2], color: "#818cf8" },
  { label: "fn()", position: [-0.6,  3.2, -2.5], color: "#a78bfa" },
];

function Scene() {
  return (
    <Suspense fallback={null}>
      <color attach="background" args={["#0a0a0f"]} />

      {/* Lighting */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 4]} intensity={0.7} color="#ffffff" />
      <pointLight position={[0, 0, 1]} intensity={3} color="#6366f1" distance={9} />
      <pointLight position={[-4, 3, 0]} intensity={1.2} color="#06b6d4" distance={12} />
      <pointLight position={[ 4,-3, 0]} intensity={0.8} color="#a78bfa" distance={10} />

      {/* Deep starfield */}
      <Stars radius={90} depth={60} count={2000} factor={2.5} saturation={0} fade speed={0.4} />

      {/* Custom particles */}
      <Particles count={350} />

      {/* Core */}
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <CoreSphere />
      </Float>

      {/* Code symbols */}
      {CODE_SYMBOLS.map((s) => (
        <CodeSymbol key={s.label} {...s} />
      ))}

      {/* IoT nodes */}
      {IOT_NODES.map((pos, i) => (
        <IoTNode key={i} position={pos} color={i % 2 === 0 ? "#06b6d4" : "#818cf8"} />
      ))}

      {/* Network lines */}
      <ConnectingLines nodes={IOT_NODES} />

      {/* Mouse parallax */}
      <CameraRig />
    </Suspense>
  );
}

// ─── Export ───────────────────────────────────────────────────────
export default function HeroCanvas() {
  return (
    <div style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7], fov: 48 }}
        style={{ width: "100%", height: "100%" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
