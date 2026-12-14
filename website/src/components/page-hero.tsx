type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <p className="text-sm font-medium text-primary">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-body">{description}</p>
      </div>
    </section>
  );
}
