"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Enhance explicitly chosen content; the HTML remains visible without motion. */
export default function SiteMotion() {
  const pathname = usePathname();
  const revealedRef = useRef(new WeakSet<HTMLElement>());

  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const root = document.querySelector(".studio-site");
    if (!root) return;

    const revealed = revealedRef.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, Animation>();
    let observer: IntersectionObserver | undefined;

    const finishAnimations = () => {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    const reveal = (element: HTMLElement) => {
      observer?.unobserve(element);
      if (revealed.has(element)) return;
      revealed.add(element);

      // Never interrupt keyboard interaction, reading an anchor target, or a
      // background tab. A preference change also restores the final state.
      if (
        preference.matches || document.hidden ||
        element.contains(document.activeElement) ||
        element.closest(":target") || element.querySelector(":target")
      ) return;

      const mode = element.dataset.reveal;
      const isImage = mode === "image";
      const isFade = mode === "fade";
      const distance = window.matchMedia("(max-width: 680px)").matches ? 10 : 18;
      const group = element.closest("[data-reveal-group]");
      const siblings = group
        ? [...group.querySelectorAll<HTMLElement>("[data-reveal]")]
        : [];
      const index = Math.max(0, siblings.indexOf(element));
      // A short lead between neighbours suggests order without delaying access.
      const delay = Math.min(index % 3, 2) * 65;
      const from: Keyframe = { opacity: isFade || isImage ? 0.55 : 0.35 };
      const to: Keyframe = { opacity: 1 };
      if (isImage) {
        from.scale = "0.985";
        to.scale = "1";
      } else if (!isFade) {
        from.translate = `0 ${distance}px`;
        to.translate = "0 0";
      }

      // Individual translate/scale preserve existing image rotations and hover
      // transforms. No layout properties or ongoing scroll handlers animate.
      const animation = element.animate([from, to], {
        duration: isFade ? 360 : isImage ? 680 : 560,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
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
        if (!revealed.has(element)) observer?.observe(element);
      });
    };

    const configure = () => {
      observer?.disconnect();
      finishAnimations();
      observer = undefined;
      if (preference.matches) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement);
        });
      }, { rootMargin: "0px 0px -24px 0px", threshold: 0 });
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
          if (node.matches("[data-reveal]")) observer?.unobserve(node);
          node.querySelectorAll("[data-reveal]").forEach((element) => observer?.unobserve(element));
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
      animations.forEach((animation, element) => {
        if (event.target instanceof Node && element.contains(event.target)) {
          animation.cancel();
          animations.delete(element);
        }
      });
    };
    const onVisibilityChange = () => {
      if (document.hidden) finishAnimations();
    };
    root.addEventListener("focusin", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer?.disconnect();
      mutations.disconnect();
      finishAnimations();
      preference.removeEventListener("change", configure);
      root.removeEventListener("focusin", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [pathname]);

  return null;
}
