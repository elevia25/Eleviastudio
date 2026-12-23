"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../../../lib/gsap";

type Props = {
  className?: string;
  /** Seconds for one full up-and-down cycle. */
  duration: number;
  delay?: number;
};

/** Decorative shape that drifts 18px up and back, forever. */
export function Float({ className, duration, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.to(ref.current, {
        y: -18,
        duration: duration / 2,
        delay,
        ease: "cssInOut",
        repeat: -1,
        yoyo: true,
      });
    });
  });

  return <div ref={ref} aria-hidden="true" className={className} />;
}
