"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Tactile finish sample card: tracks the pointer to cast a realistic
 * metallic/gloss specular highlight as if tilting a printed sample in hand.
 */
export function FoilCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  function onMove(event: MouseEvent<HTMLElement>) {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    setPos({
      x: px * 100,
      y: py * 100,
      rx: (0.5 - py) * 5,
      ry: (px - 0.5) * 6,
      active: true,
    });
  }

  function onLeave() {
    setPos((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  }

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(800px) rotateX(${pos.rx}deg) rotateY(${pos.ry}deg) translateY(${pos.active ? "-6px" : "0px"})`,
      }}
      className={cn(
        "group relative flex w-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs transition-[box-shadow,border-color,transform] duration-300 ease-out hover:border-brand-coral/50 hover:shadow-xl hover:shadow-brand-teal/10 motion-reduce:transform-none",
        className,
      )}
    >
      {children}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(280px circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.42), rgba(245,138,133,0.16) 45%, transparent 72%)`,
          opacity: pos.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
    </article>
  );
}
