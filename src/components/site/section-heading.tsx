type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy: string;
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <span
        className={[
          "inline-flex rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em]",
          inverse
            ? "border-white/20 bg-white/10 text-white/70"
            : "border-ink/10 bg-white/70 text-ink/60",
        ].join(" ")}
      >
        {eyebrow}
      </span>
      <h2
        className={[
          "mt-5 font-display text-4xl leading-tight md:text-5xl",
          inverse ? "text-white" : "text-ink",
        ].join(" ")}
      >
        {title}
      </h2>
      <p
        className={[
          "mt-5 max-w-2xl text-lg leading-8",
          inverse ? "text-white/72" : "text-ink/70",
        ].join(" ")}
      >
        {copy}
      </p>
    </div>
  );
}
