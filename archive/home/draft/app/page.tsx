// import Link from "next/link";
// import { services, studio, pageMeta } from "../components/studio/data";
// import {
//   Eyebrow,
//   Button,
//   TextLink,
//   SectionHeading,
//   Approach,
//   ProjectGrid,
//   ArticleGrid,
//   Cta,
// } from "../components/studio/shared";
// export const metadata = pageMeta(
//   "Elevia Studio | Creative Branding & Marketing Agency",
//   "Elevia Studio brings branding, marketing strategy and creative content together to help businesses build a distinctive presence and connect with the right audience.",
//   "/",
// );
// const why = [
//   [
//     "Business-first perspective",
//     "We understand the business behind the brief before shaping the communication.",
//   ],
//   [
//     "Creativity with context",
//     "Ideas are built around a purpose, an audience and a clear direction.",
//   ],
//   [
//     "A connected approach",
//     "Branding, content and marketing work together rather than in isolation.",
//   ],
//   [
//     "People-led collaboration",
//     "Good work comes from listening, exchanging ideas and building together.",
//   ],
//   [
//     "Consistency with purpose",
//     "Every touchpoint should feel connected to the bigger brand story.",
//   ],
// ];
// export default function Home() {
//   return (
//     <>
//       <section className="studio-hero dark">
//         <div className="studio-wrap hero-grid">
//           <div className="hero-copy" data-reveal="up">
//             <Eyebrow>Branding • Strategy • Marketing • Growth</Eyebrow>
//             <h1>
//               We make brands
//               <br className="desktop-break" /> feel <em>inevitable.</em>
//             </h1>
//             <div className="studio-actions">
//               <Button href="/work" light>
//                 Explore Our Work
//               </Button>
//               <a className="text-link" href="#introducing">
//                 Meet Elevia ↓
//               </a>
//             </div>
//           </div>
//           <div className="hero-art" data-reveal="image">
//             <div className="art-grid" />
//             <div className="art-image">
//               <img
//                 src="/poster-01.jpeg"
//                 alt="Identity design from the Elevia Studio portfolio"
//                 fetchPriority="high"
//               />
//             </div>
//             <div className="art-inset">
//               <img
//                 src="/poster-02.jpeg"
//                 alt="Elevia Studio print and creative materials"
//               />
//             </div>
//             <span className="art-index">E / 01 — CREATIVE IN PRACTICE</span>
//             <span className="art-star" aria-hidden="true">
//               ✳
//             </span>
//           </div>
//         </div>
//         <div className="studio-wrap hero-bottom" data-reveal="fade">
//           <span>A 360° creative branding & marketing agency</span>
//           <span>From Curation to Elevation.</span>
//         </div>
//       </section>
//       <section className="studio-wrap studio-section" id="introducing">
//         <Eyebrow>A little about our world</Eyebrow>
//         <div className="intro-grid" data-reveal-group>
//           <h2 data-reveal="up">Good stories deserve great storytelling.</h2>
//           <div data-reveal="up">
//             <p>
//               Every business has something worth noticing. A story, an idea, a
//               product or a perspective that deserves to reach the right people.
//             </p>
//             <p>
//               At Elevia Studio, we bring branding, strategy, marketing and
//               content together to help businesses shape how they are seen, heard
//               and remembered.
//             </p>
//             <p>
//               We believe the right creative thinking can turn everyday business
//               communication into something people genuinely connect with.
//             </p>
//             <TextLink href="/about#approach">
//               Discover the Elevia Approach
//             </TextLink>
//           </div>
//           <img
//             loading="lazy"
//             src="/poster-03.jpeg"
//             data-reveal="image"
//             alt="Physical brand design from the Elevia portfolio"
//           />
//         </div>
//       </section>
//       <Approach />
//       <section className="studio-wrap studio-section" id="services">
//         <SectionHeading
//           eyebrow="What we bring to life"
//           title="Everything has a role. Every detail has a purpose."
//           description="A connected approach to building brands, creating meaningful communication and making marketing work harder for your business."
//         />
//         <div className="service-grid" data-reveal-group>
//           {services.map((s, i) => (
//             <article key={s.slug} data-reveal="up">
//               <Link href={"/services#" + s.slug}>
//                 <div className="service-top">
//                   <span>0{i + 1}</span>
//                   <span aria-hidden="true" className="service-icon">
//                     {["◎", "↗", "▤", "✳", "◇", "◉"][i]}
//                   </span>
//                 </div>
//                 <h3>{s.name}</h3>
//                 <p>{s.preview}</p>
//                 <span className="card-link">Explore service →</span>
//               </Link>
//             </article>
//           ))}
//         </div>
//         <div className="section-action" data-reveal="up">
//           <Button href="/services">Explore Everything We Do</Button>
//         </div>
//       </section>
//       <section className="work-section studio-section" id="work">
//         <div className="studio-wrap">
//           <SectionHeading
//             eyebrow="A look at what we do"
//             title="Ideas out in the world."
//             description="A glimpse into the businesses we’ve worked with, the stories we’ve helped tell and the ideas we’ve brought to life."
//           />
//           <ProjectGrid />
//           <div className="section-action" data-reveal="up">
//             <Button href="/work">Explore Our Work</Button>
//           </div>
//         </div>
//       </section>
//       <section className="studio-wrap studio-section why-grid">
//         <div data-reveal="up">
//           <Eyebrow>The thinking behind the work</Eyebrow>
//           <h2>There’s thought behind every detail.</h2>
//           <p>
//             We look at the bigger picture before getting into the little
//             details. Every business has a different audience, challenge and
//             ambition. Our approach begins with understanding what makes each one
//             different.
//           </p>
//         </div>
//         <div className="why-list" data-reveal-group>
//           {why.map(([t, d], i) => (
//             <article key={t} data-reveal="fade">
//               <span>0{i + 1}</span>
//               <div>
//                 <h3>{t}</h3>
//                 <p>{d}</p>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>
//       {studio.testimonials.length > 0 && (
//         <section className="studio-section work-section">
//           <div className="studio-wrap">
//             <SectionHeading
//               eyebrow="Words that mean something"
//               title="The stories behind the work are just as important."
//               description="Every collaboration brings a different perspective. Here’s what working together has meant to the people behind the businesses."
//             />
//             <div className="article-grid" data-reveal-group>
//               {studio.testimonials.map((t, i) => (
//                 <figure key={i} data-reveal="fade">
//                   <blockquote>{t.quote}</blockquote>
//                   <figcaption>
//                     {t.name} · {t.role}, {t.company}
//                   </figcaption>
//                 </figure>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}
//       <section className="studio-wrap studio-section">
//         <SectionHeading
//           eyebrow="Thoughts, ideas & perspectives"
//           title="A little food for thought."
//           description="Marketing is always moving. We share the ideas, observations and perspectives that make us look at brands and business differently."
//         />
//         <ArticleGrid />
//         <div className="section-action" data-reveal="up">
//           <Button href="/insights">Explore All Insights</Button>
//         </div>
//       </section>
//       <Cta />
//     </>
//   );
// }

import { BrandMarquee } from "../components/new/sections/BrandMarquee";
import { Contact } from "../components/new/sections/Contact";
import { Founder } from "../components/new/sections/Founder";
import { Hero } from "../components/new/sections/Hero";
import { Ladder } from "../components/new/sections/Ladder";
import { Numbers } from "../components/new/sections/Numbers";
import { Services } from "../components/new/sections/Services";
import { Statement } from "../components/new/sections/Statement";
import { Work } from "../components/new/sections/Work";

export default function Home() {
  return (
    <main id="top" className="w-full overflow-hidden bg-ink text-cream">
      <Hero />
      <BrandMarquee />
      <Statement />
      <Work />
      <Services />
      <Ladder />
      <Numbers />
      <Founder />
      <Contact />
    </main>
  );
}
