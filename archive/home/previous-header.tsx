import Link from "next/link";
import { nav } from "../../components/studio/data";
import { Button } from "../../components/studio/shared";

export function Header() {
  return (
    <header className="studio-nav">
      <div className="studio-wrap nav-inner">
        <Link href="/" aria-label="Elevia Studio home">
          <img
            className="brand-logo"
            src=" /elevia_logo.png"
            alt="Elevia Studio"
          />
        </Link>
        <nav aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="desktop-cta">
          <Button href="/contact">Let’s Talk</Button>
        </div>
        <details className="mobile-nav">
          <summary>
            Menu <span aria-hidden="true">☰</span>
          </summary>
          <nav aria-label="Mobile navigation">
            {nav.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
