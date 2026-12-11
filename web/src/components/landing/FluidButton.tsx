"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

type Props = {
  href: string;
  className: string;
  children: ReactNode;
  "aria-label"?: string;
};

export default function FluidButton({ children, ...props }: Props) {
  const layer = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 50, y: 50, hovered: false });

  useEffect(() => {
    let time = 0;
    let x = 50;
    let y = 50;
    let frame = 0;

    function animate() {
      time += 0.015;
      const orb1 = `${50 + Math.sin(time) * 35}% ${50 + Math.cos(time * 0.7) * 25}%`;
      const orb2 = `${50 + Math.cos(time * 1.1) * 45}% ${50 + Math.sin(time * 0.4) * 30}%`;
      let bg = `radial-gradient(circle at ${orb1}, rgba(251, 146, 60, 0.25) 0%, transparent 65%), radial-gradient(circle at ${orb2}, rgba(249,115,22, 0.15) 0%, transparent 70%)`;

      const m = mouse.current;
      x = lerp(x, m.hovered ? m.x : 50, m.hovered ? 0.1 : 0.05);
      y = lerp(y, m.hovered ? m.y : 50, m.hovered ? 0.1 : 0.05);
      if (m.hovered) {
        bg = `radial-gradient(circle at ${x}% ${y}%, rgba(233, 213, 255, 0.35) 0%, transparent 45%), ${bg}`;
      }

      layer.current!.style.background = bg;
      frame = requestAnimationFrame(animate);
    }

    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  function track(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current = {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      hovered: true,
    };
  }

  return (
    <a
      {...props}
      onMouseMove={track}
      onMouseLeave={() => (mouse.current.hovered = false)}
    >
      <div
        ref={layer}
        className="absolute inset-0 mix-blend-screen opacity-80 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(249,115,22, 0.15) 0%, transparent 50%)",
        }}
      />
      {children}
    </a>
  );
}
