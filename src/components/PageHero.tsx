type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-12 pt-32 text-center sm:px-6 lg:px-8">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-cyan-200/70">
        {eyebrow}
      </p>
      <h1 className="font-heading text-5xl leading-tight text-white sm:text-7xl">{title}</h1>
      <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
        {description}
      </p>
    </section>
  );
}
