import { Float } from "../motion/Float";

const steps = [
  {
    step: "step one",
    title: "Curate",
    text: "Understand the business, audience and market first.",
    style: "bg-taupe h-[300px] max-md:h-[240px]",
  },
  {
    step: "step two",
    title: "Create",
    text: "Turn strategy into stories, content and campaigns.",
    style: "bg-sand h-[420px] max-md:h-[290px]",
  },
  {
    step: "step three",
    title: "Elevate",
    text: "Stay consistent everywhere — and keep climbing.",
    style: "bg-cream h-[560px] max-md:h-[340px]",
    ball: true,
  },
];

export function Ladder() {
  return (
    <section
      id="ladder"
      className="mx-auto max-w-[1340px] px-6 pt-10 pb-24 lg:px-12 lg:pt-[60px] lg:pb-[160px]"
    >
      <p className="eyebrow text-taupe">(04) The Elevia ladder</p>
      <div className="mt-10 flex flex-wrap items-end gap-4">
        {steps.map((s) => (
          <div
            key={s.title}
            className={`relative flex flex-[1_1_280px] flex-col justify-end rounded-t-[28px] p-8 text-ink ${s.style}`}
          >
            {s.ball && (
              <Float
                duration={3.5}
                className="absolute -top-10 right-8 size-20 rounded-full bg-coral"
              />
            )}
            <span className="accent text-[22px]">{s.step}</span>
            <span className="text-[52px] font-extrabold tracking-[-.04em]">{s.title}</span>
            <span className="mt-2 text-[15px]">{s.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
