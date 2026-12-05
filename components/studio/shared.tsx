import Link from "next/link";
import type { ReactNode } from "react";
import ProjectRail from "./project-rail";
import {
  articles,
  nav,
  projects,
  services,
  stages,
  studio,
  readingTime,
  type Project,
  type Article,
} from "./data";
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" /> {children}
    </p>
  );
}
export function Button({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      className={"studio-button" + (light ? " gold-button" : "")}
      href={href}
    >
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children} <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="section-intro" data-reveal="up">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <section className="page-hero dark">
      <div
        className={"studio-wrap page-hero-inner" + (image ? " with-image" : "")}
      >
        <div data-reveal="up">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {image && <img src={image} alt="Elevia Studio creative work" data-reveal="image" />}
      </div>
    </section>
  );
}
export function Cta({
  title = "Something good could start here.",
  description = "Have a business to build, a story to tell or an idea waiting to take shape? We’d love to hear about it.",
  label = "Let’s Talk",
}: {
  title?: string;
  description?: string;
  label?: string;
}) {
  return (
    <section className="dark cta-section">
      <div className="studio-wrap cta-inner" data-reveal="up">
        <div>
          <Eyebrow>Ready when you are</Eyebrow>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Button href="/contact" light>
          {label}
        </Button>
      </div>
    </section>
  );
}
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
export function ContactLinks() {
  return (
    <address className="contact-links">
      <a href={"mailto:" + studio.email}>{studio.email}</a>
      <a href={"tel:" + studio.phoneHref}>{studio.phone}</a>
      <p>{studio.address}</p>
      <a href={studio.instagram} target="_blank" rel="noreferrer">
        Instagram ↗
      </a>
      {studio.linkedin && (
        <a href={studio.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      )}
    </address>
  );
}
export function Footer() {
  return (
    <footer className="studio-footer dark">
      <div className="studio-wrap">
        <div className="footer-grid" data-reveal="fade">
          <div>
            <Link href="/">
              <img
                className="footer-logo"
                src=" /elevia_studio_logo.png"
                alt="Elevia Studio"
              />
            </Link>
            <h3>{studio.tagline}</h3>
            <p>
              A 360° creative branding and marketing agency bringing strategy,
              storytelling and content together.
            </p>
          </div>
          <div>
            <h3 className="footer-label">Explore</h3>
            {nav.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3 className="footer-label">Services</h3>
            {services.map((s) => (
              <Link key={s.slug} href={"/services#" + s.slug}>
                {s.name}
              </Link>
            ))}
          </div>
          <div>
            <h3 className="footer-label">Get in touch</h3>
            <ContactLinks />
          </div>
        </div>
        <div className="footer-bottom" data-reveal="fade">
          <span>
            © {new Date().getFullYear()} Elevia Studio. All rights reserved.
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
export function Approach() {
  return (
    <section className="dark studio-section">
      <div className="studio-wrap">
        <SectionHeading
          eyebrow="How we see the bigger picture"
          title={
            <>
              Many moving parts.<br />
              One creative direction.
            </>
          }
          description="Building a brand takes more than one good idea. It takes a clear direction, consistent communication and creativity that brings everything together."
        />
        <div className="stage-grid" data-reveal-group>
          {stages.map(([name, sub, body], i) => (
            <article key={name} data-reveal="up">
              <span className="stage-number">0{i + 1}</span>
              <h3>{name}</h3>
              <strong>{sub}</strong>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <p className="approach-end" data-reveal="fade">
          From Curation to Elevation. That’s the way we see it.
        </p>
      </div>
    </section>
  );
}
export function ProjectVisual({ project: p, reveal = false }: { project: Project; reveal?: boolean }) {
  return (
    <div
      className={
        "project-visual " + (p.image?.endsWith(".webp") ? "photo" : "")
      }
      style={{ background: p.background, color: p.foreground }}
      data-reveal={reveal ? "image" : undefined}
    >
      <span className="project-code">{p.industry}</span>
      {p.image ? (
        <img
          loading="lazy"
          src={p.image}
          alt={
            p.name + (p.image.endsWith(".svg") ? " logo" : " project visual")
          }
        />
      ) : (
        <div className="word-art">
          {p.name}
          <small>{p.industry}</small>
        </div>
      )}
      <span className="project-theme">{p.theme}</span>
    </div>
  );
}
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="project-card">
      <Link className="project-link" href={p.url || "#"}>
        <ProjectVisual project={p} />
        <div className="project-info">
          <div>
            <p className="mini-label">{p.industry}</p>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <small>{p.services.join(" · ")}</small>
          </div>
          {p?.url && <span className="round-link" aria-hidden="true">
            ↗
          </span>}
        </div>
        {p?.url &&<span className="card-link">View project →</span>}
      </Link>
    </article>
  );
}
export function ArticleCard({ article: a }: { article: Article }) {
  return (
    <article className="article-card" data-reveal="up">
      <Link href={"/insights/" + a.slug}>
        <div className="article-cover">
          <img
            loading="lazy"
            src={a.image}
            alt="Creative materials from the Elevia Studio portfolio"
          />
        </div>
        <p className="mini-label">
          {a.category} · {readingTime(a)} min read
        </p>
        <h3>{a.title}</h3>
        <p>{a.summary}</p>
        <small>
          <time dateTime={a.date}>
            {new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
              timeZone: "UTC",
            }).format(new Date(a.date))}
          </time>
        </small>
        <span className="card-link">Read article →</span>
      </Link>
    </article>
  );
}
export function Breadcrumb({
  section,
  href,
  title,
}: {
  section: string;
  href: string;
  title: string;
}) {
  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href={href}>{section}</Link>
        <span>/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.theeleviastudio.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: section,
              item: "https://www.theeleviastudio.com" + href,
            },
            { "@type": "ListItem", position: 3, name: title },
          ],
        }}
      />
    </>
  );
}
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function ProjectGrid() {
  return (
    <ProjectRail
      items={projects.map((p) => ({
        key: p.slug,
        card: <ProjectCard project={p} />,
      }))}
    />
  );
}
export function ArticleGrid() {
  return (
    <div className="article-grid" data-reveal-group>
      {articles.slice(0, 3).map((a) => (
        <ArticleCard key={a.slug} article={a} />
      ))}
    </div>
  );
}
