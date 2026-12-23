import { CircleLink } from "../motion/CircleLink";
import { Marquee } from "../motion/Marquee";
import { contact } from "../../../lib/content";

export function Contact() {
  return (
    <section id="talk" className="relative pt-28 pb-12 lg:pt-[160px]">
      <p className="eyebrow px-6 text-taupe lg:px-12">(06) Ready when you are</p>
      <div aria-hidden="true" className="mt-8 overflow-hidden">
        <Marquee
          duration={18}
          className="text-[clamp(120px,15vw,230px)] leading-none font-extrabold tracking-[-.06em] max-md:text-[88px]"
          groupClassName="gap-[60px] pr-[60px] max-md:gap-8 max-md:pr-8"
        >
          <span>Let’s talk</span>
          <span className="accent text-coral">—</span>
          <span className="outlined">Let’s talk</span>
          <span className="accent text-coral">—</span>
        </Marquee>
      </div>
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-center justify-between gap-8 px-6 pt-14 lg:px-12">
        <CircleLink href={contact.whatsapp} className="size-[180px] text-[19px]">
          Start a
          <br />
          project ↗
        </CircleLink>
        <div className="flex flex-wrap gap-x-14 gap-y-8 text-[16px] leading-[1.8] text-sand">
          <div>
            <p className="eyebrow text-taupe">Say hi</p>
            <p className="mt-2">
              <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>{contact.phone}</a>
              <br />
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp anytime
              </a>
            </p>
          </div>
          <div>
            <p className="eyebrow text-taupe">Visit</p>
            <p className="mt-2">
              {contact.address[0]}
              <br />
              {contact.address[1]}
            </p>
          </div>
          <div>
            <p className="eyebrow text-taupe">Follow</p>
            <p className="mt-2">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
                <br />
                {contact.handle}
              </a>
            </p>
          </div>
        </div>
      </div>
      <footer className="mx-6 mt-20 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[13px] text-taupe lg:mx-12">
        <span>© 2026 Elevia Studio</span>
        <span className="accent text-[16px]">From curation to elevation</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
