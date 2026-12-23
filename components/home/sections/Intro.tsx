import Image from "next/image";
import { Fragment } from "react";
import { Marquee } from "../Marquee";
import styles from "../home.module.css";

const marqueeWords = ["Curate", "Create", "Elevate", "Reels that move", "Brands that last"];

export function Intro() {
  return (
    <>
      <div className={styles.brandMarquee} aria-hidden="true">
        <Marquee>
          {marqueeWords.map((word) => (
            <Fragment key={word}>
              <span>{word}</span>
              <Image
                className={styles.brandMarqueeIcon}
                src="/favicon-32x32.png"
                alt=""
                width={32}
                height={32}
                unoptimized
              />
            </Fragment>
          ))}
        </Marquee>
      </div>
      <section className={`${styles.container} ${styles.statement}`} id="introducing" aria-labelledby="home-belief">
        <p className={styles.label} id="home-belief">(01) What we believe</p>
        <p className={styles.statementCopy}>
          Ads aren’t a strategy. Posting daily isn’t a plan. Views don’t pay bills.{" "}
          <span className={styles.underlined}>
            <span className={styles.italic}>Loyal people do.</span>
            <svg aria-hidden="true" viewBox="0 0 300 24" preserveAspectRatio="none">
              <path d="M4 16 C 60 4, 120 22, 180 10 S 270 6, 296 14" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </span>{" "}
          We build brands people <span className={`${styles.italic} ${styles.coral}`}>come back to.</span>
        </p>
      </section>
    </>
  );
}
