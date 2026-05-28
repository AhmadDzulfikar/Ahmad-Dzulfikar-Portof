type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-cyan-200/70">
        {eyebrow}
      </p>
      <h2 className="font-heading text-4xl leading-tight text-white sm:text-5xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}
