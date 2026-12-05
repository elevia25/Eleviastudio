import { pageMeta, services } from "../../components/studio/data";
import {
  PageHero,
  Eyebrow,
  ContactLinks,
} from "../../components/studio/shared";
import Enquiry from "../../components/studio/enquiry";
export const metadata = pageMeta(
  "Contact Elevia Studio | Let’s Start a Conversation",
  "Have a project or business idea in mind? Get in touch with Elevia Studio and let’s start a conversation.",
  "/contact",
);
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Let’s start somewhere"
        title="Got a business, an idea or a story worth sharing?"
        description="Whether you’re building something new, growing an existing business or looking for a fresh perspective, we’d love to know what you’re working on. Let’s start with a conversation."
      />
      <section className="studio-wrap studio-section contact-grid">
        <div>
          <Eyebrow>Start a conversation</Eyebrow>
          <h2 data-reveal="up">Tell us a little about what you have in mind.</h2>
          <Enquiry
            services={services.map(({ slug, name }) => ({ slug, name }))}
            initial={service}
          />
        </div>
        <aside data-reveal="fade">
          <Eyebrow>Direct contact</Eyebrow>
          <h2>Prefer a direct conversation?</h2>
          <ContactLinks />
        </aside>
      </section>
      <section className="dark studio-section">
        <div className="studio-wrap" data-reveal="up">
          <h2>From Curation to Elevation. Let’s make something meaningful.</h2>
        </div>
      </section>
    </>
  );
}
