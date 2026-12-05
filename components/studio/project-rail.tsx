"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

type RailItem = { key: string; card: ReactNode };

export default function ProjectRail({ items }: { items: RailItem[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const railId = useId();
  const [canScroll, setCanScroll] = useState({ previous: false, next: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const updateControls = () => {
      const previous = rail.scrollLeft > 2;
      const next = rail.scrollLeft < rail.scrollWidth - rail.clientWidth - 2;
      setCanScroll((current) =>
        current.previous === previous && current.next === next
          ? current
          : { previous, next },
      );
    };
    const frame = requestAnimationFrame(updateControls);
    const resizeObserver = new ResizeObserver(updateControls);
    resizeObserver.observe(rail);
    rail.addEventListener("scroll", updateControls, { passive: true });

    // Keep native horizontal trackpad gestures; map a mouse wheel to the row.
    // At either end, leave the wheel free to continue scrolling the page.
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1);
      const maximum = rail.scrollWidth - rail.clientWidth;
      if ((delta > 0 && rail.scrollLeft < maximum - 2) || (delta < 0 && rail.scrollLeft > 2)) {
        event.preventDefault();
        rail.scrollLeft += delta;
      }
    };
    rail.addEventListener("wheel", onWheel, { passive: false });

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let entranceObserver: IntersectionObserver | undefined;
    const configureEntrances = () => {
      entranceObserver?.disconnect();
      delete rail.dataset.animated;
      if (motionPreference.matches || !("IntersectionObserver" in window)) return;

      entranceObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting || entry.intersectionRatio < 0.12) return;
            (entry.target as HTMLElement).dataset.visible = "true";
            entranceObserver?.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -64px 0px" },
      );
      rail.dataset.animated = "true";
      rail.querySelectorAll<HTMLElement>(".project-rail-item").forEach((item) => {
        entranceObserver?.observe(item);
      });
    };
    configureEntrances();
    motionPreference.addEventListener("change", configureEntrances);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      entranceObserver?.disconnect();
      delete rail.dataset.animated;
      motionPreference.removeEventListener("change", configureEntrances);
      rail.removeEventListener("scroll", updateControls);
      rail.removeEventListener("wheel", onWheel);
    };
  }, [items]);

  const scrollToProject = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>(".project-rail-item");
    const nextCard = card?.nextElementSibling as HTMLElement | null;
    const step = card ? nextCard ? nextCard.offsetLeft - card.offsetLeft : card.offsetWidth : rail.clientWidth;
    rail.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToProject(event.key === "ArrowRight" ? 1 : -1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      event.currentTarget.scrollTo({ left: event.key === "Home" ? 0 : event.currentTarget.scrollWidth });
    }
  };

  return (
    <div className="project-carousel">
      <div className="project-rail-toolbar" data-reveal="up">
        <span className="project-rail-count">
          {String(items.length).padStart(2, "0")} {items.length === 1 ? "project" : "projects"}
        </span>
        <div className="project-rail-navigation">
          {items.length > 1 && <span className="project-rail-hint">Scroll to explore <span aria-hidden="true">→</span></span>}
          <button type="button" aria-label="Previous projects" aria-controls={railId} disabled={!canScroll.previous} onClick={() => scrollToProject(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="Next projects" aria-controls={railId} disabled={!canScroll.next} onClick={() => scrollToProject(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div
        className="project-rail"
        id={railId}
        ref={railRef}
        role="region"
        aria-label="Projects, scroll horizontally"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocusCapture={(event) => {
          const item = (event.target as HTMLElement).closest<HTMLElement>(".project-rail-item");
          if (item) {
            item.style.transition = "none";
            item.dataset.visible = "true";
          }
        }}
      >
        <div className="project-rail-list" role="list">
          {items.map((item) => (
            <div className="project-rail-item" role="listitem" key={item.key}>
              {item.card}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
