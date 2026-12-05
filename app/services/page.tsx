import Link from "next/link";
import { pageMeta, services } from "../../components/studio/data";
import {
  PageHero,
  SectionHeading,
  Eyebrow,
  Button,
  Cta,
} from "../../components/studio/shared";
export const metadata = pageMeta(
  "Branding, Digital Marketing & Content Services | Elevia",
  "Explore Elevia Studio’s services in brand strategy, digital marketing, social media management, content creation and creative campaigns.",
  "/services",
);
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="All the right elements. Moving in the same direction."
        description="From building a brand’s foundation to creating the content and campaigns that bring it to life, we connect the different parts of marketing through one thoughtful creative direction."
      />
      <section className="studio-wrap studio-section split">
        <h2 data-reveal="up">A connected approach to building your brand.</h2>
        <div data-reveal="fade">
          <p>
            A brand is experienced through every interaction — the way it looks,
            the way it speaks, the content it shares and the way it connects
            with people.
          </p>
          <p>
            That’s why we look at branding and marketing as connected parts of a
            bigger picture.
          </p>
          <p>
            Explore the ways we can help your business communicate, connect and
            grow.
          </p>
          <nav aria-label="Service sections" className="chip-list">
            {services.map((s) => (
              <Link href={"#" + s.slug} key={s.slug}>
                {s.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <div className="work-section">
        <div className="studio-wrap">
          {services.map((s, i) => (
            <section
              key={s.slug}
              id={s.slug}
              className={"service-detail " + (i % 2 ? "reverse" : "")}
            >
              <div className="service-art" data-reveal="image">
                {s.image ? (
                  <img
                    loading="lazy"
                    src={s.image}
                    alt="Creative work from the Elevia Studio portfolio"
                  />
                ) : (
                  <div className="service-graphic">
                    <span className="graphic-ring" />
                    <span className="graphic-num">0{i + 1}</span>
                    <span className="graphic-word">{s.name}</span>
                  </div>
                )}
              </div>
              <div data-reveal="up">
                <Eyebrow>
                  0{i + 1} — {s.name}
                </Eyebrow>
                <h2>{s.heading}</h2>
                <p>{s.description}</p>
                <h3 className="deliverable-heading">What this includes</h3>
                <ul className="deliverables">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <Button href={"/contact?service=" + s.slug}>{s.cta}</Button>
              </div>
            </section>
          ))}
        </div>
      </div>
      <section className="studio-wrap studio-section split">
        <h2 data-reveal="up">One business. Multiple possibilities. One connected approach.</h2>
        <div data-reveal="fade">
          <p>
            Your brand strategy informs your communication. Your communication
            shapes your content. Your content supports your marketing. And your
            marketing helps more people discover what makes your business worth
            knowing.
          </p>
          <p>
            Every service has its role. The real value comes from bringing them
            together.
          </p>
          <Link className="text-link" href="/work">
            See our work ↗
          </Link>
        </div>
      </section>
      <Cta
        title="Not sure where to begin? Let’s find the right direction."
        description="Tell us about your business, what you’re working towards and where you need support. We’ll take it from there."
        label="Start a Conversation"
      />
    </>
  );
}
