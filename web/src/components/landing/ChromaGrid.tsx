"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export default function ChromaGrid({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current!;
    let x = el.offsetWidth / 2;
    let y = el.offsetHeight / 2;
    let frame = 0;
    target.current = { x, y };

    function animate() {
      x += (target.current.x - x) * 0.15;
      y += (target.current.y - y) * 0.15;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  function setFade(opacity: string) {
    ref.current!.querySelector<HTMLElement>(
      "[data-chroma-fade]",
    )!.style.opacity = opacity;
  }

  return (
    <div
      ref={ref}
      className="relative w-full"
      style={{ "--r": "300px", "--x": "50%", "--y": "50%" } as CSSProperties}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        setFade("0");
      }}
      onPointerLeave={() => setFade("1")}
    >
      {children}
    </div>
  );
}
