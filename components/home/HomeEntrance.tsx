"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import styles from "./home.module.css";

// Cover the hero before hydration. Release the cover if the client never takes over.
const prepareIntro = `
(() => {
  const home = document.currentScript?.parentElement;
  if (!home) return;
  home.dataset.homeIntro = "pending";
  setTimeout(() => {
    if (home.dataset.homeIntro === "pending") delete home.dataset.homeIntro;
  }, 4000);
})();
`;

export function HomeEntrance({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<"playing" | "revealing">();
  const finish = useCallback(() => {
    // Refreshing can restore a position below the hero. Keep explicit section links.
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
    setPhase("revealing");
  }, []);

  useLayoutEffect(() => {
    setPhase("playing");
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (phase !== "playing" || !dialog || !video) return;

    dialog.showModal();

    let active = true;
    let watchdog: number;
    const revealIfPlaying = () => {
      if (active) finish();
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
  }, [finish, phase]);

  return (
    <div className={styles.home} data-home-intro={phase} suppressHydrationWarning>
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
