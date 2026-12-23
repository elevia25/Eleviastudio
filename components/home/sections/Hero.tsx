import styles from "../home.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={styles.heroArt} aria-hidden="true">
        <div className={styles.sandArch} />
        <div className={styles.coralArch} />
        <div className={styles.archOutline} />
        <div className={styles.heroBadge}>
          <svg viewBox="0 0 200 200" className={styles.badgeRing}>
            <defs>
              <path id="home-badge-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#home-badge-ring">BRANDING ✳ STRATEGY ✳ CONTENT ✳ GROWTH ✳</textPath>
            </text>
          </svg>
          <svg viewBox="0 0 40 40" className={styles.badgeArrow}>
            <path d="M8 32 L32 8 M14 8 H32 V26" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className={styles.heroCopy}>
        <p className={styles.label}>Creative branding &amp; marketing studio — Ahmedabad</p>
        <h1 id="home-title" className={styles.heroTitle}>
          We make brands<br />
          feel <span className={styles.italic}>inevitable.</span>
        </h1>
      </div>
      <p className={styles.heroWatermark} aria-hidden="true">elevia</p>
    </section>
  );
}
