"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = { href: string; className?: string; children: ReactNode };

/** Round coral button that grows and tilts on hover. */
export function CircleLink({ href, className = "", children }: Props) {
  const external = href.startsWith("http");
  return (
    <motion.a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      whileHover={{ scale: 1.08, rotate: -8 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className={`flex items-center justify-center rounded-full bg-coral text-center leading-[1.2] font-extrabold text-ink hover:text-ink ${className}`}
    >
      {children}
    </motion.a>
  );
}
