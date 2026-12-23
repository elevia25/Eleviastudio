export function Statement() {
  return (
    <section className="relative mx-auto max-w-[1340px] px-6 pt-28 pb-24 lg:px-12 lg:pt-[180px] lg:pb-[140px]">
      <p className="eyebrow text-taupe">(01) What we believe</p>
      <p className="mt-8 text-[clamp(36px,4.6vw,70px)] leading-[1.12] font-bold tracking-[-.035em]">
        Ads aren’t a strategy. Posting daily isn’t a plan. Views don’t pay bills.{" "}
        <span className="relative whitespace-nowrap">
          <span className="accent text-sand">Loyal people do.</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 300 24"
            preserveAspectRatio="none"
            className="absolute -bottom-[14px] left-0 h-[22px] w-full"
          >
            <path
              d="M4 16 C 60 4, 120 22, 180 10 S 270 6, 296 14"
              fill="none"
              className="stroke-coral"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        </span>{" "}
        We build brands people <span className="accent text-coral">come back to.</span>
      </p>
    </section>
  );
}
