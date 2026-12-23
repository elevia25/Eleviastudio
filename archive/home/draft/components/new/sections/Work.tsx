import { WorkDeck } from "../WorkDeck";
import { projects } from "../../../lib/content";

export function Work() {
  return (
    <section
      id="work"
      className="rounded-t-[48px] bg-cream px-6 pt-20 pb-20 text-ink lg:px-12 lg:pt-[120px] lg:pb-[140px]"
    >
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-center gap-14">
        <div className="min-w-0 flex-[1_1_380px]">
          <p className="eyebrow text-navy">(02) Selected work</p>
          <h2 className="mt-[22px] text-[clamp(56px,7vw,110px)] leading-[.9] font-extrabold tracking-[-.05em]">
            Ideas
            <br />
            <span className="accent">out in the</span>
            <br />
            world.
          </h2>
          <div className="mt-11 flex flex-col border-t-[1.5px] border-ink">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.href}
                className="flex justify-between border-b-[1.5px] border-ink py-[18px] text-[22px] font-bold"
              >
                <span>{project.name}</span>
                <span className="text-[14px] text-stone">{project.tag}</span>
              </a>
            ))}
          </div>
        </div>
        <WorkDeck />
      </div>
    </section>
  );
}
