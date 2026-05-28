"use client";

import type { CSSProperties, ReactNode } from "react";

type MarqueeRowProps = {
  children: ReactNode[];
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export function MarqueeRow({ children, duration = 42, reverse = false, className = "" }: MarqueeRowProps) {
  const items = [...children, ...children];
  const style = {
    "--duration": `${duration}s`,
    animationDirection: reverse ? "reverse" : "normal",
  } as CSSProperties;

  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track gap-3 py-1" style={style}>
        {items.map((child, index) => (
          <div key={index} className="shrink-0">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
