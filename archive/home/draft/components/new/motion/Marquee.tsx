"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "../../../lib/gsap";

/** Enough repeats to stay filled on ultra-wide screens. */
const COPIES = 4;

type Props = {
  children: ReactNode;
  /** Seconds for one group to travel its own width. */
  duration: number;
  className?: string;
  /** Needs a gap and an equal right padding so the loop has no seam. */
  groupClassName: string;
};

export function Marquee({ children, duration, className = "", groupClassName }: Props) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.to(track.current, {
        xPercent: -100 / COPIES,
        duration,
        ease: "none",
        repeat: -1,
      });
    });
  });

  return (
    <div ref={track} className={`flex w-max whitespace-nowrap ${className}`}>
      {Array.from({ length: COPIES }, (_, i) => (
        <div key={i} className={`flex shrink-0 ${groupClassName}`}>
          {children}
        </div>
      ))}
    </div>
  );
}
