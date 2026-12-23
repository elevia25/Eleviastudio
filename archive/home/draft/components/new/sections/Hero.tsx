import { HeroBadge } from "../HeroBadge";
import { Float } from "../motion/Float";
import { nav } from "../../../lib/content";

export function Hero() {
  return (
    <section className="relative flex flex-col px-6 pt-7 lg:min-h-[900px] lg:px-12">
      <nav className="relative z-3 flex flex-wrap items-center justify-between gap-5">
        <a href="#top" className="text-[22px] font-extrabold tracking-[-.02em] hover:text-cream">
          elevia <span className="accent">studio</span>
        </a>
        <div className="flex gap-8 text-[14px] font-semibold max-md:order-last max-md:w-full max-md:justify-between max-md:gap-4">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#talk"
          className="rounded-full border-[1.5px] border-cream px-[22px] py-3 text-[14px] font-bold"
        >
          Let’s talk ↗
        </a>
      </nav>

      {/* Arches and spinning badge */}
      <div className="absolute top-[150px] right-[6%] h-[560px] w-[420px] origin-top-right max-lg:scale-80 max-md:scale-58 md:top-[120px]">
        <Float duration={7} className="absolute inset-0 rounded-t-[210px] bg-sand" />
        <Float
          duration={6}
          delay={0.8}
          className="absolute top-[180px] right-[250px] h-[380px] w-[260px] [transform:rotate(-6deg)] rounded-t-[130px] bg-coral"
        />
        <div
          aria-hidden="true"
          className="absolute top-[40px] right-[30px] box-content h-[500px] w-[360px] rounded-t-[180px] border-[1.5px] border-ink-soft"
        />
        <HeroBadge className="absolute top-[20px] right-[330px] z-2" />
      </div>

      <div className="relative z-2 mt-auto pb-9 max-lg:pt-[540px] max-md:pt-[400px]">
        <p className="eyebrow text-taupe">Creative branding &amp; marketing studio — Ahmedabad</p>
        <h1 className="mt-[22px] max-w-[900px] text-[clamp(64px,8.4vw,128px)] leading-[.92] font-extrabold tracking-[-.05em] max-lg:text-[11.6vw]">
          We make brands
          <br />
          feel <span className="accent tracking-[-.03em] text-coral">inevitable.</span>
        </h1>
      </div>
      <p
        aria-hidden="true"
        className="relative z-1 -mx-6 text-[clamp(160px,24vw,360px)] leading-[.72] font-extrabold tracking-[-.07em] whitespace-nowrap text-ink-soft max-lg:text-[34vw] lg:-mx-12"
      >
        elevia
      </p>
    </section>
  );
}
