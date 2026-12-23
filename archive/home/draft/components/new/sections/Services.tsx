import { services } from "../../../lib/content";

export function Services() {
  return (
    <section id="svc" className="pt-24 pb-20 lg:pt-[140px] lg:pb-[120px]">
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-end justify-between gap-6 px-6 lg:px-12">
        <h2 className="text-[clamp(48px,6vw,96px)] leading-[.95] font-extrabold tracking-[-.05em]">
          What we <span className="accent text-sand">bring to life</span>
        </h2>
        <p className="eyebrow text-taupe">(03) Hover a service</p>
      </div>
      <div className="mt-14 border-t border-line">
        {services.map((service, i) => (
          <div
            key={service.title}
            className="group flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-line px-6 py-[26px] transition-[background-color,color,padding] duration-300 ease-[ease] hover:bg-coral hover:text-ink lg:gap-10 lg:px-12 lg:hover:pl-10"
          >
            <span className="outlined w-[120px] text-[72px] font-extrabold tracking-[-.04em] group-hover:[-webkit-text-stroke-color:var(--color-ink)] max-md:w-[64px] max-md:text-[44px]">
              0{i + 1}
            </span>
            <span className="flex-1 text-[clamp(32px,4vw,56px)] font-extrabold tracking-[-.03em] max-md:text-[28px]">
              {service.title}
              {service.accent && <span className="accent">{service.accent}</span>}
            </span>
            <span className="max-w-[320px] text-[15px] max-md:max-w-none max-md:basis-full">
              {service.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
