import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bot, Compass, X } from 'lucide-react';
import * as THREE from 'three';
import { PageId } from '../pages/HomePage';

interface TourStep {
  id: PageId;
  stepNum: string;
  title: string;
  message: string;
  ctaLabel: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'home',
    stepNum: '01 / 04',
    title: 'Welcome',
    message:
      "Hey! I'm Tanmay's dev bot. Start the guided tour or scroll down to explore his work.",
    ctaLabel: 'Start Tour',
  },
  {
    id: 'projects',
    stepNum: '02 / 04',
    title: 'Projects',
    message:
      'Pithra (65% LLM token reduction), MyCode IDE (VS Code fork + CI/CD), and Jarvis voice assistant.',
    ctaLabel: 'Experience',
  },
  {
    id: 'experience',
    stepNum: '03 / 04',
    title: 'Experience',
    message:
      'Shipped ERP modules for 500–700 users at Mangrule Technologies & led 4 devs at Athenura.',
    ctaLabel: 'Contact',
  },
  {
    id: 'contact',
    stepNum: '04 / 04',
    title: 'Connect',
    message:
      'Copy Tanmay’s email in one click, visit GitHub, or inspect the 3D workspace.',
    ctaLabel: 'Top',
  },
];

function MiniBotHead() {
  const headRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 1.4) * 0.22;
      headRef.current.rotation.x = Math.sin(t * 1.1) * 0.06;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.12} floatIntensity={0.25}>
      <group ref={headRef}>
        <RoundedBox args={[1.35, 1.1, 1.15]} radius={0.28} smoothness={4}>
          <meshStandardMaterial color="#181818" metalness={0.85} roughness={0.22} />
        </RoundedBox>
        <RoundedBox args={[1.08, 0.62, 0.14]} radius={0.12} position={[0, -0.02, 0.54]}>
          <meshStandardMaterial color="#090909" roughness={0.2} />
        </RoundedBox>
        <RoundedBox args={[0.28, 0.18, 0.05]} radius={0.05} position={[-0.24, 0, 0.61]}>
          <meshStandardMaterial color="#ef232c" emissive="#ef232c" emissiveIntensity={1.6} />
        </RoundedBox>
        <RoundedBox args={[0.28, 0.18, 0.05]} radius={0.05} position={[0.24, 0, 0.61]}>
          <meshStandardMaterial color="#ef232c" emissive="#ef232c" emissiveIntensity={1.6} />
        </RoundedBox>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.03, 0.04, 0.28, 12]} />
          <meshStandardMaterial color="#525252" metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.9, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#ef232c" emissive="#ef232c" emissiveIntensity={1.8} />
        </mesh>
      </group>
    </Float>
  );
}

export function BotGuideDock({
  activeSection,
  onNavigate,
}: {
  activeSection: PageId;
  onNavigate: (page: PageId) => void;
}) {
  // Collapsed by default so the landing Hero stays pure & uncluttered; opens cleanly on click
  const [isOpen, setIsOpen] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const currentIdx = TOUR_STEPS.findIndex((s) => s.id === activeSection);
  const stepIndex = currentIdx >= 0 ? currentIdx : 0;
  const currentStep = TOUR_STEPS[stepIndex];

  const handleNext = () => {
    const nextIdx = (stepIndex + 1) % TOUR_STEPS.length;
    onNavigate(TOUR_STEPS[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (stepIndex - 1 + TOUR_STEPS.length) % TOUR_STEPS.length;
    onNavigate(TOUR_STEPS[prevIdx].id);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[290px] sm:w-[320px] bg-[#0E0E0E]/95 backdrop-blur-md border border-white/15 shadow-2xl p-4"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#EF232C]" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white">
                  PORTFOLIO GUIDE
                </span>
                <span className="text-[10px] font-mono text-[#EF232C]">{currentStep.stepNum}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close guide"
                className="text-neutral-400 hover:text-white transition-colors p-0.5"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-neutral-300">{currentStep.message}</p>

            <div className="mt-3 flex items-center gap-1.5">
              {TOUR_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigate(s.id)}
                  aria-label={`Jump to ${s.title}`}
                  className={`h-1 flex-1 transition-colors ${
                    idx === stepIndex ? 'bg-[#EF232C]' : 'bg-white/15 hover:bg-white/30'
                  }`}
                />
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-white/15 text-[10px] uppercase tracking-[0.14em] text-neutral-300 hover:border-white/40 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-3 w-3" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 bg-[#D91E26] hover:bg-[#EF232C] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors"
              >
                <Compass className="h-3 w-3" />
                <span>{currentStep.ctaLabel}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="group flex items-center gap-2.5 bg-[#0E0E0E]/95 backdrop-blur-md border border-white/15 hover:border-[#EF232C] px-3 py-1.5 shadow-xl transition-colors"
      >
        <div className="h-9 w-9 shrink-0">
          <Canvas
            frameloop={tabVisible ? 'always' : 'demand'}
            camera={{ position: [0, 0.1, 3.2], fov: 38 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[2, 3, 3]} intensity={2} color="#ffffff" />
            <pointLight position={[-2, 0, 2]} intensity={2.4} color="#ef232c" />
            <MiniBotHead />
          </Canvas>
        </div>
        <div className="pr-1 text-left">
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] uppercase text-white group-hover:text-[#EF232C] transition-colors">
            <Bot className="h-3 w-3 text-[#EF232C]" />
            <span>{isOpen ? 'Hide Guide' : 'Guided Tour'}</span>
          </div>
          <div className="text-[9px] tracking-[0.14em] uppercase text-neutral-500">
            {currentStep.stepNum} · {currentStep.title}
          </div>
        </div>
      </button>
    </div>
  );
}
