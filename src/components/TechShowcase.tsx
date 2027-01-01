import { Component, type ErrorInfo, type ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Cube, Info } from '@phosphor-icons/react';
import { TECH_SHOWCASE } from '../data/resume';

class ShowcaseErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(_e: Error, _i: ErrorInfo) {}
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/* 3D Model 1: CR X-Ray Reader + Upright Bucky Stand */
function CRXrayModel({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const scan = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current && !reducedMotion) group.current.rotation.y += dt * 0.22;
    if (scan.current && !reducedMotion) {
      scan.current.position.y = 0.2 + Math.sin(state.clock.elapsedTime * 1.4) * 0.55;
    }
  });

  return (
    <group ref={group} position={[0, -0.15, 0]}>
      {/* Floor pedestal */}
      <mesh position={[0, -1.18, 0]}>
        <boxGeometry args={[2.5, 0.14, 1.5]} />
        <meshStandardMaterial color="#0d1728" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Upright Bucky Column */}
      <mesh position={[-0.75, 0.1, -0.15]}>
        <boxGeometry args={[0.28, 2.45, 0.32]} />
        <meshStandardMaterial color="#18253d" metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Detector Panel */}
      <mesh position={[-0.75, 0.22, 0.12]}>
        <boxGeometry args={[1.08, 1.28, 0.1]} />
        <meshStandardMaterial color="#0f1b30" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Glowing scanning strip across detector */}
      <mesh ref={scan} position={[-0.75, 0.2, 0.19]}>
        <boxGeometry args={[0.96, 0.035, 0.02]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
      {/* CR Reader Console */}
      <mesh position={[0.72, -0.45, 0.05]}>
        <boxGeometry args={[0.88, 1.32, 0.85]} />
        <meshStandardMaterial color="#111d32" metalness={0.75} roughness={0.32} />
      </mesh>
      {/* Cassette slot accent */}
      <mesh position={[0.72, 0.04, 0.49]}>
        <boxGeometry args={[0.62, 0.06, 0.04]} />
        <meshStandardMaterial
          color="#087bff"
          emissive="#087bff"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      {/* Status rail */}
      <mesh position={[0.72, -0.18, 0.49]}>
        <boxGeometry args={[0.42, 0.02, 0.02]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={1.6} />
      </mesh>
      {/* Wireframe alignment cage */}
      <mesh position={[-0.75, 0.22, 0.14]}>
        <boxGeometry args={[1.18, 1.38, 0.16]} />
        <meshBasicMaterial color="#087bff" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

/* 3D Model 2: Dental X-Ray Articulated Arm & Tubehead */
function DentalXrayModel({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const coneGlow = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current && !reducedMotion) group.current.rotation.y += dt * 0.24;
    if (coneGlow.current && !reducedMotion) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.08;
      coneGlow.current.scale.set(s, s, 1);
    }
  });

  return (
    <group ref={group} position={[0, -0.05, 0]}>
      {/* Wall mount plate */}
      <mesh position={[-1.05, 0.1, 0]}>
        <boxGeometry args={[0.24, 1.5, 0.65]} />
        <meshStandardMaterial color="#122038" metalness={0.8} roughness={0.28} />
      </mesh>
      {/* First articulated arm */}
      <mesh position={[-0.45, 0.55, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[1.25, 0.16, 0.18]} />
        <meshStandardMaterial color="#1b2c49" metalness={0.85} roughness={0.24} />
      </mesh>
      {/* Joint pivot */}
      <mesh position={[0.12, 0.76, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.24, 24]} />
        <meshStandardMaterial color="#087bff" emissive="#087bff" emissiveIntensity={1.1} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Second arm descending */}
      <mesh position={[0.48, 0.35, 0]} rotation={[0, 0, 0.78]}>
        <boxGeometry args={[1.05, 0.13, 0.15]} />
        <meshStandardMaterial color="#1b2c49" metalness={0.85} roughness={0.24} />
      </mesh>
      {/* Tubehead body */}
      <mesh position={[0.76, -0.18, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.72, 0.44, 0.44]} />
        <meshStandardMaterial color="#0f1b30" metalness={0.8} roughness={0.26} />
      </mesh>
      {/* Precision collimator cone */}
      <mesh position={[1.22, -0.26, 0]} rotation={[0, 0, Math.PI / 2 - 0.18]}>
        <cylinderGeometry args={[0.12, 0.15, 0.48, 28]} />
        <meshStandardMaterial color="#182b47" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Glowing tip ring */}
      <mesh ref={coneGlow} position={[1.47, -0.31, 0]} rotation={[0, Math.PI / 2, -0.18]}>
        <torusGeometry args={[0.12, 0.018, 12, 32]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* 3D Model 3: Radiology Imaging Room Suite */
function RadiologyRoomModel({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const tube = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current && !reducedMotion) group.current.rotation.y += dt * 0.2;
    if (tube.current && !reducedMotion) {
      tube.current.position.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.42;
    }
  });

  return (
    <group ref={group} position={[0, -0.25, 0]}>
      {/* Floor slab */}
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[3.2, 0.1, 2.3]} />
        <meshStandardMaterial color="#0b1322" metalness={0.65} roughness={0.35} />
      </mesh>
      {/* Subtle floor grid */}
      <gridHelper args={[3.1, 10, '#087bff', '#14294a']} position={[0, -0.89, 0]} />
      {/* Back glass observation wall */}
      <mesh position={[0, 0.1, -1.08]}>
        <boxGeometry args={[3.15, 2.0, 0.08]} />
        <meshStandardMaterial
          color="#0c1930"
          emissive="#087bff"
          emissiveIntensity={0.08}
          transparent
          opacity={0.5}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>
      {/* Observation window frame */}
      <mesh position={[0, 0.25, -1.02]}>
        <boxGeometry args={[1.65, 0.72, 0.06]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={0.35}
          transparent
          opacity={0.25}
        />
      </mesh>
      {/* Examination Table Pedestal */}
      <mesh position={[0, -0.52, 0.15]}>
        <boxGeometry args={[0.85, 0.76, 0.56]} />
        <meshStandardMaterial color="#122038" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Motorized Table Top */}
      <mesh position={[0, -0.08, 0.15]}>
        <boxGeometry args={[2.15, 0.12, 0.78]} />
        <meshStandardMaterial color="#1a2c48" metalness={0.75} roughness={0.25} />
      </mesh>
      {/* Ceiling Rails */}
      <mesh position={[0, 1.12, 0.15]}>
        <boxGeometry args={[2.6, 0.07, 0.14]} />
        <meshStandardMaterial color="#087bff" emissive="#087bff" emissiveIntensity={1.2} />
      </mesh>
      {/* Overhead Sliding Tube Assembly */}
      <group ref={tube} position={[0, 0.65, 0.15]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.55, 16]} />
          <meshStandardMaterial color="#233759" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[0.42, 0.26, 0.34]} />
          <meshStandardMaterial color="#152540" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <boxGeometry args={[0.26, 0.04, 0.24]} />
          <meshStandardMaterial
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

