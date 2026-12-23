import Link from "next/link";
import { studio } from "../../studio/data";
import { Marquee } from "../Marquee";
import styles from "../home.module.css";

const whatsapp = `https://wa.me/${studio.phoneHref.replace(/^\+/, "")}`;

export function Contact() {
  return (
    <footer className={styles.contact} id="talk" role="contentinfo">
      <p className={styles.label}>(06) Ready when you are</p>
      <div className={styles.contactMarquee} aria-hidden="true">
        <Marquee>
          <span>Let’s talk</span>
          <span className={`${styles.italic} ${styles.coral}`}>—</span>
          <span className={styles.outline}>Let’s talk</span>
          <span className={`${styles.italic} ${styles.coral}`}>—</span>
        </Marquee>
      </div>
      <div className={`${styles.container} ${styles.contactDetails}`}>
        <Link href="/contact" className={styles.contactCta}>Start a<br />project ↗</Link>
        <div className={styles.contactLinks}>
          <div>
            <p className={styles.label}>Say hi</p>
            <p className={styles.contactInfo}>
              <a href={`tel:${studio.phoneHref}`}>{studio.phone}</a><br />
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp anytime</a>
            </p>
          </div>
          <div>
            <p className={styles.label}>Visit</p>
            <p className={styles.contactInfo}>A-808, PNTC, Satellite<br />Ahmedabad 380015</p>
          </div>
          <div>
            <p className={styles.label}>Follow</p>
            <p className={styles.contactInfo}>
              <a href={studio.instagram} target="_blank" rel="noopener noreferrer">
                Instagram<br />@eleviastudio_
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className={styles.footerLine}>
        <span>© 2026 Elevia Studio</span>
        <span className={styles.italic}>From curation to elevation</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
