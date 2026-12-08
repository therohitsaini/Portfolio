'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import type { SkillCategory } from '@/types';

interface SkillSphereProps {
  categories: SkillCategory[];
  /** Category id to spotlight; everything else recedes. */
  active: string | null;
}

const AUTO_SPEED = 0.0022; // radians per frame at rest
const DRAG_SENSITIVITY = 0.006;

/** Evenly distributes n points on a unit sphere. */
function fibonacciSphere(n: number) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
  });
}

/**
 * Draggable typographic globe. Every skill is a real DOM text node projected
 * from a rotating sphere, so type stays crisp and no WebGL context is needed.
 * Decorative: the accessible skill list lives in the index beside it.
 */
export function SkillSphere({ categories, active }: SkillSphereProps) {
  const container = useRef<HTMLDivElement>(null);
  const nodes = useRef<Array<HTMLSpanElement | null>>([]);
  const rotation = useRef({ x: -0.3, y: 0.4 });
  const velocity = useRef({ x: 0, y: AUTO_SPEED });
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const activeRef = useRef(active);
  const paintRef = useRef<() => void>(() => {});
  const inView = useInView(container, { margin: '100px' });
  const reduceMotion = useReducedMotion();

  // Interleave categories so they are mixed across the sphere.
  const items = useMemo(() => {
    const flat = categories.flatMap((c) => c.skills.map((name) => ({ name, category: c.id })));
    // A step coprime with the length visits every item exactly once.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let step = 7;
    while (gcd(step, flat.length) !== 1) step++;
    return flat.map((_, i) => flat[(i * step) % flat.length]);
  }, [categories]);

  const points = useMemo(() => fibonacciSphere(items.length), [items.length]);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    let radius = el.clientWidth / 2 - 52;

    const paint = () => {
      const { x: rx, y: ry } = rotation.current;
      const sinY = Math.sin(ry);
      const cosY = Math.cos(ry);
      const sinX = Math.sin(rx);
      const cosX = Math.cos(rx);

      for (let i = 0; i < points.length; i++) {
        const node = nodes.current[i];
        if (!node) continue;
        const p = points[i];
        const x = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y = p.y * cosX - z1 * sinX;
        const z = p.y * sinX + z1 * cosX;
        const depth = (z + 1) / 2; // 0 = back, 1 = front
        const spotlight = activeRef.current;
        const isActive = spotlight !== null && items[i].category === spotlight;
        const dimmed = spotlight !== null && !isActive;

        node.style.transform = `translate(-50%, -50%) translate3d(${(x * radius).toFixed(1)}px, ${(y * radius).toFixed(1)}px, 0) scale(${(0.55 + depth * 0.6).toFixed(3)})`;
        node.style.opacity = ((0.12 + depth * 0.88) * (dimmed ? 0.25 : 1)).toFixed(3);
        node.style.zIndex = String(Math.round(depth * 100));
        node.style.color = isActive ? '#9C4F2E' : '';
      }
    };
    paintRef.current = paint;

    const resize = new ResizeObserver(() => {
      radius = el.clientWidth / 2 - 52;
      paint();
    });
    resize.observe(el);
    paint();

    if (!inView || reduceMotion) return () => resize.disconnect();

    let frame = 0;
    const tick = () => {
      if (!drag.current) {
        // Ease any fling back toward the idle drift.
        velocity.current.x *= 0.95;
        velocity.current.y += (AUTO_SPEED - velocity.current.y) * 0.03;
        rotation.current.x += velocity.current.x;
        rotation.current.y += velocity.current.y;
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [inView, reduceMotion, points, items]);

  // Repaint when the spotlighted category changes (matters when not animating).
  useEffect(() => {
    activeRef.current = active;
    paintRef.current();
  }, [active]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = (e.clientX - d.x) * DRAG_SENSITIVITY;
    const dy = (e.clientY - d.y) * DRAG_SENSITIVITY;
    rotation.current.y += dx;
    rotation.current.x -= dy;
    velocity.current = { x: -dy, y: dx };
    d.x = e.clientX;
    d.y = e.clientY;
    paintRef.current();
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === e.pointerId) drag.current = null;
  };

  return (
    <div
      ref={container}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      className="relative mx-auto aspect-square w-full max-w-[34rem] cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      {/* Meridian lines suggest the globe without filling it in */}
      <div className="pointer-events-none absolute inset-[7%] rounded-full border border-charcoal/15" />
      <div className="pointer-events-none absolute inset-y-[7%] left-1/2 w-[38%] -translate-x-1/2 rounded-[50%] border border-charcoal/10" />
      <div className="pointer-events-none absolute inset-x-[7%] top-1/2 h-px bg-charcoal/10" />

      {items.map((item, i) => (
        <span
          key={item.name}
          ref={(el) => {
            nodes.current[i] = el;
          }}
          className="absolute left-1/2 top-1/2 whitespace-nowrap font-display text-2xl leading-none text-charcoal opacity-0 will-change-transform sm:text-[1.75rem]"
        >
          {item.name}
        </span>
      ))}

      <p className="eyebrow pointer-events-none absolute inset-x-0 -bottom-3 text-center text-charcoal/50">
        Drag to rotate
      </p>
    </div>
  );
}
