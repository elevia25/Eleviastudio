"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./home.module.css";

const seenKey = "elevia-home-intro-seen";
const reducedMotion = "(prefers-reduced-motion: reduce)";

// Cover the hero before hydration. Release the cover if the client never takes over.
const prepareIntro = `
(() => {
  const home = document.currentScript.parentElement;
  try {
    if (location.hash || matchMedia(${JSON.stringify(reducedMotion)}).matches ||
        sessionStorage.getItem(${JSON.stringify(seenKey)})) return;
    home.dataset.homeIntro = "pending";
    setTimeout(() => {
      if (home.dataset.homeIntro === "pending") delete home.dataset.homeIntro;
    }, 4000);
  } catch {}
})();
`;

export function HomeEntrance({ children }: { children: ReactNode }) {
  const homeRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const checked = useRef(false);
  const [phase, setPhase] = useState<"playing" | "revealing">();
  const finish = () => setPhase("revealing");

  useLayoutEffect(() => {
    if (checked.current) return;
    checked.current = true;

    try {
      if (!location.hash && !matchMedia(reducedMotion).matches && !sessionStorage.getItem(seenKey)) {
        sessionStorage.setItem(seenKey, "1");
        setPhase("playing");
        return;
      }
    } catch {
      // Keep Home usable if the browser blocks session storage.
    }

    homeRef.current?.removeAttribute("data-home-intro");
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (phase !== "playing" || !dialog || !video) return;

    dialog.showModal();

    let active = true;
    let watchdog: number;
    const revealIfPlaying = () => {
      if (active) setPhase("revealing");
    };
    const waitForProgress = () => {
      window.clearTimeout(watchdog);
      watchdog = window.setTimeout(revealIfPlaying, 8000);
    };

    // Let the clip play for its full duration while it keeps making progress.
    waitForProgress();
    video.addEventListener("timeupdate", waitForProgress);
    video.play().catch(revealIfPlaying);

    return () => {
      active = false;
      window.clearTimeout(watchdog);
      video.removeEventListener("timeupdate", waitForProgress);
      if (dialog.open) dialog.close();
    };
  }, [phase]);

  return (
    <div ref={homeRef} className={styles.home} data-home-intro={phase} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: prepareIntro }} />
      {phase === "playing" && (
        <dialog
          ref={dialogRef}
          className={styles.introLoader}
          aria-label="Elevia Studio intro"
          onCancel={(event) => {
            event.preventDefault();
            finish();
          }}
        >
          <video
            ref={videoRef}
            src="/Elevia.mp4"
            preload="auto"
            muted
            playsInline
            aria-hidden="true"
            onEnded={finish}
            onError={finish}
          />
          <button type="button" className={styles.skipIntro} onClick={finish}>Skip intro</button>
        </dialog>
      )}
      {children}
    </div>
  );
}
