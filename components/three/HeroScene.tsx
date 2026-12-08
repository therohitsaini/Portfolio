'use client';

import { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

/**
 * "The Stack" — a small architectural still life: four matte slabs (one per
 * layer of a product) with a sphere resting on top. Materials are matte and
 * lit softly so it reads as a physical maquette rather than a glowing object.
 */

const PALETTE = {
  charcoal: '#22241F',
  sand: '#D7C8AE',
  sage: '#78816A',
  terracotta: '#C16B45',
  ivory: '#F4F0E8',
};

type PointerRef = React.MutableRefObject<{ x: number; y: number }>;

/** Normalised (-1…1) window pointer position, readable inside the render loop. */
function useWindowPointer(): PointerRef {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return pointer;
}

const SLAB_HEIGHT = 0.34;

const SLABS: Array<{
  size: [number, number];
  color: string;
  /** Resting rotation around Y, in radians. */
  turn: number;
  /** How far the slab swings as the sculpture breathes. */
  swing: number;
}> = [
  { size: [3.3, 2.3], color: PALETTE.charcoal, turn: 0, swing: 0 },
  { size: [2.7, 1.9], color: PALETTE.sand, turn: 0.28, swing: 0.1 },
  { size: [2.1, 1.5], color: PALETTE.sage, turn: -0.22, swing: -0.16 },
  { size: [1.5, 1.1], color: PALETTE.terracotta, turn: 0.5, swing: 0.24 },
];

const STACK_HEIGHT = SLABS.length * SLAB_HEIGHT;
const SPHERE_RADIUS = 0.36;

function Stack({ animate, pointer }: { animate: boolean; pointer: PointerRef }) {
  const group = useRef<THREE.Group>(null);
  const slabs = useRef<Array<THREE.Mesh | null>>([]);
  const sphere = useRef<THREE.Mesh>(null);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    camera.lookAt(0, 0.15, 0);
  }, [camera]);

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const { x, y } = pointer.current;
    const t = animate ? clock.elapsedTime : 0;

    // Whole piece turns slowly and leans toward the pointer.
    const targetY = -0.55 + (animate ? Math.sin(t * 0.25) * 0.18 : 0) + x * 0.45;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2.5, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, y * 0.12, 2.5, delta);

    if (!animate) return;
    // Each slab swings a little on its own, like a hand adjusting a model.
    slabs.current.forEach((mesh, i) => {
      if (mesh) mesh.rotation.y = SLABS[i].turn + Math.sin(t * 0.5 + i * 0.9) * SLABS[i].swing;
    });
    if (sphere.current) {
      sphere.current.position.y = STACK_HEIGHT + SPHERE_RADIUS + (Math.sin(t * 1.1) * 0.5 + 0.5) * 0.14;
    }
  });

  return (
    <group ref={group} position={[0, -0.75, 0]} rotation={[0, -0.55, 0]}>
      {SLABS.map((slab, i) => (
        <mesh
          key={i}
          ref={(el) => {
            slabs.current[i] = el;
          }}
          position={[0, SLAB_HEIGHT / 2 + i * SLAB_HEIGHT, 0]}
          rotation={[0, slab.turn, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[slab.size[0], SLAB_HEIGHT, slab.size[1]]} />
          <meshStandardMaterial color={slab.color} roughness={0.92} metalness={0} />
        </mesh>
      ))}
      <mesh ref={sphere} position={[0.18, STACK_HEIGHT + SPHERE_RADIUS, 0.05]} castShadow>
        <sphereGeometry args={[SPHERE_RADIUS, 48, 48]} />
        <meshStandardMaterial color={PALETTE.ivory} roughness={0.8} metalness={0} />
      </mesh>
      {/* Invisible ground that only catches the shadow. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <shadowMaterial transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

/** Swallows WebGL failures so the layout behind the canvas is unaffected. */
class SceneBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Hero WebGL scene; fills its positioned parent. Rendering pauses whenever the
 * canvas is off screen and collapses to a single static frame when the user
 * prefers reduced motion.
 */
export default function HeroScene() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  const pointer = useWindowPointer();
  const animate = !reduceMotion;

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="absolute inset-0" aria-hidden="true">
      <SceneBoundary>
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 3.1, 7.4], fov: 30 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          frameloop={!visible ? 'never' : animate ? 'always' : 'demand'}
          style={{ pointerEvents: 'none' }}
        >
          <hemisphereLight args={['#fff6e6', '#b9ab92', 1.5]} />
          <directionalLight
            position={[-4, 7, 4]}
            intensity={2.4}
            color="#fff1dc"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-5}
            shadow-radius={6}
            shadow-bias={-0.0004}
          />
          <Stack animate={animate} pointer={pointer} />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
