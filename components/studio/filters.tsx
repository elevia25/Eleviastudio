"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import ProjectRail from "./project-rail";

export default function Filters({ items, label }: {
  items: { category: string; key: string; card: ReactNode }[];
  label: string;
}) {
  const [active, setActive] = useState("");
  const categories = [...new Set(items.map((item) => item.category))];
  const isProjects = label === "Filter projects";
  const visibleItems = items.filter((item) => !active || item.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label={label} data-reveal="fade">
        {["", ...categories].map((category) => (
          <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)}>
            {category || "All " + (isProjects ? "Work" : "Insights")}
          </button>
        ))}
      </div>
      {isProjects ? (
        <ProjectRail key={active} items={visibleItems} />
      ) : (
        <div className="article-grid" data-reveal-group>
          {visibleItems.map((item) => <div key={item.key}>{item.card}</div>)}
        </div>
      )}
      {!items.length && <p>More content is being prepared.</p>}
    </>
  );
}
