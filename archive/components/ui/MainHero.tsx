// components/Hero.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Kinetic Reveal Timeline
      const tl = gsap.timeline();

      tl.fromTo(
        ".char",
        { y: "100%", rotate: 5 },
        {
          y: "0%",
          rotate: 0,
          duration: 1.4,
          stagger: 0.03,
          ease: "power4.out",
        },
      ).fromTo(
        ".hero-sub",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.8",
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex flex-col justify-between p-8 bg-[#0a0a0a] text-[#f5f5f5] overflow-hidden select-none"
    >
      {/* Structural Minimal Grid */}
      <div className="absolute inset-0 grid grid-cols-4 pointer-events-none opacity-5">
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
        <div className="border-r border-white h-full" />
      </div>

      <nav className="w-full flex justify-between items-center z-10 font-medium tracking-widest uppercase text-xs mix-blend-difference">
        <span>Elevia Studio ©2026</span>
        <span>Marketing & Branding Agency</span>
      </nav>

      <div className="my-auto z-10">
        <h1
          ref={titleRef}
          className="text-[12vw] font-black uppercase tracking-tighter leading-[0.85] flex flex-wrap"
        >
          {/* Text wrapped in structural masks to prevent rendering overflow jumps */}
          <span className="inline-block overflow-hidden h-[12vw]">
            <span className="inline-block char">E</span>
            <span className="inline-block char">L</span>
            <span className="inline-block char">E</span>
            <span className="inline-block char">V</span>
            <span className="inline-block char">I</span>
            <span className="inline-block char">A</span>
          </span>
        </h1>
        <p className="hero-sub text-xl md:text-2xl font-light tracking-wide max-w-xl mt-6 font-mono text-zinc-400">
          Shaping avant-garde digital ecosystems through disruptive branding and
          strategic design positioning.
        </p>
      </div>

      <div className="w-full flex justify-between items-end z-10 text-xs uppercase tracking-widest font-mono text-zinc-500">
        <span>Scroll to Explore</span>
        <span>[ 01 // 03 ]</span>
      </div>
    </section>
  );
}
