import { Component, type ErrorInfo, type MutableRefObject, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to CSS backdrop if WebGL fails
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

interface SceneProps {
  pointer: MutableRefObject<{ x: number; y: number }>;
  scrollProgress: MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

function CollimatorRings({ reducedMotion, isMobile }: { reducedMotion: boolean; isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 0 : 1;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.08 * speed;
      outerRingRef.current.rotation.x = Math.sin(t * 0.25) * 0.12 * speed + 0.38;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z -= dt * 0.13 * speed;
      midRingRef.current.rotation.y = Math.cos(t * 0.22) * 0.22 * speed;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.16 * speed;
      innerRingRef.current.rotation.y += dt * 0.09 * speed;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.18 * speed;
      coreRef.current.rotation.x += dt * 0.07 * speed;
    }
  });

  const segments = isMobile ? 48 : 96;

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 2.35, isMobile ? 0.8 : 0.15, -2.8]} scale={isMobile ? 0.72 : 1}>
      {/* Outer precision collimator ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.55, 0.018, 12, segments]} />
        <meshStandardMaterial
          color="#087bff"
          emissive="#087bff"
          emissiveIntensity={1.6}
          roughness={0.25}
          metalness={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Secondary segmented dashed feel via thin torus */}
      <mesh ref={midRingRef} rotation={[0.5, 0.2, 0]}>
        <torusGeometry args={[1.95, 0.012, 10, segments]} />
        <meshStandardMaterial
          color="#00d9ff"
          emissive="#00d9ff"
          emissiveIntensity={1.4}
          roughness={0.2}
          metalness={0.9}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Inner rotating ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.38, 0.022, 12, 64]} />
        <meshStandardMaterial
          color="#4ab5ff"
          emissive="#087bff"
          emissiveIntensity={1.1}
          metalness={0.9}
          roughness={0.2}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Central abstract geometric crystal lattice */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshBasicMaterial color="#00d9ff" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function ScanningPlane({ reducedMotion }: { reducedMotion: boolean }) {
  const lineRef = useRef<THREE.Mesh>(null);
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (lineRef.current && !reducedMotion) {
      lineRef.current.position.y = Math.sin(t * 0.48) * 3.1;
    }
    if (gridRef.current && !reducedMotion) {
      gridRef.current.rotation.z = Math.sin(t * 0.14) * 0.04;
    }
  });

  return (
    <group ref={gridRef} position={[0, 0, -4.6]}>
      {/* Sweeping cyan scan bar */}
      <mesh ref={lineRef} position={[0, 0, 0.15]}>
        <planeGeometry args={[18, 0.045]} />
        <meshBasicMaterial color="#00d9ff" transparent opacity={0.42} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Soft translucent horizontal scan band */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2.25, 0, 0]}>
        <ringGeometry args={[2.2, 6.2, 48]} />
        <meshBasicMaterial
          color="#087bff"
          transparent
          opacity={0.045}
          side={THREE.DoubleSide}
          wireframe
        />
      </mesh>
    </group>
  );
}

function FloatingParticles({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const count = isMobile ? 220 : 520;
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cBlue = new THREE.Color('#087bff');
    const cCyan = new THREE.Color('#00d9ff');
    const cWhite = new THREE.Color('#cde7ff');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 18;
      positions[i3 + 1] = (Math.random() - 0.5) * 12;
      positions[i3 + 2] = (Math.random() - 0.5) * 10 - 2.5;

      const pick = Math.random();
      const chosen = pick < 0.45 ? cBlue : pick < 0.8 ? cCyan : cWhite;
      colors[i3] = chosen.r;
      colors[i3 + 1] = chosen.g;
      colors[i3 + 2] = chosen.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: isMobile ? 0.045 : 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    return { geometry: geo, material: mat };
  }, [count, isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.018;
    pointsRef.current.rotation.x += dt * 0.008;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function FloatingPanels({ reducedMotion, isMobile }: { reducedMotion: boolean; isMobile: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const edgesGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(2.12, 2.72, 0.05);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      edgesGeo.dispose();
    };
  }, [edgesGeo]);

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = -0.3 + Math.sin(t * 0.55) * 0.2;
    ref.current.rotation.y = Math.cos(t * 0.3) * 0.16;
  });

  if (isMobile) return null;

  return (
    <group ref={ref} position={[-3.8, -0.4, -4.1]} rotation={[0.2, 0.48, -0.08]}>
      {/* Abstract geometric imaging plate frame */}
      <mesh>
        <boxGeometry args={[2.1, 2.7, 0.04]} />
        <meshStandardMaterial
          color="#0a1628"
          emissive="#087bff"
          emissiveIntensity={0.14}
          transparent
          opacity={0.34}
          roughness={0.2}
          metalness={0.7}
        />
      </mesh>
      <lineSegments position={[0, 0, 0.03]} geometry={edgesGeo}>
        <lineBasicMaterial color="#00d9ff" transparent opacity={0.28} />
      </lineSegments>
    </group>
  );
}

