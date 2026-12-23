import Link from "next/link";
import { nav } from "../data";
import styles from "./header.module.css";

export function Header() {
  return (
    <header className={`bold-site-nav ${styles.header}`}>
      <Link href="/" className={styles.wordmark} aria-label="Elevia Studio home">
        elevia <span>studio</span>
      </Link>
      <nav className={styles.links} aria-label="Main navigation">
        {nav.map(([label, href]) => (
          <Link href={href} key={href}>{label}</Link>
        ))}
      </nav>
      <Link href="/contact" className={styles.contact}>Let’s talk ↗</Link>
    </header>
  );
}
