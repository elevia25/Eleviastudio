"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../../lib/gsap";

export function HeroBadge({ className = "" }: { className?: string }) {
  const ring = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.to(ring.current, { rotation: 360, duration: 16, ease: "none", repeat: -1 });
    });
  });

  return (
    <div aria-hidden="true" className={`size-[170px] ${className}`}>
      <div ref={ring} className="size-full">
        <svg viewBox="0 0 200 200" className="size-full">
          <defs>
            <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          {/* textLength keeps all four words on the 490-unit circle */}
          <text className="fill-cream font-sans text-[15px] font-bold">
            <textPath href="#ring" textLength="486" lengthAdjust="spacing">
              BRANDING ✳ STRATEGY ✳ CONTENT ✳ GROWTH ✳
            </textPath>
          </text>
        </svg>
      </div>
      <svg
        viewBox="0 0 40 40"
        className="absolute top-1/2 left-1/2 -mt-[23px] -ml-[23px] w-[46px]"
      >
        <path
          d="M8 32 L32 8 M14 8 H32 V26"
          fill="none"
          className="stroke-coral"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
