import Image from "next/image";
import styles from "../home.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={styles.heroArt}>
        <div className={styles.sandArch}>
          <div className={styles.archOutline}>
            <Image
              src="/poster-01.jpeg"
              alt="Millet brand identity and packaging design"
              fill
              sizes="(max-width: 767px) 192px, (max-width: 1320px) 298px, 362px"
            />
          </div>
        </div>
        <div className={styles.coralArch}>
          <p className={styles.archMessage}>
            Good stories<br />
            deserve great<br />
            <span className={styles.italic}>storytelling.</span>
          </p>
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
