import { pageMeta, projects } from "../../components/studio/data";
import { PageHero, ProjectCard, Cta } from "../../components/studio/shared";
import Filters from "../../components/studio/filters";
export const metadata = pageMeta(
  "Creative Marketing Portfolio & Case Studies | Elevia",
  "Explore selected creative projects, content campaigns and marketing work created by Elevia Studio for businesses across industries.",
  "/work",
);
export default function Work() {
  return (
    <>
      <PageHero
        eyebrow="A look at what we’ve been creating"
        title="Every project has a story. Here’s ours, together with our clients."
        description="Different businesses. Different challenges. Different possibilities. Take a look at the ideas, strategies and creative work we’ve brought to life."
      />
      <section className="studio-wrap studio-section">
        <h2 className="visually-hidden">Selected projects</h2>
        <Filters
          label="Filter projects"
          items={projects.map((p) => ({
            key: p.slug,
            category: p.category,
            card: <ProjectCard project={p} />,
          }))}
        />
      </section>
      <Cta
        title="Good ideas look even better in action."
        description="Have something in mind? We’d love to hear what you’re building."
        label="Let’s Create Something"
      />
    </>
  );
}
