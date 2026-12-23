import { numbers } from "../../../lib/content";

export function Numbers() {
  return (
    <section className="mx-auto grid max-w-[1340px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-10 gap-y-6 px-6 pb-24 lg:px-12 lg:pb-[160px]">
      {numbers.map((n) => (
        <div key={n.label}>
          <p
            className={`text-[clamp(100px,11vw,170px)] leading-[.9] font-extrabold tracking-[-.06em] ${
              n.solid ? "text-coral" : "outlined"
            }`}
          >
            {n.value}
          </p>
          <p className="mt-2.5 text-[18px] text-sand">{n.label}</p>
        </div>
      ))}
    </section>
  );
}
