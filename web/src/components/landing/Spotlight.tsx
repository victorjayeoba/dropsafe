"use client";

import type { ComponentProps, MouseEvent } from "react";

export default function Spotlight(props: ComponentProps<"div">) {
  function track(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mouse-x",
      `${e.clientX - rect.left}px`,
    );
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return <div {...props} onMouseMove={track} />;
}
