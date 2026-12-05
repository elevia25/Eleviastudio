import Image from "next/image";
import { pageMeta, stages } from "../../components/studio/data";
import {
  PageHero,
  Eyebrow,
  SectionHeading,
  Cta,
} from "../../components/studio/shared";
export const metadata = pageMeta(
  "About Elevia Studio | Our Story & Approach",
  "Get to know Elevia Studio, a creative branding and marketing agency bringing strategy, storytelling and content together.",
  "/about",
);
const values = [
  [
    "Curiosity",
    "We ask questions, explore possibilities and look beyond the obvious.",
  ],
  ["Intentionality", "We give every idea, decision and detail a purpose."],
  [
    "Collaboration",
    "We believe better work happens when people build together.",
  ],
  [
    "Adaptability",
    "We keep learning, experimenting and evolving with the world around us.",
  ],
  [
    "Integrity",
    "We value honest communication, responsible work and meaningful relationships.",
  ],
];
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="The people behind the perspective"
        title="A creative studio with a thing for meaningful ideas."
        description="We’re Elevia Studio — a creative branding and marketing agency bringing ideas, people and businesses together through thoughtful strategy, storytelling and execution."
        image="/poster-01.jpeg"
      />
      <section className="studio-wrap studio-section split">
        <div data-reveal="up">
          <Eyebrow>How it all started</Eyebrow>
          <h2>Every meaningful thing starts somewhere.</h2>
        </div>
        <div data-reveal="fade">
          <p>
            Elevia began with a simple belief: good businesses deserve to be
            seen, understood and remembered.
          </p>
          <p>
            What started as an entrepreneurial journey grew through working with
            businesses across different industries, understanding their
            challenges and discovering the power of thoughtful communication.
          </p>
          <p>
            With every project came a new perspective, a new challenge and
            another opportunity to create something meaningful.
          </p>
          <p>
            Today, Elevia brings that experience together through branding,
            marketing, strategy and content — helping businesses find their
            voice and bring their ideas into the world.
          </p>
        </div>
      </section>
      <section className="work-section studio-section">
        <div className="studio-wrap">
          <SectionHeading
            eyebrow="Meet the founders"
            title="Two people. One creative direction."
          />
          <div className="founder-grid" data-reveal-group>
            <article data-reveal="fade">
              <Image
                loading="lazy"
                src="/about/Ravi.jpeg"
                alt="Ravi Prajapati"
              />
              <div>
                <Eyebrow>Founder / The builder</Eyebrow>
                <h3>Ravi Prajapati</h3>
                <p>From engineering logic to creative thinking.</p>
                <p>I used to build systems. Now, I build brands.</p>
              </div>
            </article>
            <article data-reveal="fade">
              <Image
                loading="lazy"
                src="/about/Khushi.jpeg"
                alt="Khushi Prajapati"
              />
              <div>
                <Eyebrow>Founder / The creative mind</Eyebrow>
                <h3>Khushi Prajapati</h3>
                <p>Ideas before execution.</p>
                <p>
                  From marketing to making — I build brands through ideas,
                  content and creative direction.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="dark studio-section">
        <div className="studio-wrap split">
          <h2 data-reveal="up">
            Creativity gives an idea its wings. Strategy gives it direction.
          </h2>
          <div data-reveal="fade">
            <p>
              We believe that creativity should have a purpose and strategy
              should leave room for imagination.
            </p>
            <p>
              The best work happens when the two come together — when every idea
              has a reason, every message has an audience and every detail
              contributes to a bigger picture.
            </p>
          </div>
        </div>
      </section>
      <section className="studio-wrap studio-section">
        <SectionHeading
          eyebrow="Our values"
          title="The things that shape the way we work."
        />
        <div className="value-grid" data-reveal-group>
          {values.map(([t, d], i) => (
            <article key={t} data-reveal="up">
              <span className="mini-label">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="work-section studio-section" id="approach">
        <div className="studio-wrap">
          <SectionHeading
            eyebrow="Our approach"
            title="Thoughtfully curated. Creatively executed. Meaningfully elevated."
          />
          <div className="stage-grid light-stages" data-reveal-group>
            {stages.map(([n, s, d], i) => (
              <article key={n} data-reveal="up">
                <span className="stage-number">0{i + 1}</span>
                <h3>{n}</h3>
                <strong>{s}</strong>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Cta
        title="Here’s to ideas that go places."
        description="If you believe your business has a story worth telling, we’d love to be part of it."
      />
    </>
  );
}
