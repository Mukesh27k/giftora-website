export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text: string }) {
  return (
    <section className="relative overflow-hidden bg-burgundy-deep text-ivory">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#7a2340_0%,#3d0f1e_60%)]" />
      <div aria-hidden className="absolute inset-x-6 bottom-0 top-24 border-x border-t border-gold/20 lg:inset-x-10" />
      <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-40 text-center md:pb-28 md:pt-48">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-6 text-balance font-serif text-5xl font-light leading-[1.02] md:text-7xl lg:text-8xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-lg text-pretty text-sm leading-relaxed text-ivory/75 md:text-base">{text}</p>
      </div>
    </section>
  )
}
