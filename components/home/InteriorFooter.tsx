"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Home has its own contact footer.
export function InteriorFooter({ children }: { children: ReactNode }) {
  return usePathname() === "/" ? null : children;
}