/* 3D Model 4: Medical Imaging Workflow Precision Plates */
function WorkflowModel({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const beam = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (group.current && !reducedMotion) group.current.rotation.y += dt * 0.24;
    if (beam.current && !reducedMotion) {
      beam.current.position.y = Math.sin(t * 1.35) * 0.72;
    }
  });

  return (
    <group ref={group}>
      {[-0.55, 0, 0.55].map((z, i) => (
        <group key={z} position={[0, (i - 1) * 0.12, z]}>
          <mesh>
            <boxGeometry args={[2.0, 1.3, 0.05]} />
            <meshStandardMaterial
              color={i === 1 ? '#087bff' : '#0f1c33'}
              emissive={i === 1 ? '#087bff' : '#00d9ff'}
              emissiveIntensity={i === 1 ? 0.35 : 0.12}
              transparent
              opacity={i === 1 ? 0.45 : 0.6}
              roughness={0.18}
              metalness={0.7}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[2.04, 1.34, 0.06]} />
            <meshBasicMaterial color="#00d9ff" wireframe transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
      <mesh ref={beam} position={[0, 0, 0.72]}>
        <boxGeometry args={[2.45, 0.035, 0.035]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={2.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export function TechShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const active = TECH_SHOWCASE[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    // Lazy-mount the showcase Canvas only when scrolled near
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { rootMargin: '250px' }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);

    const ctx = gsap.context(() => {
      if (mq.matches) return;
      gsap.from('.tech-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      mq.removeEventListener('change', onChange);
      obs.disconnect();
      ctx.revert();
    };
  }, []);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + TECH_SHOWCASE.length) % TECH_SHOWCASE.length);
  const next = () => setActiveIndex((i) => (i + 1) % TECH_SHOWCASE.length);

  return (
    <section
      id="technology"
      ref={sectionRef}
      className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
      aria-labelledby="technology-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="tech-reveal font-mono text-xs uppercase tracking-[0.28em] text-cyanGlow">
              05 / Interactive 3D Showcase
            </p>
            <h2
              id="technology-heading"
              className="tech-reveal mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold uppercase tracking-[-0.02em] text-white"
            >
              Medical Imaging &amp; <span className="text-electric-cyan">Technology</span>
            </h2>
            <p className="tech-reveal mt-4 text-base text-slate-300">
              Explore interactive 3D visualizations representing routine hospital radiology
              equipment and workflow concepts. Drag to rotate the model.
            </p>
          </div>

          <div className="tech-reveal flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous equipment visualization"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-navy-900/70 text-slate-200 transition hover:border-cyanGlow/60 hover:text-cyanGlow"
            >
              <ArrowLeft size={18} />
            </button>
            <span className="min-w-[54px] text-center font-mono text-xs text-slate-300">
              {active.index} / 0{TECH_SHOWCASE.length}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next equipment visualization"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-navy-900/70 text-slate-200 transition hover:border-cyanGlow/60 hover:text-cyanGlow"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Main Interactive Stage + Selector Rail */}
        <div className="tech-reveal mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 3D Stage */}
          <div className="glass-panel relative overflow-hidden rounded-3xl lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Cube size={18} weight="duotone" className="text-cyanGlow" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-200">
                  {active.title}
                </span>
              </div>
              <span className="rounded-full border border-cyanGlow/30 bg-electric/15 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyanGlow">
                Interactive 3D
              </span>
            </div>

            <div className="relative h-[360px] w-full sm:h-[420px]">
              {/* Subtle radial glow behind 3D model */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(8, 123, 255, 0.22) 0%, rgba(0, 217, 255, 0.06) 36%, transparent 68%)',
                }}
              />

              {inView && (
                <ShowcaseErrorBoundary
                  fallback={
                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                      Interactive 3D preview requires WebGL.
                    </div>
                  }
                >
                  <Canvas
                    dpr={[1, 2]}
                    camera={{ position: [0, 0.8, 4.8], fov: 40 }}
                    gl={{ antialias: true, alpha: true }}
                  >
                    <ambientLight intensity={0.7} color="#c5e0ff" />
                    <directionalLight position={[4, 6, 4]} intensity={2.2} color="#ffffff" />
                    <pointLight position={[-4, 2, 3]} intensity={14} color="#087bff" distance={12} />
                    <pointLight position={[3, -2, 2]} intensity={12} color="#00d9ff" distance={10} />

                    {activeIndex === 0 && <CRXrayModel reducedMotion={reducedMotion} />}
                    {activeIndex === 1 && <DentalXrayModel reducedMotion={reducedMotion} />}
                    {activeIndex === 2 && <RadiologyRoomModel reducedMotion={reducedMotion} />}
                    {activeIndex === 3 && <WorkflowModel reducedMotion={reducedMotion} />}

                    <OrbitControls
                      enableZoom={false}
                      enablePan={false}
                      minPolarAngle={Math.PI / 4}
                      maxPolarAngle={Math.PI / 1.7}
                    />
                  </Canvas>
                </ShowcaseErrorBoundary>
              )}

              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Drag to inspect</span>
                <span className="text-cyanGlow/90">{active.scope}</span>
              </div>
            </div>
          </div>

          {/* 4 Interactive Selector Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {TECH_SHOWCASE.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-cyanGlow/60 bg-gradient-to-r from-electric/20 via-navy-900/80 to-cyanGlow/10 shadow-[0_0_32px_-12px_rgba(0,217,255,0.65)]'
                      : 'border-white/10 bg-navy-900/45 hover:border-cyanGlow/35 hover:bg-navy-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-cyanGlow">{item.index}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {item.scope}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Honest disclosure note */}
        <p className="mt-6 inline-flex items-start gap-2 rounded-xl border border-white/10 bg-navy-900/50 px-4 py-2.5 text-xs text-slate-300">
          <Info size={16} weight="duotone" className="mt-0.5 shrink-0 text-cyanGlow" aria-hidden="true" />
          <span>
            These 3D equipment models are illustrative visual storytelling elements only. They do
            not represent patient scans, ownership of equipment, or responsibilities beyond the
            stated hospital duties.
          </span>
        </p>
      </div>
    </section>
  );
}
