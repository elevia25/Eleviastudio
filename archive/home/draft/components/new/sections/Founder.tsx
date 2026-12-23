import { Picture } from "../Picture";
import { founder } from "../../../lib/content";

export function Founder() {
  return (
    <section id="hi" className="bg-sand px-6 py-24 text-ink lg:px-12 lg:py-[140px]">
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-center gap-14 lg:gap-[72px]">
        <div className="relative max-w-[480px] flex-[1_1_360px]">
          <div className="relative flex aspect-3/4 w-full items-center justify-center overflow-hidden rounded-[999px_999px_28px_28px] bg-taupe text-[14px]">
            <Picture {...founder.portrait} sizes="(max-width: 528px) 100vw, 480px" />
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-[60px] -left-7 -rotate-8 rounded-full bg-coral px-[22px] py-3.5 text-[16px] font-extrabold max-lg:-left-3"
          >
            Founder &amp; creative lead
          </div>
        </div>
        <div className="min-w-0 flex-[1.3_1_460px]">
          <p className="eyebrow text-navy">(05) Hello</p>
          <h2 className="mt-[22px] text-[clamp(44px,5vw,80px)] leading-none font-extrabold tracking-[-.045em]">
            I’m Khushi.{" "}
            <span className="accent">
              I’d rather understand your business than just post for it.
            </span>
          </h2>
          <p className="mt-8 max-w-[560px] text-[19px] leading-[1.7]">{founder.bio}</p>
          <p className="accent mt-9 text-[54px] leading-none text-navy">Khushi P.</p>
        </div>
      </div>
    </section>
  );
}
