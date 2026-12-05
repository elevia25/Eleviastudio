import { articles, pageMeta } from "../../components/studio/data";
import {
  PageHero,
  ArticleCard,
  Eyebrow,
  Button,
  Cta,
} from "../../components/studio/shared";
import Filters from "../../components/studio/filters";
export const metadata = pageMeta(
  "Branding, Marketing & Content Insights | Elevia",
  "Explore ideas and perspectives on branding, marketing strategy, social media, content creation and creative business communication.",
  "/insights",
);
export default function Insights() {
  const featured = articles[0];
  return (
    <>
      <PageHero
        eyebrow="The Elevia point of view"
        title="Ideas worth thinking about. Perspectives worth sharing."
        description="A space for thoughts on branding, marketing, content, creativity and the changing ways businesses connect with people."
      />
      {featured && (
        <section className="studio-wrap studio-section featured">
          <img
            src={featured.image}
            data-reveal="image"
            alt="Elevia Studio creative materials"
          />
          <div data-reveal="up">
            <Eyebrow>Featured article · {featured.category}</Eyebrow>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <Button href={"/insights/" + featured.slug}>Read Article</Button>
          </div>
        </section>
      )}
      <section className="work-section studio-section">
        <div className="studio-wrap">
          <h2 data-reveal="up">Explore our perspectives.</h2>
          <Filters
            label="Filter insights"
            items={articles.map((a) => ({
              key: a.slug,
              category: a.category,
              card: <ArticleCard article={a} />,
            }))}
          />
        </div>
      </section>
      <Cta />
    </>
  );
}
