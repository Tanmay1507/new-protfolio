import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  MeshTransmissionMaterial,
  Environment,
  OrbitControls,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';

function KineticSculpture({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const speedMult = hovered ? 1.8 : 1;

    if (groupRef.current) {
      const targetX = state.pointer.y * 0.28;
      const targetY = state.pointer.x * 0.5 + t * 0.2 * speedMult;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3.5);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3.5);
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.4 * speedMult;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.32 * speedMult;
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.25 * speedMult;

    if (coreMatRef.current) {
      const pulse = 1.4 + Math.sin(t * 2.6) * 0.45 + (hovered ? 0.5 : 0);
      coreMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        coreMatRef.current.emissiveIntensity,
        pulse,
        delta * 5
      );
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.28} floatIntensity={0.7}>
      <group ref={groupRef}>
        {/* Outer matte obsidian icosahedron */}
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.24, 0]} />
          <meshStandardMaterial color="#111111" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* Precision crimson wireframe cage */}
        <mesh scale={1.27}>
          <icosahedronGeometry args={[1.02, 0]} />
          <meshBasicMaterial color="#ef232c" wireframe transparent opacity={hovered ? 0.45 : 0.22} />
        </mesh>

        {/* Inner pulsing crimson core */}
        <mesh scale={0.72}>
          <octahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial
            ref={coreMatRef}
            color="#d91e26"
            emissive="#ef232c"
            emissiveIntensity={1.6}
            roughness={0.18}
            metalness={0.55}
          />
        </mesh>

        {/* Glassy outer refraction shell */}
        <mesh scale={1.38}>
          <icosahedronGeometry args={[1.0, 1]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.45}
            chromaticAberration={0.15}
            anisotropy={0.22}
            distortion={0.12}
            color="#240708"
            roughness={0.12}
          />
        </mesh>

        {/* Orbital rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.88, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#ef232c"
            emissive="#d91e26"
            emissiveIntensity={1.1}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.5, 0]}>
          <torusGeometry args={[2.16, 0.012, 16, 120]} />
          <meshStandardMaterial color="#8a8a8a" metalness={0.95} roughness={0.22} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.2, Math.PI / 2.4, 0.4]}>
          <torusGeometry args={[2.38, 0.008, 12, 120]} />
          <meshStandardMaterial
            color="#ef232c"
            emissive="#ef232c"
            emissiveIntensity={0.6}
            transparent
            opacity={0.65}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroScene3D() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="w-full h-full cursor-grab active:cursor-grabbing"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 4]} intensity={2.3} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={3.8} color="#ef232c" />
        <pointLight position={[3, 2, -3]} intensity={2.4} color="#d91e26" />
        <Environment preset="city" environmentIntensity={0.45} />

        {/* Atmospheric floating particles */}
        <Sparkles count={45} scale={5.2} size={1.6} speed={0.35} color="#ef232c" opacity={0.65} />
        <Sparkles count={25} scale={4.8} size={1.2} speed={0.2} color="#ffffff" opacity={0.35} />

        <KineticSculpture hovered={hovered} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
