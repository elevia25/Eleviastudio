// components/WorkShowcase.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const PROJECTS = [
  { title: "NeoVibe", category: "Brand Evolution", color: "#2E2528" },
  { title: "Quantum", category: "Immersive Campaign", color: "#1C2321" },
  { title: "Aetheria", category: "Visual Identity", color: "#3C1518" },
];

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = gsap.fromTo(
      sectionRef.current,
      { x: 0 },
      {
        x: "-200vw",
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: "+=2000 top",
        },
      },
    );
    return () => pin.scrollTrigger?.kill();
  }, []);

  return (
    <div ref={triggerRef} className="overflow-hidden">
      <div
        ref={sectionRef}
        className="h-screen w-[300vw] flex flex-row relative bg-black"
      >
        {PROJECTS.map((proj, idx) => (
          <section
            key={idx}
            className="w-screen h-full flex items-center justify-center relative p-12 transition-all duration-700"
            style={{ backgroundColor: proj.color }}
          >
            <div className="absolute top-12 left-12 text-zinc-500 font-mono text-sm uppercase">
              Selected Impact // 0{idx + 1}
            </div>
            <div className="text-center group cursor-pointer">
              <h2 className="text-[10vw] font-bold uppercase text-white tracking-tighter leading-none transition-transform duration-500 group-hover:scale-105">
                {proj.title}
              </h2>
              <p className="text-sm tracking-widest uppercase font-mono text-zinc-400 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {proj.category} — View Project
              </p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
