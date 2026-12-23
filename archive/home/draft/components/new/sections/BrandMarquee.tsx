import { Fragment } from "react";
import { Marquee } from "../motion/Marquee";
import { marqueeWords } from "../../../lib/content";

export function BrandMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative z-4 -mx-10 -mt-5 -rotate-2 bg-coral py-[22px] text-ink max-md:py-4"
    >
      <Marquee
        duration={22}
        className="text-[64px] font-extrabold tracking-[-.03em] max-md:text-[40px]"
        groupClassName="gap-12 pr-12 max-md:gap-8 max-md:pr-8"
      >
        {marqueeWords.map((word) => (
          <Fragment key={word}>
            <span>{word}</span>
            <span className="accent">✳</span>
          </Fragment>
        ))}
      </Marquee>
    </div>
  );
}
