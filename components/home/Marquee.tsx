import type { ReactNode } from "react";
import styles from "./home.module.css";

export function Marquee({ children }: { children: ReactNode }) {
  // Equal groups and a trailing gap make the loop continuous.
  return (
    <div className={styles.marqueeTrack}>
      <div className={styles.marqueeGroup}>{children}</div>
      <div className={styles.marqueeGroup}>{children}</div>
    </div>
  );
}