function CameraRig({ pointer, scrollProgress, reducedMotion }: Omit<SceneProps, 'isMobile'>) {
  const { camera } = useThree();

  useFrame((_state, delta) => {
    const ease = reducedMotion ? 1 : Math.min(delta * 2.8, 1);
    const targetX = pointer.current.x * 0.55;
    const targetY = pointer.current.y * 0.35 - scrollProgress.current * 1.1;
    const targetZ = 6.2 - scrollProgress.current * 0.7;

    camera.position.x += (targetX - camera.position.x) * ease;
    camera.position.y += (targetY - camera.position.y) * ease;
    camera.position.z += (targetZ - camera.position.z) * ease;
    camera.lookAt(0, -scrollProgress.current * 0.45, -2.5);
  });

  return null;
}

function MedicalScene(props: SceneProps) {
  return (
    <>
      <color attach="background" args={['#05070B']} />
      <fog attach="fog" args={['#05070B', 6, 16]} />
      <ambientLight intensity={0.4} color="#8ab9ff" />
      <pointLight position={[5, 4, 4]} intensity={22} color="#087bff" distance={16} />
      <pointLight position={[-4, -2, 2]} intensity={14} color="#00d9ff" distance={14} />

      <CollimatorRings reducedMotion={props.reducedMotion} isMobile={props.isMobile} />
      <ScanningPlane reducedMotion={props.reducedMotion} />
      <FloatingParticles isMobile={props.isMobile} reducedMotion={props.reducedMotion} />
      <FloatingPanels reducedMotion={props.reducedMotion} isMobile={props.isMobile} />
      <CameraRig
        pointer={props.pointer}
        scrollProgress={props.scrollProgress}
        reducedMotion={props.reducedMotion}
      />
    </>
  );
}

export function MedicalCanvas() {
  const pointer = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 768px)');
    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mqMotion.addEventListener('change', onMotion);
    mqMobile.addEventListener('change', onMobile);

    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress.current = window.scrollY / max;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqMobile.removeEventListener('change', onMobile);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Layered cinematic CSS lighting under/behind WebGL */}
      <div className="absolute inset-0 bg-[#05070B]" />
      <div className="absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-electric/15 blur-[130px]" />
      <div className="absolute top-[38%] -left-44 h-[560px] w-[560px] rounded-full bg-cyanGlow/10 blur-[140px]" />
      <div className="absolute bottom-[-160px] right-[18%] h-[520px] w-[520px] rounded-full bg-electric/12 blur-[140px]" />

      {/* Single persistent WebGL renderer */}
      {mounted && (
        <CanvasErrorBoundary>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 6.2], fov: 45, near: 0.1, far: 40 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
          >
            <MedicalScene
              pointer={pointer}
              scrollProgress={scrollProgress}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />
          </Canvas>
        </CanvasErrorBoundary>
      )}

      {/* Subtle architectural grid & fine grain */}
      <div className="absolute inset-0 med-grid opacity-60" />
      <div className="absolute inset-0 noise-overlay" />
      {/* Vignette for clean text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 32%, rgba(5, 7, 11, 0.72) 100%)',
        }}
      />
    </div>
  );
}
