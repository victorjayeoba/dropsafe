"use client";

import Script from "next/script";

declare global {
  interface Window {
    UnicornStudio?: { init: () => Promise<unknown> };
  }
}

export default function UnicornScene({ className }: { className: string }) {
  return (
    <>
      <div
        className={className}
        style={{ filter: "hue-rotate(120deg) saturate(1.2)" }}
        data-us-project-src="/unicorn/scene.json"
      />
      <Script
        src="/unicorn/unicornStudio.umd.js"
        onReady={() => {
          window.UnicornStudio?.init();
        }}
      />
    </>
  );
}
