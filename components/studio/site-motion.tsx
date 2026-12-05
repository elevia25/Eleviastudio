"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Section entrances with visible pacing and an accessible, static fallback. */
export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const root = document.querySelector(".studio-site");
    if (!root) return;

    const revealed = new WeakSet<HTMLElement>();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, Animation>();
    const pending = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;

    const show = (element: HTMLElement) => {
      delete element.dataset.revealPending;
      pending.delete(element);
    };

    const finishAnimations = () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    const reveal = (element: HTMLElement) => {
      if (document.hidden) return;
      observer?.unobserve(element);
      show(element);
      if (revealed.has(element)) return;
      revealed.add(element);

      // Focused controls stay immediately usable, even during an entrance.
      if (preference.matches || element.contains(document.activeElement)) return;

      const mode = element.dataset.reveal;
      const isImage = mode === "image";
      const isFade = mode === "fade";
      const isReading = mode === "reading";
      const isForm = mode === "form";
      const isMobile = window.matchMedia("(max-width: 680px)").matches;
      const distance = isReading || isForm ? 20 : isMobile ? 30 : 48;
      const group = element.closest("[data-reveal-group]");
      const siblings = group
        ? [...group.querySelectorAll<HTMLElement>("[data-reveal]")]
        : [];
      const index = Math.max(0, siblings.indexOf(element));
      const delay = Math.min(index % 3, 2) * 150;
      const from: Keyframe = { opacity: 0 };
      const to: Keyframe = { opacity: 1 };
      if (isImage) {
        from.scale = "0.94";
        to.scale = "1";
        from.translate = "0 24px";
        to.translate = "0 0";
      } else if (!isFade) {
        from.translate = `0 ${distance}px`;
        to.translate = "0 0";
      }

      // Individual translate/scale preserve existing image rotations and hover
      // transforms. No layout properties or ongoing scroll handlers animate.
      const animation = element.animate([from, to], {
        duration: isFade ? 1100 : isImage ? 1500 : isReading || isForm ? 1150 : 1300,
        delay,
        easing: "cubic-bezier(0.42, 0, 0.58, 1)",
        fill: "backwards",
      });
      animations.set(element, animation);
      animation.onfinish = () => animations.delete(element);
    };

    const register = (node: ParentNode) => {
      const elements = [...node.querySelectorAll<HTMLElement>("[data-reveal]")];
      if (node instanceof HTMLElement && node.matches("[data-reveal]")) elements.unshift(node);
      elements.forEach((element) => {
        // Horizontal project cards already have their own alternating entrances.
        if (element.closest(".project-rail")) return;
        if (revealed.has(element) || pending.has(element) || !observer) return;
        // Do not hide content already passed on a restored scroll position.
        if (element.getBoundingClientRect().bottom <= 0 || element.contains(document.activeElement)) {
          revealed.add(element);
          return;
        }
        pending.add(element);
        element.dataset.revealPending = "true";
        observer.observe(element);
      });
    };

    const configure = () => {
      observer?.disconnect();
      finishAnimations();
      pending.forEach(show);
      observer = undefined;
      if (preference.matches) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.2) reveal(entry.target as HTMLElement);
        });
      }, { threshold: 0.2 });
      register(root);
    };

    configure();
    preference.addEventListener("change", configure);

    // Covers streamed page content and newly mounted filtered results.
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) register(node);
        });
        record.removedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          const removed = [...node.querySelectorAll<HTMLElement>("[data-reveal]")];
          if (node.matches("[data-reveal]")) removed.push(node);
          removed.forEach((element) => {
            observer?.unobserve(element);
            show(element);
          });
          animations.forEach((animation, element) => {
            if (node.contains(element)) {
              animation.cancel();
              animations.delete(element);
            }
          });
        });
      });
    });
    mutations.observe(root, { childList: true, subtree: true });

    const onFocus = (event: FocusEvent) => {
      pending.forEach((element) => {
        if (event.target instanceof Node && element.contains(event.target)) {
          observer?.unobserve(element);
          revealed.add(element);
          show(element);
        }
      });
      animations.forEach((animation, element) => {
        if (event.target instanceof Node && element.contains(event.target)) {
          animation.cancel();
          animations.delete(element);
        }
      });
    };
    const onVisibilityChange = () => {
      if (document.hidden) finishAnimations();
      else configure();
    };
    root.addEventListener("focusin", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer?.disconnect();
      mutations.disconnect();
      finishAnimations();
      pending.forEach(show);
      preference.removeEventListener("change", configure);
      root.removeEventListener("focusin", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [pathname]);

  return null;
}
