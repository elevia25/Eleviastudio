import { notFound } from "next/navigation";
import {
  articles,
  pageMeta,
  readingTime,
  siteUrl,
} from "../../../components/studio/data";
import {
  Breadcrumb,
  Eyebrow,
  ArticleCard,
  JsonLd,
  TextLink,
  Cta,
} from "../../../components/studio/shared";
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a
    ? {
        ...pageMeta(
          a.title + " | Elevia Studio",
          a.summary,
          "/insights/" + a.slug,
        ),
        openGraph: {
          type: "article" as const,
          title: a.title,
          description: a.summary,
          url: "/insights/" + a.slug,
          images: [a.image],
          publishedTime: a.date,
          modifiedTime: a.updated,
        },
      }
    : {};
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const url = siteUrl + "/insights/" + a.slug;
  return (
    <>
      <article className="studio-wrap article-detail detail-top" data-reveal-group>
        <Breadcrumb section="Insights" href="/insights" title={a.title} />
        <Eyebrow>
          {a.category} · {readingTime(a)} min read
        </Eyebrow>
        <h1 data-reveal="up">{a.title}</h1>
        <p className="lead" data-reveal="fade">{a.summary}</p>
        <p className="article-byline">
          By {a.author} · <time dateTime={a.date}>{a.date}</time>
          {a.updated !== a.date && (
            <>
              {" "}
              · Updated <time dateTime={a.updated}>{a.updated}</time>
            </>
          )}
        </p>
        <img
          className="article-hero-image"
          data-reveal="image"
          src={a.image}
          alt="Elevia Studio portfolio creative materials"
        />
        <div className="article-body">
          <nav className="toc" aria-label="Article contents" data-reveal="up">
            <h2>In this article</h2>
            {a.sections.map(([title], i) => (
              <a key={title} href={"#part-" + (i + 1)}>
                {title}
              </a>
            ))}
          </nav>
          {a.sections.map(([title, text], i) => (
            <section key={title} id={"part-" + (i + 1)} data-reveal="reading">
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <TextLink href={"/services#" + a.service}>
            Explore related services
          </TextLink>
          <br />
          <TextLink href="/work">See selected work</TextLink>
          <aside className="article-author" data-reveal="fade">
            <strong>About Elevia Studio</strong>
            <p>
              A 360° creative branding and marketing agency bringing strategy,
              storytelling and content together.
            </p>
            <TextLink href="/about">Meet Elevia</TextLink>
          </aside>
          <div className="share-links" data-reveal="fade">
            <span>Share this article</span>
            <a
              href={
                "mailto:?subject=" +
                encodeURIComponent(a.title) +
                "&body=" +
                encodeURIComponent(url)
              }
            >
              Email ↗
            </a>
            <a
              href={
                "https://www.linkedin.com/sharing/share-offsite/?url=" +
                encodeURIComponent(url)
              }
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.summary,
            image: siteUrl + a.image,
            datePublished: a.date,
            dateModified: a.updated,
            author: { "@type": "Organization", name: a.author, url: siteUrl },
            publisher: {
              "@type": "Organization",
              name: "Elevia Studio",
              logo: {
                "@type": "ImageObject",
                url: siteUrl + " /elevia_logo.png",
              },
            },
            mainEntityOfPage: url,
          }}
        />
      </article>
      <section className="work-section studio-section">
        <div className="studio-wrap">
          <h2 data-reveal="up">Related insights.</h2>
          <div className="article-grid" data-reveal-group>
            {articles
              .filter((x) => x.slug !== slug)
              .slice(0, 3)
              .map((x) => (
                <ArticleCard key={x.slug} article={x} />
              ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
