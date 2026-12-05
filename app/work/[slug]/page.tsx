import { notFound } from "next/navigation";
import { projects, pageMeta } from "../../../components/studio/data";
import {
  Breadcrumb,
  ProjectVisual,
  ProjectCard,
  Cta,
  Eyebrow,
} from "../../../components/studio/shared";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? pageMeta(p.name + " | Elevia Studio", p.description, p.slug)
    : {};
}
export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <div className="studio-wrap detail-top" data-reveal-group>
        <Breadcrumb section="Our Work" href="/work" title={p.name} />
        <Eyebrow>{p.industry}</Eyebrow>
        <h1 data-reveal="up">{p.name}</h1>
        <p className="lead" data-reveal="fade">{p.description}</p>
        <p className="mini-label">{p.services.join(" · ")}</p>
        <ProjectVisual project={p} reveal />
      </div>
      <section className="studio-wrap studio-section case-body">
        {[
          ["The introduction", p.description],
          ["The challenge", p.challenge],
          ["The opportunity", p.opportunity],
          ["The approach & design intent", p.intent],
          ["The execution", p.execution],
          ["The outcome", p.outcome],
          ["The takeaway", p.takeaway],
        ]
          .filter(([, v]) => v)
          .map(([t, v]) => (
            <div className="case-row" key={t} data-reveal="fade">
              <h2>{t}</h2>
              <p>{v}</p>
            </div>
          ))}
        {p.assets.map((asset: string) => (
          <img
            key={asset}
            data-reveal="image"
            loading="lazy"
            src={asset}
            alt={p.name + " creative work"}
          />
        ))}
        {p.url && (
          <a
            className="studio-button"
            data-reveal="up"
            href={p.url}
            target="_blank"
            rel="noreferrer"
          >
            Visit project website ↗
          </a>
        )}
      </section>
      {next && next.slug !== p.slug && (
        <section className="work-section studio-section">
          <div className="studio-wrap next-project" data-reveal="up">
            <Eyebrow>Next project</Eyebrow>
            <ProjectCard project={next} />
          </div>
        </section>
      )}
      <Cta title="Have a project in mind? Let’s talk." />
    </>
  );
}
