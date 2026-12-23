import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function DeveloperBotMesh({ hovered }: { hovered: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const visorMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.22,
        delta * 3
      );
    }

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        state.pointer.x * 0.4,
        delta * 5
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        -state.pointer.y * 0.22,
        delta * 5
      );
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(t * 2) * 0.08;
      leftArmRef.current.rotation.z = 0.14 + Math.sin(t * 1.5) * 0.03;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = -Math.sin(t * 2) * 0.08;
      rightArmRef.current.rotation.z = -0.14 - Math.sin(t * 1.5) * 0.03;
    }

    if (visorMatRef.current) {
      const pulse = 1.5 + Math.sin(t * 2.5) * 0.35 + (hovered ? 0.55 : 0);
      visorMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        visorMatRef.current.emissiveIntensity,
        pulse,
        delta * 5
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (hovered ? 0.7 : 0.35);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.12} floatIntensity={0.42}>
      <group ref={rootRef} position={[0, -0.2, 0]}>
        <group ref={headRef} position={[0, 1.05, 0]}>
          <RoundedBox args={[1.05, 0.88, 0.92]} radius={0.22} smoothness={4}>
            <meshStandardMaterial color="#161616" metalness={0.82} roughness={0.25} />
          </RoundedBox>
          <RoundedBox
            args={[0.84, 0.5, 0.12]}
            radius={0.1}
            smoothness={4}
            position={[0, -0.02, 0.43]}
          >
            <meshStandardMaterial color="#090909" metalness={0.6} roughness={0.2} />
          </RoundedBox>
          <RoundedBox args={[0.22, 0.14, 0.04]} radius={0.04} position={[-0.19, 0, 0.49]}>
            <meshStandardMaterial
              ref={visorMatRef}
              color="#ef232c"
              emissive="#ef232c"
              emissiveIntensity={1.6}
              roughness={0.15}
            />
          </RoundedBox>
          <RoundedBox args={[0.22, 0.14, 0.04]} radius={0.04} position={[0.19, 0, 0.49]}>
            <meshStandardMaterial
              color="#ef232c"
              emissive="#ef232c"
              emissiveIntensity={1.6}
              roughness={0.15}
            />
          </RoundedBox>

          {/* Ear pods */}
          <mesh position={[-0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.12, 24]} />
            <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh position={[-0.63, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.1, 0.03, 20]} />
            <meshStandardMaterial color="#ef232c" emissive="#d91e26" emissiveIntensity={1.1} />
          </mesh>
          <mesh position={[0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.12, 24]} />
            <meshStandardMaterial color="#222222" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh position={[0.63, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.1, 0.03, 20]} />
            <meshStandardMaterial color="#ef232c" emissive="#d91e26" emissiveIntensity={1.1} />
          </mesh>

          {/* Antenna */}
          <mesh position={[0, 0.56, -0.05]}>
            <cylinderGeometry args={[0.025, 0.035, 0.28, 12]} />
            <meshStandardMaterial color="#404040" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.72, -0.05]}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial color="#ef232c" emissive="#ef232c" emissiveIntensity={1.8} />
          </mesh>
        </group>

        <mesh position={[0, 0.54, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 0.22, 20]} />
          <meshStandardMaterial color="#262626" metalness={0.85} roughness={0.35} />
        </mesh>

        <group position={[0, -0.05, 0]}>
          <RoundedBox args={[1.18, 1.05, 0.72]} radius={0.2} smoothness={4}>
            <meshStandardMaterial color="#131313" metalness={0.8} roughness={0.32} />
          </RoundedBox>
          <RoundedBox args={[0.72, 0.14, 0.56]} radius={0.05} position={[0, 0.5, 0.04]}>
            <meshStandardMaterial color="#1f1f1f" metalness={0.7} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0.08, 0.37]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.24, 0.24, 0.05]} />
            <meshStandardMaterial
              color="#d91e26"
              emissive="#ef232c"
              emissiveIntensity={1.4}
              roughness={0.2}
            />
          </mesh>
        </group>

        <group ref={leftArmRef} position={[-0.78, 0.28, 0]}>
          <RoundedBox args={[0.28, 0.78, 0.28]} radius={0.12} position={[0, -0.32, 0]}>
            <meshStandardMaterial color="#1a1a1a" metalness={0.82} roughness={0.28} />
          </RoundedBox>
          <mesh position={[0, -0.76, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#ef232c" emissive="#d91e26" emissiveIntensity={0.7} />
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.78, 0.28, 0]}>
          <RoundedBox args={[0.28, 0.78, 0.28]} radius={0.12} position={[0, -0.32, 0]}>
            <meshStandardMaterial color="#1a1a1a" metalness={0.82} roughness={0.28} />
          </RoundedBox>
          <mesh position={[0, -0.76, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#ef232c" emissive="#d91e26" emissiveIntensity={0.7} />
          </mesh>
        </group>

        <mesh position={[0, -0.78, 0]}>
          <cylinderGeometry args={[0.45, 0.28, 0.22, 24]} />
          <meshStandardMaterial color="#1c1c1c" metalness={0.88} roughness={0.25} />
        </mesh>

        <mesh ref={ringRef} position={[0, -0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.85, 0.02, 16, 80]} />
          <meshStandardMaterial color="#ef232c" emissive="#ef232c" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroBot3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Canvas
        frameloop={inView && tabVisible ? 'always' : 'demand'}
        camera={{ position: [0, 0.25, 5.2], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 4]} intensity={2.3} color="#ffffff" />
        <pointLight position={[-4, 1, 3]} intensity={3.5} color="#ef232c" />
        <pointLight position={[3, 2, -3]} intensity={2.2} color="#d91e26" />
        <Environment preset="city" environmentIntensity={0.45} />

        <Sparkles count={38} scale={5.2} size={1.5} speed={0.3} color="#ef232c" opacity={0.55} />
        <Sparkles count={18} scale={4.6} size={1.1} speed={0.2} color="#ffffff" opacity={0.3} />

        <DeveloperBotMesh hovered={hovered} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
