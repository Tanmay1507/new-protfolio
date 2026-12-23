import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const grad = ctx.createRadialGradient(780, 260, 20, 780, 260, 440);
    grad.addColorStop(0, 'rgba(239, 35, 44, 0.65)');
    grad.addColorStop(1, 'rgba(10, 10, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ef232c';
    ctx.beginPath();
    ctx.arc(54, 48, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 54px sans-serif';
    ctx.fillText('WE', 64, 150);
    ctx.fillText('ENGINEER', 64, 212);
    ctx.fillStyle = '#ef232c';
    ctx.fillText('SCALABLE', 64, 274);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('SYSTEMS', 64, 336);

    ctx.fillStyle = '#6b6b6b';
    ctx.font = '500 22px monospace';
    ctx.fillText('> tanmay.wagh --stack="MERN · TS · Python"', 64, 430);
    ctx.fillStyle = '#ef232c';
    ctx.fillText('> status: ready_to_ship()', 64, 468);

    ctx.fillStyle = '#d91e26';
    ctx.fillRect(620, 110, 320, 220);
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(640, 130, 280, 180);
    ctx.fillStyle = '#ef232c';
    ctx.font = '700 42px sans-serif';
    ctx.fillText('TW // 27', 685, 235);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function LaptopModel({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const screenTexture = useMemo(() => createScreenTexture(), []);

  useFrame((state, rawDelta) => {
    if (!groupRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const targetY = -0.55 + state.pointer.x * 0.28 + Math.sin(t * 0.8) * 0.05;
    const targetX = 0.2 + state.pointer.y * 0.1 + (hovered ? -0.05 : 0);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3.5);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3.5);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.22}>
      <group ref={groupRef} position={[0.1, -0.35, 0]} rotation={[0.2, -0.55, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.8, 0.08, 1.9]} />
          <meshStandardMaterial color="#181818" metalness={0.85} roughness={0.3} />
        </mesh>

        <mesh position={[0, 0.045, -0.15]}>
          <boxGeometry args={[2.45, 0.01, 1.05]} />
          <meshStandardMaterial color="#0b0b0b" roughness={0.7} />
        </mesh>

        <mesh position={[0, 0.044, 0.6]}>
          <boxGeometry args={[0.9, 0.01, 0.5]} />
          <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.5} />
        </mesh>

        <group position={[0, 0.04, -0.92]} rotation={[-0.32, 0, 0]}>
          <mesh position={[0, 0.92, 0]}>
            <boxGeometry args={[2.8, 1.84, 0.06]} />
            <meshStandardMaterial color="#161616" metalness={0.88} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.92, 0.032]}>
            <planeGeometry args={[2.62, 1.66]} />
            <meshBasicMaterial map={screenTexture} />
          </mesh>
        </group>

        {/* Matte black mug */}
        <group position={[-1.95, 0.24, 0.35]}>
          <mesh>
            <cylinderGeometry args={[0.24, 0.22, 0.52, 24]} />
            <meshStandardMaterial color="#121212" roughness={0.55} metalness={0.2} />
          </mesh>
          <mesh position={[-0.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.13, 0.03, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#121212" roughness={0.55} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export function FooterLaptop3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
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

  const isActive = inView && tabVisible;

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-pointer"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Canvas
        frameloop={isActive ? 'always' : 'demand'}
        camera={{ position: [0, 0.9, 4.4], fov: 36 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[3, 4, 4]} intensity={1.9} color="#ffffff" />
        <pointLight position={[-2, 1, 2]} intensity={hovered ? 3.2 : 2.2} color="#ef232c" />
        <Sparkles count={18} scale={3.6} size={1.1} speed={0.25} color="#ef232c" opacity={0.45} />
        <LaptopModel hovered={hovered} />
      </Canvas>
    </div>
  );
}
